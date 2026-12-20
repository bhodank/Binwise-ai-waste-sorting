import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  classifyWasteItem,
  GeminiServiceError,
  identifyWasteFromImage,
} from './server/gemini.ts';
import {
  chatWithWasteAssistant,
  explainDecisionTreeResult,
  type ChatMessageInput,
  type SupportedLanguage,
} from './server/assistant.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Lightweight in-memory per-IP rate limiting (30 classifications per minute)
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 30;
const requestLog = new Map<string, number[]>();

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB raw image limit
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (requestLog.get(clientKey) ?? []).filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(clientKey, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(clientKey, recent);

  if (requestLog.size > 1000) {
    for (const [key, timestamps] of requestLog.entries()) {
      const valid = timestamps.filter((ts) => ts > windowStart);
      if (valid.length === 0) requestLog.delete(key);
      else requestLog.set(key, valid);
    }
  }

  return false;
}

function hasValidImageMagicBytes(
  buffer: Buffer,
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp'
): boolean {
  if (buffer.length < 12) return false;

  if (mimeType === 'image/jpeg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }

  if (mimeType === 'image/png') {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47 &&
      buffer[4] === 0x0d &&
      buffer[5] === 0x0a &&
      buffer[6] === 0x1a &&
      buffer[7] === 0x0a
    );
  }

  if (mimeType === 'image/webp') {
    return (
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }

  return false;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  // Minimal security headers without breaking iframe embedding
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      service: 'binwise',
    });
  });

  // Text classification endpoint (strict 16kb JSON limit)
  app.post('/api/classify', express.json({ limit: '16kb' }), async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error:
          'Too many classification requests in a short time. Please pause for a moment and try again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    const rawItem = body?.item;
    const rawContext = body?.context;

    if (typeof rawItem !== 'string') {
      res.status(400).json({ error: 'Please enter a waste item name to classify.' });
      return;
    }

    const item = rawItem.trim();
    if (item.length === 0) {
      res.status(400).json({ error: 'Please enter a waste item name to classify.' });
      return;
    }

    if (item.length > 200) {
      res.status(400).json({
        error: 'Please keep the item description under 200 characters.',
      });
      return;
    }

    let context: string | undefined;
    if (rawContext !== undefined && rawContext !== null) {
      if (typeof rawContext !== 'string') {
        res.status(400).json({ error: 'Additional details must be plain text.' });
        return;
      }
      const trimmedContext = rawContext.trim();
      if (trimmedContext.length > 400) {
        res.status(400).json({
          error: 'Please keep additional details under 400 characters.',
        });
        return;
      }
      if (trimmedContext.length > 0) {
        context = trimmedContext;
      }
    }

    try {
      const result = await classifyWasteItem(item, context);
      res.json(result);
    } catch (error) {
      if (error instanceof GeminiServiceError) {
        console.error(`[classify] ${error.statusCode}: ${error.message}`);
        res.status(error.statusCode).json({ error: error.userMessage });
        return;
      }

      console.error('[classify] Unexpected error:', error);
      res.status(500).json({
        error: 'Something went wrong while analyzing your item. Please try again.',
      });
    }
  });

  // Image identification endpoint (in-memory only, strict type/magic-byte/size validation)
  app.post('/api/identify-image', express.json({ limit: '8mb' }), async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Too many requests in a short time. Please pause for a moment and try again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    const rawImage = body?.imageData;
    const rawMime = body?.mimeType;
    const rawNote = body?.userNote;

    if (typeof rawImage !== 'string' || typeof rawMime !== 'string') {
      res.status(400).json({ error: 'Please upload a valid JPG, PNG, or WEBP image.' });
      return;
    }

    const normalizedMime =
      rawMime.toLowerCase().trim() === 'image/jpg'
        ? 'image/jpeg'
        : rawMime.toLowerCase().trim();

    if (!ALLOWED_MIME_TYPES.has(normalizedMime)) {
      res.status(415).json({
        error: 'Unsupported image format. Please select a JPG, JPEG, PNG, or WEBP image.',
      });
      return;
    }

    // Strip optional data URL prefix if present
    let base64Clean = rawImage.trim();
    const commaIdx = base64Clean.indexOf(',');
    if (base64Clean.startsWith('data:') && commaIdx !== -1) {
      base64Clean = base64Clean.slice(commaIdx + 1).trim();
    }

    if (!base64Clean || !/^[A-Za-z0-9+/=]+$/.test(base64Clean)) {
      res.status(400).json({ error: 'The uploaded image data appears invalid.' });
      return;
    }

    const decoded = Buffer.from(base64Clean, 'base64');
    if (decoded.length === 0) {
      res.status(400).json({ error: 'The uploaded image file is empty.' });
      return;
    }

    if (decoded.length > MAX_IMAGE_BYTES) {
      res.status(413).json({
        error: 'Image file is too large. Please upload an image under 5 MB.',
      });
      return;
    }

    const safeMime = normalizedMime as 'image/jpeg' | 'image/png' | 'image/webp';
    if (!hasValidImageMagicBytes(decoded, safeMime)) {
      res.status(415).json({
        error:
          'The file content does not match a valid JPG, PNG, or WEBP image. Please try another photo.',
      });
      return;
    }

    let userNote: string | undefined;
    if (rawNote !== undefined && rawNote !== null) {
      if (typeof rawNote !== 'string') {
        res.status(400).json({ error: 'Confirmation details must be plain text.' });
        return;
      }
      const trimmedNote = rawNote.trim();
      if (trimmedNote.length > 300) {
        res.status(400).json({
          error: 'Please keep confirmation details under 300 characters.',
        });
        return;
      }
      if (trimmedNote.length > 0) {
        userNote = trimmedNote;
      }
    }

    try {
      const result = await identifyWasteFromImage(base64Clean, safeMime, userNote);
      res.json(result);
    } catch (error) {
      if (error instanceof GeminiServiceError) {
        console.error(`[identify-image] ${error.statusCode}: ${error.message}`);
        res.status(error.statusCode).json({ error: error.userMessage });
        return;
      }

      console.error('[identify-image] Unexpected error:', error);
      res.status(500).json({
        error: 'Something went wrong while analyzing the image. Please try again.',
      });
    }
  });

  // Conversational AI Waste Assistant endpoint (strict 32kb limit, max 16 turns)
  app.post('/api/chat', express.json({ limit: '32kb' }), async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error:
          'Too many messages in a short time. Please wait a moment and try again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    const rawMessages = body?.messages;
    const rawLanguage = body?.language;
    const language: SupportedLanguage = rawLanguage === 'kn' ? 'kn' : 'en';

    if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
      res.status(400).json({ error: 'Please enter a message to ask BinWise.' });
      return;
    }

    const sanitizedMessages: ChatMessageInput[] = [];
    for (const msg of rawMessages.slice(-16)) {
      if (!msg || typeof msg !== 'object') continue;
      const entry = msg as Record<string, unknown>;
      const role = entry.role === 'model' ? 'model' : entry.role === 'user' ? 'user' : null;
      const text = typeof entry.text === 'string' ? entry.text.trim() : '';
      if (!role || !text) continue;
      if (text.length > 1000) {
        res.status(400).json({ error: 'Please keep each message under 1000 characters.' });
        return;
      }
      sanitizedMessages.push({ role, text });
    }

    if (
      sanitizedMessages.length === 0 ||
      sanitizedMessages[sanitizedMessages.length - 1].role !== 'user'
    ) {
      res.status(400).json({ error: 'Please include a question for BinWise.' });
      return;
    }

    try {
      const result = await chatWithWasteAssistant(sanitizedMessages, language);
      res.json(result);
    } catch (error) {
      if (error instanceof GeminiServiceError) {
        console.error(`[chat] ${error.statusCode}: ${error.message}`);
        res.status(error.statusCode).json({ error: error.userMessage });
        return;
      }
      console.error('[chat] Unexpected error:', error);
      res.status(500).json({
        error: 'Something went wrong while reaching BinWise Assistant.',
      });
    }
  });

  // Smart Decision Tree AI explanation endpoint (strict 16kb limit)
  app.post('/api/decision-explain', express.json({ limit: '16kb' }), async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error:
          'Too many requests in a short time. Please pause briefly and try again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    const material = typeof body?.material === 'string' ? body.material.trim().slice(0, 80) : '';
    const cleanliness =
      typeof body?.cleanliness === 'string' ? body.cleanliness.trim().slice(0, 80) : '';
    const recommendedCategory =
      typeof body?.recommendedCategory === 'string'
        ? body.recommendedCategory.trim().slice(0, 100)
        : '';

    if (!material || !cleanliness || !recommendedCategory) {
      res.status(400).json({ error: 'Please complete the decision questions first.' });
      return;
    }

    const language: SupportedLanguage = body?.language === 'kn' ? 'kn' : 'en';

    try {
      const result = await explainDecisionTreeResult({
        material,
        cleanliness,
        isElectronic: Boolean(body?.isElectronic),
        hasChemicalsOrBattery: Boolean(body?.hasChemicalsOrBattery),
        isDamaged: Boolean(body?.isDamaged),
        recommendedCategory,
        language,
      });
      res.json(result);
    } catch (error) {
      if (error instanceof GeminiServiceError) {
        console.error(`[decision-explain] ${error.statusCode}: ${error.message}`);
        res.status(error.statusCode).json({ error: error.userMessage });
        return;
      }
      console.error('[decision-explain] Unexpected error:', error);
      res.status(500).json({
        error: 'Something went wrong while generating the AI explanation.',
      });
    }
  });

  // Catch-all for unknown /api/* routes so they return JSON instead of HTML
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(503).send('Application build not found.');
      }
    });
  }

  // Handle malformed or oversized JSON payloads cleanly
  app.use(
    (
      err: Error & { status?: number; type?: string },
      _req: express.Request,
      res: express.Response,
      next: express.NextFunction
    ) => {
      if (err?.type === 'entity.parse.failed') {
        res.status(400).json({ error: 'Invalid JSON request payload.' });
        return;
      }
      if (err?.type === 'entity.too.large') {
        res.status(413).json({
          error: 'Image file is too large. Please upload an image under 5 MB.',
        });
        return;
      }
      next(err);
    }
  );

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`BinWise server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start BinWise server:', err);
  process.exit(1);
});

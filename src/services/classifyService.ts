import type { WasteCategoryId } from '../data/wasteData';

export type WasteCategoryLabel =
  | 'Wet / Biodegradable Waste'
  | 'Dry Recyclable Waste'
  | 'Dry Non-Recyclable / Residual Waste'
  | 'E-Waste'
  | 'Hazardous / Special Waste';

export type ConfidenceLevel = 'High' | 'Medium' | 'Low';

export interface ClassificationResult {
  status: 'classified';
  itemName: string;
  mainCategory: WasteCategoryLabel;
  categoryId: WasteCategoryId;
  subcategory: string;
  isRecyclable: boolean;
  recyclabilitySummary: string;
  reason: string;
  needsSpecialHandling: boolean;
  specialHandlingNote?: string;
  disposalMethod: string;
  disposalSteps: string[];
  preparationInstructions: string[];
  environmentalImpact: string;
  environmentalFact: string;
  confidenceLevel: ConfidenceLevel;
  confidenceReason?: string;
  localRulesNote: string;
  commonMistake?: string;
}

export interface ClarificationResult {
  status: 'needs_clarification';
  itemName: string;
  clarificationQuestion: string;
  clarificationOptions: string[];
}

export type ClassifyResponse = ClassificationResult | ClarificationResult;

export interface ImageIdentifiedResult {
  status: 'identified';
  sceneSummary: string;
  items: ClassificationResult[];
  accuracyNote: string;
}

export interface ImageUnclearResult {
  status: 'unclear';
  reason: string;
  suggestions: string[];
}

export interface ImageConfirmationResult {
  status: 'needs_confirmation';
  sceneSummary: string;
  confirmationQuestion: string;
  possibleItems: string[];
}

export type ImageIdentifyResponse =
  | ImageIdentifiedResult
  | ImageUnclearResult
  | ImageConfirmationResult;

export class ClassifyClientError extends Error {
  status: number;

  constructor(message: string, status = 500) {
    super(message);
    this.name = 'ClassifyClientError';
    this.status = status;
  }
}

export async function classifyWasteWithAI(
  item: string,
  options?: { context?: string; signal?: AbortSignal }
): Promise<ClassifyResponse> {
  let response: Response;

  try {
    response = await fetch('/api/classify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        item: item.trim(),
        ...(options?.context ? { context: options.context.trim() } : {}),
      }),
      signal: options?.signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
    throw new ClassifyClientError(
      'Unable to reach the BinWise server right now. Please check your connection and try again.',
      0
    );
  }

  let data: unknown = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const serverMessage =
      data &&
      typeof data === 'object' &&
      'error' in data &&
      typeof (data as { error: unknown }).error === 'string'
        ? (data as { error: string }).error
        : 'Something went wrong while analyzing that item. Please try again.';
    throw new ClassifyClientError(serverMessage, response.status);
  }

  if (!data || typeof data !== 'object' || !('status' in data)) {
    throw new ClassifyClientError(
      'Received an unexpected response from the server. Please try again.',
      502
    );
  }

  return data as ClassifyResponse;
}

export async function identifyWasteImageWithAI(
  imageData: string,
  mimeType: string,
  options?: { userNote?: string; signal?: AbortSignal }
): Promise<ImageIdentifyResponse> {
  let response: Response;

  try {
    response = await fetch('/api/identify-image', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        imageData,
        mimeType,
        ...(options?.userNote ? { userNote: options.userNote.trim() } : {}),
      }),
      signal: options?.signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
    throw new ClassifyClientError(
      'Unable to reach the BinWise server right now. Please check your connection and try again.',
      0
    );
  }

  let data: unknown = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const serverMessage =
      data &&
      typeof data === 'object' &&
      'error' in data &&
      typeof (data as { error: unknown }).error === 'string'
        ? (data as { error: string }).error
        : 'Something went wrong while analyzing that image. Please try again.';
    throw new ClassifyClientError(serverMessage, response.status);
  }

  if (!data || typeof data !== 'object' || !('status' in data)) {
    throw new ClassifyClientError(
      'Received an unexpected response from the server. Please try again.',
      502
    );
  }

  return data as ImageIdentifyResponse;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface DecisionExplanationResult {
  explanation: string;
  followUpQuestion?: string;
  preparationTips: string[];
  alternatives: { title: string; benefit: string }[];
  localRuleNote: string;
}

export async function chatWithAssistantAI(
  messages: ChatMessage[],
  language: 'en' | 'kn',
  signal?: AbortSignal
): Promise<{ reply: string }> {
  let response: Response;
  try {
    response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages, language }),
      signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') throw err;
    throw new ClassifyClientError(
      'Unable to reach BinWise Assistant right now. Please check your connection.',
      0
    );
  }

  let data: unknown = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const serverMessage =
      data &&
      typeof data === 'object' &&
      'error' in data &&
      typeof (data as { error: unknown }).error === 'string'
        ? (data as { error: string }).error
        : 'BinWise Assistant could not reply right now. Please try again.';
    throw new ClassifyClientError(serverMessage, response.status);
  }

  if (
    !data ||
    typeof data !== 'object' ||
    typeof (data as { reply?: unknown }).reply !== 'string'
  ) {
    throw new ClassifyClientError(
      'Received an unexpected response from the assistant.',
      502
    );
  }

  return data as { reply: string };
}

export async function explainDecisionWithAI(
  payload: {
    material: string;
    cleanliness: string;
    isElectronic: boolean;
    hasChemicalsOrBattery: boolean;
    isDamaged: boolean;
    recommendedCategory: string;
    language: 'en' | 'kn';
  },
  signal?: AbortSignal
): Promise<DecisionExplanationResult> {
  let response: Response;
  try {
    response = await fetch('/api/decision-explain', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') throw err;
    throw new ClassifyClientError(
      'Unable to reach BinWise AI right now. Please check your connection.',
      0
    );
  }

  let data: unknown = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const serverMessage =
      data &&
      typeof data === 'object' &&
      'error' in data &&
      typeof (data as { error: unknown }).error === 'string'
        ? (data as { error: string }).error
        : 'Could not load the extra AI explanation right now.';
    throw new ClassifyClientError(serverMessage, response.status);
  }

  return data as DecisionExplanationResult;
}


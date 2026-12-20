import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Bot,
  Loader2,
  MessageSquare,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { usePreferences } from '../contexts/PreferencesContext';
import {
  chatWithAssistantAI,
  ClassifyClientError,
  type ChatMessage,
} from '../services/classifyService';

export function WasteAssistantDrawer() {
  const { language, t } = usePreferences();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
  }, [isOpen]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isThinking]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      abortRef.current?.abort();
    };
  }, [isOpen]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isThinking) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const nextHistory: ChatMessage[] = [...messages, { role: 'user', text: trimmed }];
    setMessages(nextHistory);
    setInput('');
    setError(null);
    setIsThinking(true);

    try {
      const response = await chatWithAssistantAI(
        nextHistory.slice(-16),
        language,
        controller.signal
      );
      if (controller.signal.aborted) return;
      setMessages((prev) => [...prev, { role: 'model', text: response.reply }]);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      const msg =
        err instanceof ClassifyClientError
          ? err.message
          : 'Could not reach BinWise Assistant right now. Please try again.';
      setError(msg);
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
        setIsThinking(false);
      }
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    abortRef.current?.abort();
    setMessages([]);
    setInput('');
    setError(null);
    setIsThinking(false);
    inputRef.current?.focus();
  };

  return (
    <>
      {/* Floating Assistant Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? t.a11y.closeAssistant : t.a11y.openAssistant}
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 h-14 px-5 rounded-full bg-[#1F6E4A] hover:bg-[#18573B] active:scale-[0.98] text-white font-semibold text-sm shadow-elevated transition-all focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#1F6E4A] focus-visible:ring-offset-2"
      >
        {isOpen ? (
          <X className="w-5 h-5" aria-hidden="true" />
        ) : (
          <>
            <MessageSquare className="w-5 h-5" aria-hidden="true" />
            <span className="hidden sm:inline">{t.assistant.title}</span>
          </>
        )}
      </button>

      {/* Conversational Chat Panel */}
      {isOpen && (
        <aside
          role="dialog"
          aria-modal="false"
          aria-label={t.assistant.title}
          className="animate-settle fixed bottom-22 right-4 left-4 sm:left-auto sm:right-5 z-50 sm:w-[400px] max-h-[min(620px,calc(100vh-110px))] bg-white border border-[#C9D5C6] rounded-3xl shadow-elevated flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#143B28] text-white px-5 py-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span
                className="w-9 h-9 rounded-xl bg-[#EAF5EE] text-[#143B28] flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <Bot className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <h2 className="text-sm font-bold leading-tight truncate">
                  {t.assistant.title}
                </h2>
                <p className="text-xs text-[#CBE0D3] truncate">
                  {t.assistant.subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  title={t.assistant.reset}
                  aria-label={t.assistant.reset}
                  className="w-8 h-8 rounded-lg hover:bg-white/15 flex items-center justify-center transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={t.a11y.closeAssistant}
                className="w-8 h-8 rounded-lg hover:bg-white/15 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Message Stream */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FAF8F2]">
            {/* Greeting bubble */}
            <div className="rounded-2xl rounded-tl-md bg-white border border-[#DDE3D8] p-3.5 text-sm text-[#162B20] leading-relaxed">
              {t.assistant.greeting}
            </div>

            {/* Quick starter prompts when conversation is empty */}
            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {t.assistant.quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="text-left px-3 py-2 rounded-xl bg-[#EDF3EC] hover:bg-[#DDE9DE] text-xs font-medium text-[#143B28] transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {/* Chat turns */}
            {messages.map((msg, idx) => (
              <div
                key={`chat-${idx}`}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[86%] rounded-2xl p-3.5 text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-[#1F6E4A] text-white rounded-tr-md'
                      : 'bg-white border border-[#DDE3D8] text-[#162B20] rounded-tl-md'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isThinking && (
              <div
                role="status"
                aria-live="polite"
                className="inline-flex items-center gap-2 rounded-2xl rounded-tl-md bg-white border border-[#DDE3D8] px-3.5 py-2.5 text-xs font-medium text-[#4F6357]"
              >
                <Loader2
                  className="w-4 h-4 animate-spin text-[#1F6E4A] motion-reduce:animate-none"
                  aria-hidden="true"
                />
                {t.assistant.thinking}
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="rounded-2xl bg-[#FCECE9] border border-[#E7BDB5] p-3 flex items-start gap-2.5 text-xs text-[#6F1F14]"
              >
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>

          {/* Input Bar */}
          <div className="bg-white border-t border-[#DDE3D8] p-3 space-y-2">
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.assistant.placeholder}
                maxLength={1000}
                aria-label={t.assistant.placeholder}
                className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-[#FAF8F2] border border-[#CDD7CA] focus:border-[#1F6E4A] focus:ring-3 focus:ring-[#1F6E4A]/10 text-sm text-[#162B20] placeholder:text-[#6E8075] focus:outline-none"
              />
              <button
                type="submit"
                disabled={isThinking || !input.trim()}
                aria-label={t.assistant.send}
                className="w-10 h-10 rounded-xl bg-[#1F6E4A] hover:bg-[#18573B] disabled:opacity-50 text-white flex items-center justify-center shrink-0 transition-colors"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
            <p className="text-[11px] text-[#617368] leading-snug px-1">
              {t.assistant.disclaimer}
            </p>
          </div>
        </aside>
      )}
    </>
  );
}

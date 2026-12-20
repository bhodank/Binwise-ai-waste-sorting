import { useState } from 'react';
import { CalendarCheck2, Check, Sparkles } from 'lucide-react';
import { usePreferences } from '../contexts/PreferencesContext';
import {
  DAILY_GREEN_ACTIONS,
  getLocalDateKey,
  getTodaysActionIndex,
} from '../data/learningContent';

const DAILY_ACTIONS_KEY = 'binwise_daily_actions_v1';

interface DailyActionLog {
  completedDates: string[]; // array of YYYY-MM-DD strings
}

function loadActionLog(): DailyActionLog {
  try {
    const raw = window.localStorage.getItem(DAILY_ACTIONS_KEY);
    if (!raw) return { completedDates: [] };
    const parsed = JSON.parse(raw) as { completedDates?: unknown };
    if (!Array.isArray(parsed.completedDates)) return { completedDates: [] };
    const valid = parsed.completedDates.filter(
      (d): d is string => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)
    );
    return { completedDates: [...new Set(valid)].slice(-365) };
  } catch {
    return { completedDates: [] };
  }
}

function saveActionLog(log: DailyActionLog): void {
  try {
    window.localStorage.setItem(DAILY_ACTIONS_KEY, JSON.stringify(log));
  } catch {
    // Ignore storage errors gracefully
  }
}

interface DailyGreenActionProps {
  onActionToggled?: (completedDates: string[]) => void;
}

export function DailyGreenAction({ onActionToggled }: DailyGreenActionProps) {
  const { language, t } = usePreferences();
  const [log, setLog] = useState<DailyActionLog>(() => loadActionLog());

  const todayKey = getLocalDateKey();
  const actionIndex = getTodaysActionIndex();
  const todayItem = DAILY_GREEN_ACTIONS[actionIndex];
  const copy = language === 'kn' ? todayItem.kn : todayItem.en;
  const isDoneToday = log.completedDates.includes(todayKey);

  const handleToggle = () => {
    const nextDates = isDoneToday
      ? log.completedDates.filter((d) => d !== todayKey)
      : [...log.completedDates, todayKey];
    const nextLog = { completedDates: nextDates };
    setLog(nextLog);
    saveActionLog(nextLog);
    onActionToggled?.(nextDates);
  };

  return (
    <section
      id="daily-green-action"
      aria-labelledby="daily-action-heading"
      className="max-w-6xl mx-auto px-5 sm:px-8 scroll-mt-24"
    >
      <div className="bg-[#143B28] text-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-elevated grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-3">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#CBE0D3]">
            <span className="inline-flex items-center gap-1.5">
              <CalendarCheck2 className="w-4 h-4 text-[#9FD5B2]" aria-hidden="true" />
              {t.dailyAction.eyebrow}
            </span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>{copy.category}</span>
          </div>

          <h2
            id="daily-action-heading"
            className="font-display text-2xl sm:text-[1.9rem] font-bold tracking-tight"
          >
            {t.dailyAction.heading}: {copy.title}
          </h2>

          <p className="text-sm sm:text-[15px] text-[#CBE0D3] leading-relaxed max-w-2xl">
            {copy.detail}
          </p>
        </div>

        <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-4">
          <button
            type="button"
            onClick={handleToggle}
            aria-pressed={isDoneToday}
            className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#143B28] ${
              isDoneToday
                ? 'bg-[#EAF5EE] text-[#143B28]'
                : 'bg-white text-[#143B28] hover:bg-[#EAF5EE]'
            }`}
          >
            {isDoneToday ? (
              <>
                <Check className="w-4 h-4 text-[#1F6E4A]" strokeWidth={2.5} aria-hidden="true" />
                {t.dailyAction.completed}
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-[#1F6E4A]" aria-hidden="true" />
                {t.dailyAction.markDone}
              </>
            )}
          </button>

          <p className="text-xs text-[#B5CEC0] font-mono tabular-nums">
            {t.dailyAction.totalCompleted}: {log.completedDates.length}
          </p>
        </div>
      </div>
    </section>
  );
}

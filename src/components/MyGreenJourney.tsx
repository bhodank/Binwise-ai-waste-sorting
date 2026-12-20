import {
  Activity,
  Award,
  BarChart3,
  Clock,
  Info,
  Layers,
  TrendingUp,
} from 'lucide-react';
import { usePreferences } from '../contexts/PreferencesContext';
import { WASTE_CATEGORIES, type WasteCategoryId } from '../data/wasteData';
import type { SearchHistoryEntry } from '../services/storageService';
import { formatSavedDate } from '../services/storageService';
import { getCategoryStyles } from './CategoryMeta';

export interface JourneyMetrics {
  totalClassified: number;
  categoryCounts: Record<WasteCategoryId, number>;
  activeDates: string[]; // YYYY-MM-DD strings when user classified or completed daily actions
}

interface MyGreenJourneyProps {
  metrics: JourneyMetrics;
  recentHistory: SearchHistoryEntry[];
  onRepeatSearch: (itemName: string) => void;
  dailyCompletedCount: number;
}

const WEEK_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;

function getLastSevenDayKeys(): { key: string; label: string }[] {
  const result: { key: string; label: string }[] = [];
  const today = new Date();
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const label = WEEK_LABELS[(d.getDay() + 6) % 7];
    result.push({ key, label });
  }
  return result;
}

export function MyGreenJourney({
  metrics,
  recentHistory,
  onRepeatSearch,
  dailyCompletedCount,
}: MyGreenJourneyProps) {
  const { t } = usePreferences();

  const exploredCount = WASTE_CATEGORIES.filter(
    (c) => (metrics.categoryCounts[c.id] ?? 0) > 0
  ).length;

  const totalByCategory = Object.values(metrics.categoryCounts).reduce(
    (sum, v) => sum + v,
    0
  );
  const maxCategoryCount = Math.max(1, ...Object.values(metrics.categoryCounts));

  let topCategoryId: WasteCategoryId | null = null;
  let topCount = 0;
  for (const cat of WASTE_CATEGORIES) {
    const count = metrics.categoryCounts[cat.id] ?? 0;
    if (count > topCount) {
      topCount = count;
      topCategoryId = cat.id;
    }
  }

  // Learning progress blends categories explored (50%), classifications (30%, up to 10 items), daily actions (20%, up to 5)
  const learningProgress = Math.min(
    100,
    Math.round(
      (exploredCount / 5) * 50 +
        (Math.min(metrics.totalClassified, 10) / 10) * 30 +
        (Math.min(dailyCompletedCount, 5) / 5) * 20
    )
  );

  const lastSevenDays = getLastSevenDayKeys();
  const activeSet = new Set(metrics.activeDates);

  return (
    <section
      id="my-green-journey"
      aria-labelledby="journey-heading"
      className="max-w-6xl mx-auto px-5 sm:px-8 scroll-mt-24 space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-semibold text-[#1F6E4A] inline-flex items-center gap-2">
            <Activity className="w-4 h-4" aria-hidden="true" />
            {t.journey.eyebrow}
          </p>
          <h2
            id="journey-heading"
            className="font-display text-2xl sm:text-[2.1rem] font-bold tracking-tight text-[#162B20]"
          >
            {t.journey.heading}
          </h2>
          <p className="text-sm sm:text-[15px] text-[#4F6357] leading-relaxed">
            {t.journey.description}
          </p>
        </div>
      </div>

      {/* Key Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-[#DDE3D8] shadow-soft p-5 space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F6357]">
            <BarChart3 className="w-4 h-4 text-[#1F6E4A]" aria-hidden="true" />
            {t.journey.totalClassified}
          </span>
          <p className="font-display text-3xl font-bold text-[#162B20] tabular-nums">
            {metrics.totalClassified}
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#DDE3D8] shadow-soft p-5 space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F6357]">
            <Layers className="w-4 h-4 text-[#1F6E4A]" aria-hidden="true" />
            {t.journey.categoriesExplored}
          </span>
          <p className="font-display text-3xl font-bold text-[#162B20] tabular-nums">
            {exploredCount} <span className="text-lg text-[#617368]">/ 5</span>
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#DDE3D8] shadow-soft p-5 space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F6357]">
            <TrendingUp className="w-4 h-4 text-[#1F6E4A]" aria-hidden="true" />
            {t.journey.topCategory}
          </span>
          <p className="text-base font-bold text-[#162B20] leading-snug truncate">
            {topCategoryId ? t.categories.names[topCategoryId] : '—'}
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#DDE3D8] shadow-soft p-5 space-y-2.5">
          <span className="inline-flex items-center justify-between w-full text-xs font-semibold text-[#4F6357]">
            <span className="inline-flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#1F6E4A]" aria-hidden="true" />
              {t.journey.learningProgress}
            </span>
            <span className="font-mono tabular-nums text-[#1F6E4A]">
              {learningProgress}%
            </span>
          </span>
          <div className="h-2.5 rounded-full bg-[#ECEFE8] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#1F6E4A] transition-all duration-300"
              style={{ width: `${learningProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Charts & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Category Distribution Horizontal Chart */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-[#DDE3D8] shadow-soft p-6 space-y-5">
          <h3 className="text-base font-bold text-[#162B20]">
            {t.journey.categoryChartTitle}
          </h3>

          <div className="space-y-4">
            {WASTE_CATEGORIES.map((cat) => {
              const count = metrics.categoryCounts[cat.id] ?? 0;
              const widthPct = totalByCategory > 0 ? Math.round((count / maxCategoryCount) * 100) : 0;
              const s = getCategoryStyles(cat.id);
              const Icon = s.icon;
              return (
                <div key={cat.id} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-2 font-medium text-[#162B20] truncate">
                      <Icon className={`w-3.5 h-3.5 shrink-0 ${s.text}`} aria-hidden="true" />
                      <span className="truncate">{t.categories.names[cat.id]}</span>
                    </span>
                    <span className="font-mono tabular-nums text-[#4F6357] shrink-0">
                      {count}
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-[#F2F0E6] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        cat.id === 'wet'
                          ? 'bg-[#237A4B]'
                          : cat.id === 'dry-recyclable'
                            ? 'bg-[#1D6B82]'
                            : cat.id === 'dry-residual'
                              ? 'bg-[#5A635E]'
                              : cat.id === 'e-waste'
                                ? 'bg-[#B36B18]'
                                : 'bg-[#9B3322]'
                      }`}
                      style={{ width: `${count > 0 ? Math.max(widthPct, 6) : 0}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Weekly Activity + Recent Classified */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="bg-[#EDF3EC] rounded-3xl border border-[#D4E2D3] p-6 space-y-4">
            <h3 className="text-base font-bold text-[#162B20]">
              {t.journey.weeklyActivityTitle}
            </h3>
            <div className="grid grid-cols-7 gap-2 text-center">
              {lastSevenDays.map((day) => {
                const isActive = activeSet.has(day.key);
                return (
                  <div key={day.key} className="space-y-1.5">
                    <div
                      className={`h-10 rounded-xl flex items-center justify-center border transition-colors ${
                        isActive
                          ? 'bg-[#1F6E4A] border-[#1F6E4A] text-white'
                          : 'bg-white border-[#D4E2D3] text-[#94A39B]'
                      }`}
                      aria-label={`${day.label}: ${isActive ? 'active' : 'no activity'}`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isActive ? 'bg-white' : 'bg-[#DDE3D8]'
                        }`}
                      />
                    </div>
                    <span className="text-[11px] font-mono text-[#4F6357] block">
                      {day.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-[#DDE3D8] shadow-soft p-6 space-y-3 flex-1">
            <h3 className="text-base font-bold text-[#162B20]">
              {t.journey.recentItemsTitle}
            </h3>
            {recentHistory.length > 0 ? (
              <ul className="divide-y divide-[#EAECE4]">
                {recentHistory.slice(0, 4).map((entry) => (
                  <li key={entry.id} className="py-2.5 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => onRepeatSearch(entry.itemName)}
                      className="w-full flex items-center justify-between gap-3 text-left hover:text-[#1F6E4A] transition-colors"
                    >
                      <span className="text-sm font-medium truncate">
                        {entry.itemName}
                      </span>
                      <span className="text-[11px] font-mono tabular-nums text-[#617368] inline-flex items-center gap-1 shrink-0">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        {formatSavedDate(entry.searchedAt)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[#4F6357] leading-relaxed">
                {t.journey.emptyRecent}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Honest Disclaimer */}
      <p className="text-xs text-[#617368] flex items-start gap-2 leading-relaxed">
        <Info className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#1F6E4A]" aria-hidden="true" />
        <span>{t.journey.honestNote}</span>
      </p>
    </section>
  );
}

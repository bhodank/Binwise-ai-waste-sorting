import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  Info,
  Leaf,
  Lightbulb,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  CAMPUS_AREA_SECTIONS,
  CAMPUS_AWARENESS_CHECKLIST,
  GREEN_CAMPUS_TIPS,
} from '../data/campusData';
import {
  CAMPUS_QUIZ_ITEMS,
  WASTE_CATEGORIES,
  WASTE_ITEMS,
  type WasteCategoryId,
  type WasteItem,
} from '../data/wasteData';
import { getCategoryStyles } from './CategoryMeta';

const BEST_SCORE_STORAGE_KEY = 'binwise_campus_quiz_best';
const CHECKLIST_STORAGE_KEY = 'binwise_campus_checklist_v1';

const VALID_CHECKLIST_IDS = new Set(CAMPUS_AWARENESS_CHECKLIST.map((item) => item.id));

function loadCheckedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (id): id is string => typeof id === 'string' && VALID_CHECKLIST_IDS.has(id)
    );
  } catch {
    return [];
  }
}

function saveCheckedIds(ids: string[]): void {
  try {
    const safe = ids.filter((id) => VALID_CHECKLIST_IDS.has(id));
    window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(safe));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

interface CampusModeViewProps {
  onOpenCategory: (category: WasteCategoryId) => void;
}

export function CampusModeView({ onOpenCategory }: CampusModeViewProps) {
  const [selectedAreaId, setSelectedAreaId] = useState(CAMPUS_AREA_SECTIONS[0].id);

  // Campus Waste Awareness Checklist (persisted locally)
  const [checkedIds, setCheckedIds] = useState<string[]>(() => loadCheckedIds());

  // Interactive Campus Quick-Sort Practice state (preserved from existing app)
  const quizItems = CAMPUS_QUIZ_ITEMS.map((id) =>
    WASTE_ITEMS.find((item) => item.id === id)
  ).filter((item): item is WasteItem => Boolean(item));

  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<WasteCategoryId | null>(null);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      const saved = window.localStorage.getItem(BEST_SCORE_STORAGE_KEY);
      return saved ? Number(saved) || 0 : 0;
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    if (quizComplete && score > bestScore) {
      setBestScore(score);
      try {
        window.localStorage.setItem(BEST_SCORE_STORAGE_KEY, String(score));
      } catch {
        // Ignore storage errors in restricted environments
      }
    }
  }, [quizComplete, score, bestScore]);

  const activeArea =
    CAMPUS_AREA_SECTIONS.find((area) => area.id === selectedAreaId) ??
    CAMPUS_AREA_SECTIONS[0];
  const ActiveAreaIcon = activeArea.icon;

  const currentQuizItem = quizItems[quizIndex];

  const handleToggleChecklistItem = (id: string) => {
    setCheckedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      saveCheckedIds(next);
      return next;
    });
  };

  const handleResetChecklist = () => {
    setCheckedIds([]);
    saveCheckedIds([]);
  };

  const checklistProgressPct = Math.round(
    (checkedIds.length / CAMPUS_AWARENESS_CHECKLIST.length) * 100
  );

  const handleAnswer = (guess: WasteCategoryId) => {
    if (selectedAnswer !== null || !currentQuizItem) return;
    setSelectedAnswer(guess);
    if (guess === currentQuizItem.category) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (quizIndex + 1 >= quizItems.length) {
      setQuizComplete(true);
    } else {
      setQuizIndex((prev) => prev + 1);
      setSelectedAnswer(null);
    }
  };

  const handleRestartQuiz = () => {
    setQuizIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setQuizComplete(false);
  };

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 space-y-16">
      {/* Header & Quick Section Links */}
      <header className="space-y-6">
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F6E4A]">
            <GraduationCap className="w-4 h-4" aria-hidden="true" />
            Campus Mode
          </div>
          <h1 className="font-display text-3xl sm:text-[2.65rem] font-bold tracking-tight text-[#162B20] leading-[1.1]">
            Practise Smart Waste Sorting Across College
          </h1>
          <p className="text-[15px] sm:text-base text-[#4F6357] leading-relaxed">
            A student-friendly guide covering classrooms, canteens, computer labs,
            libraries, and campus events—plus practical tips, a personal awareness
            checklist, and a quick sorting challenge.
          </p>
        </div>

        {/* Important Facility Disclaimer */}
        <div className="rounded-2xl bg-[#EDF3EC] border border-[#D4E2D3] p-4 sm:p-5 flex items-start gap-3 max-w-3xl">
          <Info className="w-5 h-5 text-[#1F6E4A] mt-0.5 shrink-0" aria-hidden="true" />
          <p className="text-sm text-[#2D4437] leading-relaxed">
            <strong className="font-semibold text-[#162B20]">
              Campus facilities differ:
            </strong>{' '}
            Not every college has dedicated compost, e-waste, or separate recycling
            bins in every building. Treat these guides as general best practices and
            always follow your campus signage and local collection rules.
          </p>
        </div>

        {/* Quick Jump Links */}
        <div className="flex flex-wrap gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => scrollToSection('campus-areas')}
            className="px-4 py-2 rounded-xl bg-white border border-[#DDE3D8] hover:border-[#1F6E4A] text-sm font-medium text-[#162B20] transition-colors"
          >
            5 Campus Areas
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('green-campus-tips')}
            className="px-4 py-2 rounded-xl bg-white border border-[#DDE3D8] hover:border-[#1F6E4A] text-sm font-medium text-[#162B20] transition-colors"
          >
            Green Campus Tips ({GREEN_CAMPUS_TIPS.length})
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('campus-checklist')}
            className="px-4 py-2 rounded-xl bg-white border border-[#DDE3D8] hover:border-[#1F6E4A] text-sm font-medium text-[#162B20] transition-colors"
          >
            Awareness Checklist ({checkedIds.length}/{CAMPUS_AWARENESS_CHECKLIST.length})
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('quick-sort-challenge')}
            className="px-4 py-2 rounded-xl bg-white border border-[#DDE3D8] hover:border-[#1F6E4A] text-sm font-medium text-[#162B20] transition-colors"
          >
            Quick-Sort Quiz
          </button>
        </div>
      </header>

      {/* 5 Dedicated Campus Area Sections */}
      <section
        id="campus-areas"
        className="space-y-6 scroll-mt-24"
        aria-labelledby="campus-areas-heading"
      >
        <div className="space-y-1.5">
          <p className="text-sm font-semibold text-[#1F6E4A]">By Campus Location</p>
          <h2
            id="campus-areas-heading"
            className="text-2xl sm:text-[2rem] font-bold tracking-tight text-[#162B20]"
          >
            Where Campus Waste Comes From
          </h2>
          <p className="text-sm text-[#4F6357]">
            Choose a campus space to explore its common waste types, general
            categories, sorting tips, and mistakes to avoid.
          </p>
        </div>

        {/* 5 Area Tabs */}
        <div
          className="flex flex-wrap gap-2.5"
          role="tablist"
          aria-label="Campus waste areas"
        >
          {CAMPUS_AREA_SECTIONS.map((area) => {
            const isActive = area.id === selectedAreaId;
            const AreaIcon = area.icon;
            return (
              <button
                key={area.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedAreaId(area.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A] ${
                  isActive
                    ? 'bg-[#1F6E4A] text-white border-[#1F6E4A] font-semibold'
                    : 'bg-white text-[#3F5347] border-[#DDE3D8] hover:border-[#1F6E4A]/50 hover:text-[#162B20]'
                }`}
              >
                <AreaIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                {area.title}
              </button>
            );
          })}
        </div>

        {/* Selected Campus Area Detail Card */}
        <article
          key={activeArea.id}
          className="animate-settle bg-white rounded-3xl border border-[#DDE3D8] p-6 sm:p-8 lg:p-10 space-y-8"
        >
          {/* Area Header */}
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-[#EAECE4]">
            <div className="flex items-start gap-4 max-w-2xl">
              <span
                className="w-12 h-12 rounded-2xl bg-[#EAF5EE] text-[#1F6E4A] flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <ActiveAreaIcon className="w-6 h-6" />
              </span>
              <div className="space-y-1.5">
                <h3 className="text-2xl sm:text-[1.85rem] font-bold tracking-tight text-[#162B20]">
                  {activeArea.title}
                </h3>
                <p className="text-sm font-medium text-[#1F6E4A]">
                  {activeArea.subtitle}
                </p>
                <p className="text-sm sm:text-[15px] text-[#3F5347] leading-relaxed pt-1">
                  {activeArea.overview}
                </p>
              </div>
            </div>

            <div className="space-y-2 shrink-0 lg:max-w-xs">
              <p className="text-xs font-semibold text-[#4F6357]">
                General waste categories here
              </p>
              <div className="flex flex-wrap gap-2">
                {activeArea.generalCategories.map((catId) => {
                  const s = getCategoryStyles(catId);
                  const CatIcon = s.icon;
                  return (
                    <button
                      key={catId}
                      type="button"
                      onClick={() => onOpenCategory(catId)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-opacity hover:opacity-85 ${s.surface} ${s.text}`}
                    >
                      <CatIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {s.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Common Waste Types & General Categories */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-[#162B20]">
              Common waste types in the {activeArea.title}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeArea.wasteTypes.map((wt) => {
                const s = getCategoryStyles(wt.categoryId);
                const WtIcon = s.icon;
                return (
                  <div
                    key={wt.name}
                    className="rounded-2xl bg-[#FAF8F2] border border-[#E4E8DF] p-4 sm:p-5 flex items-start gap-3.5"
                  >
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${s.surface} ${s.text}`}
                      aria-hidden="true"
                    >
                      <WtIcon className="w-5 h-5" />
                    </span>
                    <div className="space-y-1 min-w-0">
                      <h5 className="text-[15px] font-semibold text-[#162B20]">
                        {wt.name}
                      </h5>
                      <p className={`text-xs font-semibold ${s.text}`}>
                        {wt.categoryNote}
                      </p>
                      <p className="text-sm text-[#4F6357] leading-relaxed">
                        {wt.explanation}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Practical Tips & Common Mistakes */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
            <div className="rounded-2xl bg-[#EDF3EC] border border-[#D4E2D3] p-5 sm:p-6 space-y-3.5">
              <h4 className="text-base font-semibold text-[#162B20] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#1F6E4A] shrink-0" aria-hidden="true" />
                Practical segregation tips
              </h4>
              <ul className="space-y-2.5 text-sm text-[#2D4437] leading-relaxed">
                {activeArea.segregationTips.map((tip, index) => (
                  <li key={`tip-${index}`} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1F6E4A] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#FCECE9]/70 border border-[#E7BDB5] p-5 sm:p-6 space-y-3.5">
              <h4 className="text-base font-semibold text-[#6F1F14] flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-[#9B3322] shrink-0" aria-hidden="true" />
                Common mistakes students make
              </h4>
              <ul className="space-y-2.5 text-sm text-[#4A1B14] leading-relaxed">
                {activeArea.commonMistakes.map((mistake, index) => (
                  <li key={`mistake-${index}`} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#9B3322] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{mistake}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Local Facility Note */}
          <p className="text-xs text-[#4F6357] pt-3 border-t border-[#EAECE4] flex items-start gap-2 leading-relaxed">
            <Info className="w-4 h-4 text-[#1F6E4A] mt-0.5 shrink-0" aria-hidden="true" />
            <span>{activeArea.facilityNote}</span>
          </p>
        </article>
      </section>

      {/* Green Campus Tips (12 practical tips) */}
      <section
        id="green-campus-tips"
        className="space-y-6 scroll-mt-24"
        aria-labelledby="green-tips-heading"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-sm font-semibold text-[#1F6E4A] inline-flex items-center gap-2">
              <Lightbulb className="w-4 h-4" aria-hidden="true" />
              Everyday Habits
            </p>
            <h2
              id="green-tips-heading"
              className="text-2xl sm:text-[2rem] font-bold tracking-tight text-[#162B20]"
            >
              Green Campus Tips
            </h2>
            <p className="text-sm text-[#4F6357]">
              Twelve simple actions students and campus clubs can practise immediately
              to cut waste and keep recycling streams clean.
            </p>
          </div>
          <span className="text-xs font-mono tabular-nums text-[#617368]">
            {GREEN_CAMPUS_TIPS.length} practical tips
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GREEN_CAMPUS_TIPS.map((tip, index) => (
            <article
              key={tip.id}
              className="bg-white rounded-2xl border border-[#DDE3D8] p-5 flex flex-col gap-2.5"
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-mono tabular-nums font-semibold text-[#1F6E4A]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-[#617368] font-medium">{tip.area}</span>
              </div>
              <h3 className="text-[15px] font-semibold text-[#162B20]">
                {tip.title}
              </h3>
              <p className="text-sm text-[#4F6357] leading-relaxed">
                {tip.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Campus Waste Awareness Checklist */}
      <section
        id="campus-checklist"
        className="scroll-mt-24 bg-white rounded-3xl border border-[#DDE3D8] p-6 sm:p-8 lg:p-10 space-y-6"
        aria-labelledby="checklist-heading"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#EAECE4]">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-sm font-semibold text-[#1F6E4A] inline-flex items-center gap-2">
              <ClipboardList className="w-4 h-4" aria-hidden="true" />
              Self-Check
            </p>
            <h2
              id="checklist-heading"
              className="text-2xl sm:text-[1.9rem] font-bold tracking-tight text-[#162B20]"
            >
              Campus Waste Awareness Checklist
            </h2>
            <p className="text-sm text-[#4F6357]">
              Tick off the habits you already follow on campus. Your progress stays
              saved privately in this browser.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2 shrink-0 min-w-[200px]">
            <div className="flex items-center gap-3 text-sm">
              <span className="font-mono tabular-nums font-semibold text-[#162B20]">
                {checkedIds.length} / {CAMPUS_AWARENESS_CHECKLIST.length}
              </span>
              <span className="text-[#4F6357] font-mono tabular-nums text-xs">
                ({checklistProgressPct}%)
              </span>
            </div>
            <div
              className="w-full md:w-48 h-2 rounded-full bg-[#ECEFE8] overflow-hidden"
              aria-hidden="true"
            >
              <div
                className="h-full rounded-full bg-[#1F6E4A] transition-all duration-300"
                style={{ width: `${checklistProgressPct}%` }}
              />
            </div>
          </div>
        </div>

        <ul className="divide-y divide-[#EAECE4]">
          {CAMPUS_AWARENESS_CHECKLIST.map((item) => {
            const isChecked = checkedIds.includes(item.id);
            return (
              <li key={item.id} className="py-3.5 first:pt-0 last:pb-0">
                <label className="flex items-start gap-3.5 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleToggleChecklistItem(item.id)}
                    className="sr-only"
                  />
                  <span
                    className={`mt-0.5 w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                      isChecked
                        ? 'bg-[#1F6E4A] border-[#1F6E4A] text-white'
                        : 'bg-[#FAF8F2] border-[#BFCBBC] group-hover:border-[#1F6E4A]'
                    }`}
                    aria-hidden="true"
                  >
                    {isChecked && <Check className="w-4 h-4" strokeWidth={2.5} />}
                  </span>
                  <div className="space-y-0.5">
                    <span
                      className={`text-[15px] font-medium leading-snug block transition-colors ${
                        isChecked
                          ? 'text-[#1F6E4A] line-through decoration-[#1F6E4A]/50'
                          : 'text-[#162B20]'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="text-xs text-[#617368] block">
                      {item.detail}
                    </span>
                  </div>
                </label>
              </li>
            );
          })}
        </ul>

        <div className="pt-4 border-t border-[#EAECE4] flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-[#2D4437] inline-flex items-center gap-2">
            {checkedIds.length === CAMPUS_AWARENESS_CHECKLIST.length ? (
              <>
                <Sparkles className="w-4 h-4 text-[#1F6E4A]" aria-hidden="true" />
                Great job! You&apos;re practising every campus waste habit on this list.
              </>
            ) : (
              <>
                <Leaf className="w-4 h-4 text-[#1F6E4A]" aria-hidden="true" />
                Start with one or two new habits this week—consistency beats perfection.
              </>
            )}
          </p>

          {checkedIds.length > 0 && (
            <button
              type="button"
              onClick={handleResetChecklist}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#CDD7CA] hover:border-[#1F6E4A] text-sm font-medium text-[#162B20] transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Reset Checklist
            </button>
          )}
        </div>
      </section>

      {/* Interactive Quick-Sort Practice (preserved) */}
      <section
        id="quick-sort-challenge"
        className="scroll-mt-24 bg-[#EDF3EC] rounded-3xl border border-[#D4E2D3] p-6 sm:p-10 space-y-6"
        aria-labelledby="quick-sort-heading"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-sm font-semibold text-[#1F6E4A]">Interactive Practice</p>
            <h2
              id="quick-sort-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#162B20]"
            >
              Quick-Sort Challenge
            </h2>
          </div>

          <div className="flex items-center gap-5 text-sm text-[#3F5347]">
            <span>
              Score:{' '}
              <strong className="font-mono tabular-nums text-[#162B20]">
                {score}/{quizItems.length}
              </strong>
            </span>
            <span aria-hidden="true" className="text-[#94A39B]">·</span>
            <span>
              Best:{' '}
              <strong className="font-mono tabular-nums text-[#162B20]">
                {bestScore}/{quizItems.length}
              </strong>
            </span>
          </div>
        </div>

        {quizComplete ? (
          <div className="bg-white rounded-2xl border border-[#DDE3D8] p-8 text-center space-y-4 animate-settle">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#EAF5EE] text-[#1F6E4A] flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-bold text-[#162B20]">
              You sorted {score} out of {quizItems.length} items right
            </h3>
            <p className="text-sm sm:text-[15px] text-[#4F6357] max-w-md mx-auto leading-relaxed">
              {score === quizItems.length
                ? 'Perfect run. You can spot organic scraps, clean recyclables, and campus e-waste without hesitation.'
                : score >= 7
                  ? 'Strong campus sorting instincts. Review the tricky items like greasy pizza boxes or USB cables and try again.'
                  : 'Good practice! A few items like cords, batteries, and soiled food boxes catch almost everyone at first.'}
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleRestartQuiz}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1F6E4A] hover:bg-[#18573B] text-white text-sm font-semibold transition-colors"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Play Again
              </button>
              <button
                type="button"
                onClick={() => onOpenCategory('hazardous')}
                className="px-5 py-2.5 rounded-xl bg-white border border-[#CDD7CA] hover:border-[#1F6E4A] text-sm font-semibold text-[#162B20] transition-colors"
              >
                Review Hazardous Waste
              </button>
            </div>
          </div>
        ) : currentQuizItem ? (
          <div className="bg-white rounded-2xl border border-[#DDE3D8] p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#4F6357]">
              <span>
                Item{' '}
                <span className="font-mono tabular-nums text-[#162B20]">
                  {quizIndex + 1}
                </span>{' '}
                of{' '}
                <span className="font-mono tabular-nums text-[#162B20]">
                  {quizItems.length}
                </span>
              </span>
              <div className="w-36 h-1.5 rounded-full bg-[#EAECE4] overflow-hidden">
                <div
                  className="h-full bg-[#1F6E4A] transition-all duration-200"
                  style={{ width: `${((quizIndex + 1) / quizItems.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="space-y-1">
              <p className="text-sm text-[#4F6357]">Where does this belong?</p>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#162B20]">
                {currentQuizItem.name}
              </h3>
            </div>

            {/* Five Bin Choice Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {WASTE_CATEGORIES.map((category) => {
                const styles = getCategoryStyles(category.id);
                const Icon = styles.icon;
                const isChosen = selectedAnswer === category.id;
                const isCorrect = category.id === currentQuizItem.category;

                let stateClass =
                  'bg-[#FAF8F2] border-[#DDE3D8] hover:border-[#1F6E4A] text-[#162B20]';

                if (selectedAnswer !== null) {
                  if (isCorrect) {
                    stateClass = `${styles.surface} ${styles.border} ${styles.text} ring-2 ring-[#1F6E4A]/30`;
                  } else if (isChosen && !isCorrect) {
                    stateClass = 'bg-[#FCECE9] border-[#E7BDB5] text-[#8E2A1B]';
                  } else {
                    stateClass = 'bg-[#FAF8F2] border-[#E8ECE5] text-[#7D8C83] opacity-70';
                  }
                }

                return (
                  <button
                    key={category.id}
                    type="button"
                    disabled={selectedAnswer !== null}
                    onClick={() => handleAnswer(category.id)}
                    className={`min-h-[76px] p-4 rounded-2xl border text-left flex items-center gap-3 transition-all disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A] ${stateClass}`}
                  >
                    <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold leading-snug">{category.shortTitle}</p>
                      <p className="text-xs opacity-80">{category.binColorName}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Instant Feedback */}
            {selectedAnswer !== null && (
              <div className="animate-settle pt-4 border-t border-[#EAECE4] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  {selectedAnswer === currentQuizItem.category ? (
                    <CheckCircle2
                      className="w-5 h-5 text-[#1F6E4A] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle
                      className="w-5 h-5 text-[#9B3322] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-[#162B20]">
                      {selectedAnswer === currentQuizItem.category
                        ? `Correct — ${getCategoryStyles(currentQuizItem.category).label}`
                        : `Not quite — it belongs in ${getCategoryStyles(currentQuizItem.category).label}`}
                    </p>
                    <p className="text-sm text-[#4F6357] leading-relaxed">
                      {currentQuizItem.shortVerdict}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#1F6E4A] hover:bg-[#18573B] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
                >
                  {quizIndex + 1 >= quizItems.length ? 'See Final Score' : 'Next Item'}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        ) : null}
      </section>
    </div>
  );
}

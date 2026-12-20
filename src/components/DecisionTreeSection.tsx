import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  GitBranch,
  Info,
  Leaf,
  Loader2,
  RotateCcw,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { usePreferences } from '../contexts/PreferencesContext';
import type { WasteCategoryId } from '../data/wasteData';
import {
  ClassifyClientError,
  explainDecisionWithAI,
  type DecisionExplanationResult,
} from '../services/classifyService';
import { getCategoryStyles } from './CategoryMeta';

interface DecisionAnswers {
  material: string;
  cleanliness: string;
  isElectronic: boolean | null;
  hasChemicalsOrBattery: boolean | null;
  isDamaged: boolean | null;
}

const MATERIAL_OPTIONS = [
  'Food / Plant / Organic',
  'Paper / Cardboard',
  'Plastic',
  'Metal',
  'Glass',
  'Mixed / Unsure',
];

const CLEANLINESS_OPTIONS = [
  'Clean & dry',
  'Food residue / greasy / wet',
  'Contains liquid / damp',
  'Unsure',
];

function computeRecommendation(answers: DecisionAnswers): {
  categoryId: WasteCategoryId;
  reason: string;
  warning?: string;
} {
  if (answers.hasChemicalsOrBattery) {
    return {
      categoryId: 'hazardous',
      reason:
        'Items containing batteries, paint residue, fluorescent mercury, or chemicals require specialized hazardous handling.',
      warning:
        'Never place batteries, chemical containers, or hazardous items in ordinary recycling or household trash bins.',
    };
  }

  if (answers.isElectronic) {
    return {
      categoryId: 'e-waste',
      reason:
        'Electronic devices, accessories, and cables hold recoverable metals and circuit components best processed through e-waste drop-offs.',
      warning: answers.isDamaged
        ? 'Damaged electronics may expose sharp parts or internal batteries—handle carefully and keep separate.'
        : undefined,
    };
  }

  if (answers.material === 'Food / Plant / Organic') {
    return {
      categoryId: 'wet',
      reason:
        'Organic food and plant scraps decompose naturally and belong in Wet / Biodegradable Waste where composting is available.',
    };
  }

  if (answers.material === 'Glass' && answers.isDamaged) {
    return {
      categoryId: 'dry-residual',
      reason:
        'Broken glass poses safety risks to sorting workers and is commonly excluded from standard curbside recycling.',
      warning:
        'Wrap broken shards safely in sturdy paper or cardboard and label clearly before disposal.',
    };
  }

  if (
    answers.cleanliness === 'Food residue / greasy / wet' ||
    answers.cleanliness === 'Contains liquid / damp' ||
    answers.material === 'Mixed / Unsure'
  ) {
    return {
      categoryId: 'dry-residual',
      reason:
        'Contaminated, greasy, wet, or mixed-material items can spoil clean recycling loads unless rinsed and verified locally.',
    };
  }

  if (
    ['Paper / Cardboard', 'Plastic', 'Metal', 'Glass'].includes(answers.material) &&
    answers.cleanliness === 'Clean & dry'
  ) {
    return {
      categoryId: 'dry-recyclable',
      reason:
        'Clean, dry single-material paper, metal, glass, and rigid plastics are generally suited for Dry Recyclable Waste—subject to local acceptance.',
    };
  }

  return {
    categoryId: 'dry-residual',
    reason:
      'Because material or cleanliness details are uncertain, start conservatively outside clean recycling and verify with AI or local signage.',
  };
}

interface DecisionTreeSectionProps {
  onOpenCategory: (category: WasteCategoryId) => void;
  onRecordExplored?: (categoryId: WasteCategoryId) => void;
}

export function DecisionTreeSection({
  onOpenCategory,
  onRecordExplored,
}: DecisionTreeSectionProps) {
  const { language, t } = usePreferences();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<DecisionAnswers>({
    material: '',
    cleanliness: '',
    isElectronic: null,
    hasChemicalsOrBattery: null,
    isDamaged: null,
  });
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState<DecisionExplanationResult | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  const isComplete = step === 5;
  const recommendation = isComplete ? computeRecommendation(answers) : null;

  const handleReset = () => {
    setStep(0);
    setAnswers({
      material: '',
      cleanliness: '',
      isElectronic: null,
      hasChemicalsOrBattery: null,
      isDamaged: null,
    });
    setAiResult(null);
    setAiError(null);
    setAiLoading(false);
  };

  const finishWithDamaged = (isDamaged: boolean) => {
    const updated = { ...answers, isDamaged };
    setAnswers(updated);
    setStep(5);
    const rec = computeRecommendation(updated);
    onRecordExplored?.(rec.categoryId);
  };

  const handleAskAi = async () => {
    if (!recommendation) return;
    setAiLoading(true);
    setAiError(null);
    try {
      const categoryLabel = t.categories.names[recommendation.categoryId];
      const result = await explainDecisionWithAI({
        material: answers.material,
        cleanliness: answers.cleanliness,
        isElectronic: Boolean(answers.isElectronic),
        hasChemicalsOrBattery: Boolean(answers.hasChemicalsOrBattery),
        isDamaged: Boolean(answers.isDamaged),
        recommendedCategory: categoryLabel,
        language,
      });
      setAiResult(result);
    } catch (err) {
      setAiError(
        err instanceof ClassifyClientError
          ? err.message
          : 'Could not load extra AI guidance right now.'
      );
    } finally {
      setAiLoading(false);
    }
  };

  const recStyles = recommendation
    ? getCategoryStyles(recommendation.categoryId)
    : null;
  const RecIcon = recStyles?.icon;

  return (
    <section
      id="help-me-sort"
      aria-labelledby="decision-tree-heading"
      className="max-w-6xl mx-auto px-5 sm:px-8 scroll-mt-24"
    >
      <div className="bg-white rounded-3xl border border-[#DDE3D8] shadow-soft p-6 sm:p-8 lg:p-10 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#EAECE4]">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-[#1F6E4A] inline-flex items-center gap-2">
              <GitBranch className="w-4 h-4" aria-hidden="true" />
              {t.decisionTree.eyebrow}
            </p>
            <h2
              id="decision-tree-heading"
              className="font-display text-2xl sm:text-[2rem] font-bold tracking-tight text-[#162B20]"
            >
              {t.decisionTree.heading}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#4F6357] leading-relaxed">
              {t.decisionTree.description}
            </p>
          </div>

          {step > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#CDD7CA] hover:border-[#1F6E4A] text-sm font-medium text-[#162B20] whitespace-nowrap self-start md:self-auto"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              {t.decisionTree.restartButton}
            </button>
          )}
        </div>

        {/* Progress Bar */}
        {!isComplete && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-medium text-[#4F6357]">
              <span className="font-mono tabular-nums">Step {step + 1} / 5</span>
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep((prev) => Math.max(0, prev - 1))}
                  className="inline-flex items-center gap-1 text-[#1F6E4A] hover:underline"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  {t.decisionTree.back}
                </button>
              )}
            </div>
            <div className="h-2 rounded-full bg-[#ECEFE8] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#1F6E4A] transition-all duration-300"
                style={{ width: `${((step + 1) / 5) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Step 0: Material */}
        {step === 0 && (
          <div className="animate-settle space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-[#162B20]">
              {t.decisionTree.q1}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {MATERIAL_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    setAnswers((prev) => ({ ...prev, material: option }));
                    setStep(1);
                  }}
                  className="p-4 rounded-2xl bg-[#FAF8F2] border border-[#DDE3D8] hover:border-[#1F6E4A] hover:bg-[#EDF3EC] text-left text-sm font-semibold text-[#162B20] transition-colors flex items-center justify-between gap-2"
                >
                  <span>{option}</span>
                  <ArrowRight className="w-4 h-4 text-[#1F6E4A] shrink-0" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 1: Cleanliness */}
        {step === 1 && (
          <div className="animate-settle space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-[#162B20]">
              {t.decisionTree.q2}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CLEANLINESS_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    setAnswers((prev) => ({ ...prev, cleanliness: option }));
                    setStep(2);
                  }}
                  className="p-4 rounded-2xl bg-[#FAF8F2] border border-[#DDE3D8] hover:border-[#1F6E4A] hover:bg-[#EDF3EC] text-left text-sm font-semibold text-[#162B20] transition-colors flex items-center justify-between gap-2"
                >
                  <span>{option}</span>
                  <ArrowRight className="w-4 h-4 text-[#1F6E4A] shrink-0" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Electronic */}
        {step === 2 && (
          <div className="animate-settle space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-[#162B20]">
              {t.decisionTree.q3}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
              {[
                { label: 'Yes — it uses power, plugs, or circuits', value: true },
                { label: 'No — it is not electronic', value: false },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => {
                    setAnswers((prev) => ({ ...prev, isElectronic: opt.value }));
                    setStep(3);
                  }}
                  className="p-4 rounded-2xl bg-[#FAF8F2] border border-[#DDE3D8] hover:border-[#1F6E4A] hover:bg-[#EDF3EC] text-left text-sm font-semibold text-[#162B20] transition-colors"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Chemicals or Batteries */}
        {step === 3 && (
          <div className="animate-settle space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-[#162B20]">
              {t.decisionTree.q4}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
              {[
                { label: 'Yes — chemicals, paint, or batteries', value: true },
                { label: 'No hazardous contents', value: false },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => {
                    setAnswers((prev) => ({
                      ...prev,
                      hasChemicalsOrBattery: opt.value,
                    }));
                    setStep(4);
                  }}
                  className="p-4 rounded-2xl bg-[#FAF8F2] border border-[#DDE3D8] hover:border-[#1F6E4A] hover:bg-[#EDF3EC] text-left text-sm font-semibold text-[#162B20] transition-colors"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Damaged or Broken */}
        {step === 4 && (
          <div className="animate-settle space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-[#162B20]">
              {t.decisionTree.q5}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
              {[
                { label: 'Yes — broken, cracked, or sharp', value: true },
                { label: 'No — intact', value: false },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => finishWithDamaged(opt.value)}
                  className="p-4 rounded-2xl bg-[#FAF8F2] border border-[#DDE3D8] hover:border-[#1F6E4A] hover:bg-[#EDF3EC] text-left text-sm font-semibold text-[#162B20] transition-colors"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Result View */}
        {isComplete && recommendation && recStyles && RecIcon && (
          <div className="animate-settle space-y-5">
            <div className={`rounded-2xl border ${recStyles.border} ${recStyles.surface} p-6 space-y-4`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <span
                    className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <RecIcon className={`w-6 h-6 ${recStyles.text}`} />
                  </span>
                  <div className="space-y-1">
                    <p className={`text-xs font-semibold ${recStyles.text}`}>
                      {t.decisionTree.recommendedLabel}
                    </p>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#162B20]">
                      {t.categories.names[recommendation.categoryId]}
                    </h3>
                    <p className="text-sm text-[#2D4437] leading-relaxed max-w-2xl">
                      {recommendation.reason}
                    </p>
                  </div>
                </div>
              </div>

              {recommendation.warning && (
                <div className="rounded-xl bg-[#FCECE9] border border-[#E7BDB5] p-3.5 flex items-start gap-2.5 text-sm text-[#6F1F14]">
                  <ShieldAlert className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{recommendation.warning}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  disabled={aiLoading}
                  onClick={() => void handleAskAi()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1F6E4A] hover:bg-[#18573B] disabled:opacity-75 text-white text-sm font-semibold transition-colors"
                >
                  {aiLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none" />
                  ) : (
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                  )}
                  {t.decisionTree.askAiButton}
                </button>

                <button
                  type="button"
                  onClick={() => onOpenCategory(recommendation.categoryId)}
                  className="px-4 py-2.5 rounded-xl bg-white border border-[#CDD7CA] hover:border-[#1F6E4A] text-sm font-semibold text-[#162B20] transition-colors"
                >
                  Browse {recStyles.shortLabel}
                </button>
              </div>
            </div>

            {aiError && (
              <div
                role="alert"
                className="rounded-2xl bg-[#FCECE9] border border-[#E7BDB5] p-4 flex items-start gap-3 text-sm text-[#6F1F14]"
              >
                <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" aria-hidden="true" />
                <span>{aiError}</span>
              </div>
            )}

            {aiResult && (
              <div className="animate-settle rounded-2xl bg-[#FAF8F2] border border-[#DDE3D8] p-5 sm:p-6 space-y-4">
                <p className="text-sm sm:text-[15px] text-[#162B20] leading-relaxed">
                  {aiResult.explanation}
                </p>

                {aiResult.followUpQuestion && (
                  <p className="text-sm font-medium text-[#8C510E] bg-[#FBF1E3] border border-[#E9D2B0] rounded-xl px-4 py-3">
                    {aiResult.followUpQuestion}
                  </p>
                )}

                {aiResult.preparationTips.length > 0 && (
                  <ul className="space-y-1.5 text-sm text-[#3F5347]">
                    {aiResult.preparationTips.map((tip, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1F6E4A] shrink-0" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {aiResult.alternatives.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {aiResult.alternatives.map((alt, i) => (
                      <div
                        key={i}
                        className="rounded-xl bg-white border border-[#D4E2D3] p-4 space-y-1"
                      >
                        <p className="text-xs font-semibold text-[#1F6E4A] inline-flex items-center gap-1.5">
                          <Leaf className="w-3.5 h-3.5" aria-hidden="true" />
                          {alt.title}
                        </p>
                        <p className="text-xs text-[#4F6357] leading-relaxed">
                          {alt.benefit}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <p className="text-xs text-[#617368] flex items-start gap-1.5">
                  <Info className="w-3.5 h-3.5 mt-0.5 shrink-0" aria-hidden="true" />
                  {aiResult.localRuleNote}
                </p>
              </div>
            )}

            <p className="text-xs text-[#617368] flex items-start gap-1.5">
              <Info className="w-3.5 h-3.5 mt-0.5 shrink-0" aria-hidden="true" />
              {t.decisionTree.localNote}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

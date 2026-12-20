import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Gauge,
  HelpCircle,
  Info,
  Leaf,
  ListOrdered,
  Loader2,
  MapPin,
  Recycle,
  RefreshCw,
  Search,
  Send,
  ShieldAlert,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { getCategoryStyles } from './CategoryMeta';
import type { SavedItemInput } from '../services/storageService';
import { ResilientImage } from './ResilientImage';
import { usePreferences } from '../contexts/PreferencesContext';
import { getSmartAlternatives } from '../data/ecoAlternatives';
import { getCategoryById, type WasteCategoryId } from '../data/wasteData';
import type {
  ClarificationResult,
  ClassificationResult,
} from '../services/classifyService';

interface ClassificationCardProps {
  result: ClassificationResult;
  onClose: () => void;
  onSearchAgain: () => void;
  onExploreCategory: (category: WasteCategoryId) => void;
  isFavourite?: boolean;
  onToggleFavourite?: (item: SavedItemInput) => void;
}

export function ClassificationCard({
  result,
  onClose,
  onSearchAgain,
  onExploreCategory,
  isFavourite = false,
  onToggleFavourite,
}: ClassificationCardProps) {
  const { language, t } = usePreferences();
  const styles = getCategoryStyles(result.categoryId);
  const categoryMeta = getCategoryById(result.categoryId);
  const Icon = styles.icon;
  const ecoAlternatives = getSmartAlternatives(
    result.itemName,
    result.subcategory,
    result.categoryId,
    language
  );

  const confidenceMeta =
    result.confidenceLevel === 'High'
      ? {
          text: 'text-[#1E6B42]',
          bg: 'bg-[#EAF5EE]',
          border: 'border-[#C6E2CF]',
          barWidth: 'w-full',
          barColor: 'bg-[#1F6E4A]',
          label: 'High confidence',
        }
      : result.confidenceLevel === 'Medium'
        ? {
            text: 'text-[#8C510E]',
            bg: 'bg-[#FBF1E3]',
            border: 'border-[#E9D2B0]',
            barWidth: 'w-2/3',
            barColor: 'bg-[#B36B18]',
            label: 'Medium confidence',
          }
        : {
            text: 'text-[#8E2A1B]',
            bg: 'bg-[#FCECE9]',
            border: 'border-[#E7BDB5]',
            barWidth: 'w-1/3',
            barColor: 'bg-[#9B3322]',
            label: 'Low confidence',
          };

  return (
    <div className="animate-settle space-y-5">
      {/* Primary Hero Classification Card */}
      <article className={`bg-white rounded-3xl border ${styles.border} shadow-elevated overflow-hidden`}>
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          {/* Left Category Photo / Visual Anchor */}
          <div className={`md:col-span-4 relative min-h-[200px] md:min-h-full ${styles.surface}`}>
            <ResilientImage
              src={categoryMeta.image}
              alt={`${result.mainCategory} visual reference for ${result.itemName}`}
              fallbackTitle={result.mainCategory}
              category={result.categoryId}
              className="w-full h-full object-cover md:absolute md:inset-0"
            />
          </div>

          {/* Right Summary Content */}
          <div className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              {/* Top line: Category + Subcategory + Close */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${styles.surface} ${styles.text}`}
                    aria-hidden="true"
                  >
                    <Icon className="w-5 h-5" strokeWidth={2} />
                  </span>
                  <div className="min-w-0">
                    <p className={`text-xs font-semibold truncate ${styles.text}`}>
                      {result.mainCategory}
                    </p>
                    <p className="text-xs text-[#4F6357] truncate">
                      {result.subcategory}
                      <span aria-hidden="true" className="mx-1.5 text-[#94A39B]">·</span>
                      {styles.binText}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {onToggleFavourite && (
                    <button
                      type="button"
                      onClick={() =>
                        onToggleFavourite({
                          itemName: result.itemName,
                          categoryId: result.categoryId,
                          mainCategory: result.mainCategory,
                          subcategory: result.subcategory,
                        })
                      }
                      aria-pressed={isFavourite}
                      aria-label={
                        isFavourite
                          ? `Remove ${result.itemName} from favourites`
                          : `Add ${result.itemName} to favourites`
                      }
                      className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-xl text-xs font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A] ${
                        isFavourite
                          ? 'bg-[#FBF1E3] border-[#E9D2B0] text-[#8C510E] hover:bg-[#F5E4CA]'
                          : 'bg-white border-[#DDE3D8] text-[#4F6357] hover:border-[#1F6E4A] hover:text-[#162B20]'
                      }`}
                    >
                      <Star
                        className={`w-4 h-4 ${
                          isFavourite ? 'fill-[#B36B18] text-[#B36B18]' : ''
                        }`}
                        aria-hidden="true"
                      />
                      <span className="hidden sm:inline">
                        {isFavourite ? 'Saved' : 'Favourite'}
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={onClose}
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-[#4F6357] hover:text-[#162B20] hover:bg-[#F2F0E6] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A]"
                    aria-label="Close classification result"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Item Name */}
              <h3 className="font-display text-3xl sm:text-[2.1rem] font-bold tracking-tight text-[#162B20] leading-[1.12]">
                {result.itemName}
              </h3>

              {/* Explanation of the Classification */}
              <div className={`rounded-2xl p-4 sm:p-5 ${styles.surface}`}>
                <p className={`text-xs font-semibold mb-1 ${styles.text}`}>
                  Explanation of classification
                </p>
                <p className="text-[15px] leading-relaxed text-[#162B20]">
                  {result.reason}
                </p>
              </div>
            </div>

            {/* Bottom Key Status Strip: Recyclability + AI Confidence */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#EAECE4]">
              <div className="space-y-1">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-[#4F6357]">
                  <Recycle
                    className={`w-4 h-4 ${
                      result.isRecyclable ? 'text-[#1E6B42]' : 'text-[#4F5A53]'
                    }`}
                    aria-hidden="true"
                  />
                  Recyclability status
                </span>
                <p
                  className={`text-sm font-semibold ${
                    result.isRecyclable ? 'text-[#1E6B42]' : 'text-[#434B46]'
                  }`}
                >
                  {result.isRecyclable ? 'Generally recyclable' : 'Not standardly recyclable'}
                </p>
                <p className="text-xs text-[#4F6357] leading-relaxed">
                  {result.recyclabilitySummary}
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="flex items-center justify-between gap-2 text-xs font-semibold text-[#4F6357]">
                  <span className="inline-flex items-center gap-1.5">
                    <Gauge className={`w-4 h-4 ${confidenceMeta.text}`} aria-hidden="true" />
                    AI confidence level
                  </span>
                  <span className={`font-mono tabular-nums ${confidenceMeta.text}`}>
                    {result.confidenceLevel}
                  </span>
                </span>
                <div
                  className="h-2 rounded-full bg-[#ECEFE8] overflow-hidden"
                  aria-hidden="true"
                >
                  <div
                    className={`h-full rounded-full ${confidenceMeta.barColor} ${confidenceMeta.barWidth} transition-all duration-300`}
                  />
                </div>
                <p className="text-xs text-[#4F6357] leading-relaxed">
                  {result.confidenceReason ||
                    (result.confidenceLevel === 'High'
                      ? 'Clear single-material item with well-established sorting rules.'
                      : result.confidenceLevel === 'Medium'
                        ? 'Final disposal may depend on exact material or local facility rules.'
                        : 'Uncertain details—confirm material or local guidelines before disposal.')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Two Separate Feature Cards: Disposal Instructions & Environmental Facts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Card 1: Disposal & Preparation Instructions */}
        <section
          className="lg:col-span-7 bg-white rounded-3xl border border-[#DDE3D8] shadow-soft p-6 sm:p-7 flex flex-col gap-5"
          aria-labelledby="disposal-card-heading"
        >
          <div className="flex items-center gap-3 pb-4 border-b border-[#EAECE4]">
            <span
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${styles.surface} ${styles.text}`}
              aria-hidden="true"
            >
              <ListOrdered className="w-5 h-5" />
            </span>
            <div>
              <h4
                id="disposal-card-heading"
                className="text-lg font-semibold text-[#162B20]"
              >
                Disposal Instructions
              </h4>
              <p className="text-xs text-[#4F6357]">{result.disposalMethod}</p>
            </div>
          </div>

          {result.needsSpecialHandling && (
            <div className="rounded-2xl bg-[#FCECE9] border border-[#E7BDB5] p-4 flex items-start gap-3">
              <ShieldAlert
                className="w-5 h-5 text-[#8E2A1B] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-[#8E2A1B]">
                  Special handling required
                </p>
                <p className="text-sm text-[#4A1B14] leading-relaxed">
                  {result.specialHandlingNote ||
                    'Do not place in ordinary bins. Take safely to a designated drop-off point.'}
                </p>
              </div>
            </div>
          )}

          {/* Step-by-step Disposal Instructions */}
          <div className="space-y-2.5">
            <h5 className="text-sm font-semibold text-[#162B20] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#1F6E4A]" aria-hidden="true" />
              Step-by-step disposal
            </h5>
            <ol className="space-y-2.5 text-sm text-[#3F5347] leading-relaxed">
              {result.disposalSteps.map((step, index) => (
                <li key={`disposal-${index}`} className="flex items-start gap-3">
                  <span className="font-mono text-xs tabular-nums font-medium text-[#1F6E4A] mt-0.5 shrink-0">
                    {String(index + 1).padStart(2, '0')}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Preparation Instructions */}
          {result.preparationInstructions.length > 0 && (
            <div className="space-y-2.5 pt-4 border-t border-[#EAECE4]">
              <h5 className="text-sm font-semibold text-[#162B20] flex items-center gap-2">
                <ClipboardCheck className="w-4 h-4 text-[#1A5E73]" aria-hidden="true" />
                Preparation instructions
              </h5>
              <ul className="space-y-2 text-sm text-[#3F5347] leading-relaxed">
                {result.preparationInstructions.map((step, index) => (
                  <li key={`prep-${index}`} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1F6E4A] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.commonMistake && (
            <div className="mt-auto pt-4 border-t border-[#EAECE4] flex items-start gap-2.5 text-sm text-[#4F6357]">
              <Info
                className="w-4 h-4 text-[#8C510E] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <p className="leading-relaxed">
                <span className="font-semibold text-[#8C510E]">Avoid: </span>
                {result.commonMistake}
              </p>
            </div>
          )}
        </section>

        {/* Card 2: Environmental Impact & Interesting Fact */}
        <section
          className="lg:col-span-5 bg-[#EDF3EC] rounded-3xl border border-[#D4E2D3] shadow-soft p-6 sm:p-7 flex flex-col justify-between gap-5"
          aria-labelledby="env-card-heading"
        >
          <div className="space-y-5">
            <div className="flex items-center gap-3 pb-4 border-b border-[#CFE0CE]">
              <span
                className="w-10 h-10 rounded-xl bg-white text-[#1F6E4A] flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <Leaf className="w-5 h-5" />
              </span>
              <div>
                <h4
                  id="env-card-heading"
                  className="text-lg font-semibold text-[#162B20]"
                >
                  Environmental Insights
                </h4>
                <p className="text-xs text-[#4F6357]">Why sorting this item matters</p>
              </div>
            </div>

            <div className="space-y-1.5">
              <h5 className="text-sm font-semibold text-[#162B20] flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#8C510E]" aria-hidden="true" />
                Environmental impact
              </h5>
              <p className="text-sm leading-relaxed text-[#2D4437]">
                {result.environmentalImpact}
              </p>
            </div>

            <div className="rounded-2xl bg-white/90 border border-[#D4E2D3] p-5 space-y-1.5">
              <h5 className="text-sm font-semibold text-[#1F6E4A] flex items-center gap-2">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                Interesting environmental fact
              </h5>
              <p className="text-sm leading-relaxed text-[#162B20]">
                {result.environmentalFact}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#CFE0CE] space-y-3">
            <p className="text-xs text-[#3F5347] flex items-start gap-2 leading-relaxed">
              <MapPin
                className="w-3.5 h-3.5 text-[#1F6E4A] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <span>{result.localRulesNote}</span>
            </p>

            <button
              type="button"
              onClick={() => onExploreCategory(result.categoryId)}
              className={`inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap hover:underline underline-offset-4 ${styles.text}`}
            >
              Browse more {styles.shortLabel}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>

      {/* Smarter Eco Alternatives */}
      {ecoAlternatives.length > 0 && (
        <section
          aria-labelledby="eco-alternatives-heading"
          className="bg-white rounded-3xl border border-[#D4E2D3] shadow-soft p-6 sm:p-7 space-y-4"
        >
          <div className="flex items-start gap-3">
            <span
              className="w-10 h-10 rounded-xl bg-[#EAF5EE] text-[#1F6E4A] flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <Leaf className="w-5 h-5" />
            </span>
            <div>
              <h4
                id="eco-alternatives-heading"
                className="text-base sm:text-lg font-semibold text-[#162B20]"
              >
                {t.alternatives.heading}
              </h4>
              <p className="text-xs text-[#4F6357]">{t.alternatives.subheading}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {ecoAlternatives.map((alt, idx) => (
              <div
                key={`alt-${idx}`}
                className="rounded-2xl bg-[#FAF8F2] border border-[#E0E6DC] p-4 space-y-1.5"
              >
                <p className="text-sm font-semibold text-[#162B20] flex items-start gap-2">
                  <Sparkles
                    className="w-4 h-4 text-[#1F6E4A] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{alt.title}</span>
                </p>
                <p className="text-xs text-[#4F6357] leading-relaxed pl-6">
                  {alt.benefit}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Action Buttons Row: Classify Another Item & Search Again */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#1F6E4A] hover:bg-[#18573B] active:scale-[0.99] text-white text-sm font-semibold transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A] focus-visible:ring-offset-2"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            Classify Another Item
          </button>

          <button
            type="button"
            onClick={onSearchAgain}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white border border-[#CDD7CA] hover:border-[#1F6E4A] text-[#162B20] text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A] focus-visible:ring-offset-2"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            Search Again
          </button>
        </div>

        <p className="text-xs text-[#617368]">
          Generated live by Gemini AI
        </p>
      </div>
    </div>
  );
}

interface ClassificationLoadingCardProps {
  query: string;
}

export function ClassificationLoadingCard({ query }: ClassificationLoadingCardProps) {
  return (
    <div
      className="animate-settle space-y-5"
      role="status"
      aria-live="polite"
      aria-label={`Analyzing ${query}`}
    >
      <div className="bg-white rounded-3xl border border-[#DDE3D8] p-6 sm:p-8">
        <div className="flex items-center gap-4 pb-6 border-b border-[#EAECE4]">
          <div className="w-12 h-12 rounded-2xl bg-[#EAF5EE] text-[#1F6E4A] flex items-center justify-center shrink-0">
            <Loader2
              className="w-6 h-6 animate-spin motion-reduce:animate-none"
              aria-hidden="true"
            />
          </div>
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#1F6E4A]">Analyzing with Gemini AI</p>
            <h3 className="text-xl font-semibold text-[#162B20]">
              Checking “{query}”...
            </h3>
          </div>
        </div>
        <div className="mt-6 space-y-3" aria-hidden="true">
          <div className="h-16 rounded-2xl bg-[#EDF3EC] animate-pulse motion-reduce:animate-none" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="h-12 rounded-xl bg-[#F2F0E6] animate-pulse motion-reduce:animate-none" />
            <div className="h-12 rounded-xl bg-[#F2F0E6] animate-pulse motion-reduce:animate-none" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5" aria-hidden="true">
        <div className="lg:col-span-7 h-52 rounded-3xl bg-white border border-[#DDE3D8] p-6 space-y-3">
          <div className="h-5 w-44 rounded-lg bg-[#EDF3EC] animate-pulse motion-reduce:animate-none" />
          <div className="h-3.5 w-full rounded-lg bg-[#F2F0E6] animate-pulse motion-reduce:animate-none" />
          <div className="h-3.5 w-5/6 rounded-lg bg-[#F2F0E6] animate-pulse motion-reduce:animate-none" />
          <div className="h-3.5 w-4/5 rounded-lg bg-[#F2F0E6] animate-pulse motion-reduce:animate-none" />
        </div>
        <div className="lg:col-span-5 h-52 rounded-3xl bg-[#EDF3EC] border border-[#D4E2D3] p-6 space-y-3">
          <div className="h-5 w-40 rounded-lg bg-white/80 animate-pulse motion-reduce:animate-none" />
          <div className="h-20 rounded-2xl bg-white/70 animate-pulse motion-reduce:animate-none" />
        </div>
      </div>
    </div>
  );
}

interface ClarificationCardProps {
  clarification: ClarificationResult;
  onSubmitDetail: (detail: string) => void;
  onClose: () => void;
  isLoading: boolean;
}

export function ClarificationCard({
  clarification,
  onSubmitDetail,
  onClose,
  isLoading,
}: ClarificationCardProps) {
  const [detail, setDetail] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = detail.trim();
    if (!trimmed) return;
    onSubmitDetail(trimmed);
  };

  return (
    <article className="animate-settle bg-white rounded-3xl border border-[#DDE3D8] p-6 sm:p-8 space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div
            className="w-12 h-12 rounded-2xl bg-[#FBF1E3] text-[#8C510E] flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <HelpCircle className="w-6 h-6" strokeWidth={2} />
          </div>
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#8C510E]">Need a quick detail</p>
            <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#162B20]">
              Tell us a little more about “{clarification.itemName}”
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-10 h-10 rounded-xl flex items-center justify-center text-[#4F6357] hover:text-[#162B20] hover:bg-[#F2F0E6] transition-colors shrink-0"
          aria-label="Clear clarification prompt"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <p className="text-[15px] text-[#3F5347] leading-relaxed">
        {clarification.clarificationQuestion}
      </p>

      {clarification.clarificationOptions.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#617368]">Quick choices:</p>
          <div className="flex flex-wrap gap-2">
            {clarification.clarificationOptions.map((option) => (
              <button
                key={option}
                type="button"
                disabled={isLoading}
                onClick={() => onSubmitDetail(option)}
                className="px-4 py-2 rounded-xl bg-[#EDF3EC] hover:bg-[#DDE9DE] text-[#162B20] text-sm font-medium transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A]"
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="pt-2 flex flex-col sm:flex-row gap-2.5">
        <input
          type="text"
          value={detail}
          onChange={(e) => setDetail(e.target.value)}
          placeholder="Add material, cleanliness, residue, or battery details..."
          aria-label="Provide more details about the waste item"
          className="flex-1 px-4 py-2.5 rounded-xl bg-[#FAF8F2] border border-[#CDD7CA] focus:border-[#1F6E4A] focus:ring-4 focus:ring-[#1F6E4A]/10 text-sm text-[#162B20] placeholder:text-[#6E8075] focus:outline-none"
        />
        <button
          type="submit"
          disabled={isLoading || !detail.trim()}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#1F6E4A] hover:bg-[#18573B] disabled:opacity-50 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          Classify
        </button>
      </form>
    </article>
  );
}

interface ClassificationErrorCardProps {
  message: string;
  onRetry: () => void;
  onClose: () => void;
}

export function ClassificationErrorCard({
  message,
  onRetry,
  onClose,
}: ClassificationErrorCardProps) {
  return (
    <div
      className="animate-settle bg-white rounded-3xl border border-[#E7BDB5] p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
      role="alert"
    >
      <div className="flex items-start gap-4">
        <div
          className="w-11 h-11 rounded-2xl bg-[#FCECE9] text-[#8E2A1B] flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          <AlertCircle className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <h3 className="text-base font-semibold text-[#162B20]">
            Couldn&apos;t classify that item right now
          </h3>
          <p className="text-sm text-[#4F6357] leading-relaxed max-w-xl">{message}</p>
        </div>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1F6E4A] hover:bg-[#18573B] text-white text-sm font-semibold transition-colors whitespace-nowrap"
        >
          <RefreshCw className="w-4 h-4" aria-hidden="true" />
          Search Again
        </button>
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2.5 rounded-xl border border-[#CDD7CA] hover:border-[#1F6E4A] text-sm font-medium text-[#162B20] transition-colors whitespace-nowrap"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}

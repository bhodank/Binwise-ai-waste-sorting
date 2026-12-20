import { AlertCircle, ArrowRight, CheckCircle2, Clock, MapPin, X } from 'lucide-react';
import { getCategoryStyles } from './CategoryMeta';
import type { WasteItem, WasteCategoryId } from '../data/wasteData';

interface WasteResultCardProps {
  item: WasteItem;
  onClose?: () => void;
  onExploreCategory?: (category: WasteCategoryId) => void;
  compact?: boolean;
}

export function WasteResultCard({
  item,
  onClose,
  onExploreCategory,
  compact = false,
}: WasteResultCardProps) {
  const styles = getCategoryStyles(item.category);
  const Icon = styles.icon;

  return (
    <article
      className={`animate-settle bg-white rounded-3xl border border-[#DDE3D8] overflow-hidden ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      }`}
    >
      {/* Header Row */}
      <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#DDE3D8]">
        <div className="flex items-start gap-4">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${styles.surface} ${styles.text}`}
            aria-hidden="true"
          >
            <Icon className="w-6 h-6" strokeWidth={2} />
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium">
              <span className={styles.text}>{styles.label}</span>
              <span aria-hidden="true" className="text-[#94A39B]">·</span>
              <span className="text-[#4F6357]">{item.subcategory}</span>
              <span aria-hidden="true" className="text-[#94A39B]">·</span>
              <span className="text-[#4F6357]">{styles.binText}</span>
            </div>
            <h3 className="text-2xl font-semibold tracking-tight text-[#162B20]">
              {item.name}
            </h3>
          </div>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-[#4F6357] hover:text-[#162B20] hover:bg-[#F2F0E6] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A]"
            aria-label="Clear search result"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Verdict */}
      <div className={`mt-5 rounded-2xl p-4 sm:p-5 ${styles.surface}`}>
        <p className={`text-[15px] sm:text-base font-medium leading-relaxed ${styles.text}`}>
          {item.shortVerdict}
        </p>
        <p className="mt-1.5 text-sm text-[#2D4437]">
          {item.binInstruction}
        </p>
      </div>

      {/* Details Grid */}
      <div className={`mt-6 grid grid-cols-1 ${compact ? 'gap-5' : 'md:grid-cols-2 gap-6'}`}>
        <div>
          <h4 className="text-sm font-semibold text-[#162B20] mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#1F6E4A]" aria-hidden="true" />
            How to prepare it
          </h4>
          <ol className="space-y-2.5 text-sm text-[#3F5347] leading-relaxed">
            {item.prepSteps.map((step, index) => (
              <li key={step} className="flex items-start gap-2.5">
                <span className="font-mono text-xs tabular-nums text-[#1F6E4A] font-medium mt-0.5 shrink-0">
                  {String(index + 1).padStart(2, '0')}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-4">
          <div className="pb-4 border-b border-[#EAECE4]">
            <h4 className="text-sm font-semibold text-[#162B20] mb-1.5 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#9C5C12]" aria-hidden="true" />
              Common mistake to avoid
            </h4>
            <p className="text-sm text-[#3F5347] leading-relaxed">{item.commonMistake}</p>
          </div>

          <div className="flex flex-wrap items-start gap-x-8 gap-y-3 text-sm">
            <div>
              <span className="flex items-center gap-1.5 text-xs text-[#4F6357] mb-1">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                Typical breakdown time
              </span>
              <span className="font-mono font-medium tabular-nums text-[#162B20]">
                {item.decompositionTime}
              </span>
            </div>

            <div className="flex-1 min-w-[180px]">
              <span className="flex items-center gap-1.5 text-xs text-[#4F6357] mb-1">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Typical campus drop-off
              </span>
              <span className="text-[#162B20] font-medium">{item.campusLocation}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer note */}
      <div className="mt-6 pt-5 border-t border-[#DDE3D8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm text-[#4F6357] max-w-xl leading-relaxed">
          <span className="font-semibold text-[#162B20]">Why it matters: </span>
          {item.whyItMatters}
        </p>

        {onExploreCategory && (
          <button
            type="button"
            onClick={() => onExploreCategory(item.category)}
            className={`inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap shrink-0 hover:underline underline-offset-4 ${styles.text}`}
          >
            More {styles.shortLabel}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </article>
  );
}

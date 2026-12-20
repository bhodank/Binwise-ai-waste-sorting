import { useMemo, useState } from 'react';
import { ArrowRight, Check, Search, X } from 'lucide-react';
import {
  WASTE_CATEGORIES,
  WASTE_ITEMS,
  getCategoryById,
  type WasteCategoryId,
  type WasteItem,
} from '../data/wasteData';
import { getCategoryStyles } from './CategoryMeta';
import { WasteResultCard } from './WasteResultCard';

type FilterOption = 'all' | WasteCategoryId;

interface WasteGuideViewProps {
  initialCategory: FilterOption;
  onCategoryChange: (category: FilterOption) => void;
}

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All Items' },
  { id: 'wet', label: 'Wet Waste' },
  { id: 'dry-recyclable', label: 'Dry Recyclable' },
  { id: 'dry-residual', label: 'Dry Residual' },
  { id: 'e-waste', label: 'E-Waste' },
  { id: 'hazardous', label: 'Hazardous' },
];

export function WasteGuideView({ initialCategory, onCategoryChange }: WasteGuideViewProps) {
  const [query, setQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<WasteItem | null>(null);

  const filteredItems = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return WASTE_ITEMS.filter((item) => {
      const matchesCategory = initialCategory === 'all' || item.category === initialCategory;
      if (!matchesCategory) return false;
      if (!trimmed) return true;
      return (
        item.name.toLowerCase().includes(trimmed) ||
        item.subcategory.toLowerCase().includes(trimmed) ||
        item.aliases.some((alias) => alias.toLowerCase().includes(trimmed)) ||
        item.shortVerdict.toLowerCase().includes(trimmed)
      );
    });
  }, [initialCategory, query]);

  const activeCategoryInfo =
    initialCategory !== 'all' ? getCategoryById(initialCategory) : null;

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-semibold text-[#1F6E4A]">Waste Guide</p>
          <h1 className="font-display text-3xl sm:text-[2.65rem] font-bold tracking-tight text-[#162B20] leading-[1.1]">
            Complete Sorting Reference
          </h1>
          <p className="text-[15px] sm:text-base text-[#4F6357] leading-relaxed">
            Browse our reference library of everyday household and student items. Filter
            by bin type or search for a specific item to see how to prepare it.
          </p>
        </div>

        {/* Guide Search */}
        <div className="w-full md:w-80">
          <div className="flex items-center gap-2.5 bg-white border border-[#CDD7CA] focus-within:border-[#1F6E4A] focus-within:ring-4 focus-within:ring-[#1F6E4A]/10 rounded-xl px-3.5 py-2.5 transition-all">
            <Search className="w-4 h-4 text-[#4F6357] shrink-0" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter items..."
              aria-label="Filter waste guide items"
              className="w-full bg-transparent text-sm text-[#162B20] placeholder:text-[#6E8075] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-[#4F6357] hover:text-[#162B20]"
                aria-label="Clear filter text"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Category Filter Segmented Control */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#DDE3D8]">
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl bg-[#F2F0E6] border border-[#DDE3D8]"
          role="tablist"
          aria-label="Filter waste guide by category"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = initialCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  onCategoryChange(tab.id);
                  setSelectedItem(null);
                }}
                className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A] ${
                  isActive
                    ? 'bg-white text-[#162B20] shadow-xs font-semibold'
                    : 'text-[#4F6357] hover:text-[#162B20]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <p className="text-sm text-[#4F6357]">
          Showing{' '}
          <span className="font-mono tabular-nums font-medium text-[#162B20]">
            {filteredItems.length}
          </span>{' '}
          {filteredItems.length === 1 ? 'item' : 'items'}
        </p>
      </div>

      {/* Selected Category Quick Guide Overview */}
      {activeCategoryInfo && (
        <section className="animate-settle bg-white rounded-3xl border border-[#DDE3D8] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-3">
            <p className={`text-sm font-semibold ${getCategoryStyles(activeCategoryInfo.id).text}`}>
              {activeCategoryInfo.binLabel}
            </p>
            <h2 className="text-2xl font-bold text-[#162B20]">
              {activeCategoryInfo.title}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#4F6357] leading-relaxed">
              {activeCategoryInfo.summary}
            </p>
            <p className="pt-2 text-sm font-medium text-[#162B20]">
              Quick rule: <span className="font-normal text-[#3F5347]">{activeCategoryInfo.quickRule}</span>
            </p>
            <p className="pt-1 text-xs text-[#4F6357] leading-relaxed">
              <span className="font-semibold text-[#162B20]">Subcategories: </span>
              {activeCategoryInfo.subcategories.join(' · ')}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-semibold text-[#162B20] mb-3">What belongs here</h3>
              <ul className="space-y-2 text-sm text-[#3F5347]">
                {activeCategoryInfo.acceptedItems.map((entry) => (
                  <li key={entry} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#1F6E4A] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#162B20] mb-3">Keep out of this bin</h3>
              <ul className="space-y-2 text-sm text-[#3F5347]">
                {activeCategoryInfo.avoidItems.map((entry) => (
                  <li key={entry} className="flex items-start gap-2">
                    <X className="w-4 h-4 text-[#8E2A1B] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Selected Item Detail Card */}
      {selectedItem && (
        <div id="guide-detail" className="scroll-mt-24">
          <WasteResultCard
            item={selectedItem}
            onClose={() => setSelectedItem(null)}
            onExploreCategory={(cat) => {
              onCategoryChange(cat);
              setSelectedItem(null);
            }}
          />
        </div>
      )}

      {/* Items Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => {
            const styles = getCategoryStyles(item.category);
            const Icon = styles.icon;
            const isSelected = selectedItem?.id === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedItem(item);
                  setTimeout(() => {
                    document.getElementById('guide-detail')?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'nearest',
                    });
                  }, 40);
                }}
                className={`group text-left bg-white rounded-2xl border p-5 flex flex-col transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A] ${
                  isSelected
                    ? 'border-[#1F6E4A] bg-[#F7FBF8]'
                    : 'border-[#DDE3D8] hover:border-[#1F6E4A]/50'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2 text-xs font-medium min-w-0">
                    <Icon className={`w-4 h-4 shrink-0 ${styles.text}`} aria-hidden="true" />
                    <span className={`truncate ${styles.text}`}>{styles.shortLabel}</span>
                  </div>
                  <span className="font-mono text-[11px] tabular-nums text-[#617368]">
                    {item.decompositionTime}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-[#162B20] tracking-tight">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-sm text-[#4F6357] leading-relaxed line-clamp-2">
                  {item.shortVerdict}
                </p>

                <span
                  className={`mt-auto pt-4 inline-flex items-center gap-1 text-xs font-semibold ${styles.text}`}
                >
                  View sorting steps
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-[#DDE3D8] p-10 text-center space-y-3">
          <h2 className="text-xl font-semibold text-[#162B20]">
            No items match “{query}”
          </h2>
          <p className="text-sm text-[#4F6357] max-w-md mx-auto">
            Try clearing your filter text or switching to another category tab above.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setQuery('');
                onCategoryChange('all');
              }}
              className="px-5 py-2.5 rounded-xl bg-[#1F6E4A] hover:bg-[#18573B] text-white text-sm font-semibold transition-colors"
            >
              Reset Filters
            </button>
          </div>
        </div>
      )}

      {/* Compact Five-Category Reference Strip when viewing All */}
      {!activeCategoryInfo && (
        <section className="pt-6 border-t border-[#DDE3D8]">
          <h2 className="text-lg font-semibold text-[#162B20] mb-4">
            Quick rules of thumb
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {WASTE_CATEGORIES.map((cat) => {
              const s = getCategoryStyles(cat.id);
              const Icon = s.icon;
              return (
                <div
                  key={cat.id}
                  className={`rounded-2xl p-5 ${s.surface} border ${s.border} space-y-1.5`}
                >
                  <p className={`text-sm font-semibold flex items-center gap-2 ${s.text}`}>
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{cat.title}</span>
                  </p>
                  <p className="text-sm text-[#243D30] leading-relaxed">
                    {cat.quickRule}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

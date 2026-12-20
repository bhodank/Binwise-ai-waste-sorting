import { useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Search, X } from 'lucide-react';
import {
  EXPLORE_SECTIONS,
  type ExploreSectionId,
} from '../data/exploreItems';
import type { WasteCategoryId } from '../data/wasteData';
import {
  classifyWasteWithAI,
  ClassifyClientError,
  type ClassifyResponse,
} from '../services/classifyService';
import {
  ClarificationCard,
  ClassificationCard,
  ClassificationErrorCard,
  ClassificationLoadingCard,
} from './ClassificationCard';
import {
  isItemFavourited,
  type FavouriteEntry,
  type SavedItemInput,
} from '../services/storageService';

interface ExploreItemsViewProps {
  onOpenCategory: (category: WasteCategoryId) => void;
  favourites: FavouriteEntry[];
  onToggleFavourite: (item: SavedItemInput) => void;
  onRecordHistory: (item: SavedItemInput) => void;
}

type SectionFilter = 'all' | ExploreSectionId;

export function ExploreItemsView({
  onOpenCategory,
  favourites,
  onToggleFavourite,
  onRecordHistory,
}: ExploreItemsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<SectionFilter>('all');

  // Selected item & live Gemini classification state
  const [selectedItemName, setSelectedItemName] = useState<string | null>(null);
  const [lastContext, setLastContext] = useState<string | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const [classificationResult, setClassificationResult] =
    useState<ClassifyResponse | null>(null);
  const [classificationError, setClassificationError] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);

  const totalItemsCount = useMemo(
    () => EXPLORE_SECTIONS.reduce((sum, sec) => sum + sec.items.length, 0),
    []
  );

  const filteredSections = useMemo(() => {
    const trimmed = searchQuery.trim().toLowerCase();
    return EXPLORE_SECTIONS.filter(
      (section) => activeFilter === 'all' || section.id === activeFilter
    )
      .map((section) => {
        if (!trimmed) return section;
        const sectionMatches =
          section.title.toLowerCase().includes(trimmed) ||
          section.description.toLowerCase().includes(trimmed);
        const matchingItems = sectionMatches
          ? section.items
          : section.items.filter((item) =>
              item.name.toLowerCase().includes(trimmed)
            );
        return { ...section, items: matchingItems };
      })
      .filter((section) => section.items.length > 0);
  }, [activeFilter, searchQuery]);

  const visibleItemCount = useMemo(
    () => filteredSections.reduce((sum, sec) => sum + sec.items.length, 0),
    [filteredSections]
  );

  const runClassification = async (itemName: string, contextText?: string) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setSelectedItemName(itemName);
    setLastContext(contextText);
    setIsLoading(true);
    setClassificationError(null);
    setClassificationResult(null);

    window.scrollTo({ top: 0, behavior: 'smooth' });

    try {
      const response = await classifyWasteWithAI(itemName, {
        context: contextText,
        signal: controller.signal,
      });
      if (controller.signal.aborted) return;
      setClassificationResult(response);
      if (response.status === 'classified') {
        onRecordHistory({
          itemName: response.itemName,
          categoryId: response.categoryId,
          mainCategory: response.mainCategory,
          subcategory: response.subcategory,
        });
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      if (err instanceof ClassifyClientError) {
        setClassificationError(err.message);
      } else {
        setClassificationError(
          'Something went wrong while analyzing that item. Please try again.'
        );
      }
    } finally {
      if (!controller.signal.aborted) {
        setIsLoading(false);
      }
    }
  };

  const handleBackToDirectory = () => {
    abortRef.current?.abort();
    setSelectedItemName(null);
    setLastContext(undefined);
    setIsLoading(false);
    setClassificationResult(null);
    setClassificationError(null);
  };

  const handleSubmitClarification = (detail: string) => {
    const baseItem =
      classificationResult?.status === 'needs_clarification'
        ? classificationResult.itemName
        : selectedItemName;
    if (!baseItem) return;
    void runClassification(baseItem, detail);
  };

  const handleRetry = () => {
    if (!selectedItemName) return;
    void runClassification(selectedItemName, lastContext);
  };

  // Focused live AI result view with Back button to directory
  if (selectedItemName !== null) {
    return (
      <div className="max-w-4xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleBackToDirectory}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#CDD7CA] hover:border-[#1F6E4A] text-sm font-semibold text-[#162B20] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Explore Waste Items
          </button>

          <p className="text-xs text-[#617368]">
            Live classification powered by Gemini AI
          </p>
        </div>

        {isLoading && <ClassificationLoadingCard query={selectedItemName} />}

        {!isLoading && classificationError && (
          <ClassificationErrorCard
            message={classificationError}
            onRetry={handleRetry}
            onClose={handleBackToDirectory}
          />
        )}

        {!isLoading &&
          !classificationError &&
          classificationResult?.status === 'classified' && (
            <ClassificationCard
              result={classificationResult}
              onClose={handleBackToDirectory}
              onSearchAgain={handleRetry}
              onExploreCategory={onOpenCategory}
              isFavourite={isItemFavourited(
                favourites,
                classificationResult.itemName
              )}
              onToggleFavourite={onToggleFavourite}
            />
          )}

        {!isLoading &&
          !classificationError &&
          classificationResult?.status === 'needs_clarification' && (
            <ClarificationCard
              clarification={classificationResult}
              onSubmitDetail={handleSubmitClarification}
              onClose={handleBackToDirectory}
              isLoading={isLoading}
            />
          )}
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 space-y-10">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-semibold text-[#1F6E4A]">Explore Waste Items</p>
          <h1 className="font-display text-3xl sm:text-[2.65rem] font-bold tracking-tight text-[#162B20] leading-[1.1]">
            Discover &amp; Classify Everyday Items
          </h1>
          <p className="text-[15px] sm:text-base text-[#4F6357] leading-relaxed">
            Browse {totalItemsCount} common household and campus items across eight
            material groups. Click any card to analyze it live with Gemini AI.
          </p>
        </div>

        <div className="w-full md:w-80">
          <div className="flex items-center gap-2.5 bg-white border border-[#CDD7CA] focus-within:border-[#1F6E4A] focus-within:ring-4 focus-within:ring-[#1F6E4A]/10 rounded-xl px-3.5 py-2.5 transition-all">
            <Search className="w-4 h-4 text-[#4F6357] shrink-0" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search items or sections..."
              aria-label="Search explore waste items"
              className="w-full bg-transparent text-sm text-[#162B20] placeholder:text-[#6E8075] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-[#4F6357] hover:text-[#162B20]"
                aria-label="Clear search text"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div className="space-y-4 pb-6 border-b border-[#DDE3D8]">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter waste directory sections"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'all'}
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A] ${
              activeFilter === 'all'
                ? 'bg-[#1F6E4A] text-white border-[#1F6E4A] font-semibold'
                : 'bg-white text-[#3F5347] border-[#DDE3D8] hover:border-[#1F6E4A]/50 hover:text-[#162B20]'
            }`}
          >
            All Sections
          </button>

          {EXPLORE_SECTIONS.map((section) => {
            const isActive = activeFilter === section.id;
            const SectionIcon = section.icon;
            return (
              <button
                key={section.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(section.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium border transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A] ${
                  isActive
                    ? 'bg-[#1F6E4A] text-white border-[#1F6E4A] font-semibold'
                    : 'bg-white text-[#3F5347] border-[#DDE3D8] hover:border-[#1F6E4A]/50 hover:text-[#162B20]'
                }`}
              >
                <SectionIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{section.title.replace(' and Special', '')}</span>
              </button>
            );
          })}
        </div>

        <p className="text-sm text-[#4F6357]">
          Showing{' '}
          <span className="font-mono tabular-nums font-medium text-[#162B20]">
            {visibleItemCount}
          </span>{' '}
          {visibleItemCount === 1 ? 'item' : 'items'} across{' '}
          <span className="font-mono tabular-nums font-medium text-[#162B20]">
            {filteredSections.length}
          </span>{' '}
          {filteredSections.length === 1 ? 'section' : 'sections'}
        </p>
      </div>

      {/* Sections & Searchable Item Cards */}
      {filteredSections.length > 0 ? (
        <div className="space-y-12">
          {filteredSections.map((section) => {
            const SectionIcon = section.icon;
            return (
              <section
                key={section.id}
                id={`explore-${section.id}`}
                aria-labelledby={`heading-${section.id}`}
                className="space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div className="flex items-start gap-3">
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${section.surfaceClass} ${section.textClass}`}
                      aria-hidden="true"
                    >
                      <SectionIcon className="w-5 h-5" />
                    </span>
                    <div>
                      <h2
                        id={`heading-${section.id}`}
                        className="text-xl sm:text-2xl font-bold tracking-tight text-[#162B20]"
                      >
                        {section.title}
                      </h2>
                      <p className="text-sm text-[#4F6357]">{section.description}</p>
                    </div>
                  </div>
                  <span className="text-xs font-mono tabular-nums text-[#617368] sm:pb-1">
                    {section.items.length} items
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {section.items.map((item) => {
                    const ItemIcon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => void runClassification(item.name)}
                        className="group bg-white rounded-2xl border border-[#DDE3D8] hover:border-[#1F6E4A]/60 p-4 flex items-center justify-between gap-3 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A]"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <span
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105 ${section.surfaceClass} ${section.textClass}`}
                            aria-hidden="true"
                          >
                            <ItemIcon className="w-5 h-5" strokeWidth={1.9} />
                          </span>
                          <span className="text-[15px] font-semibold text-[#162B20] truncate">
                            {item.name}
                          </span>
                        </div>

                        <ArrowRight
                          className="w-4 h-4 text-[#6E8075] group-hover:text-[#1F6E4A] group-hover:translate-x-0.5 transition-all shrink-0"
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-[#DDE3D8] p-10 text-center space-y-3">
          <h2 className="text-xl font-semibold text-[#162B20]">
            No items match “{searchQuery}”
          </h2>
          <p className="text-sm text-[#4F6357] max-w-md mx-auto">
            Try clearing your filter—or search “{searchQuery}” directly with Gemini on
            the homepage.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveFilter('all');
              }}
              className="px-5 py-2.5 rounded-xl border border-[#CDD7CA] hover:border-[#1F6E4A] text-sm font-semibold text-[#162B20] transition-colors"
            >
              Reset Filters
            </button>
            {searchQuery.trim() && (
              <button
                type="button"
                onClick={() => void runClassification(searchQuery.trim())}
                className="px-5 py-2.5 rounded-xl bg-[#1F6E4A] hover:bg-[#18573B] text-white text-sm font-semibold transition-colors"
              >
                Classify “{searchQuery.trim()}” with AI
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

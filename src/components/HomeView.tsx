import { RefObject, useRef } from 'react';
import {
  ArrowRight,
  Camera,
  Check,
  GitBranch,
  GraduationCap,
  History,
  Layers,
  Leaf,
  Recycle,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { usePreferences } from '../contexts/PreferencesContext';
import {
  EXAMPLE_SEARCH_ITEMS,
  IMAGES,
  WASTE_CATEGORIES,
  WASTE_ITEMS,
  type NavPage,
  type WasteCategoryId,
} from '../data/wasteData';
import type { ClassifyResponse } from '../services/classifyService';
import { getCategoryStyles } from './CategoryMeta';
import {
  ClarificationCard,
  ClassificationCard,
  ClassificationErrorCard,
  ClassificationLoadingCard,
} from './ClassificationCard';
import { DailyGreenAction } from './DailyGreenAction';
import { DecisionTreeSection } from './DecisionTreeSection';
import { ImageIdentifierSection } from './ImageIdentifierSection';
import { LearningHubSection } from './LearningHubSection';
import { MyGreenJourney, type JourneyMetrics } from './MyGreenJourney';
import { ResilientImage } from './ResilientImage';
import { SavedItemsSection } from './SavedItemsSection';
import { SmartSearchBar } from './SmartSearchBar';
import { WasteWiseChallenge } from './WasteWiseChallenge';
import {
  isItemFavourited,
  type FavouriteEntry,
  type SavedItemInput,
  type SearchHistoryEntry,
} from '../services/storageService';

interface HomeViewProps {
  searchQuery: string;
  onSearchQueryChange: (value: string) => void;
  onSubmitSearch: (query: string) => void;
  onSubmitClarification: (detail: string) => void;
  onRetrySearch: () => void;
  isLoading: boolean;
  classificationResult: ClassifyResponse | null;
  classificationError: string | null;
  lastSearchedQuery: string;
  onClearSearch: () => void;
  onOpenCategory: (category: WasteCategoryId) => void;
  onNavigate: (page: NavPage) => void;
  searchInputRef: RefObject<HTMLInputElement | null>;
  searchHistory: SearchHistoryEntry[];
  favourites: FavouriteEntry[];
  onRepeatSavedSearch: (itemName: string) => void;
  onToggleFavourite: (item: SavedItemInput) => void;
  onRemoveFavourite: (id: string) => void;
  onRemoveHistoryItem: (id: string) => void;
  onClearHistory: () => void;
  journeyMetrics: JourneyMetrics;
  dailyCompletedCount: number;
  onDailyActionToggled: (completedDates: string[]) => void;
  onRecordExplored: (categoryId: WasteCategoryId) => void;
}

export function HomeView({
  searchQuery,
  onSearchQueryChange,
  onSubmitSearch,
  onSubmitClarification,
  onRetrySearch,
  isLoading,
  classificationResult,
  classificationError,
  lastSearchedQuery,
  onClearSearch,
  onOpenCategory,
  onNavigate,
  searchInputRef,
  searchHistory,
  favourites,
  onRepeatSavedSearch,
  onToggleFavourite,
  onRemoveFavourite,
  onRemoveHistoryItem,
  onClearHistory,
  journeyMetrics,
  dailyCompletedCount,
  onDailyActionToggled,
  onRecordExplored,
}: HomeViewProps) {
  const { t } = usePreferences();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleUploadImageClick = () => {
    const section = document.getElementById('identify-waste-image');
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    fileInputRef.current?.click();
  };

  const handleScrollToDecisionTree = () => {
    document.getElementById('help-me-sort')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const handleFocusManualSearch = () => {
    searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    requestAnimationFrame(() => {
      searchInputRef.current?.focus();
    });
  };

  const showResultArea = isLoading || Boolean(classificationResult) || Boolean(classificationError);

  return (
    <div className="space-y-20 sm:space-y-24">
      {/* Hero Section with subtle sage-cream aura */}
      <section className="bg-hero-aura border-b border-[#E5EAE1]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-12 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Content & Search */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F6E4A] tracking-wide mb-3.5">
                <Leaf className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.brandSubtitle}</span>
                <span aria-hidden="true" className="text-[#94A39B]">·</span>
                <span className="font-medium text-[#4F6357]">{t.tagline}</span>
              </p>

              <h1 className="font-display font-bold text-[#14291E] tracking-tight leading-[1.06] text-[clamp(2.35rem,4.6vw,3.8rem)] max-w-2xl">
                {t.hero.heading}
              </h1>

              <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-[#4A5E52] max-w-xl">
                {t.hero.description}
              </p>

              {/* Smart Autocomplete Search Bar */}
              <div className="mt-8 w-full max-w-xl">
                <SmartSearchBar
                  value={searchQuery}
                  onChange={onSearchQueryChange}
                  onSubmit={onSubmitSearch}
                  isLoading={isLoading}
                  inputRef={searchInputRef}
                  recentHistory={searchHistory}
                />
              </div>

            {/* Example Items */}
            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm max-w-xl">
              <span className="text-[#4F6357] mr-1">{t.hero.tryExamples}</span>
              {EXAMPLE_SEARCH_ITEMS.map((example) => (
                <button
                  key={example}
                  type="button"
                  disabled={isLoading}
                  onClick={() => {
                    onSearchQueryChange(example);
                    onSubmitSearch(example);
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-[#EDF3EC] hover:bg-[#DDE9DE] disabled:opacity-60 text-[#162B20] font-medium text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A]"
                >
                  {example}
                </button>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleUploadImageClick}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#CDD7CA] hover:border-[#1F6E4A] text-sm font-semibold text-[#162B20] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A]"
              >
                <Camera className="w-4 h-4 text-[#1F6E4A]" aria-hidden="true" />
                {t.hero.uploadImage}
              </button>

              <button
                type="button"
                onClick={handleScrollToDecisionTree}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#EDF3EC] border border-[#C9D8C7] hover:border-[#1F6E4A] text-sm font-semibold text-[#143B28] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A]"
              >
                <GitBranch className="w-4 h-4 text-[#1F6E4A]" aria-hidden="true" />
                {t.hero.helpMeSort}
              </button>

              <button
                type="button"
                onClick={() => {
                  const target =
                    favourites.length > 0
                      ? 'favourites-section'
                      : 'search-history-section';
                  document.getElementById(target)?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  });
                }}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3F5347] hover:text-[#1F6E4A] hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A] rounded-sm"
              >
                <History className="w-4 h-4 text-[#1F6E4A]" aria-hidden="true" />
                {t.nav.history}
                {(searchHistory.length > 0 || favourites.length > 0) && (
                  <span className="font-mono text-xs tabular-nums text-[#617368]">
                    ({favourites.length + searchHistory.length})
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => onNavigate('explore')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F6E4A] hover:text-[#18573B] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A] rounded-sm"
              >
                {t.hero.exploreItems}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Hero Photography */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full min-h-[280px] sm:min-h-[360px] lg:min-h-[430px] rounded-3xl overflow-hidden bg-[#EDF3EC] border border-[#D4E2D3] shadow-elevated">
              <ResilientImage
                src={IMAGES.hero}
                alt="Sunlit university commons featuring neatly arranged green compost, cream recycling, and dark waste sorting bins beside indoor plants"
                fallbackTitle="BinWise Sorting Station"
                className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
              />
            </div>
          </div>
        </div>

        {/* Concise Capability Strip */}
        <div className="mt-12 pt-8 border-t border-[#DCE4D9] grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex items-start gap-3">
            <span className="w-9 h-9 rounded-xl bg-white border border-[#DDE3D8] text-[#1F6E4A] flex items-center justify-center shrink-0">
              <Layers className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#162B20]">{t.hero.cap1Title}</p>
              <p className="text-xs text-[#4F6357] leading-relaxed">
                {t.hero.cap1Desc}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="w-9 h-9 rounded-xl bg-white border border-[#DDE3D8] text-[#1F6E4A] flex items-center justify-center shrink-0">
              <Camera className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#162B20]">{t.hero.cap2Title}</p>
              <p className="text-xs text-[#4F6357] leading-relaxed">
                {t.hero.cap2Desc}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="w-9 h-9 rounded-xl bg-white border border-[#DDE3D8] text-[#1F6E4A] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#162B20]">{t.hero.cap3Title}</p>
              <p className="text-xs text-[#4F6357] leading-relaxed">
                {t.hero.cap3Desc}
              </p>
            </div>
          </div>
        </div>

        {/* Live Gemini Classification Result */}
        {showResultArea && (
          <div id="search-results" className="mt-10 space-y-4 scroll-mt-24">
            {isLoading && (
              <ClassificationLoadingCard
                query={lastSearchedQuery || searchQuery.trim()}
              />
            )}

            {!isLoading && classificationError && (
              <ClassificationErrorCard
                message={classificationError}
                onRetry={onRetrySearch}
                onClose={onClearSearch}
              />
            )}

            {!isLoading &&
              !classificationError &&
              classificationResult?.status === 'classified' && (
                <ClassificationCard
                  result={classificationResult}
                  onClose={onClearSearch}
                  onSearchAgain={onRetrySearch}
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
                  onSubmitDetail={onSubmitClarification}
                  onClose={onClearSearch}
                  isLoading={isLoading}
                />
              )}
          </div>
        )}
        </div>
      </section>

      {/* One Green Action a Day Banner */}
      <DailyGreenAction onActionToggled={onDailyActionToggled} />

      {/* Help Me Sort This — Guided Decision Tree */}
      <DecisionTreeSection
        onOpenCategory={onOpenCategory}
        onRecordExplored={onRecordExplored}
      />

      {/* Identify Waste from Image Section */}
      <ImageIdentifierSection
        onOpenCategory={onOpenCategory}
        onFocusManualSearch={handleFocusManualSearch}
        fileInputRef={fileInputRef}
        favourites={favourites}
        onToggleFavourite={onToggleFavourite}
      />

      {/* Personal Dashboard: My Green Journey */}
      <MyGreenJourney
        metrics={journeyMetrics}
        recentHistory={searchHistory}
        onRepeatSearch={onRepeatSavedSearch}
        dailyCompletedCount={dailyCompletedCount}
      />

      {/* Favourites & Search History Sections */}
      <SavedItemsSection
        history={searchHistory}
        favourites={favourites}
        isSearching={isLoading}
        onRepeatSearch={onRepeatSavedSearch}
        onToggleFavourite={onToggleFavourite}
        onRemoveFavourite={onRemoveFavourite}
        onRemoveHistoryItem={onRemoveHistoryItem}
        onClearHistory={onClearHistory}
        onFocusSearch={handleFocusManualSearch}
      />

      {/* Five Waste Categories Section */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8" aria-labelledby="categories-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-xl">
            <p className="text-sm font-semibold text-[#1F6E4A]">{t.categories.eyebrow}</p>
            <h2
              id="categories-heading"
              className="text-3xl sm:text-[2.25rem] font-bold tracking-tight text-[#162B20]"
            >
              {t.categories.heading}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('guide')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F6E4A] hover:text-[#18573B] whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            {t.categories.browseGuide}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {WASTE_CATEGORIES.map((category, index) => {
            const styles = getCategoryStyles(category.id);
            const Icon = styles.icon;
            const itemCount = WASTE_ITEMS.filter((item) => item.category === category.id).length;
            const spanClass =
              index < 3
                ? 'lg:col-span-2'
                : index === 3
                  ? 'lg:col-span-3'
                  : 'md:col-span-2 lg:col-span-3';
            const imageAspect = index < 3 ? 'aspect-[4/3]' : 'aspect-[4/3] lg:aspect-[16/9]';

            return (
              <article
                key={category.id}
                className={`group card-lift bg-white rounded-3xl border border-[#DDE3D8] shadow-soft overflow-hidden flex flex-col hover:border-[#1F6E4A]/50 ${spanClass}`}
              >
                <button
                  type="button"
                  onClick={() => onOpenCategory(category.id)}
                  className={`${imageAspect} w-full overflow-hidden bg-[#F2F0E6] block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1F6E4A]`}
                  aria-label={`Browse ${category.title} items`}
                >
                  <ResilientImage
                    src={category.image}
                    alt={category.imageAlt}
                    fallbackTitle={category.title}
                    category={category.id}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium mb-3">
                    <span
                      className={`w-7 h-7 rounded-lg inline-flex items-center justify-center ${styles.surface} ${styles.text}`}
                      aria-hidden="true"
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className={styles.text}>{category.binColorName}</span>
                    <span aria-hidden="true" className="text-[#94A39B]">·</span>
                    <span className="text-[#4F6357] font-mono tabular-nums">
                      {itemCount} guides
                    </span>
                  </div>

                  <h3 className="text-[1.3rem] font-semibold tracking-tight text-[#162B20]">
                    {t.categories.names[category.id]}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#4F6357]">
                    {category.shortDescription}
                  </p>

                  <p className="mt-4 pt-4 border-t border-[#EAECE4] text-xs text-[#4F6357] leading-relaxed">
                    <span className="font-semibold text-[#162B20]">Includes: </span>
                    {category.subcategories.slice(0, index < 3 ? 4 : 5).join(', ')}
                    {category.subcategories.length > (index < 3 ? 4 : 5) ? ', & more' : ''}
                  </p>

                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => onOpenCategory(category.id)}
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold ${styles.text} hover:underline underline-offset-4`}
                    >
                      Explore {category.shortTitle}
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Waste Confusion Explainer & Environmental Learning Cards */}
      <LearningHubSection />

      {/* Waste Wise Challenge Educational Quiz */}
      <WasteWiseChallenge />

      {/* Editorial About & Campus Mode Feature Strip */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="bg-[#EDF3EC] rounded-3xl border border-[#D4E2D3] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F6E4A] mb-3">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              Built for Everyday &amp; Campus Life
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#162B20]">
              Simple sorting turns small daily habits into real impact
            </h2>
            <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#3F5347]">
              When food scraps mix with clean paper or batteries slip into ordinary
              trash, entire recycling loads are lost. Separating waste at the bin
              protects usable resources and keeps harmful materials contained.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-[#243D30]">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1F6E4A] mt-0.5 shrink-0" aria-hidden="true" />
                <span>Keep dry recyclables clean so paper and plastics can be remade.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1F6E4A] mt-0.5 shrink-0" aria-hidden="true" />
                <span>Divert wet organic scraps to cut methane emissions in landfills.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1F6E4A] mt-0.5 shrink-0" aria-hidden="true" />
                <span>Route batteries and electronics to safe campus e-waste drop-offs.</span>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('campus')}
                className="px-5 py-3 rounded-xl bg-[#1F6E4A] hover:bg-[#18573B] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Open Campus Mode
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="px-5 py-3 rounded-xl bg-white border border-[#CDD7CA] hover:border-[#1F6E4A] text-[#162B20] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Why Segregation Matters
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px]">
            <ResilientImage
              src={IMAGES.campus}
              alt="Sunlit green university campus courtyard with students carrying reusable totes and bottles"
              fallbackTitle="Green Campus Initiative"
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
          </div>
        </div>
      </section>

      {/* Dedicated About Section on Homepage */}
      <section
        id="about-section"
        className="max-w-6xl mx-auto px-5 sm:px-8 scroll-mt-24"
        aria-labelledby="home-about-heading"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pt-4 border-t border-[#DDE3D8]">
          <div className="lg:col-span-5 space-y-4 pt-6">
            <p className="text-sm font-semibold text-[#1F6E4A]">About</p>
            <h2
              id="home-about-heading"
              className="text-3xl sm:text-[2.15rem] font-bold tracking-tight text-[#162B20] leading-[1.12]"
            >
              Why Waste Segregation Matters
            </h2>
            <p className="text-[15px] sm:text-base leading-relaxed text-[#4F6357]">
              Sorting waste right where you throw it away is one of the simplest ways
              to lower pollution. When organic scraps, clean recyclables, and old
              electronics are mixed in one bin, valuable materials are lost and
              hazardous components end up in landfills.
            </p>
            <p className="text-sm leading-relaxed text-[#4F6357]">
              Search any everyday item on the homepage for real-time AI classification
              across five waste streams—including recyclable vs. residual dry waste,
              e-waste, and hazardous special waste.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F6E4A] hover:text-[#18573B] hover:underline underline-offset-4"
              >
                Read the full About page
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 pt-2 lg:pt-6 grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="card-lift bg-white rounded-3xl border border-[#DDE3D8] shadow-soft p-6 space-y-3 hover:border-[#1F6E4A]/40">
              <span className="w-10 h-10 rounded-xl bg-[#EAF5EE] text-[#1E6B42] flex items-center justify-center">
                <Leaf className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="text-base font-semibold text-[#162B20]">
                Cleaner Soil &amp; Air
              </h3>
              <p className="text-sm text-[#4F6357] leading-relaxed">
                Separating wet food scraps lets them compost naturally instead of
                releasing methane gas inside crowded landfills.
              </p>
            </div>

            <div className="card-lift bg-white rounded-3xl border border-[#DDE3D8] shadow-soft p-6 space-y-3 hover:border-[#1A5E73]/40">
              <span className="w-10 h-10 rounded-xl bg-[#E8F3F6] text-[#1A5E73] flex items-center justify-center">
                <Recycle className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="text-base font-semibold text-[#162B20]">
                Higher Recycling Yield
              </h3>
              <p className="text-sm text-[#4F6357] leading-relaxed">
                Keeping paper, cardboard, plastic, and metal dry and rinsed ensures
                they can actually be remade into new goods.
              </p>
            </div>

            <div className="card-lift bg-white rounded-3xl border border-[#DDE3D8] shadow-soft p-6 space-y-3 hover:border-[#8C510E]/40">
              <span className="w-10 h-10 rounded-xl bg-[#FBF1E3] text-[#8C510E] flex items-center justify-center">
                <ShieldAlert className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="text-base font-semibold text-[#162B20]">
                Safer E-Waste Recovery
              </h3>
              <p className="text-sm text-[#4F6357] leading-relaxed">
                Routing batteries and electronics to dedicated drop-offs keeps heavy
                metals out of groundwater and recovers useful metals.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

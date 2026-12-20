import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Camera, GraduationCap, History } from 'lucide-react';
import { AboutView } from './components/AboutView';
import { CampusModeView } from './components/CampusModeView';
import { ExploreItemsView } from './components/ExploreItemsView';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { ImageIdentifierSection } from './components/ImageIdentifierSection';
import { Navbar } from './components/Navbar';
import { SavedItemsSection } from './components/SavedItemsSection';
import { WasteAssistantDrawer } from './components/WasteAssistantDrawer';
import { WasteGuideView } from './components/WasteGuideView';
import { WasteWiseChallenge } from './components/WasteWiseChallenge';
import { type NavPage, type WasteCategoryId } from './data/wasteData';
import {
  classifyWasteWithAI,
  ClassifyClientError,
  type ClassifyResponse,
} from './services/classifyService';
import {
  addHistoryEntry,
  clearSearchHistory,
  loadDailyCompletedCount,
  loadFavourites,
  loadJourneyMetrics,
  loadSearchHistory,
  recordJourneyActiveDate,
  recordJourneyClassification,
  recordJourneyExploredCategory,
  removeFavouriteEntry,
  removeHistoryEntry,
  toggleFavouriteEntry,
  type FavouriteEntry,
  type JourneyStats,
  type SavedItemInput,
  type SearchHistoryEntry,
} from './services/storageService';

const PAGE_HASH_MAP: Record<NavPage, string> = {
  home: '#home',
  explore: '#explore-waste',
  'image-id': '#image-identification',
  guide: '#waste-guide',
  campus: '#campus-mode',
  challenge: '#waste-wise-challenge',
  history: '#search-history',
  about: '#about',
};

function getPageFromHash(hash: string): NavPage {
  switch (hash.toLowerCase()) {
    case '#explore-waste':
    case '#explore-items':
    case '#explore':
      return 'explore';
    case '#image-identification':
    case '#identify-waste-image':
    case '#image':
      return 'image-id';
    case '#waste-guide':
    case '#guide':
      return 'guide';
    case '#campus-mode':
    case '#campus':
      return 'campus';
    case '#waste-wise-challenge':
    case '#challenge':
    case '#quiz':
      return 'challenge';
    case '#search-history':
    case '#favourites-section':
    case '#history':
      return 'history';
    case '#about':
      return 'about';
    default:
      return 'home';
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<NavPage>(() =>
    typeof window !== 'undefined' ? getPageFromHash(window.location.hash) : 'home'
  );
  const [guideCategory, setGuideCategory] = useState<'all' | WasteCategoryId>('all');

  const [searchQuery, setSearchQuery] = useState('');
  const [lastSearchedQuery, setLastSearchedQuery] = useState('');
  const [lastContext, setLastContext] = useState<string | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const [classificationResult, setClassificationResult] =
    useState<ClassifyResponse | null>(null);
  const [classificationError, setClassificationError] = useState<string | null>(null);

  const [searchHistory, setSearchHistory] = useState<SearchHistoryEntry[]>(() =>
    loadSearchHistory()
  );
  const [favourites, setFavourites] = useState<FavouriteEntry[]>(() =>
    loadFavourites()
  );
  const [journeyMetrics, setJourneyMetrics] = useState<JourneyStats>(() =>
    loadJourneyMetrics(loadSearchHistory())
  );
  const [dailyCompletedCount, setDailyCompletedCount] = useState<number>(() =>
    loadDailyCompletedCount()
  );

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const standaloneImageInputRef = useRef<HTMLInputElement | null>(null);
  const activeAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const syncFromHash = () => {
      setActivePage(getPageFromHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
      activeAbortRef.current?.abort();
    };
  }, []);

  const navigateTo = (page: NavPage) => {
    setActivePage(page);
    const nextHash = PAGE_HASH_MAP[page];
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCategory = (category: WasteCategoryId) => {
    setGuideCategory(category);
    setActivePage('guide');
    if (window.location.hash !== PAGE_HASH_MAP.guide) {
      window.history.pushState(null, '', PAGE_HASH_MAP.guide);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFocusHomeSearch = () => {
    setActivePage('home');
    if (window.location.hash !== PAGE_HASH_MAP.home) {
      window.history.pushState(null, '', PAGE_HASH_MAP.home);
    }
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      searchInputRef.current?.focus();
    }, 60);
  };

  const handleRecordHistory = (item: SavedItemInput) => {
    setSearchHistory((prev) => addHistoryEntry(prev, item));
    setJourneyMetrics((prev) => recordJourneyClassification(prev, item.categoryId));
  };

  const handleRecordExplored = (categoryId: WasteCategoryId) => {
    setJourneyMetrics((prev) => recordJourneyExploredCategory(prev, categoryId));
  };

  const handleDailyActionToggled = (completedDates: string[]) => {
    setDailyCompletedCount(completedDates.length);
    setJourneyMetrics((prev) => recordJourneyActiveDate(prev));
  };

  const handleScrollToHomeSection = (sectionId: string) => {
    setActivePage('home');
    const nextHash = `#${sectionId}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 80);
  };

  const handleToggleFavourite = (item: SavedItemInput) => {
    setFavourites((prev) => toggleFavouriteEntry(prev, item));
  };

  const handleRemoveFavourite = (id: string) => {
    setFavourites((prev) => removeFavouriteEntry(prev, id));
  };

  const handleRemoveHistoryItem = (id: string) => {
    setSearchHistory((prev) => removeHistoryEntry(prev, id));
  };

  const handleClearHistory = () => {
    setSearchHistory(clearSearchHistory());
  };

  const runClassification = async (itemText: string, contextText?: string) => {
    const trimmed = itemText.trim();
    if (!trimmed) {
      searchInputRef.current?.focus();
      return;
    }

    activeAbortRef.current?.abort();
    const controller = new AbortController();
    activeAbortRef.current = controller;

    setLastSearchedQuery(trimmed);
    setLastContext(contextText);
    setIsLoading(true);
    setClassificationError(null);
    setClassificationResult(null);

    setTimeout(() => {
      document.getElementById('search-results')?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }, 60);

    try {
      const response = await classifyWasteWithAI(trimmed, {
        context: contextText,
        signal: controller.signal,
      });

      if (controller.signal.aborted) return;
      setClassificationResult(response);

      if (response.status === 'classified') {
        handleRecordHistory({
          itemName: response.itemName,
          categoryId: response.categoryId,
          mainCategory: response.mainCategory,
          subcategory: response.subcategory,
        });
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
      if (err instanceof ClassifyClientError) {
        setClassificationError(err.message);
      } else {
        setClassificationError(
          'Something went wrong while analyzing your item. Please try again.'
        );
      }
    } finally {
      if (!controller.signal.aborted) {
        setIsLoading(false);
      }
    }
  };

  const handleSubmitSearch = (rawQuery: string) => {
    const trimmed = rawQuery.trim();
    if (!trimmed) {
      setClassificationResult(null);
      setClassificationError(null);
      setLastSearchedQuery('');
      setLastContext(undefined);
      searchInputRef.current?.focus();
      return;
    }
    void runClassification(trimmed);
  };

  const handleRepeatSavedSearch = (itemName: string) => {
    setSearchQuery(itemName);
    setActivePage('home');
    if (window.location.hash !== PAGE_HASH_MAP.home) {
      window.history.pushState(null, '', PAGE_HASH_MAP.home);
    }
    void runClassification(itemName);
  };

  const handleSubmitClarification = (detail: string) => {
    const baseItem =
      classificationResult?.status === 'needs_clarification'
        ? classificationResult.itemName
        : lastSearchedQuery || searchQuery.trim();
    if (!baseItem) return;
    void runClassification(baseItem, detail);
  };

  const handleRetrySearch = () => {
    const target = lastSearchedQuery || searchQuery.trim();
    if (!target) return;
    void runClassification(target, lastContext);
  };

  const handleClearSearch = () => {
    activeAbortRef.current?.abort();
    setSearchQuery('');
    setLastSearchedQuery('');
    setLastContext(undefined);
    setIsLoading(false);
    setClassificationResult(null);
    setClassificationError(null);
    searchInputRef.current?.focus();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2] text-[#162B20]">
      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        savedCount={favourites.length + searchHistory.length}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomeView
            searchQuery={searchQuery}
            onSearchQueryChange={setSearchQuery}
            onSubmitSearch={handleSubmitSearch}
            onSubmitClarification={handleSubmitClarification}
            onRetrySearch={handleRetrySearch}
            isLoading={isLoading}
            classificationResult={classificationResult}
            classificationError={classificationError}
            lastSearchedQuery={lastSearchedQuery}
            onClearSearch={handleClearSearch}
            onOpenCategory={handleOpenCategory}
            onNavigate={navigateTo}
            searchInputRef={searchInputRef}
            searchHistory={searchHistory}
            favourites={favourites}
            onRepeatSavedSearch={handleRepeatSavedSearch}
            onToggleFavourite={handleToggleFavourite}
            onRemoveFavourite={handleRemoveFavourite}
            onRemoveHistoryItem={handleRemoveHistoryItem}
            onClearHistory={handleClearHistory}
            journeyMetrics={journeyMetrics}
            dailyCompletedCount={dailyCompletedCount}
            onDailyActionToggled={handleDailyActionToggled}
            onRecordExplored={handleRecordExplored}
          />
        )}

        {activePage === 'explore' && (
          <ExploreItemsView
            onOpenCategory={handleOpenCategory}
            favourites={favourites}
            onToggleFavourite={handleToggleFavourite}
            onRecordHistory={handleRecordHistory}
          />
        )}

        {activePage === 'image-id' && (
          <div className="pt-10 sm:pt-14 space-y-6">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-3">
              <button
                type="button"
                onClick={() => navigateTo('home')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4F6357] hover:text-[#1F6E4A] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Back to Home
              </button>
              <div className="space-y-2 max-w-2xl">
                <p className="text-sm font-semibold text-[#1F6E4A] inline-flex items-center gap-2">
                  <Camera className="w-4 h-4" aria-hidden="true" />
                  Visual Recognition
                </p>
                <h1 className="font-display text-3xl sm:text-[2.65rem] font-bold tracking-tight text-[#162B20] leading-[1.1]">
                  Identify Waste from Any Photo
                </h1>
                <p className="text-[15px] sm:text-base text-[#4F6357] leading-relaxed">
                  Drop a clear photo of one or more waste items to get instant
                  category matching, preparation steps, and disposal guidance.
                </p>
              </div>
            </div>

            <ImageIdentifierSection
              onOpenCategory={handleOpenCategory}
              onFocusManualSearch={handleFocusHomeSearch}
              fileInputRef={standaloneImageInputRef}
              favourites={favourites}
              onToggleFavourite={handleToggleFavourite}
            />
          </div>
        )}

        {activePage === 'guide' && (
          <WasteGuideView
            initialCategory={guideCategory}
            onCategoryChange={setGuideCategory}
          />
        )}

        {activePage === 'campus' && (
          <CampusModeView onOpenCategory={handleOpenCategory} />
        )}

        {activePage === 'challenge' && (
          <div className="pt-10 sm:pt-14 space-y-6">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-3">
              <button
                type="button"
                onClick={() => navigateTo('home')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4F6357] hover:text-[#1F6E4A] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Back to Home
              </button>
              <div className="space-y-2 max-w-2xl">
                <p className="text-sm font-semibold text-[#1F6E4A] inline-flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                  Interactive Learning
                </p>
                <h1 className="font-display text-3xl sm:text-[2.65rem] font-bold tracking-tight text-[#162B20] leading-[1.1]">
                  Waste Wise Challenge
                </h1>
                <p className="text-[15px] sm:text-base text-[#4F6357] leading-relaxed">
                  Choose Beginner, Intermediate, or Advanced and test your sorting
                  knowledge across 15 unique questions.
                </p>
              </div>
            </div>

            <WasteWiseChallenge />
          </div>
        )}

        {activePage === 'history' && (
          <div className="pt-10 sm:pt-14 space-y-8">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-3">
              <button
                type="button"
                onClick={() => navigateTo('home')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4F6357] hover:text-[#1F6E4A] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Back to Home
              </button>
              <div className="space-y-2 max-w-2xl">
                <p className="text-sm font-semibold text-[#1F6E4A] inline-flex items-center gap-2">
                  <History className="w-4 h-4" aria-hidden="true" />
                  Your Activity
                </p>
                <h1 className="font-display text-3xl sm:text-[2.65rem] font-bold tracking-tight text-[#162B20] leading-[1.1]">
                  Search History &amp; Favourites
                </h1>
                <p className="text-[15px] sm:text-base text-[#4F6357] leading-relaxed">
                  Revisit your last 20 waste searches or manage pinned favourites—stored
                  privately in this browser only.
                </p>
              </div>
            </div>

            <SavedItemsSection
              history={searchHistory}
              favourites={favourites}
              isSearching={isLoading}
              onRepeatSearch={handleRepeatSavedSearch}
              onToggleFavourite={handleToggleFavourite}
              onRemoveFavourite={handleRemoveFavourite}
              onRemoveHistoryItem={handleRemoveHistoryItem}
              onClearHistory={handleClearHistory}
              onFocusSearch={handleFocusHomeSearch}
            />
          </div>
        )}

        {activePage === 'about' && (
          <AboutView
            onNavigate={navigateTo}
            onOpenCategory={handleOpenCategory}
          />
        )}
      </main>

      <Footer
        onNavigate={navigateTo}
        onOpenCategory={handleOpenCategory}
        onScrollToSection={handleScrollToHomeSection}
      />

      <WasteAssistantDrawer />
    </div>
  );
}

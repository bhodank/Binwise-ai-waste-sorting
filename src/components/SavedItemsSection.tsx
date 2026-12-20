import { useState } from 'react';
import {
  ArrowRight,
  Clock,
  History,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { getCategoryStyles } from './CategoryMeta';
import {
  formatSavedDate,
  isItemFavourited,
  MAX_HISTORY_ITEMS,
  type FavouriteEntry,
  type SavedItemInput,
  type SearchHistoryEntry,
} from '../services/storageService';

interface SavedItemsSectionProps {
  history: SearchHistoryEntry[];
  favourites: FavouriteEntry[];
  isSearching: boolean;
  onRepeatSearch: (itemName: string) => void;
  onToggleFavourite: (item: SavedItemInput) => void;
  onRemoveFavourite: (id: string) => void;
  onRemoveHistoryItem: (id: string) => void;
  onClearHistory: () => void;
  onFocusSearch: () => void;
}

export function SavedItemsSection({
  history,
  favourites,
  isSearching,
  onRepeatSearch,
  onToggleFavourite,
  onRemoveFavourite,
  onRemoveHistoryItem,
  onClearHistory,
  onFocusSearch,
}: SavedItemsSectionProps) {
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const handleConfirmClear = () => {
    onClearHistory();
    setConfirmClearOpen(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
      {/* Separate Section 1: Favourites */}
      <section
        id="favourites-section"
        aria-labelledby="favourites-heading"
        className="scroll-mt-24 space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1.5">
            <p className="text-sm font-semibold text-[#8C510E] inline-flex items-center gap-2">
              <Star className="w-4 h-4 fill-[#B36B18] text-[#B36B18]" aria-hidden="true" />
              Saved Items
            </p>
            <div className="flex items-baseline gap-3">
              <h2
                id="favourites-heading"
                className="text-2xl sm:text-[2rem] font-bold tracking-tight text-[#162B20]"
              >
                Favourites
              </h2>
              <span className="text-xs font-mono tabular-nums text-[#617368]">
                {favourites.length} {favourites.length === 1 ? 'item' : 'items'}
              </span>
            </div>
            <p className="text-sm text-[#4F6357] max-w-xl">
              Quickly re-check waste items you sort frequently. Stored privately in
              this browser only.
            </p>
          </div>
        </div>

        {favourites.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {favourites.map((entry) => {
              const styles = getCategoryStyles(entry.categoryId);
              const Icon = styles.icon;
              return (
                <article
                  key={entry.id}
                  className="group bg-white rounded-2xl border border-[#DDE3D8] hover:border-[#1F6E4A]/50 p-4 flex flex-col justify-between gap-4 transition-colors"
                >
                  <button
                    type="button"
                    disabled={isSearching}
                    onClick={() => onRepeatSearch(entry.itemName)}
                    className="flex items-start gap-3.5 text-left w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A] rounded-xl disabled:opacity-60"
                  >
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${styles.surface} ${styles.text}`}
                      aria-hidden="true"
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <h3 className="text-[15px] font-semibold text-[#162B20] truncate group-hover:text-[#1F6E4A] transition-colors">
                        {entry.itemName}
                      </h3>
                      <p className={`text-xs font-medium truncate ${styles.text}`}>
                        {entry.mainCategory}
                      </p>
                      <p className="text-xs text-[#617368] truncate">
                        {entry.subcategory}
                      </p>
                    </div>
                  </button>

                  <div className="pt-3 border-t border-[#EAECE4] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      disabled={isSearching}
                      onClick={() => onRepeatSearch(entry.itemName)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1F6E4A] hover:text-[#18573B] hover:underline underline-offset-4 disabled:opacity-60"
                    >
                      View sorting guide
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onRemoveFavourite(entry.id)}
                      aria-label={`Remove ${entry.itemName} from favourites`}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#8E2A1B] hover:bg-[#FCECE9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B3322]"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Remove
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-dashed border-[#CFD9CC] p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <span
                className="w-11 h-11 rounded-2xl bg-[#FBF1E3] text-[#8C510E] flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <Star className="w-5 h-5" />
              </span>
              <div className="space-y-1">
                <h3 className="text-base font-semibold text-[#162B20]">
                  No favourites saved yet
                </h3>
                <p className="text-sm text-[#4F6357] max-w-lg">
                  Tap the star icon on any classification result or recent search to
                  pin frequently sorted items here.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onFocusSearch}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#EDF3EC] hover:bg-[#DDE9DE] text-[#162B20] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <Search className="w-4 h-4 text-[#1F6E4A]" aria-hidden="true" />
              Search an item
            </button>
          </div>
        )}
      </section>

      {/* Separate Section 2: Search History */}
      <section
        id="search-history-section"
        aria-labelledby="history-heading"
        className="scroll-mt-24 bg-white rounded-3xl border border-[#DDE3D8] p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#EAECE4]">
          <div className="space-y-1.5">
            <p className="text-sm font-semibold text-[#1F6E4A] inline-flex items-center gap-2">
              <History className="w-4 h-4" aria-hidden="true" />
              Recent Lookups
            </p>
            <div className="flex items-baseline gap-3">
              <h2
                id="history-heading"
                className="text-2xl sm:text-[1.85rem] font-bold tracking-tight text-[#162B20]"
              >
                Search History
              </h2>
              <span className="text-xs font-mono tabular-nums text-[#617368]">
                {history.length} / {MAX_HISTORY_ITEMS}
              </span>
            </div>
            <p className="text-sm text-[#4F6357]">
              Saves your last {MAX_HISTORY_ITEMS} item names, categories, and dates
              in this browser. No images or sensitive data are stored.
            </p>
          </div>

          {history.length > 0 && (
            <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
              {!confirmClearOpen ? (
                <button
                  type="button"
                  onClick={() => setConfirmClearOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-[#E7BDB5] hover:bg-[#FCECE9] text-[#8E2A1B] text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B3322]"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                  Clear History
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleConfirmClear}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#9B3322] hover:bg-[#7F281A] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B3322]"
                  >
                    Confirm Clear
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClearOpen(false)}
                    className="px-3.5 py-2.5 rounded-xl border border-[#CDD7CA] hover:border-[#1F6E4A] text-sm font-medium text-[#162B20] transition-colors whitespace-nowrap"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {history.length > 0 ? (
          <ul className="divide-y divide-[#EAECE4]">
            {history.map((entry) => {
              const styles = getCategoryStyles(entry.categoryId);
              const Icon = styles.icon;
              const starred = isItemFavourited(favourites, entry.itemName);

              return (
                <li
                  key={entry.id}
                  className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <button
                    type="button"
                    disabled={isSearching}
                    onClick={() => onRepeatSearch(entry.itemName)}
                    className="group flex items-center gap-3.5 text-left min-w-0 flex-1 rounded-xl p-1 -m-1 hover:bg-[#FAF8F2] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A] disabled:opacity-60"
                  >
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${styles.surface} ${styles.text}`}
                      aria-hidden="true"
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[15px] font-semibold text-[#162B20] truncate group-hover:text-[#1F6E4A] transition-colors">
                        {entry.itemName}
                      </p>
                      <p className="text-xs text-[#4F6357] truncate">
                        <span className={`font-medium ${styles.text}`}>
                          {entry.mainCategory}
                        </span>
                        <span aria-hidden="true" className="mx-1.5 text-[#94A39B]">·</span>
                        <span>{entry.subcategory}</span>
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center justify-between sm:justify-end gap-2 pl-13 sm:pl-0 shrink-0">
                    <span className="inline-flex items-center gap-1 text-xs text-[#617368] font-mono tabular-nums mr-1 whitespace-nowrap">
                      <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {formatSavedDate(entry.searchedAt)}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        onToggleFavourite({
                          itemName: entry.itemName,
                          categoryId: entry.categoryId,
                          mainCategory: entry.mainCategory,
                          subcategory: entry.subcategory,
                        })
                      }
                      aria-pressed={starred}
                      aria-label={
                        starred
                          ? `Remove ${entry.itemName} from favourites`
                          : `Add ${entry.itemName} to favourites`
                      }
                      title={starred ? 'Remove from favourites' : 'Save to favourites'}
                      className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A] ${
                        starred
                          ? 'bg-[#FBF1E3] text-[#B36B18] hover:bg-[#F5E4CA]'
                          : 'text-[#617368] hover:bg-[#EDF3EC] hover:text-[#162B20]'
                      }`}
                    >
                      <Star
                        className={`w-4 h-4 ${starred ? 'fill-[#B36B18]' : ''}`}
                        aria-hidden="true"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => onRemoveHistoryItem(entry.id)}
                      aria-label={`Remove ${entry.itemName} from search history`}
                      title="Remove from history"
                      className="w-9 h-9 rounded-xl flex items-center justify-center text-[#617368] hover:bg-[#FCECE9] hover:text-[#8E2A1B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B3322]"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="py-6 text-center space-y-2">
            <p className="text-base font-semibold text-[#162B20]">
              Your search history is empty
            </p>
            <p className="text-sm text-[#4F6357] max-w-md mx-auto">
              Every waste item you classify will appear here so you can revisit or
              re-check it in one click.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

import {
  FormEvent,
  KeyboardEvent,
  RefObject,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Clock, Loader2, Search, Sparkles, TrendingUp, X } from 'lucide-react';
import { usePreferences } from '../contexts/PreferencesContext';
import {
  findSpellingSuggestion,
  getAutocompleteMatches,
  MATERIAL_FILTERS,
  SEARCH_DIRECTORY,
} from '../data/searchSuggestions';
import { WASTE_CATEGORIES, type WasteCategoryId } from '../data/wasteData';
import type { SearchHistoryEntry } from '../services/storageService';
import { getCategoryStyles } from './CategoryMeta';

interface SmartSearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (query: string) => void;
  isLoading: boolean;
  inputRef: RefObject<HTMLInputElement | null>;
  recentHistory: SearchHistoryEntry[];
}

export function SmartSearchBar({
  value,
  onChange,
  onSubmit,
  isLoading,
  inputRef,
  recentHistory,
}: SmartSearchBarProps) {
  const { t } = usePreferences();
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [selectedMaterial, setSelectedMaterial] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<WasteCategoryId | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const matches = useMemo(
    () => getAutocompleteMatches(value, selectedMaterial, selectedCategory),
    [value, selectedMaterial, selectedCategory]
  );

  const spellingSuggestion = useMemo(() => {
    if (selectedMaterial || selectedCategory) return null;
    if (matches.length > 0) return null;
    return findSpellingSuggestion(value);
  }, [value, matches.length, selectedMaterial, selectedCategory]);

  const popularItems = useMemo(
    () => SEARCH_DIRECTORY.filter((item) => item.popular).slice(0, 5),
    []
  );

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const pickItem = (name: string) => {
    onChange(name);
    setIsOpen(false);
    setActiveIndex(-1);
    onSubmit(name);
  };

  const handleFormSubmit = (event: FormEvent) => {
    event.preventDefault();
    setIsOpen(false);
    setActiveIndex(-1);
    onSubmit(value);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      setIsOpen(true);
      return;
    }
    if (event.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
      return;
    }
    if (!isOpen || matches.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % matches.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? matches.length - 1 : prev - 1));
    } else if (event.key === 'Enter' && activeIndex >= 0 && matches[activeIndex]) {
      event.preventDefault();
      pickItem(matches[activeIndex].name);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-xl">
      <form
        onSubmit={handleFormSubmit}
        role="search"
        aria-label="Search for a waste item"
      >
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 bg-white border border-[#C9D5C6] shadow-elevated focus-within:border-[#1F6E4A] focus-within:ring-4 focus-within:ring-[#1F6E4A]/10 rounded-2xl p-2 transition-all">
          <div className="flex items-center gap-3 flex-1 min-w-0 px-3">
            <Search className="w-5 h-5 text-[#4F6357] shrink-0" aria-hidden="true" />
            <input
              ref={inputRef}
              type="text"
              value={value}
              onFocus={() => setIsOpen(true)}
              onChange={(e) => {
                onChange(e.target.value);
                setActiveIndex(-1);
                setIsOpen(true);
              }}
              onKeyDown={handleKeyDown}
              placeholder={t.hero.searchPlaceholder}
              autoComplete="off"
              aria-autocomplete="list"
              aria-expanded={isOpen}
              aria-label={t.hero.searchPlaceholder}
              className="w-full py-2.5 bg-transparent text-[15px] sm:text-base text-[#162B20] placeholder:text-[#6E8075] focus:outline-none"
            />
            {value && (
              <button
                type="button"
                onClick={() => {
                  onChange('');
                  setActiveIndex(-1);
                  inputRef.current?.focus();
                }}
                aria-label="Clear search query"
                className="text-[#617368] hover:text-[#162B20] p-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1F6E4A] hover:bg-[#18573B] disabled:opacity-75 active:scale-[0.99] text-white text-sm sm:text-[15px] font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A] focus-visible:ring-offset-2"
          >
            {isLoading ? (
              <>
                <Loader2
                  className="w-4 h-4 animate-spin motion-reduce:animate-none"
                  aria-hidden="true"
                />
                {t.hero.analyzing}
              </>
            ) : (
              t.hero.searchButton
            )}
          </button>
        </div>
      </form>

      {/* Autocomplete & Smart Filter Dropdown */}
      {isOpen && (
        <div
          role="listbox"
          aria-label="Waste search suggestions"
          className="animate-settle absolute left-0 right-0 top-[calc(100%+8px)] z-30 bg-white border border-[#D4DFD1] rounded-2xl shadow-elevated p-4 space-y-4 max-h-[420px] overflow-y-auto"
        >
          {/* Spelling Correction Banner */}
          {spellingSuggestion && (
            <div className="rounded-xl bg-[#FBF1E3] border border-[#E9D2B0] px-3.5 py-2.5 flex items-center justify-between gap-3 text-sm">
              <span className="text-[#4A2E06] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#B36B18] shrink-0" aria-hidden="true" />
                {t.search.didYouMean}{' '}
                <strong className="font-semibold text-[#162B20]">
                  {spellingSuggestion}
                </strong>
                ?
              </span>
              <button
                type="button"
                onClick={() => pickItem(spellingSuggestion)}
                className="px-3 py-1 rounded-lg bg-[#1F6E4A] text-white text-xs font-semibold hover:bg-[#18573B] whitespace-nowrap"
              >
                Use
              </button>
            </div>
          )}

          {/* Active search matches OR filter matches */}
          {(value.trim().length > 0 || selectedMaterial || selectedCategory) && (
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#617368] px-1">
                {t.search.matchesTitle}
              </p>
              {matches.length > 0 ? (
                <ul className="space-y-1">
                  {matches.map((item, idx) => {
                    const s = getCategoryStyles(item.categoryId);
                    const Icon = s.icon;
                    const isActive = idx === activeIndex;
                    return (
                      <li key={`${item.name}-${idx}`}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={isActive}
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => pickItem(item.name)}
                          className={`w-full px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 text-left transition-colors ${
                            isActive ? 'bg-[#EAF5EE]' : 'hover:bg-[#FAF8F2]'
                          }`}
                        >
                          <span className="flex items-center gap-3 min-w-0">
                            <span
                              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${s.surface} ${s.text}`}
                              aria-hidden="true"
                            >
                              <Icon className="w-4 h-4" />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-sm font-semibold text-[#162B20] truncate">
                                {item.name}
                              </span>
                              <span className="block text-xs text-[#617368] truncate">
                                {item.material} · {s.shortLabel}
                              </span>
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="text-xs text-[#4F6357] px-2 py-2">
                  {t.search.noSuggestions}
                </p>
              )}
            </div>
          )}

          {/* Recent Searches (when input empty & history exists) */}
          {!value.trim() && recentHistory.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#617368] px-1 inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                {t.search.recentTitle}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {recentHistory.slice(0, 4).map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => pickItem(entry.itemName)}
                    className="px-3 py-1.5 rounded-lg bg-[#EDF3EC] hover:bg-[#DDE9DE] text-xs font-medium text-[#162B20] transition-colors"
                  >
                    {entry.itemName}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Popular Waste Items */}
          {!value.trim() && (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#617368] px-1 inline-flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
                {t.search.popularTitle}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {popularItems.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => pickItem(item.name)}
                    className="px-3 py-1.5 rounded-lg bg-[#FAF8F2] border border-[#DDE3D8] hover:border-[#1F6E4A] text-xs font-medium text-[#162B20] transition-colors"
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Filter by Material */}
          <div className="space-y-2 pt-2 border-t border-[#EAECE4]">
            <p className="text-xs font-semibold text-[#617368] px-1">
              {t.search.materialsTitle}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {MATERIAL_FILTERS.map((material) => {
                const active = selectedMaterial === material;
                return (
                  <button
                    key={material}
                    type="button"
                    onClick={() => {
                      setSelectedMaterial(active ? null : material);
                      setActiveIndex(-1);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                      active
                        ? 'bg-[#1F6E4A] text-white border-[#1F6E4A]'
                        : 'bg-white text-[#4F6357] border-[#DDE3D8] hover:border-[#1F6E4A]'
                    }`}
                  >
                    {material}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filter by Category */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#617368] px-1">
              {t.search.categoriesTitle}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {WASTE_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                const s = getCategoryStyles(cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(active ? null : cat.id);
                      setActiveIndex(-1);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                      active
                        ? 'bg-[#143B28] text-white border-[#143B28]'
                        : `${s.surface} ${s.text} ${s.border} hover:opacity-85`
                    }`}
                  >
                    {cat.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

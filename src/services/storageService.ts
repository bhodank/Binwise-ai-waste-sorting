import type { WasteCategoryId } from '../data/wasteData';
import type { WasteCategoryLabel } from './classifyService';

const HISTORY_STORAGE_KEY = 'binwise_search_history_v1';
const FAVOURITES_STORAGE_KEY = 'binwise_favourites_v1';
export const MAX_HISTORY_ITEMS = 20;

const VALID_CATEGORY_IDS = new Set<WasteCategoryId>([
  'wet',
  'dry-recyclable',
  'dry-residual',
  'e-waste',
  'hazardous',
]);

export interface SearchHistoryEntry {
  id: string;
  itemName: string;
  categoryId: WasteCategoryId;
  mainCategory: WasteCategoryLabel;
  subcategory: string;
  searchedAt: string; // ISO date string
}

export interface FavouriteEntry {
  id: string;
  itemName: string;
  categoryId: WasteCategoryId;
  mainCategory: WasteCategoryLabel;
  subcategory: string;
  addedAt: string; // ISO date string
}

export interface SavedItemInput {
  itemName: string;
  categoryId: WasteCategoryId;
  mainCategory: WasteCategoryLabel;
  subcategory: string;
}

export function normalizeItemKey(itemName: string): string {
  return itemName.trim().toLowerCase().replace(/\s+/g, ' ');
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/\s+/g, ' ').slice(0, maxLength);
}

function isValidIsoDate(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed);
}

function isValidCategoryId(value: unknown): value is WasteCategoryId {
  return typeof value === 'string' && VALID_CATEGORY_IDS.has(value as WasteCategoryId);
}

function isSafeStorageAvailable(): boolean {
  try {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  } catch {
    return false;
  }
}

export function loadSearchHistory(): SearchHistoryEntry[] {
  if (!isSafeStorageAvailable()) return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const valid: SearchHistoryEntry[] = [];
    const seen = new Set<string>();

    for (const entry of parsed) {
      if (!entry || typeof entry !== 'object') continue;
      const record = entry as Record<string, unknown>;
      const itemName = sanitizeText(record.itemName, 120);
      const mainCategory = sanitizeText(record.mainCategory, 80) as WasteCategoryLabel;
      const subcategory = sanitizeText(record.subcategory, 100);
      if (!itemName || !mainCategory || !isValidCategoryId(record.categoryId)) {
        continue;
      }
      const key = normalizeItemKey(itemName);
      if (seen.has(key)) continue;
      seen.add(key);

      valid.push({
        id: sanitizeText(record.id, 140) || key,
        itemName,
        categoryId: record.categoryId,
        mainCategory,
        subcategory: subcategory || mainCategory,
        searchedAt: isValidIsoDate(record.searchedAt)
          ? record.searchedAt
          : new Date().toISOString(),
      });

      if (valid.length >= MAX_HISTORY_ITEMS) break;
    }

    return valid;
  } catch {
    return [];
  }
}

export function saveSearchHistory(entries: SearchHistoryEntry[]): void {
  if (!isSafeStorageAvailable()) return;
  try {
    // Allowlist strictly non-sensitive text fields only (no images, no secrets)
    const sanitized: SearchHistoryEntry[] = entries
      .slice(0, MAX_HISTORY_ITEMS)
      .map((entry) => ({
        id: sanitizeText(entry.id, 140) || normalizeItemKey(entry.itemName),
        itemName: sanitizeText(entry.itemName, 120),
        categoryId: entry.categoryId,
        mainCategory: sanitizeText(entry.mainCategory, 80) as WasteCategoryLabel,
        subcategory: sanitizeText(entry.subcategory, 100),
        searchedAt: entry.searchedAt,
      }));
    window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(sanitized));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function addHistoryEntry(
  current: SearchHistoryEntry[],
  item: SavedItemInput
): SearchHistoryEntry[] {
  const cleanName = sanitizeText(item.itemName, 120);
  if (!cleanName || !isValidCategoryId(item.categoryId)) return current;

  const key = normalizeItemKey(cleanName);
  const newEntry: SearchHistoryEntry = {
    id: key,
    itemName: cleanName,
    categoryId: item.categoryId,
    mainCategory: sanitizeText(item.mainCategory, 80) as WasteCategoryLabel,
    subcategory: sanitizeText(item.subcategory, 100) || item.mainCategory,
    searchedAt: new Date().toISOString(),
  };

  const filtered = current.filter((entry) => normalizeItemKey(entry.itemName) !== key);
  const next = [newEntry, ...filtered].slice(0, MAX_HISTORY_ITEMS);
  saveSearchHistory(next);
  return next;
}

export function removeHistoryEntry(
  current: SearchHistoryEntry[],
  id: string
): SearchHistoryEntry[] {
  const next = current.filter((entry) => entry.id !== id);
  saveSearchHistory(next);
  return next;
}

export function clearSearchHistory(): SearchHistoryEntry[] {
  if (isSafeStorageAvailable()) {
    try {
      window.localStorage.removeItem(HISTORY_STORAGE_KEY);
    } catch {
      // Ignore storage errors gracefully
    }
  }
  return [];
}

export function loadFavourites(): FavouriteEntry[] {
  if (!isSafeStorageAvailable()) return [];
  try {
    const raw = window.localStorage.getItem(FAVOURITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const valid: FavouriteEntry[] = [];
    const seen = new Set<string>();

    for (const entry of parsed) {
      if (!entry || typeof entry !== 'object') continue;
      const record = entry as Record<string, unknown>;
      const itemName = sanitizeText(record.itemName, 120);
      const mainCategory = sanitizeText(record.mainCategory, 80) as WasteCategoryLabel;
      const subcategory = sanitizeText(record.subcategory, 100);
      if (!itemName || !mainCategory || !isValidCategoryId(record.categoryId)) {
        continue;
      }
      const key = normalizeItemKey(itemName);
      if (seen.has(key)) continue;
      seen.add(key);

      valid.push({
        id: sanitizeText(record.id, 140) || key,
        itemName,
        categoryId: record.categoryId,
        mainCategory,
        subcategory: subcategory || mainCategory,
        addedAt: isValidIsoDate(record.addedAt)
          ? record.addedAt
          : new Date().toISOString(),
      });
    }

    return valid;
  } catch {
    return [];
  }
}

export function saveFavourites(entries: FavouriteEntry[]): void {
  if (!isSafeStorageAvailable()) return;
  try {
    // Allowlist strictly non-sensitive text fields only (no images, no secrets)
    const sanitized: FavouriteEntry[] = entries.map((entry) => ({
      id: sanitizeText(entry.id, 140) || normalizeItemKey(entry.itemName),
      itemName: sanitizeText(entry.itemName, 120),
      categoryId: entry.categoryId,
      mainCategory: sanitizeText(entry.mainCategory, 80) as WasteCategoryLabel,
      subcategory: sanitizeText(entry.subcategory, 100),
      addedAt: entry.addedAt,
    }));
    window.localStorage.setItem(FAVOURITES_STORAGE_KEY, JSON.stringify(sanitized));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function toggleFavouriteEntry(
  current: FavouriteEntry[],
  item: SavedItemInput
): FavouriteEntry[] {
  const cleanName = sanitizeText(item.itemName, 120);
  if (!cleanName || !isValidCategoryId(item.categoryId)) return current;

  const key = normalizeItemKey(cleanName);
  const exists = current.some((entry) => normalizeItemKey(entry.itemName) === key);

  const next = exists
    ? current.filter((entry) => normalizeItemKey(entry.itemName) !== key)
    : [
        {
          id: key,
          itemName: cleanName,
          categoryId: item.categoryId,
          mainCategory: sanitizeText(item.mainCategory, 80) as WasteCategoryLabel,
          subcategory: sanitizeText(item.subcategory, 100) || item.mainCategory,
          addedAt: new Date().toISOString(),
        },
        ...current,
      ];

  saveFavourites(next);
  return next;
}

export function removeFavouriteEntry(
  current: FavouriteEntry[],
  id: string
): FavouriteEntry[] {
  const next = current.filter((entry) => entry.id !== id);
  saveFavourites(next);
  return next;
}

export function isItemFavourited(
  favourites: FavouriteEntry[],
  itemName: string
): boolean {
  const key = normalizeItemKey(itemName);
  return favourites.some((entry) => normalizeItemKey(entry.itemName) === key);
}

export function formatSavedDate(isoString: string): string {
  const parsed = new Date(isoString);
  if (Number.isNaN(parsed.getTime())) return '';

  const now = new Date();
  const isSameDay =
    parsed.getFullYear() === now.getFullYear() &&
    parsed.getMonth() === now.getMonth() &&
    parsed.getDate() === now.getDate();

  if (isSameDay) {
    return `Today, ${parsed.toLocaleTimeString(undefined, {
      hour: 'numeric',
      minute: '2-digit',
    })}`;
  }

  return parsed.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: parsed.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
  });
}

const JOURNEY_STORAGE_KEY = 'binwise_journey_stats_v1';
const DAILY_ACTIONS_STORAGE_KEY = 'binwise_daily_actions_v1';

export interface JourneyStats {
  totalClassified: number;
  categoryCounts: Record<WasteCategoryId, number>;
  activeDates: string[];
}

function emptyCategoryCounts(): Record<WasteCategoryId, number> {
  return {
    wet: 0,
    'dry-recyclable': 0,
    'dry-residual': 0,
    'e-waste': 0,
    hazardous: 0,
  };
}

function getTodayDateKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function sanitizeDateKeys(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const valid = value.filter(
    (item): item is string =>
      typeof item === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(item)
  );
  return [...new Set(valid)].slice(-365);
}

export function loadJourneyMetrics(seedHistory?: SearchHistoryEntry[]): JourneyStats {
  const fallbackCounts = emptyCategoryCounts();
  const seedDates = new Set<string>();
  if (seedHistory && seedHistory.length > 0) {
    for (const entry of seedHistory) {
      if (isValidCategoryId(entry.categoryId)) {
        fallbackCounts[entry.categoryId] += 1;
      }
      const parsed = new Date(entry.searchedAt);
      if (!Number.isNaN(parsed.getTime())) {
        seedDates.add(
          `${parsed.getFullYear()}-${String(parsed.getMonth() + 1).padStart(2, '0')}-${String(parsed.getDate()).padStart(2, '0')}`
        );
      }
    }
  }

  if (!isSafeStorageAvailable()) {
    return {
      totalClassified: seedHistory?.length ?? 0,
      categoryCounts: fallbackCounts,
      activeDates: [...seedDates].slice(-365),
    };
  }

  try {
    const raw = window.localStorage.getItem(JOURNEY_STORAGE_KEY);
    if (!raw) {
      return {
        totalClassified: seedHistory?.length ?? 0,
        categoryCounts: fallbackCounts,
        activeDates: [...seedDates].slice(-365),
      };
    }

    const parsed = JSON.parse(raw) as Partial<JourneyStats>;
    const counts = emptyCategoryCounts();
    if (parsed.categoryCounts && typeof parsed.categoryCounts === 'object') {
      for (const id of VALID_CATEGORY_IDS) {
        const val = parsed.categoryCounts[id];
        counts[id] = typeof val === 'number' && Number.isFinite(val) && val >= 0
          ? Math.floor(val)
          : 0;
      }
    }
    const totalClassified =
      typeof parsed.totalClassified === 'number' &&
      Number.isFinite(parsed.totalClassified) &&
      parsed.totalClassified >= 0
        ? Math.floor(parsed.totalClassified)
        : Object.values(counts).reduce((sum, n) => sum + n, 0);

    return {
      totalClassified,
      categoryCounts: counts,
      activeDates: sanitizeDateKeys(parsed.activeDates),
    };
  } catch {
    return {
      totalClassified: seedHistory?.length ?? 0,
      categoryCounts: fallbackCounts,
      activeDates: [...seedDates].slice(-365),
    };
  }
}

function saveJourneyMetrics(stats: JourneyStats): void {
  if (!isSafeStorageAvailable()) return;
  try {
    const sanitized: JourneyStats = {
      totalClassified: Math.max(0, Math.floor(stats.totalClassified)),
      categoryCounts: {
        wet: Math.max(0, Math.floor(stats.categoryCounts.wet ?? 0)),
        'dry-recyclable': Math.max(0, Math.floor(stats.categoryCounts['dry-recyclable'] ?? 0)),
        'dry-residual': Math.max(0, Math.floor(stats.categoryCounts['dry-residual'] ?? 0)),
        'e-waste': Math.max(0, Math.floor(stats.categoryCounts['e-waste'] ?? 0)),
        hazardous: Math.max(0, Math.floor(stats.categoryCounts.hazardous ?? 0)),
      },
      activeDates: sanitizeDateKeys(stats.activeDates),
    };
    window.localStorage.setItem(JOURNEY_STORAGE_KEY, JSON.stringify(sanitized));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function recordJourneyClassification(
  current: JourneyStats,
  categoryId: WasteCategoryId
): JourneyStats {
  if (!isValidCategoryId(categoryId)) return current;
  const today = getTodayDateKey();
  const nextDates = current.activeDates.includes(today)
    ? current.activeDates
    : [...current.activeDates, today].slice(-365);

  const next: JourneyStats = {
    totalClassified: current.totalClassified + 1,
    categoryCounts: {
      ...current.categoryCounts,
      [categoryId]: (current.categoryCounts[categoryId] ?? 0) + 1,
    },
    activeDates: nextDates,
  };
  saveJourneyMetrics(next);
  return next;
}

export function recordJourneyExploredCategory(
  current: JourneyStats,
  categoryId: WasteCategoryId
): JourneyStats {
  if (!isValidCategoryId(categoryId)) return current;
  const today = getTodayDateKey();
  const nextDates = current.activeDates.includes(today)
    ? current.activeDates
    : [...current.activeDates, today].slice(-365);

  const next: JourneyStats = {
    totalClassified: current.totalClassified,
    categoryCounts: {
      ...current.categoryCounts,
      [categoryId]: Math.max(1, current.categoryCounts[categoryId] ?? 0),
    },
    activeDates: nextDates,
  };
  saveJourneyMetrics(next);
  return next;
}

export function recordJourneyActiveDate(current: JourneyStats): JourneyStats {
  const today = getTodayDateKey();
  if (current.activeDates.includes(today)) return current;
  const next: JourneyStats = {
    ...current,
    activeDates: [...current.activeDates, today].slice(-365),
  };
  saveJourneyMetrics(next);
  return next;
}

export function loadDailyCompletedCount(): number {
  if (!isSafeStorageAvailable()) return 0;
  try {
    const raw = window.localStorage.getItem(DAILY_ACTIONS_STORAGE_KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw) as { completedDates?: unknown };
    return sanitizeDateKeys(parsed.completedDates).length;
  } catch {
    return 0;
  }
}

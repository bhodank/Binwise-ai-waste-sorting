import type { WasteCategoryId } from './wasteData';

export interface SearchSuggestionItem {
  name: string;
  description: string;
  material: string;
  categoryId: WasteCategoryId;
  popular?: boolean;
}

export const SEARCH_DIRECTORY: SearchSuggestionItem[] = [
  { name: 'Banana Peel', description: 'yellow fruit skin scrap food compost', material: 'Organic', categoryId: 'wet', popular: true },
  { name: 'Plastic Bottle', description: 'clear water soda drink pet bottle', material: 'Plastic', categoryId: 'dry-recyclable', popular: true },
  { name: 'Paper', description: 'clean white sheet notebook draft print', material: 'Paper', categoryId: 'dry-recyclable', popular: true },
  { name: 'Battery', description: 'dead aa aaa lithium coin power cell', material: 'Hazardous', categoryId: 'hazardous', popular: true },
  { name: 'Chip Packet', description: 'crisp foil snack multilayer shiny wrapper', material: 'Mixed Plastic', categoryId: 'dry-residual', popular: true },
  { name: 'Greasy Pizza Box', description: 'dirty oily cheese food cardboard box', material: 'Paper', categoryId: 'dry-residual', popular: true },
  { name: 'USB Charging Cable', description: 'phone cord wire frayed charger lead', material: 'Electronic', categoryId: 'e-waste', popular: true },
  { name: 'Coffee Grounds', description: 'used espresso brewed tea leaves', material: 'Organic', categoryId: 'wet' },
  { name: 'Apple Core', description: 'fruit leftover kitchen scrap', material: 'Organic', categoryId: 'wet' },
  { name: 'Eggshells', description: 'cracked egg shell kitchen organic', material: 'Organic', categoryId: 'wet' },
  { name: 'Cardboard Box', description: 'shipping parcel brown corrugated carton', material: 'Paper', categoryId: 'dry-recyclable' },
  { name: 'Newspaper', description: 'daily printed paper magazine bundle', material: 'Paper', categoryId: 'dry-recyclable' },
  { name: 'Aluminium Can', description: 'metal soda beverage tin drink can', material: 'Metal', categoryId: 'dry-recyclable' },
  { name: 'Glass Bottle', description: 'clear green sauce jar beverage bottle', material: 'Glass', categoryId: 'dry-recyclable' },
  { name: 'Used Tissue', description: 'dirty paper napkin handkerchief wipe', material: 'Paper', categoryId: 'dry-residual' },
  { name: 'Disposable Coffee Cup', description: 'paper cup lined takeaway lid', material: 'Mixed Plastic', categoryId: 'dry-residual' },
  { name: 'Candy Wrapper', description: 'chocolate foil plastic small wrapper', material: 'Mixed Plastic', categoryId: 'dry-residual' },
  { name: 'Old Keyboard', description: 'computer typing keys pc accessory', material: 'Electronic', categoryId: 'e-waste' },
  { name: 'Mobile Phone', description: 'broken smartphone handset cell device', material: 'Electronic', categoryId: 'e-waste' },
  { name: 'Laptop Charger', description: 'power adapter brick plug cord', material: 'Electronic', categoryId: 'e-waste' },
  { name: 'Broken Earbuds', description: 'headphones wireless audio case', material: 'Electronic', categoryId: 'e-waste' },
  { name: 'CFL Light Bulb', description: 'fluorescent spiral lamp tube mercury', material: 'Hazardous', categoryId: 'hazardous' },
  { name: 'Paint Can with Residue', description: 'leftover wet paint tin chemical', material: 'Hazardous', categoryId: 'hazardous' },
  { name: 'Cleaning Spray Bottle', description: 'bleach disinfectant chemical container', material: 'Hazardous', categoryId: 'hazardous' },
  { name: 'Broken Drinking Glass', description: 'shattered cup sharp mirror shard', material: 'Glass', categoryId: 'dry-residual' },
  { name: 'Milk Carton', description: 'tetra pak juice beverage box', material: 'Mixed Plastic', categoryId: 'dry-residual' },
  { name: 'Old T-Shirt', description: 'cotton fabric torn clothes textile', material: 'Textile', categoryId: 'dry-residual' },
  { name: 'Garden Leaves', description: 'dry twigs yard flowers plant trim', material: 'Organic', categoryId: 'wet' },
  { name: 'Shampoo Bottle', description: 'rinsed hdpe soap plastic container', material: 'Plastic', categoryId: 'dry-recyclable' },
  { name: 'Aluminium Foil', description: 'clean kitchen metal wrap sheet', material: 'Metal', categoryId: 'dry-recyclable' },
];

export const MATERIAL_FILTERS = [
  'Organic',
  'Plastic',
  'Paper',
  'Metal',
  'Glass',
  'Electronic',
  'Hazardous',
  'Mixed Plastic',
] as const;

const COMMON_TYPOS: Record<string, string> = {
  bannana: 'Banana Peel',
  bananna: 'Banana Peel',
  banan: 'Banana Peel',
  plastik: 'Plastic Bottle',
  plastc: 'Plastic Bottle',
  botle: 'Plastic Bottle',
  bottel: 'Plastic Bottle',
  batterys: 'Battery',
  batery: 'Battery',
  battry: 'Battery',
  keybord: 'Old Keyboard',
  keyborad: 'Old Keyboard',
  chager: 'Laptop Charger',
  chrager: 'Laptop Charger',
  piza: 'Greasy Pizza Box',
  pizaa: 'Greasy Pizza Box',
  wraper: 'Chip Packet',
  wrappper: 'Chip Packet',
  tisuue: 'Used Tissue',
  tisue: 'Used Tissue',
  cardbord: 'Cardboard Box',
  newpaper: 'Newspaper',
  aluminim: 'Aluminium Can',
  mobil: 'Mobile Phone',
  fone: 'Mobile Phone',
};

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    new Array<number>(n + 1).fill(0)
  );
  for (let i = 0; i <= m; i += 1) dp[i][0] = i;
  for (let j = 0; j <= n; j += 1) dp[0][j] = j;
  for (let i = 1; i <= m; i += 1) {
    for (let j = 1; j <= n; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[m][n];
}

export function findSpellingSuggestion(query: string): string | null {
  const cleaned = query.trim().toLowerCase();
  if (cleaned.length < 3) return null;

  if (COMMON_TYPOS[cleaned]) {
    return COMMON_TYPOS[cleaned];
  }

  for (const [typo, fix] of Object.entries(COMMON_TYPOS)) {
    if (cleaned.includes(typo)) return fix;
  }

  let bestName: string | null = null;
  let bestDist = Infinity;

  for (const item of SEARCH_DIRECTORY) {
    const target = item.name.toLowerCase();
    if (target.includes(cleaned) || cleaned.includes(target)) {
      return null; // Already an exact/substring match
    }
    const dist = levenshtein(cleaned, target);
    const threshold = Math.max(2, Math.floor(target.length * 0.3));
    if (dist < bestDist && dist <= threshold) {
      bestDist = dist;
      bestName = item.name;
    }
  }

  return bestName;
}

export function getAutocompleteMatches(
  query: string,
  materialFilter?: string | null,
  categoryFilter?: WasteCategoryId | null
): SearchSuggestionItem[] {
  const q = query.trim().toLowerCase();
  return SEARCH_DIRECTORY.filter((item) => {
    if (materialFilter && item.material.toLowerCase() !== materialFilter.toLowerCase()) {
      return false;
    }
    if (categoryFilter && item.categoryId !== categoryFilter) {
      return false;
    }
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.material.toLowerCase().includes(q) ||
      item.categoryId.toLowerCase().includes(q)
    );
  }).slice(0, 7);
}

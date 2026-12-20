import type { LucideIcon } from 'lucide-react';
import {
  Apple,
  BatteryCharging,
  Box,
  Cable,
  Car,
  Coffee,
  Cpu,
  CupSoda,
  Droplets,
  FileText,
  FlaskConical,
  Footprints,
  GlassWater,
  Headphones,
  Keyboard,
  Laptop,
  Lamp,
  Leaf,
  Lightbulb,
  Milk,
  Mouse,
  Newspaper,
  Package,
  PaintBucket,
  Pizza,
  Plug,
  ShoppingBag,
  Shirt,
  Smartphone,
  SprayCan,
  Trash2,
  Utensils,
  UtensilsCrossed,
  Wine,
  Wrench,
  BookOpen,
} from 'lucide-react';

export type ExploreSectionId =
  | 'kitchen'
  | 'paper'
  | 'plastic'
  | 'metal'
  | 'glass'
  | 'electronic'
  | 'hazardous'
  | 'textile';

export interface ExploreItemEntry {
  id: string;
  name: string;
  icon: LucideIcon;
}

export interface ExploreSection {
  id: ExploreSectionId;
  title: string;
  description: string;
  icon: LucideIcon;
  textClass: string;
  surfaceClass: string;
  borderClass: string;
  items: ExploreItemEntry[];
}

export const EXPLORE_SECTIONS: ExploreSection[] = [
  {
    id: 'kitchen',
    title: 'Kitchen Waste',
    description: 'Fruit peels, food prep scraps, coffee grounds, and leftovers.',
    icon: UtensilsCrossed,
    textClass: 'text-[#1E6B42]',
    surfaceClass: 'bg-[#EAF5EE]',
    borderClass: 'border-[#C6E2CF]',
    items: [
      { id: 'k-banana-peel', name: 'Banana Peel', icon: Leaf },
      { id: 'k-apple-core', name: 'Apple Core', icon: Apple },
      { id: 'k-veg-peels', name: 'Vegetable Peels', icon: Leaf },
      { id: 'k-coffee-grounds', name: 'Used Coffee Grounds', icon: Coffee },
      { id: 'k-tea-leaves', name: 'Loose Tea Leaves', icon: Coffee },
      { id: 'k-eggshells', name: 'Eggshells', icon: Utensils },
      { id: 'k-leftover-rice', name: 'Leftover Cooked Rice', icon: UtensilsCrossed },
      { id: 'k-orange-rind', name: 'Orange Rind', icon: Apple },
      { id: 'k-stale-bread', name: 'Stale Bread', icon: Utensils },
    ],
  },
  {
    id: 'paper',
    title: 'Paper Waste',
    description: 'Clean stationery, newspapers, cartons, and soiled paper items.',
    icon: FileText,
    textClass: 'text-[#215968]',
    surfaceClass: 'bg-[#EAF2F4]',
    borderClass: 'border-[#C8DCE2]',
    items: [
      { id: 'p-office-paper', name: 'Office Printing Paper', icon: FileText },
      { id: 'p-newspaper', name: 'Daily Newspaper', icon: Newspaper },
      { id: 'p-cardboard-box', name: 'Clean Cardboard Box', icon: Box },
      { id: 'p-spiral-notebook', name: 'Spiral Notebook', icon: BookOpen },
      { id: 'p-paper-bag', name: 'Paper Grocery Bag', icon: ShoppingBag },
      { id: 'p-greasy-pizza', name: 'Greasy Pizza Box', icon: Pizza },
      { id: 'p-used-tissue', name: 'Used Facial Tissue', icon: Trash2 },
      { id: 'p-egg-carton', name: 'Paper Egg Carton', icon: Package },
      { id: 'p-magazine', name: 'Glossy Magazine', icon: BookOpen },
    ],
  },
  {
    id: 'plastic',
    title: 'Plastic Waste',
    description: 'Bottles, rigid tubs, flexible wrappers, and disposable cups.',
    icon: Package,
    textClass: 'text-[#1A5E73]',
    surfaceClass: 'bg-[#E8F3F6]',
    borderClass: 'border-[#C3DCE4]',
    items: [
      { id: 'pl-water-bottle', name: 'Empty Plastic Water Bottle', icon: Milk },
      { id: 'pl-milk-jug', name: 'Rinsed Plastic Milk Jug', icon: Milk },
      { id: 'pl-yogurt-tub', name: 'Clean Yogurt Tub', icon: Package },
      { id: 'pl-shampoo-bottle', name: 'Empty Shampoo Bottle', icon: Droplets },
      { id: 'pl-chip-wrapper', name: 'Crinkled Chip Wrapper', icon: Trash2 },
      { id: 'pl-grocery-bag', name: 'Plastic Shopping Bag', icon: ShoppingBag },
      { id: 'pl-coffee-lid', name: 'Disposable Coffee Cup Lid', icon: CupSoda },
      { id: 'pl-cling-film', name: 'Used Plastic Cling Film', icon: Package },
      { id: 'pl-foam-box', name: 'Styrofoam Takeout Box', icon: Box },
    ],
  },
  {
    id: 'metal',
    title: 'Metal Waste',
    description: 'Drink cans, food tins, foil sheets, caps, and scrap metal.',
    icon: Wrench,
    textClass: 'text-[#3E5248]',
    surfaceClass: 'bg-[#EDF1EE]',
    borderClass: 'border-[#CFD9D2]',
    items: [
      { id: 'm-soda-can', name: 'Aluminum Soda Can', icon: CupSoda },
      { id: 'm-soup-tin', name: 'Rinsed Steel Soup Tin', icon: Package },
      { id: 'm-clean-foil', name: 'Clean Aluminium Foil', icon: Wrench },
      { id: 'm-greasy-foil', name: 'Greasy Foil Takeout Tray', icon: Utensils },
      { id: 'm-aerosol-can', name: 'Empty Aerosol Deodorant Can', icon: SprayCan },
      { id: 'm-bottle-cap', name: 'Metal Bottle Cap', icon: Wrench },
      { id: 'm-biscuit-tin', name: 'Empty Biscuit Tin Box', icon: Box },
      { id: 'm-old-spoon', name: 'Bent Metal Spoon', icon: Utensils },
    ],
  },
  {
    id: 'glass',
    title: 'Glass Waste',
    description: 'Container bottles, jars, glassware, ceramics, and window panes.',
    icon: Wine,
    textClass: 'text-[#1D635B]',
    surfaceClass: 'bg-[#E9F4F2]',
    borderClass: 'border-[#C4DFDA]',
    items: [
      { id: 'g-water-bottle', name: 'Clear Glass Bottle', icon: Wine },
      { id: 'g-jam-jar', name: 'Rinsed Jam Jar', icon: GlassWater },
      { id: 'g-green-bottle', name: 'Green Beverage Bottle', icon: Wine },
      { id: 'g-broken-glass', name: 'Broken Drinking Glass', icon: GlassWater },
      { id: 'g-ceramic-mug', name: 'Cracked Ceramic Mug', icon: Coffee },
      { id: 'g-window-pane', name: 'Broken Window Pane Glass', icon: Box },
      { id: 'g-pyrex-dish', name: 'Cracked Pyrex Baking Dish', icon: Utensils },
      { id: 'g-perfume-bottle', name: 'Empty Glass Perfume Bottle', icon: Droplets },
    ],
  },
  {
    id: 'electronic',
    title: 'Electronic Waste',
    description: 'Phones, laptops, chargers, peripherals, boards, and small gadgets.',
    icon: Cpu,
    textClass: 'text-[#8C510E]',
    surfaceClass: 'bg-[#FBF1E3]',
    borderClass: 'border-[#E9D2B0]',
    items: [
      { id: 'e-smartphone', name: 'Old Smartphone', icon: Smartphone },
      { id: 'e-laptop', name: 'Broken Laptop Computer', icon: Laptop },
      { id: 'e-usb-cable', name: 'Frayed USB Charging Cable', icon: Cable },
      { id: 'e-wall-charger', name: 'Phone Wall Charger', icon: Plug },
      { id: 'e-keyboard', name: 'Old Computer Keyboard', icon: Keyboard },
      { id: 'e-earbuds', name: 'Broken Wireless Earbuds', icon: Headphones },
      { id: 'e-circuit-board', name: 'Circuit Board', icon: Cpu },
      { id: 'e-mouse', name: 'Broken Computer Mouse', icon: Mouse },
      { id: 'e-toaster', name: 'Broken Small Toaster', icon: Plug },
    ],
  },
  {
    id: 'hazardous',
    title: 'Hazardous and Special Waste',
    description: 'Batteries, fluorescent lamps, paint residue, and chemical containers.',
    icon: FlaskConical,
    textClass: 'text-[#8E2A1B]',
    surfaceClass: 'bg-[#FCECE9]',
    borderClass: 'border-[#E7BDB5]',
    items: [
      { id: 'h-aa-battery', name: 'Used AA Battery', icon: BatteryCharging },
      { id: 'h-power-bank', name: 'Damaged Lithium Power Bank', icon: BatteryCharging },
      { id: 'h-cfl-bulb', name: 'Compact Fluorescent (CFL) Bulb', icon: Lightbulb },
      { id: 'h-fluoro-tube', name: 'Fluorescent Tube Lamp', icon: Lamp },
      { id: 'h-paint-can', name: 'Paint Can with Wet Residue', icon: PaintBucket },
      { id: 'h-bleach-bottle', name: 'Bleach Cleaning Bottle with Residue', icon: SprayCan },
      { id: 'h-pesticide', name: 'Expired Pesticide Spray Can', icon: SprayCan },
      { id: 'h-motor-oil', name: 'Used Motor Oil Container', icon: Car },
      { id: 'h-lab-chemical', name: 'Empty Lab Chemical Bottle', icon: FlaskConical },
    ],
  },
  {
    id: 'textile',
    title: 'Textile Waste',
    description: 'Clothing, denim, towels, linens, shoes, and household fabrics.',
    icon: Shirt,
    textClass: 'text-[#5B4B3A]',
    surfaceClass: 'bg-[#F3EFE9]',
    borderClass: 'border-[#DED5C8]',
    items: [
      { id: 't-cotton-shirt', name: 'Torn Cotton T-Shirt', icon: Shirt },
      { id: 't-denim-jeans', name: 'Old Denim Jeans', icon: Shirt },
      { id: 't-single-sock', name: 'Single Worn Sock', icon: Footprints },
      { id: 't-bath-towel', name: 'Worn-Out Bath Towel', icon: ShoppingBag },
      { id: 't-bed-sheet', name: 'Frayed Bed Sheet', icon: Box },
      { id: 't-running-shoes', name: 'Old Running Shoes', icon: Footprints },
      { id: 't-oily-rag', name: 'Oil-Stained Cleaning Rag', icon: Trash2 },
      { id: 't-wool-sweater', name: 'Damaged Wool Sweater', icon: Shirt },
      { id: 't-canvas-tote', name: 'Ripped Canvas Tote Bag', icon: ShoppingBag },
    ],
  },
];

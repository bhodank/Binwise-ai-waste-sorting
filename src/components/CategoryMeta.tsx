import { Leaf, Recycle, Trash2, Cpu, ShieldAlert } from 'lucide-react';
import type { WasteCategoryId } from '../data/wasteData';

export function getCategoryStyles(category: WasteCategoryId) {
  switch (category) {
    case 'wet':
      return {
        label: 'Wet / Biodegradable Waste',
        shortLabel: 'Wet Waste',
        binText: 'Green Compost Bin',
        icon: Leaf,
        text: 'text-[#1E6B42]',
        surface: 'bg-[#EAF5EE]',
        border: 'border-[#C6E2CF]',
        accentBg: 'bg-[#1F6E4A]',
      };
    case 'dry-recyclable':
      return {
        label: 'Dry Recyclable Waste',
        shortLabel: 'Dry Recyclable',
        binText: 'Clean Recycling Bin',
        icon: Recycle,
        text: 'text-[#1A5E73]',
        surface: 'bg-[#E8F3F6]',
        border: 'border-[#C3DCE4]',
        accentBg: 'bg-[#1D6B82]',
      };
    case 'dry-residual':
      return {
        label: 'Dry Non-Recyclable / Residual Waste',
        shortLabel: 'Dry Residual',
        binText: 'General / Residual Bin',
        icon: Trash2,
        text: 'text-[#434B46]',
        surface: 'bg-[#EFF1EE]',
        border: 'border-[#D4D9D3]',
        accentBg: 'bg-[#4E5751]',
      };
    case 'e-waste':
      return {
        label: 'E-Waste',
        shortLabel: 'E-Waste',
        binText: 'E-Waste Drop-Off',
        icon: Cpu,
        text: 'text-[#8C510E]',
        surface: 'bg-[#FBF1E3]',
        border: 'border-[#E9D2B0]',
        accentBg: 'bg-[#9C5C12]',
      };
    case 'hazardous':
      return {
        label: 'Hazardous / Special Waste',
        shortLabel: 'Hazardous',
        binText: 'Hazardous Waste Point',
        icon: ShieldAlert,
        text: 'text-[#8E2A1B]',
        surface: 'bg-[#FCECE9]',
        border: 'border-[#E7BDB5]',
        accentBg: 'bg-[#9B3322]',
      };
  }
}

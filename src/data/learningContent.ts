import type { WasteCategoryId } from './wasteData';
import type { Language } from '../i18n/translations';

export interface DailyActionItem {
  id: string;
  en: { title: string; detail: string; category: string };
  kn: { title: string; detail: string; category: string };
}

export const DAILY_GREEN_ACTIONS: DailyActionItem[] = [
  {
    id: 'act-bottle',
    en: {
      title: 'Carry a reusable water bottle today',
      detail: 'Use a refill station at home, college, or work instead of buying a disposable plastic bottle.',
      category: 'Reuse',
    },
    kn: {
      title: 'ಇಂದು ಮರುಬಳಕೆ ನೀರಿನ ಬಾಟಲ್ ಒಯ್ಯಿರಿ',
      detail: 'ಏಕಬಳಕೆ ಪ್ಲಾಸ್ಟಿಕ್ ಬಾಟಲ್ ಖರೀದಿಸುವ ಬದಲು ನೀರಿನ ಮರುಪೂರಣ ಕೇಂದ್ರಗಳನ್ನು ಬಳಸಿ.',
      category: 'ಮರುಬಳಕೆ',
    },
  },
  {
    id: 'act-separate-food',
    en: {
      title: 'Separate food scraps from dry waste',
      detail: 'Keep fruit peels, tea leaves, and leftovers away from paper and plastic so dry recyclables stay clean.',
      category: 'Sorting',
    },
    kn: {
      title: 'ಆಹಾರ ತ್ಯಾಜ್ಯವನ್ನು ಒಣ ತ್ಯಾಜ್ಯದಿಂದ ಪ್ರತ್ಯೇಕಿಸಿ',
      detail: 'ಹಣ್ಣಿನ ಸಿಪ್ಪೆ ಮತ್ತು ಟೀ ಎಲೆಗಳನ್ನು ಕಾಗದ-ಪ್ಲಾಸ್ಟಿಕ್‌ನಿಂದ ದೂರವಿಟ್ಟು ಒಣ ತ್ಯಾಜ್ಯವನ್ನು ಸ್ವಚ್ಛವಾಗಿಡಿ.',
      category: 'ವಿಂಗಡಣೆ',
    },
  },
  {
    id: 'act-no-packaging',
    en: {
      title: 'Skip unnecessary extra packaging',
      detail: 'Carry a cloth bag and politely refuse extra plastic pouches or disposable cutlery when not needed.',
      category: 'Reduce',
    },
    kn: {
      title: 'ಅನಗತ್ಯ ಪ್ಯಾಕೇಜಿಂಗ್ ತಪ್ಪಿಸಿ',
      detail: 'ಬಟ್ಟೆ ಚೀಲವನ್ನು ಒಯ್ಯಿರಿ ಮತ್ತು ಅಗತ್ಯವಿಲ್ಲದ ಹೆಚ್ಚುವರಿ ಪ್ಲಾಸ್ಟಿಕ್ ಕವರ್‌ಗಳನ್ನು ಬೇಡವೆಂದು ಹೇಳಿ.',
      category: 'ಕಡಿತ',
    },
  },
  {
    id: 'act-reuse-paper',
    en: {
      title: 'Reuse one-sided paper for rough notes',
      detail: 'Collect blank-back sheets from assignments or flyers to use as scratch pads before recycling.',
      category: 'Reuse',
    },
    kn: {
      title: 'ಒಂದು ಬದಿ ಮುದ್ರಿಸಿದ ಕಾಗದವನ್ನು ರಫ್ ಕೆಲಸಕ್ಕೆ ಬಳಸಿ',
      detail: 'ಮರುಬಳಕೆಗೆ ಮುನ್ನ ಖಾಲಿ ಇರುವ ಹಿಂಭಾಗವನ್ನು ಟಿಪ್ಪಣಿ ಬರೆಯಲು ಉಪಯೋಗಿಸಿ.',
      category: 'ಮರುಬಳಕೆ',
    },
  },
  {
    id: 'act-ewaste-check',
    en: {
      title: 'Set aside one unused cable or dead battery',
      detail: 'Gather old chargers, earbuds, or AA/AAA cells into a safe dry box ready for a certified drop-off.',
      category: 'E-Waste',
    },
    kn: {
      title: 'ಹಳೆಯ ಕೇಬಲ್ ಅಥವಾ ಬ್ಯಾಟರಿಯನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿಡಿ',
      detail: 'ಹಳೆಯ ಚಾರ್ಜರ್ ಅಥವಾ ಬ್ಯಾಟರಿಗಳನ್ನು ಸಾಮಾನ್ಯ ಡಬ್ಬಿಗೆ ಹಾಕದೆ ಸುರಕ್ಷಿತವಾಗಿ ಸಂಗ್ರಹಿಸಿಡಿ.',
      category: 'ಇ-ತ್ಯಾಜ್ಯ',
    },
  },
  {
    id: 'act-empty-drinks',
    en: {
      title: 'Empty liquids before binning containers',
      detail: 'Drain leftover coffee, juice, or water from cups and bottles before recycling to prevent soaked paper.',
      category: 'Prep',
    },
    kn: {
      title: 'ಬಾಟಲ್ ಮತ್ತು ಕಪ್‌ಗಳ ದ್ರವವನ್ನು ಖಾಲಿ ಮಾಡಿ',
      detail: 'ಕಾಗದದ ಮರುಬಳಕೆ ಒದ್ದೆಯಾಗದಂತೆ ಬಾಟಲ್‌ಗಳಲ್ಲಿನ ಉಳಿದ ದ್ರವವನ್ನು ಮೊದಲು ಸುರಿದು ಹಾಕಿ.',
      category: 'ಸಿದ್ಧತೆ',
    },
  },
  {
    id: 'act-cloth-towel',
    en: {
      title: 'Reach for a cloth napkin instead of tissue',
      detail: 'Washable cloth wipes handle spills easily without creating non-recyclable soiled tissue waste.',
      category: 'Reduce',
    },
    kn: {
      title: 'ಟಿಶ್ಯೂ ಬದಲು ಬಟ್ಟೆ ಕರವಸ್ತ್ರ ಬಳಸಿ',
      detail: 'ತೊಳೆದು ಬಳಸಬಹುದಾದ ಬಟ್ಟೆಗಳು ಮರುಬಳಕೆಯಾಗದ ಟಿಶ್ಯೂ ತ್ಯಾಜ್ಯವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತವೆ.',
      category: 'ಕಡಿತ',
    },
  },
  {
    id: 'act-flatten-box',
    en: {
      title: 'Flatten delivery cardboard boxes',
      detail: 'Breaking cartons flat saves bin space and helps recycling collectors haul clean cardboard neatly.',
      category: 'Prep',
    },
    kn: {
      title: 'ಕಾರ್ಡ್‌ಬೋರ್ಡ್ ಬಾಕ್ಸ್‌ಗಳನ್ನು ಮಡಚಿಡಿ',
      detail: 'ರಟ್ಟಿನ ಪೆಟ್ಟಿಗೆಗಳನ್ನು ಸಮತಟ್ಟಾಗಿ ಮಡಚುವುದರಿಂದ ಜಾಗ ಉಳಿಯುತ್ತದೆ ಮತ್ತು ಮರುಬಳಕೆ ಸುಲಭವಾಗುತ್ತದೆ.',
      category: 'ಸಿದ್ಧತೆ',
    },
  },
  {
    id: 'act-reusable-cup',
    en: {
      title: 'Bring a mug for tea or coffee',
      detail: 'Avoid coated disposable paper cups lined with thin plastic that standard recycling rarely accepts.',
      category: 'Reuse',
    },
    kn: {
      title: 'ಚಹಾ-ಕಾಫಿಗೆ ನಿಮ್ಮದೇ ಮಗ್ ಬಳಸಿ',
      detail: 'ಪ್ಲಾಸ್ಟಿಕ್ ಪದರ ಹೊಂದಿರುವ ಏಕಬಳಕೆ ಪೇಪರ್ ಕಪ್‌ಗಳನ್ನು ತಪ್ಪಿಸಿ.',
      category: 'ಮರುಬಳಕೆ',
    },
  },
  {
    id: 'act-read-label',
    en: {
      title: 'Read the bin label before tossing',
      detail: 'Take two extra seconds to check whether a bin accepts clean recyclables, wet organics, or residual waste.',
      category: 'Awareness',
    },
    kn: {
      title: 'ಎಸೆಯುವ ಮೊದಲು ಡಬ್ಬಿಯ ಲೇಬಲ್ ಓದಿ',
      detail: 'ಒಣ, ಹಸಿ ಅಥವಾ ಉಳಿದ ತ್ಯಾಜ್ಯ ಎಂಬ ಸೂಚನೆಯನ್ನು ಗಮನಿಸಿ ಸರಿಯಾದ ಡಬ್ಬಿಗೆ ಹಾಕಿ.',
      category: 'ಜಾಗೃತಿ',
    },
  },
];

export function getTodaysActionIndex(date = new Date()): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  return dayOfYear % DAILY_GREEN_ACTIONS.length;
}

export function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export interface ConfusionExplainerItem {
  id: string;
  categoryId: WasteCategoryId;
  en: { question: string; answer: string; example: string };
  kn: { question: string; answer: string; example: string };
}

export const CONFUSION_EXPLAINERS: ConfusionExplainerItem[] = [
  {
    id: 'conf-wrappers',
    categoryId: 'dry-residual',
    en: {
      question: 'Why are some plastic wrappers not recyclable?',
      answer:
        'Many snack packets bond thin layers of plastic and shiny metal foil together to keep food crisp. Ordinary recycling machines cannot easily peel those bonded layers apart.',
      example: 'Potato chip bags, candy wrappers, and instant noodle pouches.',
    },
    kn: {
      question: 'ಕೆಲವು ಪ್ಲಾಸ್ಟಿಕ್ ವ್ರ್ಯಾಪರ್‌ಗಳು ಏಕೆ ಮರುಬಳಕೆಯಾಗುವುದಿಲ್ಲ?',
      answer:
        'ಚಿಪ್ಸ್ ಮತ್ತು ತಿಂಡಿ ಪ್ಯಾಕೆಟ್‌ಗಳಲ್ಲಿ ಪ್ಲಾಸ್ಟಿಕ್ ಮತ್ತು ಅಲ್ಯೂಮಿನಿಯಂ ಪದರಗಳನ್ನು ಜೋಡಿಸಿರುತ್ತಾರೆ. ಸಾಮಾನ್ಯ ಮರುಬಳಕೆ ಯಂತ್ರಗಳಿಗೆ ಇವನ್ನು ಪ್ರತ್ಯೇಕಿಸಲು ಕಷ್ಟವಾಗುತ್ತದೆ.',
      example: 'ಚಿಪ್ಸ್ ಪ್ಯಾಕೆಟ್, ಚಾಕಲೇಟ್ ಕವರ್ ಮತ್ತು ನೂಡಲ್ಸ್ ಪೌಚ್‌ಗಳು.',
    },
  },
  {
    id: 'conf-cardboard',
    categoryId: 'dry-residual',
    en: {
      question: 'Why can’t dirty cardboard always be recycled?',
      answer:
        'Paper recycling mixes cardboard with water to turn it back into pulp. Oil, cheese, and grease coat the fibres and stop them from bonding properly into clean new paper.',
      example: 'Keep clean pizza box lids for recycling; keep greasy bases out.',
    },
    kn: {
      question: 'ಕೊಳಕು ಕಾರ್ಡ್‌ಬೋರ್ಡ್ ಏಕೆ ಯಾವಾಗಲೂ ಮರುಬಳಕೆಯಾಗುವುದಿಲ್ಲ?',
      answer:
        'ಕಾಗದ ಮರುಬಳಕೆ ಮಾಡುವಾಗ ನೀರಿನಲ್ಲಿ ನೆನೆಸಿ ಪಲ್ಪ್ ತಯಾರಿಸುತ್ತಾರೆ. ಎಣ್ಣೆ ಮತ್ತು ಆಹಾರದ ಕಲೆಗಳು ಹೊಸ ಕಾಗದದ ನಾರುಗಳು ಸೇರದಂತೆ ತಡೆಯುತ್ತವೆ.',
      example: 'ಸ್ವಚ್ಛ ಪಿಜ್ಜಾ ಬಾಕ್ಸ್ ಮುಚ್ಚಳವನ್ನು ಮರುಬಳಕೆ ಮಾಡಿ; ಎಣ್ಣೆ ಅಂಟಿದ ತಳವನ್ನು ಪ್ರತ್ಯೇಕಿಸಿ.',
    },
  },
  {
    id: 'conf-batteries',
    categoryId: 'hazardous',
    en: {
      question: 'Why should batteries always be separated?',
      answer:
        'Batteries contain reactive chemicals and heavy metals. If crushed in a trash truck or recycling line, they can leak harmful substances or spark fires.',
      example: 'AA/AAA cells, button batteries, laptop packs, and power banks.',
    },
    kn: {
      question: 'ಬ್ಯಾಟರಿಗಳನ್ನು ಏಕೆ ಯಾವಾಗಲೂ ಪ್ರತ್ಯೇಕಿಸಬೇಕು?',
      answer:
        'ಬ್ಯಾಟರಿಗಳಲ್ಲಿ ರಾಸಾಯನಿಕಗಳು ಮತ್ತು ಭಾರ ಲೋಹಗಳಿರುತ್ತವೆ. ಸಾಮಾನ್ಯ ತ್ಯಾಜ್ಯದೊಂದಿಗೆ ಒತ್ತಲ್ಪಟ್ಟರೆ ಅವು ಸೋರಿಕೆಯಾಗಿ ಅಥವಾ ಬೆಂಕಿ ಉಂಟುಮಾಡುವ ಅಪಾಯವಿರುತ್ತದೆ.',
      example: 'AA/AAA ಸೆಲ್, ಬಟನ್ ಬ್ಯಾಟರಿ, ಲ್ಯಾಪ್‌ಟಾಪ್ ಬ್ಯಾಟರಿ ಮತ್ತು ಪವರ್ ಬ್ಯಾಂಕ್.',
    },
  },
  {
    id: 'conf-glass',
    categoryId: 'dry-residual',
    en: {
      question: 'Why are broken glass items handled differently?',
      answer:
        'Broken drinking glasses, window panes, and mirrors often melt at different temperatures than bottle glass—and sharp shards can injure sorting workers.',
      example: 'Wrap shattered pieces safely in thick paper or cardboard before disposal.',
    },
    kn: {
      question: 'ಒಡೆದ ಗಾಜಿನ ವಸ್ತುಗಳನ್ನು ಏಕೆ ವಿಭಿನ್ನವಾಗಿ ನಿರ್ವಹಿಸಬೇಕು?',
      answer:
        'ಒಡೆದ ಲೋಟಗಳು ಮತ್ತು ಕನ್ನಡಿಗಳು ಬಾಟಲ್ ಗಾಜಿಗಿಂತ ಬೇರೆ ತಾಪಮಾನದಲ್ಲಿ ಕರಗುತ್ತವೆ ಮತ್ತು ಚೂಪಾದ ಚೂರುಗಳು ಕಾರ್ಮಿಕರಿಗೆ ಗಾಯ ಮಾಡಬಹುದು.',
      example: 'ಒಡೆದ ಚೂರುಗಳನ್ನು ದಪ್ಪ ಕಾಗದ ಅಥವಾ ರಟ್ಟಿನಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಸುತ್ತಿ ವಿಲೇವಾರಿ ಮಾಡಿ.',
    },
  },
  {
    id: 'conf-accessories',
    categoryId: 'e-waste',
    en: {
      question: 'Why can’t electronic accessories go into ordinary dry waste?',
      answer:
        'Even small cords, earbuds, and plugs contain copper wiring, solder, and small circuits. Ordinary recycling lines are built for bottles and paper—not electronics.',
      example: 'USB cables, phone chargers, wired mice, and broken headphones.',
    },
    kn: {
      question: 'ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಪರಿಕರಗಳನ್ನು ಸಾಮಾನ್ಯ ಒಣ ತ್ಯಾಜ್ಯಕ್ಕೆ ಏಕೆ ಹಾಕಬಾರದು?',
      answer:
        'ಸಣ್ಣ ಕೇಬಲ್ ಮತ್ತು ಇಯರ್‌ಬಡ್‌ಗಳಲ್ಲಿಯೂ ತಾಮ್ರದ ತಂತಿ ಮತ್ತು ಸರ್ಕ್ಯೂಟ್‌ಗಳಿರುತ್ತವೆ. ಇವನ್ನು ವಿಶೇಷ ಇ-ತ್ಯಾಜ್ಯ ಸಂಗ್ರಹಣೆಯಲ್ಲೇ ವಿಲೇವಾರಿ ಮಾಡಬೇಕು.',
      example: 'USB ಕೇಬಲ್, ಚಾರ್ಜರ್, ಮೌಸ್ ಮತ್ತು ಹಾಳಾದ ಹೆಡ್‌ಫೋನ್‌ಗಳು.',
    },
  },
  {
    id: 'conf-cups',
    categoryId: 'dry-residual',
    en: {
      question: 'Why do disposable “paper” coffee cups confuse people?',
      answer:
        'Most takeaway hot-drink cups look like plain paper, but they carry a thin plastic waterproof lining inside so liquids do not leak through.',
      example: 'Check local rules—most regions require them outside plain paper bins.',
    },
    kn: {
      question: 'ಏಕಬಳಕೆ ಪೇಪರ್ ಕಾಫಿ ಕಪ್‌ಗಳು ಏಕೆ ಗೊಂದಲ ಮೂಡಿಸುತ್ತವೆ?',
      answer:
        'ಹೊರಗಿನಿಂದ ಕಾಗದದಂತೆ ಕಂಡರೂ, ದ್ರವ ಸೋರದಂತೆ ಒಳಭಾಗದಲ್ಲಿ ತೆಳು ಪ್ಲಾಸ್ಟಿಕ್ ಪದರವಿರುತ್ತದೆ. ಇದರಿಂದ ಸಾಮಾನ್ಯ ಕಾಗದದ ಮರುಬಳಕೆ ಕಷ್ಟ.',
      example: 'ಸಾಧ್ಯವಾದರೆ ಮರುಬಳಕೆ ಮಗ್ ಬಳಸಿ; ಸ್ಥಳೀಯ ನಿಯಮಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
    },
  },
];

export type LearningCardType =
  | 'fact'
  | 'myth'
  | 'mistake'
  | 'material'
  | 'tip'
  | 'awareness';

export interface LearningCardItem {
  id: string;
  type: LearningCardType;
  en: { badge: string; title: string; body: string; extra?: string };
  kn: { badge: string; title: string; body: string; extra?: string };
}

export const LEARNING_CARDS: LearningCardItem[] = [
  {
    id: 'learn-fact',
    type: 'fact',
    en: {
      badge: 'Recycling Fact',
      title: 'Clean aluminium cans can be remade repeatedly',
      body: 'Aluminium metal keeps its strength during recycling, which means empty beverage cans are among the most consistently accepted dry recyclables.',
      extra: 'Empty leftover drink and drop the can loose—not crushed inside another wrapper.',
    },
    kn: {
      badge: 'ಮರುಬಳಕೆ ಸತ್ಯ',
      title: 'ಸ್ವಚ್ಛ ಅಲ್ಯೂಮಿನಿಯಂ ಕ್ಯಾನ್‌ಗಳನ್ನು ಪದೇ ಪದೇ ಮರುಬಳಕೆ ಮಾಡಬಹುದು',
      body: 'ಅಲ್ಯೂಮಿನಿಯಂ ತನ್ನ ಗುಣಮಟ್ಟವನ್ನು ಕಳೆದುಕೊಳ್ಳದೆ ಮರುಬಳಕೆಯಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಖಾಲಿ ಪಾನೀಯ ಕ್ಯಾನ್‌ಗಳನ್ನು ಸುಲಭವಾಗಿ ಸ್ವೀಕರಿಸಲಾಗುತ್ತದೆ.',
    },
  },
  {
    id: 'learn-myth',
    type: 'myth',
    en: {
      badge: 'Myth vs. Fact',
      title: 'Myth: Every item with a triangle symbol is recyclable everywhere',
      body: 'Fact: The chasing-arrows code on plastic usually identifies the resin type—not whether your local facility accepts it. Always check local rules instead of guessing.',
    },
    kn: {
      badge: 'ತಪ್ಪು ಕಲ್ಪನೆ ಮತ್ತು ವಾಸ್ತವ',
      title: 'ತಪ್ಪು: ತ್ರಿಕೋನ ಗುರುತು ಇರುವ ಎಲ್ಲವೂ ಎಲ್ಲೆಡೆ ಮರುಬಳಕೆಯಾಗುತ್ತವೆ',
      body: 'ವಾಸ್ತವ: ಆ ಗುರುತು ಪ್ಲಾಸ್ಟಿಕ್ ಪ್ರಕಾರವನ್ನು ತೋರಿಸುತ್ತದೆ. ನಿಮ್ಮ ಸ್ಥಳೀಯ ಕೇಂದ್ರ ಅದನ್ನು ಸ್ವೀಕರಿಸುತ್ತದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.',
    },
  },
  {
    id: 'learn-mistake',
    type: 'mistake',
    en: {
      badge: 'Common Mistake',
      title: 'Putting loose plastic bags inside recycling bins',
      body: 'Thin plastic film tangles around conveyor belts and sorting rollers, forcing facilities to halt machines for manual clearing.',
      extra: 'Keep recyclables loose in the bin rather than tied inside plastic carrier bags.',
    },
    kn: {
      badge: 'ಸಾಮಾನ್ಯ ತಪ್ಪು',
      title: 'ಮರುಬಳಕೆ ಡಬ್ಬಿಯಲ್ಲಿ ತೆಳು ಪ್ಲಾಸ್ಟಿಕ್ ಚೀಲಗಳನ್ನು ಹಾಕುವುದು',
      body: 'ತೆಳು ಪ್ಲಾಸ್ಟಿಕ್ ಚೀಲಗಳು ವಿಂಗಡಣೆ ಯಂತ್ರಗಳಿಗೆ ಸಿಲುಕಿಕೊಂಡು ಕೆಲಸ ನಿಲ್ಲಿಸುತ್ತವೆ. ಮರುಬಳಕೆ ವಸ್ತುಗಳನ್ನು ಚೀಲ ಕಟ್ಟದೆ ಸಡಿಲವಾಗಿ ಹಾಕಿ.',
    },
  },
  {
    id: 'learn-material',
    type: 'material',
    en: {
      badge: 'Material Explained',
      title: 'Why glass bottles stay distinct from mirrors & ceramics',
      body: 'Container glass (bottles and jars) shares predictable melting properties. Mirrors, baking dishes, and ceramic mugs contain additives that weaken recycled glass batches.',
    },
    kn: {
      badge: 'ವಸ್ತು ವಿವರಣೆ',
      title: 'ಬಾಟಲ್ ಗಾಜು ಮತ್ತು ಕನ್ನಡಿ-ಪಿಂಗಾಣಿ ಏಕೆ ಬೇರೆ?',
      body: 'ಬಾಟಲ್ ಮತ್ತು ಜಾರ್ ಗಾಜು ಒಂದೇ ರೀತಿ ಕರಗುತ್ತವೆ. ಕನ್ನಡಿ ಮತ್ತು ಪಿಂಗಾಣಿ ವಸ್ತುಗಳು ಮರುಬಳಕೆ ಗಾಜಿನ ಗುಣಮಟ್ಟವನ್ನು ಹಾಳುಮಾಡುತ್ತವೆ.',
    },
  },
  {
    id: 'learn-tip',
    type: 'tip',
    en: {
      badge: 'Waste Reduction Tip',
      title: 'Reduce and reuse come before recycling',
      body: 'Recycling still uses water, energy, and transport. Choosing durable reusable bottles, cloth bags, and repairable electronics prevents waste from existing in the first place.',
    },
    kn: {
      badge: 'ತ್ಯಾಜ್ಯ ಕಡಿತ ಸಲಹೆ',
      title: 'ಮರುಬಳಕೆಗಿಂತ ಕಡಿತ ಮತ್ತು ಪುನರ್ಬಳಕೆ ಮೊದಲು',
      body: 'ಮರುಬಳಕೆಗೂ ಶಕ್ತಿ ಮತ್ತು ನೀರು ಬೇಕಾಗುತ್ತದೆ. ಬಾಳಿಕೆ ಬರುವ ಬಾಟಲ್ ಮತ್ತು ಬಟ್ಟೆ ಚೀಲ ಬಳಸಿ ಮೊದಲೇ ತ್ಯಾಜ್ಯ ಕಡಿಮೆ ಮಾಡಿ.',
    },
  },
  {
    id: 'learn-awareness',
    type: 'awareness',
    en: {
      badge: 'Environmental Awareness',
      title: 'Clean organic sorting keeps air and soil healthier',
      body: 'When biodegradable food scraps break down in composting instead of buried landfills, nutrients return to soil and methane generation is avoided.',
    },
    kn: {
      badge: 'ಪರಿಸರ ಜಾಗೃತಿ',
      title: 'ಸ್ವಚ್ಛ ಹಸಿ ತ್ಯಾಜ್ಯ ವಿಂಗಡಣೆ ಮಣ್ಣು ಮತ್ತು ಗಾಳಿಯನ್ನು ರಕ್ಷಿಸುತ್ತದೆ',
      body: 'ಹಸಿ ತ್ಯಾಜ್ಯವನ್ನು ಕಾಂಪೋಸ್ಟ್ ಮಾಡಿದರೆ ಪೋಷಕಾಂಶಗಳು ಮಣ್ಣಿಗೆ ಸೇರುತ್ತವೆ ಮತ್ತು ಹಾನಿಕಾರಕ ಮೀಥೇನ್ ಅನಿಲ ಉತ್ಪಾದನೆ ಕಡಿಮೆಯಾಗುತ್ತದೆ.',
    },
  },
];

export function getLocalized<T extends { en: unknown; kn: unknown }>(
  item: T,
  lang: Language
): T['en'] {
  return lang === 'kn' ? (item.kn as T['en']) : item.en;
}

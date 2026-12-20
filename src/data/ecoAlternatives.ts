import type { WasteCategoryId } from './wasteData';
import type { Language } from '../i18n/translations';

export interface EcoAlternative {
  title: string;
  benefit: string;
}

interface Rule {
  match: RegExp;
  en: EcoAlternative[];
  kn: EcoAlternative[];
}

const SPECIFIC_RULES: Rule[] = [
  {
    match: /plastic bottle|water bottle|pet bottle|soda bottle/i,
    en: [
      {
        title: 'Carry a stainless-steel or glass reusable bottle',
        benefit: 'Avoids repeatedly buying single-use plastic bottles and keeps refill habits simple.',
      },
      {
        title: 'Use a home or campus water refill station',
        benefit: 'Reduces demand for bottled packaging and transport emissions.',
      },
    ],
    kn: [
      {
        title: 'ಸ್ಟೀಲ್ ಅಥವಾ ಗಾಜಿನ ಮರುಬಳಕೆ ಬಾಟಲ್ ಒಯ್ಯಿರಿ',
        benefit: 'ಪದೇ ಪದೇ ಏಕಬಳಕೆ ಪ್ಲಾಸ್ಟಿಕ್ ಬಾಟಲ್ ಖರೀದಿಸುವುದನ್ನು ತಪ್ಪಿಸುತ್ತದೆ.',
      },
      {
        title: 'ನೀರಿನ ಮರುಪೂರಣ ಕೇಂದ್ರಗಳನ್ನು ಬಳಸಿ',
        benefit: 'ಪ್ಯಾಕೇಜಿಂಗ್ ತ್ಯಾಜ್ಯ ಮತ್ತು ಪ್ಲಾಸ್ಟಿಕ್ ಬಳಕೆಯನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.',
      },
    ],
  },
  {
    match: /shopping bag|plastic bag|polythene|carry bag/i,
    en: [
      {
        title: 'Keep a foldable cloth tote bag in your backpack or car',
        benefit: 'Replaces single-use plastic carry bags across grocery and campus errands.',
      },
      {
        title: 'Use reusable mesh produce bags for fruits and vegetables',
        benefit: 'Prevents thin plastic bags that are difficult for sorting lines to process.',
      },
    ],
    kn: [
      {
        title: 'ಬಟ್ಟೆಯ ಮರುಬಳಕೆ ಚೀಲವನ್ನು ಸದಾ ಜೊತೆಯಲ್ಲಿಡಿ',
        benefit: 'ಏಕಬಳಕೆ ಪ್ಲಾಸ್ಟಿಕ್ ಚೀಲಗಳ ಬಳಕೆಯನ್ನು ಸುಲಭವಾಗಿ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.',
      },
      {
        title: 'ತರಕಾರಿ-ಹಣ್ಣುಗಳಿಗೆ ಬಟ್ಟೆ/ನೆಟ್ ಚೀಲ ಬಳಸಿ',
        benefit: 'ಮರುಬಳಕೆಗೆ ಕಷ್ಟವಾದ ತೆಳು ಪ್ಲಾಸ್ಟಿಕ್ ಚೀಲಗಳನ್ನು ತಪ್ಪಿಸುತ್ತದೆ.',
      },
    ],
  },
  {
    match: /coffee cup|paper cup|takeaway|food container|plate|wrapper|chip|packet|pouch|box/i,
    en: [
      {
        title: 'Bring a reusable insulated mug or tiffin box',
        benefit: 'Replaces coated disposable cups and single-use takeaway packaging.',
      },
      {
        title: 'Buy snacks in larger reusable-jar portions when practical',
        benefit: 'Cuts down multilayer foil wrappers that ordinary plants cannot recycle.',
      },
    ],
    kn: [
      {
        title: 'ಮರುಬಳಕೆ ಮಗ್ ಅಥವಾ ಟಿಫಿನ್ ಬಾಕ್ಸ್ ಬಳಸಿ',
        benefit: 'ಏಕಬಳಕೆ ಪ್ಲಾಸ್ಟಿಕ್-ಲೇಪಿತ ಕಪ್ ಮತ್ತು ಪ್ಯಾಕೇಜಿಂಗ್ ತಪ್ಪಿಸುತ್ತದೆ.',
      },
      {
        title: 'ದೊಡ್ಡ ಪ್ಯಾಕ್‌ಗಳಲ್ಲಿ ಖರೀದಿಸಿ ಗಾಜಿನ ಡಬ್ಬದಲ್ಲಿ ಸಂಗ್ರಹಿಸಿ',
        benefit: 'ಮರುಬಳಕೆಯಾಗದ ಬಹುಪದರ ಪ್ಯಾಕೆಟ್‌ಗಳ ಪ್ರಮಾಣವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.',
      },
    ],
  },
  {
    match: /battery|batteries|aa|aaa|coin cell|power bank/i,
    en: [
      {
        title: 'Switch high-use devices to rechargeable NiMH batteries',
        benefit: 'Lasts across many charge cycles and reduces hazardous battery waste over time.',
      },
      {
        title: 'Choose plug-in or solar-powered small gadgets where suitable',
        benefit: 'Avoids disposable battery cells altogether for desk clocks and calculators.',
      },
    ],
    kn: [
      {
        title: 'ರೀಚಾರ್ಜಬಲ್ ಬ್ಯಾಟರಿಗಳನ್ನು ಬಳಸಿ',
        benefit: 'ಪದೇ ಪದೇ ಬ್ಯಾಟರಿ ಎಸೆಯುವ ಅಗತ್ಯವನ್ನು ಮತ್ತು ಅಪಾಯಕಾರಿ ತ್ಯಾಜ್ಯವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.',
      },
      {
        title: 'ಸಾಧ್ಯವಾದೆಡೆ ಪ್ಲಗ್-ಇನ್ ಅಥವಾ ಸೌರಶಕ್ತಿ ಸಾಧನಗಳನ್ನು ಆರಿಸಿ',
        benefit: 'ಏಕಬಳಕೆ ಬ್ಯಾಟರಿ ಅವಲಂಬನೆಯನ್ನು ತಪ್ಪಿಸುತ್ತದೆ.',
      },
    ],
  },
  {
    match: /paper|notebook|newspaper|receipt|tissue|napkin/i,
    en: [
      {
        title: 'Use washable cloth handkerchiefs and kitchen towels',
        benefit: 'Replaces disposable paper tissues and oily napkins that cannot be recycled.',
      },
      {
        title: 'Print double-sided and reuse blank backs for rough notes',
        benefit: 'Extends the useful life of office and study paper before recycling.',
      },
    ],
    kn: [
      {
        title: 'ತೊಳೆದು ಬಳಸಬಹುದಾದ ಬಟ್ಟೆ ಕರವಸ್ತ್ರ ಮತ್ತು ಟವಲ್ ಬಳಸಿ',
        benefit: 'ಮರುಬಳಕೆಯಾಗದ ಟಿಶ್ಯೂ ಪೇಪರ್ ತ್ಯಾಜ್ಯವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.',
      },
      {
        title: 'ಎರಡೂ ಬದಿಗಳಲ್ಲಿ ಮುದ್ರಿಸಿ ಮತ್ತು ರಫ್ ಕೆಲಸಕ್ಕೆ ಹಳೆಯ ಹಾಳೆ ಬಳಸಿ',
        benefit: 'ಕಾಗದದ ಅತಿಯಾದ ಬಳಕೆಯನ್ನು ತಡೆಯುತ್ತದೆ.',
      },
    ],
  },
  {
    match: /charger|cable|phone|keyboard|mouse|headphone|earbud|laptop|usb|electronic/i,
    en: [
      {
        title: 'Repair cables with heat-shrink sleeves or borrow spares first',
        benefit: 'Extends device lifespan and keeps recoverable metals out of waste streams longer.',
      },
      {
        title: 'Buy durable, certified accessories instead of ultra-cheap disposables',
        benefit: 'Reduces frequent replacements and slows the growth of e-waste.',
      },
    ],
    kn: [
      {
        title: 'ಹಾನಿಗೊಳಗಾದ ಸಾಧನಗಳನ್ನು ಮೊದಲು ದುರಸ್ತಿ ಮಾಡಲು ಪ್ರಯತ್ನಿಸಿ',
        benefit: 'ಸಾಧನಗಳ ಆಯುಷ್ಯವನ್ನು ಹೆಚ್ಚಿಸಿ ಇ-ತ್ಯಾಜ್ಯವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.',
      },
      {
        title: 'ಬಾಳಿಕೆ ಬರುವ ಗುಣಮಟ್ಟದ ಕೇಬಲ್ ಮತ್ತು ಚಾರ್ಜರ್ ಆರಿಸಿ',
        benefit: 'ಪದೇ ಪದೇ ಬದಲಾಯಿಸುವ ಅಗತ್ಯವನ್ನು ತಪ್ಪಿಸುತ್ತದೆ.',
      },
    ],
  },
  {
    match: /bulb|lamp|cfl|fluorescent|tube light/i,
    en: [
      {
        title: 'Choose long-life LED bulbs when replacing worn lamps',
        benefit: 'LEDs do not contain mercury vapour like CFL tubes and need replacement less often.',
      },
    ],
    kn: [
      {
        title: 'ಹಳೆಯ ಬಲ್ಬ್ ಬದಲಿಸುವಾಗ LED ಬಲ್ಬ್ ಆರಿಸಿ',
        benefit: 'CFL ಗಳಂತೆ ಪಾದರಸ ಇರುವುದಿಲ್ಲ ಮತ್ತು ಹೆಚ್ಚು ಕಾಲ ಬಾಳಿಕೆ ಬರುತ್ತದೆ.',
      },
    ],
  },
  {
    match: /peel|fruit|vegetable|food|tea|coffee ground|egg|leftover/i,
    en: [
      {
        title: 'Start a small home or campus compost bin for kitchen scraps',
        benefit: 'Turns biodegradable scraps into useful garden soil instead of landfill waste.',
      },
      {
        title: 'Plan meals lightly to keep edible food out of the bin',
        benefit: 'Avoids wasted water, energy, and packaging tied to uneaten food.',
      },
    ],
    kn: [
      {
        title: 'ಅಡುಗೆಮನೆ ಹಸಿ ತ್ಯಾಜ್ಯದಿಂದ ಮನೆ ಕಾಂಪೋಸ್ಟ್ ತಯಾರಿಸಿ',
        benefit: 'ಹಸಿ ತ್ಯಾಜ್ಯವನ್ನು ಪೋಷಕಾಂಶಯುಕ್ತ ಗೊಬ್ಬರವಾಗಿ ಪರಿವರ್ತಿಸುತ್ತದೆ.',
      },
      {
        title: 'ಆಹಾರ ವ್ಯರ್ಥವಾಗದಂತೆ ಅಗತ್ಯಕ್ಕೆ ತಕ್ಕಷ್ಟು ಅಡುಗೆ ಯೋಜಿಸಿ',
        benefit: 'ಆಹಾರ ಮತ್ತು ಪ್ಯಾಕೇಜಿಂಗ್ ತ್ಯಾಜ್ಯವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.',
      },
    ],
  },
];

const CATEGORY_FALLBACKS: Record<
  WasteCategoryId,
  { en: EcoAlternative[]; kn: EcoAlternative[] }
> = {
  wet: {
    en: [
      {
        title: 'Compost kitchen and garden scraps locally if available',
        benefit: 'Returns organic nutrients to soil while keeping dry recycling clean.',
      },
    ],
    kn: [
      {
        title: 'ಸಾಧ್ಯವಾದರೆ ಸ್ಥಳೀಯವಾಗಿ ಕಾಂಪೋಸ್ಟ್ ಮಾಡಿ',
        benefit: 'ಸಾವಯವ ಪೋಷಕಾಂಶಗಳನ್ನು ಮಣ್ಣಿಗೆ ಹಿಂದಿರುಗಿಸುತ್ತದೆ.',
      },
    ],
  },
  'dry-recyclable': {
    en: [
      {
        title: 'Choose refillable or reusable containers over single-use items',
        benefit: 'Preventing packaging demand saves water and energy compared to recycling alone.',
      },
    ],
    kn: [
      {
        title: 'ಏಕಬಳಕೆ ವಸ್ತುಗಳ ಬದಲು ಮರುಬಳಕೆ ಡಬ್ಬಗಳನ್ನು ಆರಿಸಿ',
        benefit: 'ಮರುಬಳಕೆಗಿಂತ ತ್ಯಾಜ್ಯ ಉತ್ಪಾದನೆ ತಪ್ಪಿಸುವುದೇ ಹೆಚ್ಚು ಪರಿಣಾಮಕಾರಿ.',
      },
    ],
  },
  'dry-residual': {
    en: [
      {
        title: 'Look for reusable or minimal-packaging alternatives next time',
        benefit: 'Reduces non-recyclable items destined for long-term landfill disposal.',
      },
    ],
    kn: [
      {
        title: 'ಮುಂದಿನ ಬಾರಿ ಕಡಿಮೆ ಪ್ಯಾಕೇಜಿಂಗ್ ಇರುವ ಮರುಬಳಕೆ ಆಯ್ಕೆ ಹುಡುಕಿ',
        benefit: 'ಮರುಬಳಕೆಯಾಗದ ತ್ಯಾಜ್ಯವನ್ನು ಕಡಿಮೆ ಮಾಡಲು ನೆರವಾಗುತ್ತದೆ.',
      },
    ],
  },
  'e-waste': {
    en: [
      {
        title: 'Repair, reuse, or donate working electronics before recycling',
        benefit: 'Keeping devices in service reduces raw material extraction and e-waste.',
      },
    ],
    kn: [
      {
        title: 'ಕೆಲಸ ಮಾಡುವ ಎಲೆಕ್ಟ್ರಾನಿಕ್ ವಸ್ತುಗಳನ್ನು ದುರಸ್ತಿ ಮಾಡಿ ಅಥವಾ ದಾನ ಮಾಡಿ',
        benefit: 'ಇ-ತ್ಯಾಜ್ಯ ಉತ್ಪಾದನೆ ಮತ್ತು ಹೊಸ ಸಂಪನ್ಮೂಲ ಬಳಕೆಯನ್ನು ತಡೆಯುತ್ತದೆ.',
      },
    ],
  },
  hazardous: {
    en: [
      {
        title: 'Switch to safer, rechargeable, or low-toxicity household options',
        benefit: 'Reduces hazardous waste entering community drop-off centres over time.',
      },
    ],
    kn: [
      {
        title: 'ಸುರಕ್ಷಿತ ಮತ್ತು ರೀಚಾರ್ಜಬಲ್ ಪರ್ಯಾಯಗಳನ್ನು ಆರಿಸಿ',
        benefit: 'ಅಪಾಯಕಾರಿ ತ್ಯಾಜ್ಯದ ಪ್ರಮಾಣವನ್ನು ದೀರ್ಘಕಾಲದಲ್ಲಿ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.',
      },
    ],
  },
};

export function getSmartAlternatives(
  itemName: string,
  subcategory: string,
  categoryId: WasteCategoryId,
  language: Language = 'en'
): EcoAlternative[] {
  const haystack = `${itemName} ${subcategory}`.toLowerCase();
  for (const rule of SPECIFIC_RULES) {
    if (rule.match.test(haystack)) {
      return rule[language];
    }
  }
  return CATEGORY_FALLBACKS[categoryId][language];
}

export type ChallengeDifficulty = 'beginner' | 'intermediate' | 'advanced';

export type ChallengeTopic =
  | 'Wet Waste'
  | 'Dry Recyclable'
  | 'Dry Non-Recyclable'
  | 'E-Waste'
  | 'Hazardous Waste'
  | 'Recycling Practices'
  | 'Waste Reduction';

export interface ChallengeQuestion {
  id: string;
  difficulty: ChallengeDifficulty;
  topic: ChallengeTopic;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface DifficultyMeta {
  id: ChallengeDifficulty;
  label: string;
  tagline: string;
  description: string;
  surfaceClass: string;
  textClass: string;
  borderClass: string;
}

export const DIFFICULTY_LEVELS: DifficultyMeta[] = [
  {
    id: 'beginner',
    label: 'Beginner',
    tagline: 'Everyday sorting basics',
    description: 'Start with common household scraps, bottles, batteries, cables, and simple reuse habits.',
    surfaceClass: 'bg-[#EAF5EE]',
    textClass: 'text-[#1E6B42]',
    borderClass: 'border-[#C6E2CF]',
  },
  {
    id: 'intermediate',
    label: 'Intermediate',
    tagline: 'Tricky materials & prep',
    description: 'Tackle greased cartons, used tissues, notebook bindings, electronics, and rinsing habits.',
    surfaceClass: 'bg-[#E8F3F6]',
    textClass: 'text-[#1A5E73]',
    borderClass: 'border-[#BFE0E8]',
  },
  {
    id: 'advanced',
    label: 'Advanced',
    tagline: 'Facility rules & special waste',
    description: 'Master CFL lamps, multilayer packaging, wish-cycling, battery safety, and waste hierarchy.',
    surfaceClass: 'bg-[#FBF1E3]',
    textClass: 'text-[#8C510E]',
    borderClass: 'border-[#E9D2B0]',
  },
];

export const CHALLENGE_QUESTIONS: ChallengeQuestion[] = [
  // ===== BEGINNER (5 unique questions) =====
  {
    id: 'beg-1',
    difficulty: 'beginner',
    topic: 'Wet Waste',
    question: 'Which bin is best for banana peels, apple cores, and vegetable scraps?',
    options: [
      'Wet / Biodegradable Waste bin',
      'Dry Recyclable Waste bin',
      'E-Waste collection box',
      'Hazardous Waste drop-off',
    ],
    correctIndex: 0,
    explanation:
      'Fruit peels and vegetable scraps are biodegradable organic materials. Composting them turns waste into nutrient-rich soil instead of producing methane in landfills.',
  },
  {
    id: 'beg-2',
    difficulty: 'beginner',
    topic: 'Dry Recyclable',
    question: 'Which of these everyday items belongs in Dry Recyclable Waste once emptied?',
    options: [
      'Leftover cooked rice',
      'A clean plastic water bottle',
      'A used tea bag filled with wet leaves',
      'A broken glass light bulb',
    ],
    correctIndex: 1,
    explanation:
      'Clean, empty plastic bottles and metal cans are widely accepted in dry recycling streams. Food scraps and tea leaves belong in wet waste, and broken bulbs require special handling.',
  },
  {
    id: 'beg-3',
    difficulty: 'beginner',
    topic: 'Hazardous Waste',
    question: 'Where should dead AA or AAA household batteries be disposed of?',
    options: [
      'Inside the Dry Recyclable bin with metal cans',
      'Inside the Wet Waste compost bin',
      'At a dedicated battery or hazardous waste drop-off point',
      'Mixed into regular household trash',
    ],
    correctIndex: 2,
    explanation:
      'Batteries contain reactive chemicals and heavy metals that can leak into soil or start fires if crushed in ordinary trash or recycling trucks.',
  },
  {
    id: 'beg-4',
    difficulty: 'beginner',
    topic: 'E-Waste',
    question: 'How should you classify an old wired keyboard and a frayed USB charging cable?',
    options: [
      'Wet / Biodegradable Waste',
      'Dry Recyclable plastic',
      'Ordinary paper waste',
      'E-Waste',
    ],
    correctIndex: 3,
    explanation:
      'Keyboards and cables contain copper wiring, small circuit boards, and mixed plastics. Routing them to e-waste collection recovers valuable metals safely.',
  },
  {
    id: 'beg-5',
    difficulty: 'beginner',
    topic: 'Waste Reduction',
    question: 'Which daily habit prevents the most single-use plastic bottle waste?',
    options: [
      'Buying smaller plastic bottles each day',
      'Carrying a reusable water bottle and using refill stations',
      'Crushing empty bottles before throwing them in general trash',
      'Wrapping plastic bottles inside newspaper before binning',
    ],
    correctIndex: 1,
    explanation:
      'Preventing waste before it is created is the most effective action. One reusable bottle replaces hundreds of disposable bottles every year.',
  },

  // ===== INTERMEDIATE (5 unique questions) =====
  {
    id: 'int-1',
    difficulty: 'intermediate',
    topic: 'Dry Non-Recyclable',
    question: 'What should you do with the greasy, cheese-stained bottom half of a pizza box?',
    options: [
      'Put it straight into clean paper recycling',
      'Put it into Dry Non-Recyclable / Residual Waste (or compost if accepted locally)',
      'Treat it as E-Waste because of the cardboard coating',
      'Rinse it heavily in cold water and place in plastic recycling',
    ],
    correctIndex: 1,
    explanation:
      'Grease and food oil permanently bond to cardboard fibres, preventing paper mills from pulping them cleanly. Tear off clean lids for recycling and keep greasy sections out of dry recycling.',
  },
  {
    id: 'int-2',
    difficulty: 'intermediate',
    topic: 'Recycling Practices',
    question: 'Why should you empty liquids and give food jars a quick rinse before recycling?',
    options: [
      'So the jars weigh more at collection facilities',
      'To stop leftover food and liquids from contaminating paper and cardboard in the same bin',
      'Because recycling trucks only accept sterile, soap-washed glass',
      'To dissolve the plastic label automatically',
    ],
    correctIndex: 1,
    explanation:
      'Wet food residue and spilled drinks soak into paper and cardboard during collection, causing entire recycling loads to be downgraded or sent to landfill.',
  },
  {
    id: 'int-3',
    difficulty: 'intermediate',
    topic: 'Dry Non-Recyclable',
    question: 'Why do used tissues and soiled paper napkins NOT belong in paper recycling?',
    options: [
      'They are made entirely of woven metal',
      'They have short fibres and are contaminated with oils, food, or germs',
      'Paper mills only recycle coloured paper',
      'They are heavier than corrugated cardboard',
    ],
    correctIndex: 1,
    explanation:
      'Tissue fibres are already too short to recycle well, and once contaminated with oils, moisture, or food they must stay out of clean dry paper streams.',
  },
  {
    id: 'int-4',
    difficulty: 'intermediate',
    topic: 'E-Waste',
    question: 'Why should an old mobile phone never be thrown into an ordinary household bin?',
    options: [
      'Phones dissolve too quickly in rainwater',
      'They contain both recoverable precious metals and a lithium-ion battery that can pose fire risks',
      'Phones are completely biodegradable after one month',
      'Glass screens belong inside organic compost bins',
    ],
    correctIndex: 1,
    explanation:
      'Old smartphones hold materials like copper, gold, and cobalt worth recovering—and their lithium-ion batteries can catch fire when punctured in compactor trucks.',
  },
  {
    id: 'int-5',
    difficulty: 'intermediate',
    topic: 'Recycling Practices',
    question: 'What is the best way to prepare a used spiral-bound notebook for recycling?',
    options: [
      'Drop the entire notebook including plastic covers and wire coil into paper recycling',
      'Remove metal spirals and plastic covers so clean paper sheets can be recycled separately',
      'Soak the pages in water overnight before binning',
      'Throw unused blank pages directly into Wet Waste',
    ],
    correctIndex: 1,
    explanation:
      'Separating mixed materials like metal coils and glossy plastic covers helps paper recycling machines process clean cellulose fibres smoothly. Save any blank sheets for rough notes first.',
  },

  // ===== ADVANCED (5 unique questions) =====
  {
    id: 'adv-1',
    difficulty: 'advanced',
    topic: 'Hazardous Waste',
    question: 'Why does a burned-out Compact Fluorescent Lamp (CFL) require special hazardous disposal?',
    options: [
      'Its base is made of solid food-grade cardboard',
      'It contains a small amount of toxic mercury vapour sealed inside the glass tube',
      'It is completely recyclable with ordinary drinking glasses',
      'It belongs in the Wet Waste bin because it produces heat',
    ],
    correctIndex: 1,
    explanation:
      'CFL bulbs contain trace amounts of mercury. If tossed into ordinary trash or glass recycling and broken, mercury vapour can escape into air and soil—so take them intact to hazardous/e-waste drop-offs.',
  },
  {
    id: 'adv-2',
    difficulty: 'advanced',
    topic: 'Dry Non-Recyclable',
    question: 'Why are most multilayer foil-lined snack packets rejected by standard curbside recycling?',
    options: [
      'They are fused layers of different plastics and thin aluminium that standard mills cannot easily separate',
      'They melt immediately at room temperature',
      'They are classified as biodegradable organic waste',
      'They contain rechargeable lithium-ion batteries',
    ],
    correctIndex: 0,
    explanation:
      'Multilayer packaging bonds plastic film and metallised foil together. Ordinary recycling facilities lack the chemical separation systems needed, making these packets residual waste unless a specialised collection programme exists.',
  },
  {
    id: 'adv-3',
    difficulty: 'advanced',
    topic: 'Recycling Practices',
    question: 'What does "wish-cycling" refer to, and why does it hurt recycling systems?',
    options: [
      'Donating usable electronics to schools before buying new ones',
      'Tossing questionable, non-recyclable items into recycling hoping they will be recycled, which increases contamination and costs',
      'Rinsing plastic containers twice before putting them in a blue bin',
      'Sorting organic waste by fruit type before composting',
    ],
    correctIndex: 1,
    explanation:
      'Wish-cycling contaminates clean bales, slows down sorting lines, damages machinery, and can send entire batches of otherwise recyclable materials to landfill. When unsure, check local rules first.',
  },
  {
    id: 'adv-4',
    difficulty: 'advanced',
    topic: 'Hazardous Waste',
    question: 'How should you handle loose lithium or 9V batteries while storing them for a drop-off event?',
    options: [
      'Keep them loose in a metal tin filled with paper scraps',
      'Tape the battery terminals with non-conductive tape and store them in a cool, dry non-metal container',
      'Submerge them in soapy water until drop-off day',
      'Place them inside a sealed plastic bag inside the freezer',
    ],
    correctIndex: 1,
    explanation:
      'If exposed battery terminals touch each other or metal objects, they can short-circuit and ignite. Taping terminals prevents accidental discharge while awaiting certified hazardous drop-off.',
  },
  {
    id: 'adv-5',
    difficulty: 'advanced',
    topic: 'Waste Reduction',
    question: 'In the environmental waste hierarchy, which order ranks actions from MOST effective to LEAST effective?',
    options: [
      'Recycle → Reuse → Reduce → Landfill',
      'Landfill → Recycle → Reduce → Reuse',
      'Reduce → Reuse → Recycle → Responsible disposal',
      'Incinerate → Recycle → Reuse → Reduce',
    ],
    correctIndex: 2,
    explanation:
      'Reducing consumption avoids raw material extraction and manufacturing energy altogether. Reusing extends product life with minimal effort, while recycling still uses energy and water to reprocess materials.',
  },
];

export function getQuestionsByDifficulty(
  difficulty: ChallengeDifficulty
): ChallengeQuestion[] {
  return CHALLENGE_QUESTIONS.filter((q) => q.difficulty === difficulty);
}

export function getDifficultyMeta(difficulty: ChallengeDifficulty): DifficultyMeta {
  return (
    DIFFICULTY_LEVELS.find((level) => level.id === difficulty) ?? DIFFICULTY_LEVELS[0]
  );
}

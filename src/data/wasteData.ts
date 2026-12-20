export type WasteCategoryId =
  | 'wet'
  | 'dry-recyclable'
  | 'dry-residual'
  | 'e-waste'
  | 'hazardous';

export type NavPage =
  | 'home'
  | 'explore'
  | 'image-id'
  | 'guide'
  | 'campus'
  | 'challenge'
  | 'history'
  | 'about';

export interface WasteCategory {
  id: WasteCategoryId;
  title: string;
  shortTitle: string;
  shortDescription: string;
  binLabel: string;
  binColorName: string;
  image: string;
  imageAlt: string;
  summary: string;
  subcategories: string[];
  examples: string[];
  acceptedItems: string[];
  avoidItems: string[];
  quickRule: string;
}

export interface WasteItem {
  id: string;
  name: string;
  category: WasteCategoryId;
  subcategory: string;
  aliases: string[];
  shortVerdict: string;
  binInstruction: string;
  prepSteps: string[];
  decompositionTime: string;
  whyItMatters: string;
  commonMistake: string;
  campusLocation: string;
  featuredExample?: boolean;
}

export interface CampusZone {
  id: string;
  name: string;
  binsAvailable: WasteCategoryId[];
  typicalItems: string[];
  guidance: string;
  dropOffNote: string;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_waste_sorting_1797770745304.jpg',
  wet: '/src/assets/images/category_wet_waste_1797770747441.jpg',
  dryRecyclable: '/src/assets/images/category_dry_waste_1797770746343.jpg',
  dryResidual: '/src/assets/images/category_residual_waste_1797771487482.jpg',
  ewaste: '/src/assets/images/category_e_waste_1797770745296.jpg',
  hazardous: '/src/assets/images/category_hazardous_waste_1797771487459.jpg',
  campus: '/src/assets/images/about_campus_green_1797770747821.jpg',
} as const;

export const WASTE_CATEGORIES: WasteCategory[] = [
  {
    id: 'wet',
    title: 'Wet / Biodegradable Waste',
    shortTitle: 'Wet Waste',
    shortDescription:
      'Fruit peels, vegetable scraps, leftover food, tea leaves, coffee grounds, eggshells, garden leaves, and flowers.',
    binLabel: 'Green Compost Bin',
    binColorName: 'Green Bin',
    image: IMAGES.wet,
    imageAlt:
      'Banana peel, vegetable peels, apple core, and tea leaves in a cream ceramic compost bowl',
    summary:
      'Organic, biodegradable scraps from meals, kitchens, and gardens that break down naturally into nutrient-rich compost soil.',
    subcategories: [
      'Fruit peels',
      'Vegetable scraps',
      'Leftover food',
      'Tea leaves',
      'Coffee grounds',
      'Eggshells',
      'Garden leaves',
      'Flowers',
    ],
    examples: ['Banana Peel', 'Vegetable Peels', 'Coffee Grounds', 'Eggshells'],
    acceptedItems: [
      'Fruit peels, cores, and vegetable scraps',
      'Leftover cooked and raw food in small amounts',
      'Tea leaves, coffee grounds, and eggshells',
      'Dry garden leaves and wilted flowers',
    ],
    avoidItems: [
      'Plastic produce stickers or plastic liner bags',
      'Multilayer snack wrappers and foil',
      'Chemical cleaners or painted wood',
      'Batteries or electronic parts',
    ],
    quickRule: 'If it is natural organic matter free of plastic, it belongs in Wet / Biodegradable Waste.',
  },
  {
    id: 'dry-recyclable',
    title: 'Dry Recyclable Waste',
    shortTitle: 'Dry Recyclable',
    shortDescription:
      'Clean paper, newspaper, cardboard, plastic bottles, metal cans, aluminium foil, glass bottles, and clean plastic containers.',
    binLabel: 'Clean Recycling Bin',
    binColorName: 'Recycling Bin',
    image: IMAGES.dryRecyclable,
    imageAlt:
      'Clear plastic bottle, folded cardboard, cream paper stack, and aluminum can arranged on warm stone',
    summary:
      'Clean, moisture-free single-material items that recycling facilities can sort, pulp, melt, or reshape into new products.',
    subcategories: [
      'Paper',
      'Newspaper',
      'Cardboard',
      'Plastic bottles',
      'Metal cans',
      'Aluminium foil',
      'Glass bottles',
      'Clean plastic containers',
    ],
    examples: ['Plastic Bottle', 'Paper', 'Cardboard Box', 'Aluminum Can'],
    acceptedItems: [
      'Clean office paper, newspaper, and flattened cardboard',
      'Empty, rinsed plastic bottles and clean rigid plastic containers',
      'Rinsed metal cans and clean balled aluminium foil',
      'Intact, rinsed glass bottles and jars (check local rules)',
    ],
    avoidItems: [
      'Grease-soaked pizza boxes or contaminated food tubs',
      'Multilayer chip packets and laminated pouches',
      'Used tissues, napkins, or disposable coated cups',
      'Batteries, bulbs, or chemical containers',
    ],
    quickRule: 'Only recycle items that are empty, lightly rinsed, dry, and accepted by your local facility.',
  },
  {
    id: 'dry-residual',
    title: 'Dry Non-Recyclable / Residual Waste',
    shortTitle: 'Dry Residual',
    shortDescription:
      'Certain multilayer plastic wrappers, contaminated packaging, used tissues, certain disposable packaging, and unaccepted materials.',
    binLabel: 'General / Residual Bin',
    binColorName: 'Residual Bin',
    image: IMAGES.dryResidual,
    imageAlt:
      'Multilayer snack wrapper, used tissue, coated disposable cup, and stained paper packet on off-white stone',
    summary:
      'Dry items made of mixed laminated materials, soiled packaging, or fibers too contaminated to be recycled cleanly.',
    subcategories: [
      'Certain multilayer plastic wrappers',
      'Contaminated packaging',
      'Used tissues',
      'Certain disposable packaging',
      'Materials not accepted by local recycling facilities',
    ],
    examples: ['Snack Wrapper', 'Used Tissue', 'Greasy Pizza Box', 'Disposable Cup'],
    acceptedItems: [
      'Multilayer metallic snack wrappers and laminated pouches',
      'Food-contaminated or grease-soaked packaging',
      'Used facial tissues and soiled paper products',
      'Certain plastic-lined disposable cups and unaccepted plastics',
    ],
    avoidItems: [
      'Clean recyclable bottles, cans, and dry cardboard',
      'Loose batteries or fluorescent light bulbs',
      'Paint, solvents, or hazardous cleaning bottles',
      'Phones, chargers, and electronic gadgets',
    ],
    quickRule: 'If packaging is greasy, multilayered, or not accepted locally, keep it out of recycling.',
  },
  {
    id: 'e-waste',
    title: 'E-Waste',
    shortTitle: 'E-Waste',
    shortDescription:
      'Mobile phones, chargers, computers, keyboards, circuit boards, electronic accessories, and small electronic appliances.',
    binLabel: 'Dedicated E-Waste Drop-Off',
    binColorName: 'E-Waste Point',
    image: IMAGES.ewaste,
    imageAlt:
      'Matte smartphone, coiled USB cables, earbuds case, and green circuit board arranged neatly on cream surface',
    summary:
      'Powered devices and electronic components requiring specialized collection to recover metals safely and keep toxins out of landfills.',
    subcategories: [
      'Mobile phones',
      'Chargers',
      'Computers',
      'Keyboards',
      'Circuit boards',
      'Electronic accessories',
      'Small electronic appliances',
    ],
    examples: ['Old Smartphone', 'USB Cable', 'Phone Charger', 'Old Keyboard'],
    acceptedItems: [
      'Mobile phones, laptops, computers, and tablets',
      'Chargers, power adapters, and USB cables',
      'Keyboards, mice, headphones, and electronic accessories',
      'Circuit boards and small broken electronic appliances',
    ],
    avoidItems: [
      'Never toss into ordinary wet, dry, or residual bins',
      'Do not leave loose batteries inside corroded devices',
      'Avoid smashing screens or opening sealed modules',
      'Check if working items can be donated or repaired first',
    ],
    quickRule: 'Anything with a plug, cable, screen, or circuit board belongs at an E-Waste drop-off.',
  },
  {
    id: 'hazardous',
    title: 'Hazardous / Special Waste',
    shortTitle: 'Hazardous Waste',
    shortDescription:
      'Batteries, fluorescent lamps, paint containers with residue, chemical containers, and certain cleaning product containers.',
    binLabel: 'Hazardous Waste Collection',
    binColorName: 'Special Drop-Off',
    image: IMAGES.hazardous,
    imageAlt:
      'AA and 9V batteries, spiral fluorescent bulb, sealed matte paint tin, and frosted cleaning spray bottle on cream stone',
    summary:
      'Toxic, flammable, corrosive, or mercury-bearing items that pose risks to sanitation workers, water systems, and trucks.',
    subcategories: [
      'Batteries',
      'Fluorescent lamps',
      'Paint containers with residue',
      'Chemical containers',
      'Certain cleaning product containers',
    ],
    examples: ['Battery', 'Fluorescent Lamp', 'Paint Can', 'Cleaning Bottle'],
    acceptedItems: [
      'Household AA, AAA, 9V, coin-cell, and lithium batteries',
      'Fluorescent tubes and compact spiral CFL lamps',
      'Paint tins and aerosol cans containing wet residue',
      'Lab chemical bottles and harsh cleaning product containers',
    ],
    avoidItems: [
      'NEVER place in ordinary recycling or household trash bins',
      'Do not pour paint or chemicals down sinks or storm drains',
      'Do not break fluorescent bulbs or puncture batteries',
      'Do not mix different leftover chemicals together',
    ],
    quickRule: 'Always keep batteries, fluorescent bulbs, and chemical residue out of ordinary bins.',
  },
];

export const EXAMPLE_SEARCH_ITEMS = [
  'Banana Peel',
  'Plastic Bottle',
  'Paper',
  'Battery',
] as const;

export const WASTE_ITEMS: WasteItem[] = [
  {
    id: 'banana-peel',
    name: 'Banana Peel',
    category: 'wet',
    subcategory: 'Fruit peels',
    aliases: ['banana', 'fruit peel', 'peel', 'banana skin', 'organic'],
    shortVerdict: 'Compostable organic waste — place straight into the Green Wet Waste bin.',
    binInstruction: 'Drop directly into the Green Bin without a plastic liner bag.',
    prepSteps: [
      'Peel off and discard the small plastic produce sticker in residual trash.',
      'Drop the peel loose or inside a compostable-lined caddy.',
      'Chop large bunches if composting at home to speed up breakdown.',
    ],
    decompositionTime: '2–5 weeks',
    whyItMatters:
      'Composting fruit peels prevents landfill methane emissions and returns potassium and nitrogen back to soil.',
    commonMistake: 'Leaving the peel tied inside a plastic grocery bag, contaminating the compost batch.',
    campusLocation: 'Cafeteria compost chute or dorm kitchen green caddy',
    featuredExample: true,
  },
  {
    id: 'apple-core',
    name: 'Apple Core',
    category: 'wet',
    subcategory: 'Fruit peels',
    aliases: ['apple', 'fruit core', 'pear core', 'fruit scraps'],
    shortVerdict: 'Biodegradable fruit scrap — place in the Green Wet Waste bin.',
    binInstruction: 'Drop directly into the Green Compost Bin.',
    prepSteps: [
      'Remove any small wax sticker attached to the skin.',
      'Place loose into the compost container.',
    ],
    decompositionTime: '1–2 months',
    whyItMatters: 'Diverting fruit cores turns kitchen scraps into soil amendments rather than landfill methane.',
    commonMistake: 'Dropping fruit waste into clean recycling bins.',
    campusLocation: 'Cafeteria and courtyard compost bins',
  },
  {
    id: 'vegetable-peels',
    name: 'Vegetable Peels',
    category: 'wet',
    subcategory: 'Vegetable scraps',
    aliases: ['veggie peels', 'carrot peel', 'potato peel', 'onion skin', 'vegetables', 'scraps'],
    shortVerdict: 'Pure organic kitchen waste — belongs in the Green Wet Waste bin.',
    binInstruction: 'Transfer directly from your prep board to the Green Bin.',
    prepSteps: [
      'Remove rubber bands or twist ties used on produce bunches.',
      'Keep vegetable trimmings free from plastic film wrap.',
    ],
    decompositionTime: '2–6 weeks',
    whyItMatters: 'Vegetable scraps form the foundation of balanced municipal compost.',
    commonMistake: 'Leaving rubber bands or produce stickers in the compost caddy.',
    campusLocation: 'Dormitory shared kitchen compost bin',
  },
  {
    id: 'leftover-food',
    name: 'Leftover Cooked Food',
    category: 'wet',
    subcategory: 'Leftover food',
    aliases: ['bread', 'rice', 'pasta', 'leftovers', 'food scraps'],
    shortVerdict: 'Organic food waste — place into the Green Wet Waste bin without packaging.',
    binInstruction: 'Scrape food off wrappers and plates into the Green Compost Bin.',
    prepSteps: [
      'Separate foil, plastic cutlery, and sauce packets first.',
      'Drain excess watery sauces before placing in the caddy.',
    ],
    decompositionTime: '2–6 weeks',
    whyItMatters: 'Food trapped in sealed landfills emits methane, a potent greenhouse gas.',
    commonMistake: 'Dumping sealed takeout containers whole into the compost bin.',
    campusLocation: 'Cafeteria tray return organic chute',
  },
  {
    id: 'tea-leaves',
    name: 'Tea Leaves & Paper Bags',
    category: 'wet',
    subcategory: 'Tea leaves',
    aliases: ['tea bag', 'tea', 'loose tea', 'herbal tea'],
    shortVerdict: 'Compostable organic waste once staples or synthetic mesh bags are removed.',
    binInstruction: 'Drop loose tea leaves and paper-only tea bags in the Green Bin.',
    prepSteps: [
      'Cut open glossy pyramid tea bags and tip only the leaves into compost.',
      'Remove any metallic staple before composting standard paper bags.',
    ],
    decompositionTime: '3–6 weeks',
    whyItMatters: 'Many silky pyramid tea bags contain microplastic fibers that do not break down in soil.',
    commonMistake: 'Composting nylon mesh bags or foil-lined wrappers.',
    campusLocation: 'Library lounge or dorm kitchen green bin',
  },
  {
    id: 'coffee-grounds',
    name: 'Coffee Grounds',
    category: 'wet',
    subcategory: 'Coffee grounds',
    aliases: ['coffee', 'espresso puck', 'coffee filter', 'grounds'],
    shortVerdict: 'Nitrogen-rich organic matter — ideal for the Green Wet Waste bin.',
    binInstruction: 'Empty grounds and unbleached paper filters into the Green Bin.',
    prepSteps: [
      'Let hot grounds cool briefly before tipping into a lined caddy.',
      'Keep plastic or aluminum pods out of the compost stream.',
    ],
    decompositionTime: '2–3 months',
    whyItMatters: 'Spent coffee grounds enrich compost and keep wet odors out of dry recycling bags.',
    commonMistake: 'Assuming single-serve pods are compostable without checking the lid.',
    campusLocation: 'Campus cafe waste counter or dorm kitchenette',
  },
  {
    id: 'eggshells',
    name: 'Eggshells',
    category: 'wet',
    subcategory: 'Eggshells',
    aliases: ['egg shell', 'egg', 'shells'],
    shortVerdict: 'Calcium-rich biodegradable waste — place in the Green Wet Waste bin.',
    binInstruction: 'Lightly crush and add to the Green Compost Bin.',
    prepSteps: [
      'Give shells a gentle crush so they break down evenly.',
      'Place clean paper egg cartons in Dry Recyclable Waste separately.',
    ],
    decompositionTime: '3–6 months',
    whyItMatters: 'Eggshells naturally enrich garden compost with trace calcium.',
    commonMistake: 'Dropping foam or plastic egg cartons into the wet bin.',
    campusLocation: 'Dormitory kitchen green caddy',
  },
  {
    id: 'garden-leaves',
    name: 'Garden Leaves & Wilted Flowers',
    category: 'wet',
    subcategory: 'Garden leaves',
    aliases: ['leaves', 'flowers', 'bouquet', 'plants', 'yard trimmings'],
    shortVerdict: 'Biodegradable yard waste — ideal for the Green Wet Waste bin.',
    binInstruction: 'Place loose natural leaves and cut flowers into the Green Bin.',
    prepSteps: [
      'Remove florist plastic sleeves, wire stems, and synthetic ribbons.',
      'Shake off decorative foam blocks (floral foam belongs in residual waste).',
    ],
    decompositionTime: '1–4 months',
    whyItMatters: 'Yard trimmings supply essential carbon structure to keep compost aerated.',
    commonMistake: 'Leaving floral tape, plastic wrap, or green foam attached to flowers.',
    campusLocation: 'Campus courtyard green waste bin',
  },
  {
    id: 'plastic-bottle',
    name: 'Plastic Bottle',
    category: 'dry-recyclable',
    subcategory: 'Plastic bottles',
    aliases: ['bottle', 'water bottle', 'pet bottle', 'soda bottle', 'plastic'],
    shortVerdict: 'Generally recyclable dry waste — empty, rinse briefly, and place in Clean Recycling.',
    binInstruction: 'Place clean and empty into the Dry Recyclable Recycling Bin.',
    prepSteps: [
      'Pour out any leftover liquid completely.',
      'Give the bottle a quick swirl with a splash of water.',
      'Lightly crush vertically and keep the cap on if accepted locally.',
    ],
    decompositionTime: '450 years',
    whyItMatters:
      'Recycling clean PET bottles reduces reliance on virgin plastic and prevents plastic litter in waterways.',
    commonMistake: 'Tossing half-full bottles into recycling, contaminating nearby paper.',
    campusLocation: 'Hallway recycling station beside water refill fountains',
    featuredExample: true,
  },
  {
    id: 'paper',
    name: 'Paper',
    category: 'dry-recyclable',
    subcategory: 'Paper',
    aliases: ['sheet', 'notes', 'notebook paper', 'printing paper', 'office paper', 'document'],
    shortVerdict: 'Clean recyclable dry waste — keep dry, flat, and free of food grease.',
    binInstruction: 'Stack flat inside the Dry Recyclable paper slot.',
    prepSteps: [
      'Keep sheets free of food grease, spilled drinks, or paint.',
      'Remove metal binder clips or plastic report covers.',
      'Reuse blank reverse sides as scratch paper first when possible.',
    ],
    decompositionTime: '2–6 weeks',
    whyItMatters: 'Recycled paper fiber reduces freshwater use and spares mature trees.',
    commonMistake: 'Mixing thermal receipts or oily food wrappers into clean office paper.',
    campusLocation: 'Library printer bay and lecture hall recycling bins',
    featuredExample: true,
  },
  {
    id: 'newspaper',
    name: 'Newspaper',
    category: 'dry-recyclable',
    subcategory: 'Newspaper',
    aliases: ['magazine', 'campus paper', 'brochure', 'flyer'],
    shortVerdict: 'Recyclable dry paper waste — keep bundled and moisture-free.',
    binInstruction: 'Drop flat in the Dry Recyclable Recycling Bin.',
    prepSteps: [
      'Remove plastic mailing sleeves first.',
      'Keep dry away from rain or spilled beverages.',
    ],
    decompositionTime: '2–6 weeks',
    whyItMatters: 'Clean newsprint is one of the easiest fiber streams to pulp and reuse.',
    commonMistake: 'Placing wet rain-soaked papers inside dry recycling stacks.',
    campusLocation: 'Academic building lobby paper slot',
  },
  {
    id: 'cardboard-box',
    name: 'Cardboard Box',
    category: 'dry-recyclable',
    subcategory: 'Cardboard',
    aliases: ['cardboard', 'shipping box', 'parcel', 'amazon box'],
    shortVerdict: 'High-value recyclable dry waste when clean and dry — flatten before recycling.',
    binInstruction: 'Break down flat and stack inside the Dry Recyclable Recycling Bin.',
    prepSteps: [
      'Remove bubble mailers, air pillows, and packing foam.',
      'Peel off excess thick plastic tape where easy.',
      'Flatten boxes so bins do not jam or overflow.',
    ],
    decompositionTime: '2–3 months',
    whyItMatters: 'Clean corrugated cardboard fibers can be recycled several times into new shipping boxes.',
    commonMistake: 'Leaving greasy food-stained cardboard mixed with clean shipping boxes.',
    campusLocation: 'Dorm mailroom recycling bay',
  },
  {
    id: 'aluminum-can',
    name: 'Metal & Aluminum Can',
    category: 'dry-recyclable',
    subcategory: 'Metal cans',
    aliases: ['can', 'soda can', 'drink can', 'tin can', 'steel tin'],
    shortVerdict: 'Highly recyclable dry waste — empty, rinse quickly, and recycle.',
    binInstruction: 'Place clean and empty into the Dry Recyclable Recycling Bin.',
    prepSteps: [
      'Drain leftover beverage or food liquid completely.',
      'Quickly rinse sticky soda or sauce residue.',
      'Leave aluminum tabs attached; tuck sharp steel lids inside.',
    ],
    decompositionTime: '200–500 years',
    whyItMatters: 'Recycling aluminum uses far less energy than refining new metal from raw ore.',
    commonMistake: 'Stuffing straws or snack wrappers inside empty cans.',
    campusLocation: 'Cafeteria and hallway recycling stations',
  },
  {
    id: 'aluminium-foil',
    name: 'Clean Aluminium Foil',
    category: 'dry-recyclable',
    subcategory: 'Aluminium foil',
    aliases: ['aluminum foil', 'foil', 'tin foil'],
    shortVerdict: 'Recyclable when wiped clean and rolled into a loose ball (check local rules).',
    binInstruction: 'Clean off food debris, ball to golf-ball size, and place in Clean Recycling.',
    prepSteps: [
      'Scrape and rinse off grease or baked-on food.',
      'Crinkle multiple clean scraps together into a ball so sorters catch it.',
      'Discard heavily burnt or cheese-crusted foil in residual waste instead.',
    ],
    decompositionTime: '400+ years',
    whyItMatters: 'Small flat sheets slip through sorting screens, whereas balled clean foil recovers aluminum efficiently.',
    commonMistake: 'Recycling greasy, food-encrusted foil sheets.',
    campusLocation: 'Dorm kitchen recycling station (check local acceptance)',
  },
  {
    id: 'glass-bottle',
    name: 'Glass Bottle & Jar',
    category: 'dry-recyclable',
    subcategory: 'Glass bottles',
    aliases: ['glass', 'jar', 'glass bottle', 'sauce jar'],
    shortVerdict: 'Container glass is widely recyclable when rinsed — avoid mixing ceramics or mirrors.',
    binInstruction: 'Place empty, rinsed container glass in the Dry Recyclable bin.',
    prepSteps: [
      'Rinse out sauce, jam, or beverage residue.',
      'Place metal lids separately in Dry Recyclable Waste.',
      'Keep drinking glasses, mirrors, and ceramics out of container glass bins.',
    ],
    decompositionTime: '1,000+ years',
    whyItMatters: 'Container glass can be melted and reformed repeatedly without losing material purity.',
    commonMistake: 'Mixing window glass, ceramic mugs, or broken mirrors with bottle glass.',
    campusLocation: 'Dormitory hallway glass/dry recycling station',
  },
  {
    id: 'clean-plastic-container',
    name: 'Clean Plastic Container',
    category: 'dry-recyclable',
    subcategory: 'Clean plastic containers',
    aliases: ['yogurt tub', 'food container', 'plastic tub', 'shampoo bottle'],
    shortVerdict: 'Rigid clean plastic containers may be recyclable depending on resin number and local facility.',
    binInstruction: 'Rinse thoroughly, check local resin guidelines, and place in Clean Recycling.',
    prepSteps: [
      'Scoop out leftover food or lotion residue and rinse well.',
      'Shake dry before placing in the recycling bin.',
      'Peel off laminated film seals and discard them in residual waste.',
    ],
    decompositionTime: '400–500 years',
    whyItMatters: 'Not all plastics are accepted everywhere — clean, rigid shapes sort much more reliably than films.',
    commonMistake: 'Putting unwashed oily takeout tubs into dry recycling.',
    campusLocation: 'Dormitory recycling bay',
  },
  {
    id: 'multilayer-wrapper',
    name: 'Multilayer Snack Wrapper',
    category: 'dry-residual',
    subcategory: 'Certain multilayer plastic wrappers',
    aliases: ['chip bag', 'crisp packet', 'wrapper', 'candy wrapper', 'snack packet', 'sachet'],
    shortVerdict: 'Non-recyclable residual waste — bonded plastic and foil layers cannot be separated easily.',
    binInstruction: 'Place in the Dry Non-Recyclable / Residual Waste bin.',
    prepSteps: [
      'Shake out loose crumbs completely.',
      'Do not stuff inside recyclable plastic bottles or aluminum cans.',
      'Check if a specialty drop-off program collects crisp packets locally.',
    ],
    decompositionTime: '300+ years',
    whyItMatters: 'Mixing multilayer wrappers into clean recycling downgrades bales of real plastic and paper.',
    commonMistake: 'Assuming metallic-looking chip packets belong in aluminum foil recycling.',
    campusLocation: 'General residual waste bin',
  },
  {
    id: 'greasy-pizza-box',
    name: 'Greasy Pizza Box',
    category: 'dry-residual',
    subcategory: 'Contaminated packaging',
    aliases: ['pizza box', 'oily cardboard', 'contaminated box', 'food-stained box'],
    shortVerdict: 'Contaminated packaging — grease ruins paper recycling; tear off clean lids separately.',
    binInstruction: 'Put the oil-soaked base in Residual Waste (or municipal compost if accepted).',
    prepSteps: [
      'Remove leftover crusts and wax paper liners.',
      'Tear off the clean top lid and recycle that part in Dry Recyclable Waste.',
      'Dispose of the grease-stained bottom in Residual Waste (never clean paper recycling).',
    ],
    decompositionTime: '2 months',
    whyItMatters: 'Cooking oil permanently weakens paper fibers inside recycling pulping tanks.',
    commonMistake: 'Tossing an entire cheese-stained box into clean cardboard recycling.',
    campusLocation: 'Dormitory lounge split sorting station',
  },
  {
    id: 'used-tissues',
    name: 'Used Tissues & Paper Towels',
    category: 'dry-residual',
    subcategory: 'Used tissues',
    aliases: ['tissue', 'used napkin', 'facial tissue', 'paper towel', 'dirty napkin'],
    shortVerdict: 'Non-recyclable residual fiber — keep out of clean paper recycling.',
    binInstruction: 'Place in the Dry Non-Recyclable / Residual Waste bin.',
    prepSteps: [
      'If used with chemicals, makeup, or illness, always seal in residual waste.',
      'Only place clean food-only plain paper towels in Wet Waste if local compost allows it.',
    ],
    decompositionTime: '2–4 weeks',
    whyItMatters: 'Short, soiled tissue fibers clog paper recycling machines and pose hygiene risks to sorters.',
    commonMistake: 'Tossing used tissues into dry paper recycling bins beside desks.',
    campusLocation: 'Restroom or general residual bin',
  },
  {
    id: 'disposable-coffee-cup',
    name: 'Plastic-Lined Disposable Cup',
    category: 'dry-residual',
    subcategory: 'Certain disposable packaging',
    aliases: ['coffee cup', 'takeaway cup', 'disposable cup', 'paper cup', 'styrofoam cup'],
    shortVerdict: 'Mixed disposable packaging — thin plastic waterproof lining prevents ordinary paper recycling.',
    binInstruction: 'Empty liquids and place the cup in Residual Waste (check if local lids recycle separately).',
    prepSteps: [
      'Empty remaining coffee or tea.',
      'Remove clean cardboard sleeve and place it in Dry Recyclable Waste.',
      'Bring a reusable mug or tumbler on campus when possible.',
    ],
    decompositionTime: '20–50 years',
    whyItMatters: 'Most facilities cannot separate bonded polyethylene lining from paper cup walls.',
    commonMistake: 'Assuming takeaway coffee cups are plain recyclable paper.',
    campusLocation: 'Campus cafe general residual bin',
  },
  {
    id: 'old-smartphone',
    name: 'Mobile Phone / Smartphone',
    category: 'e-waste',
    subcategory: 'Mobile phones',
    aliases: ['phone', 'smartphone', 'mobile', 'iphone', 'android', 'cell phone'],
    shortVerdict: 'E-Waste — wipe personal data and drop off at a certified electronics collection point.',
    binInstruction: 'Never place in household bins; deliver to an E-Waste drop-off kiosk.',
    prepSteps: [
      'Back up data and run a full factory reset.',
      'Remove SIM and memory cards.',
      'Donate working phones or recycle damaged ones at a certified E-Waste desk.',
    ],
    decompositionTime: '500+ years',
    whyItMatters: 'Smartphones house recoverable gold, copper, and cobalt alongside batteries needing safe handling.',
    commonMistake: 'Tossing cracked phones into dry plastic or metal recycling bins.',
    campusLocation: 'IT Support Desk or Student Union E-Waste kiosk',
  },
  {
    id: 'phone-charger',
    name: 'Charger & USB Cable',
    category: 'e-waste',
    subcategory: 'Chargers',
    aliases: ['charger', 'usb cable', 'cord', 'wire', 'adapter', 'power brick'],
    shortVerdict: 'E-Waste — contains copper wiring and small circuitry for specialized recovery.',
    binInstruction: 'Coil neatly and drop off at an E-Waste collection box.',
    prepSteps: [
      'Wrap the cable cleanly with a tie so cords stay untangled.',
      'Offer working spare chargers to a campus swap shelf if still safe.',
      'Keep frayed cords out of ordinary recycling machines.',
    ],
    decompositionTime: '300–400 years',
    whyItMatters: 'Tangled cables jam spinning recycling sorters and contain recoverable copper inside plastic sleeves.',
    commonMistake: 'Putting old charging cords in dry plastic recycling.',
    campusLocation: 'Library tech desk or Student Union E-Waste box',
  },
  {
    id: 'old-keyboard',
    name: 'Keyboard, Mouse & Accessories',
    category: 'e-waste',
    subcategory: 'Keyboards',
    aliases: ['keyboard', 'mouse', 'headphones', 'earbuds', 'webcam', 'electronic accessories'],
    shortVerdict: 'E-Waste — remove detachable batteries first and take to an electronics drop-off.',
    binInstruction: 'Drop off broken peripherals at an E-Waste collection station.',
    prepSteps: [
      'Open any battery compartment and route loose batteries to Hazardous Waste.',
      'Check if student clubs or makerspaces can reuse working gear.',
      'Keep sealed wireless earbud batteries intact.',
    ],
    decompositionTime: '450+ years',
    whyItMatters: 'Proper dismantling reclaims copper traces and keeps mini lithium batteries out of trash trucks.',
    commonMistake: 'Tossing computer mice or wired earbuds into regular desk bins.',
    campusLocation: 'Engineering Lab E-Waste shelf or IT desk',
  },
  {
    id: 'circuit-board',
    name: 'Circuit Board / Dev Module',
    category: 'e-waste',
    subcategory: 'Circuit boards',
    aliases: ['circuit board', 'pcb', 'arduino', 'raspberry pi', 'computer', 'laptop', 'appliance'],
    shortVerdict: 'E-Waste — route boards and small appliances to certified metal and electronics recovery.',
    binInstruction: 'Place safely inside a labeled E-Waste component crate.',
    prepSteps: [
      'Disconnect any attached coin-cell or lithium battery packs first.',
      'Route detached batteries to Hazardous / Special Waste collection.',
      'Check whether campus labs can reuse working microcontrollers.',
    ],
    decompositionTime: '1,000+ years',
    whyItMatters: 'Circuit boards hold solder and concentrated precious metals requiring specialized extraction.',
    commonMistake: 'Discarding small lab electronics in lecture hall general trash.',
    campusLocation: 'Engineering & Science Lab E-Waste drop crate',
  },
  {
    id: 'battery',
    name: 'Battery',
    category: 'hazardous',
    subcategory: 'Batteries',
    aliases: ['batteries', 'aa battery', 'aaa battery', 'lithium battery', 'power bank', '9v'],
    shortVerdict: 'Hazardous / Special Waste — never place in ordinary recycling or trash bins.',
    binInstruction: 'Store dry with taped terminals and drop off at a dedicated battery or hazardous point.',
    prepSteps: [
      'Apply clear tape over metal terminals on lithium, 9V, or rechargeable batteries.',
      'Store in a cool, dry non-metal container indoors.',
      'Isolate any swollen or damaged battery and notify campus safety or facilities.',
    ],
    decompositionTime: '100+ years',
    whyItMatters:
      'Batteries can leak heavy metals into soil and water and spark serious fires when crushed inside recycling trucks.',
    commonMistake: 'Dropping dead batteries into ordinary desk trash or metal recycling.',
    campusLocation: 'Student Union hazardous drop box or Science Lab EHS desk',
    featuredExample: true,
  },
  {
    id: 'fluorescent-lamp',
    name: 'Fluorescent Lamp / CFL Bulb',
    category: 'hazardous',
    subcategory: 'Fluorescent lamps',
    aliases: ['fluorescent', 'cfl', 'tube light', 'light bulb', 'lamp'],
    shortVerdict: 'Hazardous / Special Waste — contains small amounts of mercury requiring intact drop-off.',
    binInstruction: 'Keep unbroken in protective packaging and bring to a hazardous lighting drop-off.',
    prepSteps: [
      'Allow bulbs to cool completely before handling.',
      'Slip back into original cardboard sleeve or wrap gently so it does not shatter.',
      'Never drop into container glass recycling or regular trash.',
    ],
    decompositionTime: '500+ years',
    whyItMatters: 'Preventing breakage keeps mercury vapor contained and allows safe recycling of glass and phosphor.',
    commonMistake: 'Tossing spiral CFL bulbs into ordinary glass bottle bins.',
    campusLocation: 'Dorm facilities desk or municipal hazardous waste center',
  },
  {
    id: 'paint-chemical-container',
    name: 'Paint & Chemical Containers',
    category: 'hazardous',
    subcategory: 'Paint containers with residue',
    aliases: ['paint can', 'chemical bottle', 'bleach', 'cleaning bottle', 'solvent', 'cleaner'],
    shortVerdict: 'Hazardous / Special Waste when holding leftover paint, chemical, or harsh cleaner residue.',
    binInstruction: 'Keep original labels intact and deliver sealed upright to a hazardous waste drop-off.',
    prepSteps: [
      'Tighten the lid securely and keep the original safety label readable.',
      'Never pour leftover paint or chemicals down sinks or storm drains.',
      'Do not mix different leftover cleaning products together.',
    ],
    decompositionTime: '100+ years',
    whyItMatters: 'Improper dumping contaminates groundwater and puts waste workers at chemical-exposure risk.',
    commonMistake: 'Tossing half-full paint tins or bleach bottles into ordinary plastic or metal recycling.',
    campusLocation: 'Municipal household hazardous waste depot or campus EHS office',
  },
];

export const CAMPUS_ZONES: CampusZone[] = [
  {
    id: 'cafeteria',
    name: 'Cafeteria & Food Court',
    binsAvailable: ['wet', 'dry-recyclable', 'dry-residual'],
    typicalItems: [
      'Banana Peel',
      'Leftover Cooked Food',
      'Metal & Aluminum Can',
      'Plastic Bottle',
      'Plastic-Lined Disposable Cup',
      'Multilayer Snack Wrapper',
    ],
    guidance:
      'Scrape food scraps into Wet / Biodegradable Waste, rinse and recycle clean bottles and cans in Dry Recyclable Waste, and drop coated cups or snack wrappers into Residual Waste.',
    dropOffNote: 'Three-stream sorting islands stand next to tray return counters.',
  },
  {
    id: 'dormitory',
    name: 'Dormitory & Kitchenette',
    binsAvailable: ['wet', 'dry-recyclable', 'dry-residual', 'e-waste', 'hazardous'],
    typicalItems: [
      'Vegetable Peels',
      'Coffee Grounds',
      'Cardboard Box',
      'Greasy Pizza Box',
      'Battery',
      'Fluorescent Lamp / CFL Bulb',
    ],
    guidance:
      'Use a countertop caddy for organic scraps, flatten clean shipping boxes, separate greasy pizza bases, and bring dead batteries or CFL lamps down to the lobby special-waste desk.',
    dropOffNote: 'Floor rooms handle Wet, Dry Recyclable, and Residual; lobby desk collects E-Waste & Batteries.',
  },
  {
    id: 'library',
    name: 'Library & Study Commons',
    binsAvailable: ['dry-recyclable', 'dry-residual', 'e-waste'],
    typicalItems: [
      'Paper',
      'Newspaper',
      'Used Tissues & Paper Towels',
      'Charger & USB Cable',
      'Keyboard, Mouse & Accessories',
    ],
    guidance:
      'Keep clean printouts flat in paper slots, toss used tissues into residual bins, and drop dead cables or earbuds at the tech lending counter.',
    dropOffNote: 'Dry recycling beside printer bays; E-Waste collection at the IT help desk.',
  },
  {
    id: 'lecture-hall',
    name: 'Lecture Hall',
    binsAvailable: ['wet', 'dry-recyclable', 'dry-residual'],
    typicalItems: [
      'Plastic Bottle',
      'Paper',
      'Metal & Aluminum Can',
      'Multilayer Snack Wrapper',
      'Banana Peel',
    ],
    guidance:
      'Empty drinks before recycling bottles, keep wrappers out of paper slots, and carry food scraps to lobby compost bins.',
    dropOffNote: 'Sorting stations sit outside both front and rear atrium doors.',
  },
  {
    id: 'science-lab',
    name: 'Science & Engineering Lab',
    binsAvailable: ['dry-recyclable', 'e-waste', 'hazardous'],
    typicalItems: [
      'Circuit Board / Dev Module',
      'Keyboard, Mouse & Accessories',
      'Battery',
      'Fluorescent Lamp / CFL Bulb',
      'Paint & Chemical Containers',
    ],
    guidance:
      'Always keep lab electronics in E-Waste crates and route batteries, fluorescent lamps, and chemical containers strictly to staffed Hazardous / Special Waste collection.',
    dropOffNote: 'Staffed special-waste drop points sit inside the lab EHS alcove (sample campus guide).',
  },
];

export const CAMPUS_QUIZ_ITEMS = [
  'banana-peel',
  'plastic-bottle',
  'multilayer-wrapper',
  'old-smartphone',
  'battery',
  'greasy-pizza-box',
  'cardboard-box',
  'fluorescent-lamp',
  'coffee-grounds',
  'phone-charger',
] as const;

export function getCategoryById(id: WasteCategoryId): WasteCategory {
  return WASTE_CATEGORIES.find((cat) => cat.id === id) ?? WASTE_CATEGORIES[0];
}

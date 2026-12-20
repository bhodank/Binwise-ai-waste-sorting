import {
  BookOpen,
  CalendarDays,
  Laptop,
  School,
  UtensilsCrossed,
  type LucideIcon,
} from 'lucide-react';
import type { WasteCategoryId } from './wasteData';

export interface CampusWasteType {
  name: string;
  explanation: string;
  categoryId: WasteCategoryId;
  categoryNote: string;
}

export interface CampusAreaSection {
  id: 'classroom' | 'canteen' | 'computer-lab' | 'library' | 'events';
  title: string;
  shortTitle: string;
  subtitle: string;
  icon: LucideIcon;
  overview: string;
  generalCategories: WasteCategoryId[];
  wasteTypes: CampusWasteType[];
  segregationTips: string[];
  commonMistakes: string[];
  facilityNote: string;
}

export interface GreenCampusTip {
  id: string;
  title: string;
  description: string;
  area: string;
}

export interface CampusChecklistItem {
  id: string;
  label: string;
  detail: string;
}

export const CAMPUS_AREA_SECTIONS: CampusAreaSection[] = [
  {
    id: 'classroom',
    title: 'Classroom',
    shortTitle: 'Classroom',
    subtitle: 'Paper, notebooks, pencils, cardboard, and stationery waste',
    icon: School,
    overview:
      'Most classroom waste is dry paper and cardboard that can be recycled if kept clean and separate from snack wrappers or leaking pens.',
    generalCategories: ['dry-recyclable', 'dry-residual', 'hazardous'],
    wasteTypes: [
      {
        name: 'Loose sheets & exam drafts',
        explanation: 'Clean printing paper, assignment drafts, and uncoated worksheets.',
        categoryId: 'dry-recyclable',
        categoryNote: 'Dry Recyclable Waste',
      },
      {
        name: 'Used notebooks',
        explanation: 'Paper pages are recyclable, while spiral wires and plastic covers should be separated when possible.',
        categoryId: 'dry-recyclable',
        categoryNote: 'Dry Recyclable (separate binding)',
      },
      {
        name: 'Cardboard boxes & chart backing',
        explanation: 'Dry, flattened supply cartons and clean packaging sleeves.',
        categoryId: 'dry-recyclable',
        categoryNote: 'Dry Recyclable Waste',
      },
      {
        name: 'Pencil shavings & broken wooden pencils',
        explanation: 'Small wood/graphite stubs and coated paint shavings typically cannot be recycled in paper bins.',
        categoryId: 'dry-residual',
        categoryNote: 'Dry Non-Recyclable / Residual',
      },
      {
        name: 'Empty ballpoint pens, markers & correction tape',
        explanation: 'Mixed plastic, metal springs, and leftover ink make most small stationery hard to recycle.',
        categoryId: 'dry-residual',
        categoryNote: 'Dry Non-Recyclable (unless pen drop-off exists)',
      },
      {
        name: 'Dry-erase markers & ink refills with residue',
        explanation: 'Solvent-based markers or leaky cartridges can contaminate paper loads.',
        categoryId: 'hazardous',
        categoryNote: 'Special / Residual (check campus rules)',
      },
    ],
    segregationTips: [
      'Flatten cardboard supply boxes before placing them beside or inside dry recycling bins.',
      'Remove metal spirals, rubber bands, and plastic covers from old notebooks before recycling the pages.',
      'Keep a separate scrap-paper tray for one-sided printed sheets used for rough work.',
      'Check if your department or student club collects used pens and markers for dedicated recycling drives.',
    ],
    commonMistakes: [
      'Tossing chocolate wrappers, tissues, or snack bags into the classroom paper bin.',
      'Shredding or crumpling laminated certificates and plastic folders with clean paper.',
      'Putting leaky markers or glue tubes inside dry recyclable bins, ruining nearby paper.',
    ],
    facilityNote:
      'Some colleges place dual wet/dry bins in every classroom, while others only offer a single bin per room and paper recycling in corridors.',
  },
  {
    id: 'canteen',
    title: 'College Canteen',
    shortTitle: 'Canteen',
    subtitle: 'Food leftovers, fruit peels, disposable packaging, and beverage containers',
    icon: UtensilsCrossed,
    overview:
      'Canteens generate the highest mix of wet food scraps and packaging. One un-emptied drink cup or greasy wrapper can spoil an entire bag of recyclables.',
    generalCategories: ['wet', 'dry-recyclable', 'dry-residual'],
    wasteTypes: [
      {
        name: 'Food leftovers & vegetable scraps',
        explanation: 'Rice, bread crusts, cooked scraps, and kitchen trimmings belong in organic compost where available.',
        categoryId: 'wet',
        categoryNote: 'Wet / Biodegradable Waste',
      },
      {
        name: 'Fruit peels, tea leaves & coffee grounds',
        explanation: 'Fast-composting plant waste that reduces landfill methane when diverted.',
        categoryId: 'wet',
        categoryNote: 'Wet / Biodegradable Waste',
      },
      {
        name: 'Empty plastic bottles & metal cans',
        explanation: 'Clean water bottles and soda cans are commonly accepted in dry recycling once emptied.',
        categoryId: 'dry-recyclable',
        categoryNote: 'Dry Recyclable (empty first)',
      },
      {
        name: 'Greasy paper plates & soaked napkins',
        explanation: 'Food oil and sauce soak into paper fibres so they cannot be pulped back into clean paper.',
        categoryId: 'dry-residual',
        categoryNote: 'Dry Non-Recyclable / Residual',
      },
      {
        name: 'Plastic-lined coffee cups & chip packets',
        explanation: 'Multilayer foil-lined snack wrappers and wax/plastic-coated cups are generally not accepted in standard recycling.',
        categoryId: 'dry-residual',
        categoryNote: 'Dry Non-Recyclable / Residual',
      },
    ],
    segregationTips: [
      'Scrape leftover food completely into the wet waste bin before placing trays or containers in dry bins.',
      'Pour out remaining liquids from bottles and cans so paper recyclables stay dry.',
      'Keep used tissues and soiled takeaway boxes out of dry recycling—even if they look like paper.',
      'Bring a reusable water bottle and tiffin box to cut daily disposable canteen waste.',
    ],
    commonMistakes: [
      'Throwing plastic-wrapped snacks or full juice cartons directly into wet compost bins.',
      'Placing plastic-lined paper cups or greasy pizza boxes into clean dry recycling.',
      'Dropping cutlery, ketchup sachets, and straws loosely into organic food-waste bins.',
    ],
    facilityNote:
      'Not every canteen has on-site composting or bottle-rinse stations. Follow your cafeteria bin labels and local municipal rules.',
  },
  {
    id: 'computer-lab',
    title: 'Computer Lab',
    shortTitle: 'Computer Lab',
    subtitle: 'Old keyboards, damaged electronic accessories, cables, and other e-waste',
    icon: Laptop,
    overview:
      'Electronics contain recoverable metals like copper and gold alongside harmful materials such as lead, cadmium, and lithium cells. Never drop them in ordinary bins.',
    generalCategories: ['e-waste', 'hazardous', 'dry-recyclable'],
    wasteTypes: [
      {
        name: 'Old keyboards & computer mice',
        explanation: 'Wired or wireless peripherals containing circuit boards, plastics, and metal contacts.',
        categoryId: 'e-waste',
        categoryNote: 'E-Waste',
      },
      {
        name: 'Damaged USB cables, HDMI leads & chargers',
        explanation: 'Insulated copper cables and power adapters should stay with electronic scrap.',
        categoryId: 'e-waste',
        categoryNote: 'E-Waste',
      },
      {
        name: 'Faulty circuit boards, RAM & small gadgets',
        explanation: 'Internal hardware components require certified dismantling and material recovery.',
        categoryId: 'e-waste',
        categoryNote: 'E-Waste',
      },
      {
        name: 'Laptop batteries, UPS cells & button batteries',
        explanation: 'Swollen or dead batteries pose fire and chemical-leak risks inside normal waste trucks.',
        categoryId: 'hazardous',
        categoryNote: 'Hazardous / Special Waste',
      },
      {
        name: 'Clean cardboard equipment boxes',
        explanation: 'Plain corrugated cartons without foam inserts can be flattened for dry recycling.',
        categoryId: 'dry-recyclable',
        categoryNote: 'Dry Recyclable (remove foam)',
      },
    ],
    segregationTips: [
      'Hand broken accessories, tangled cables, and old peripherals to lab technicians or IT support for tracked e-waste collection.',
      'Tape the terminals of loose lithium or 9V batteries before placing them in a dedicated battery drop-off box.',
      'Label faulty devices clearly (e.g., "Broken — for IT/E-Waste") instead of tossing them under desks.',
      'Separate clean outer cardboard boxes from moulded foam or anti-static plastic sleeves.',
    ],
    commonMistakes: [
      'Throwing old earbuds, charging cables, or USB drives into ordinary dry trash bins.',
      'Putting swollen laptop batteries or AA/AAA batteries inside mixed recycling bins.',
      'Discarding anti-static foam bags with clean paper or cardboard recycling.',
    ],
    facilityNote:
      'Many smaller departments do not keep permanent e-waste bins in every lab—ask your IT office or campus maintenance desk about scheduled collection drives.',
  },
  {
    id: 'library',
    title: 'Library',
    shortTitle: 'Library',
    subtitle: 'Old newspapers, paper waste, cardboard, and damaged books',
    icon: BookOpen,
    overview:
      'Libraries are ideal for clean paper recovery, provided newspapers, cardboard sleeves, and hardcover bindings are sorted thoughtfully.',
    generalCategories: ['dry-recyclable', 'dry-residual'],
    wasteTypes: [
      {
        name: 'Old newspapers & magazines',
        explanation: 'Stack neatly and keep dry so mills can recycle the fibres efficiently.',
        categoryId: 'dry-recyclable',
        categoryNote: 'Dry Recyclable Waste',
      },
      {
        name: 'Photocopy & printer paper waste',
        explanation: 'Misprints and old study notes are recyclable—or reusable on the blank side first.',
        categoryId: 'dry-recyclable',
        categoryNote: 'Dry Recyclable Waste',
      },
      {
        name: 'Cardboard book mailers & storage boxes',
        explanation: 'Break down flat and peel off excess packing tape when practical.',
        categoryId: 'dry-recyclable',
        categoryNote: 'Dry Recyclable Waste',
      },
      {
        name: 'Damaged paperback books',
        explanation: 'If unreadable and beyond donation, paperbacks are often recyclable where facilities accept glued spines.',
        categoryId: 'dry-recyclable',
        categoryNote: 'Dry Recyclable (check local rules)',
      },
      {
        name: 'Hardcover damaged books & plastic dust jackets',
        explanation: 'Cloth-wrapped stiff covers, laminate sleeves, and heavy glue bindings often require separation before recycling.',
        categoryId: 'dry-residual',
        categoryNote: 'Separate covers / Residual',
      },
    ],
    segregationTips: [
      'Donate usable old textbooks or reference editions to campus book-swap shelves before recycling them.',
      'Separate removable plastic book covers and laminating film from paper pages.',
      'Check if damaged hardcovers need their stiff cloth/board covers torn off before entering paper bins.',
      'Keep drinks covered or away from paper bins so accidental spills do not ruin entire stacks.',
    ],
    commonMistakes: [
      'Tossing coffee cups or wet tissues into library paper recycling bins.',
      'Recycling plastic lamination sleeves or spiral-bound plastic covers with plain paper.',
      'Assuming every recycler accepts thick glued hardcover books without removing the cover.',
    ],
    facilityNote:
      'Book-recycling rules vary widely by region; some libraries partner with local paper recyclers while others require hardcover covers to be removed first.',
  },
  {
    id: 'events',
    title: 'College Events',
    shortTitle: 'College Events',
    subtitle: 'Food waste, decorations, plastic packaging, and disposable materials',
    icon: CalendarDays,
    overview:
      'Fests, seminars, and cultural nights create sudden spikes in mixed waste. Simple pre-event station planning prevents most contamination.',
    generalCategories: ['wet', 'dry-recyclable', 'dry-residual', 'e-waste'],
    wasteTypes: [
      {
        name: 'Event food scraps & fruit waste',
        explanation: 'Catering leftovers and peelings should be kept in lined organic bins when composting is available.',
        categoryId: 'wet',
        categoryNote: 'Wet / Biodegradable Waste',
      },
      {
        name: 'Clean cardboard cartons & drink bottles',
        explanation: 'Bulk delivery boxes, clean aluminium cans, and empty water bottles can be recovered quickly.',
        categoryId: 'dry-recyclable',
        categoryNote: 'Dry Recyclable (clean & empty)',
      },
      {
        name: 'Balloons, ribbons, glitter & foil banners',
        explanation: 'Mixed-material party decorations and laminated posters are rarely accepted by recycling plants.',
        categoryId: 'dry-residual',
        categoryNote: 'Dry Non-Recyclable / Residual',
      },
      {
        name: 'Disposable cutlery, cling film & soiled plates',
        explanation: 'Thin plastic wraps and sauce-covered disposables usually belong in residual waste.',
        categoryId: 'dry-residual',
        categoryNote: 'Dry Non-Recyclable / Residual',
      },
      {
        name: 'Broken fairy lights & portable speakers',
        explanation: 'Event lighting strips and battery-powered accessories contain wires and circuits.',
        categoryId: 'e-waste',
        categoryNote: 'E-Waste',
      },
    ],
    segregationTips: [
      'Group clearly labelled Wet, Dry Recyclable, and Residual bins together at exits—isolated single bins quickly turn into mixed trash.',
      'Assign student volunteers briefly during peak meal breaks to guide attendees with food vs. packaging bins.',
      'Use cloth banners, chalkboard signs, and reusable décor that clubs can store for next semester.',
      'Set aside a sturdy box for unused packaged food (when safe) or clean cardboard boxes for reuse.',
    ],
    commonMistakes: [
      'Placing only one unlabelled bin near the stage or food counter during large crowds.',
      'Throwing vinyl flex banners, balloons, or plastic cutlery into dry paper recycling.',
      'Leaving broken string lights or dead microphone batteries mixed into black garbage bags.',
    ],
    facilityNote:
      'Temporary event setups often differ from everyday campus waste collection. Coordinate with campus facilities before major fests to confirm what recyclers will actually accept.',
  },
];

export const GREEN_CAMPUS_TIPS: GreenCampusTip[] = [
  {
    id: 'tip-bottle',
    title: 'Carry a reusable water bottle',
    description: 'Using refill stations instead of single-use plastic bottles removes hundreds of bottles per student each year.',
    area: 'Daily Habit',
  },
  {
    id: 'tip-double-sided',
    title: 'Print double-sided and reuse drafts',
    description: 'Set lab reports and handouts to duplex mode, and keep one-sided sheets as scrap note paper.',
    area: 'Classroom & Library',
  },
  {
    id: 'tip-tiffin',
    title: 'Pack meals in reusable containers',
    description: 'Bring a tiffin box or cloth napkin to the canteen to skip disposable wrappers and plastic cutlery.',
    area: 'Canteen',
  },
  {
    id: 'tip-scrape-first',
    title: 'Empty liquids before binning containers',
    description: 'Pour out leftover tea or soda before placing cans and bottles into recycling so nearby paper stays dry.',
    area: 'Canteen',
  },
  {
    id: 'tip-book-swap',
    title: 'Donate or swap old textbooks',
    description: 'Pass usable study guides and novels to juniors or a campus exchange shelf before considering recycling.',
    area: 'Library',
  },
  {
    id: 'tip-separate-spirals',
    title: 'Strip bindings from used notebooks',
    description: 'Remove wire coils, tape, and plastic covers from old notebooks so mills can process the paper cleanly.',
    area: 'Classroom',
  },
  {
    id: 'tip-tape-batteries',
    title: 'Save dead batteries safely',
    description: 'Tape the ends of old lithium or 9V batteries and drop them at designated e-waste or battery collection boxes.',
    area: 'Computer Lab',
  },
  {
    id: 'tip-label-faulty',
    title: 'Keep broken tech out of regular bins',
    description: 'Report faulty keyboards, cables, and chargers to IT or lab staff so they enter verified e-waste channels.',
    area: 'Computer Lab',
  },
  {
    id: 'tip-digital-notes',
    title: 'Share posters and flyers digitally',
    description: 'Promote club meetings through campus boards and group chats instead of printing glossy stacks of flyers.',
    area: 'College Events',
  },
  {
    id: 'tip-reusable-decor',
    title: 'Skip balloons and single-use banners',
    description: 'Choose cloth backdrops, potted plants, or modular cardboard props that student clubs can reuse every term.',
    area: 'College Events',
  },
  {
    id: 'tip-when-in-doubt',
    title: 'When in doubt, check before tossing',
    description: 'A single contaminated item can spoil an entire recycling bag—use BinWise or check local bin signage first.',
    area: 'Campus-wide',
  },
  {
    id: 'tip-paired-bins',
    title: 'Keep waste bins paired side by side',
    description: 'If your club sets up event stalls, always place organic, dry recycling, and residual bins together with clear signs.',
    area: 'College Events',
  },
];

export const CAMPUS_AWARENESS_CHECKLIST: CampusChecklistItem[] = [
  {
    id: 'chk-signage',
    label: 'I know which waste bins exist in my building and read the labels before tossing.',
    detail: 'Bin colours and accepted items can differ across colleges and departments.',
  },
  {
    id: 'chk-bottle',
    label: 'I carry a reusable water bottle or coffee mug on campus most days.',
    detail: 'Cuts down plastic bottles and coated takeaway cups.',
  },
  {
    id: 'chk-dry-clean',
    label: 'I empty liquids and keep food grease away from clean paper and plastic recycling.',
    detail: 'Prevents entire recycling bags from being rejected.',
  },
  {
    id: 'chk-tissues',
    label: 'I place used tissues, greasy plates, and snack wrappers out of paper recycling.',
    detail: 'Soiled or multilayer items belong in residual waste when non-recyclable.',
  },
  {
    id: 'chk-notebooks',
    label: 'I reuse scrap paper and separate plastic/wire bindings before recycling notebooks.',
    detail: 'Helps paper mills recover clean cellulose fibre.',
  },
  {
    id: 'chk-ewaste',
    label: 'I never throw cables, earbuds, chargers, or old peripherals into normal trash bins.',
    detail: 'I route them to campus IT support or designated e-waste drop-offs.',
  },
  {
    id: 'chk-batteries',
    label: 'I keep used batteries separate from ordinary waste and recycling.',
    detail: 'Protects bins and sanitation workers from chemical leaks and fires.',
  },
  {
    id: 'chk-books',
    label: 'I share or donate usable textbooks instead of discarding them at semester end.',
    detail: 'Extends book life and lowers paper demand.',
  },
  {
    id: 'chk-events',
    label: 'When helping at college events, I plan reusable décor and clearly labelled bins.',
    detail: 'Avoids single-use surges during fests and club meetings.',
  },
  {
    id: 'chk-share',
    label: 'I gently help classmates sort tricky items instead of guessing.',
    detail: 'Small peer reminders build cleaner campus habits.',
  },
];

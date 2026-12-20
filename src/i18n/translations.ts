export type Language = 'en' | 'kn';

export interface Translations {
  brandSubtitle: string;
  tagline: string;
  nav: {
    home: string;
    explore: string;
    imageId: string;
    campus: string;
    challenge: string;
    history: string;
    about: string;
    journey: string;
    helpSort: string;
  };
  a11y: {
    languageLabel: string;
    highContrast: string;
    highContrastOn: string;
    highContrastOff: string;
    openAssistant: string;
    closeAssistant: string;
  };
  hero: {
    heading: string;
    description: string;
    searchPlaceholder: string;
    searchButton: string;
    analyzing: string;
    tryExamples: string;
    uploadImage: string;
    helpMeSort: string;
    exploreItems: string;
    cap1Title: string;
    cap1Desc: string;
    cap2Title: string;
    cap2Desc: string;
    cap3Title: string;
    cap3Desc: string;
  };
  search: {
    recentTitle: string;
    popularTitle: string;
    materialsTitle: string;
    categoriesTitle: string;
    didYouMean: string;
    matchesTitle: string;
    noSuggestions: string;
  };
  categories: {
    eyebrow: string;
    heading: string;
    browseGuide: string;
    names: {
      wet: string;
      'dry-recyclable': string;
      'dry-residual': string;
      'e-waste': string;
      hazardous: string;
    };
  };
  assistant: {
    title: string;
    subtitle: string;
    greeting: string;
    placeholder: string;
    send: string;
    reset: string;
    thinking: string;
    disclaimer: string;
    quickPrompts: string[];
  };
  alternatives: {
    heading: string;
    subheading: string;
  };
  decisionTree: {
    eyebrow: string;
    heading: string;
    description: string;
    askAiButton: string;
    restartButton: string;
    recommendedLabel: string;
    q1: string;
    q2: string;
    q3: string;
    q4: string;
    q5: string;
    back: string;
    localNote: string;
  };
  journey: {
    eyebrow: string;
    heading: string;
    description: string;
    honestNote: string;
    totalClassified: string;
    categoriesExplored: string;
    topCategory: string;
    learningProgress: string;
    categoryChartTitle: string;
    weeklyActivityTitle: string;
    recentItemsTitle: string;
    emptyRecent: string;
  };
  dailyAction: {
    eyebrow: string;
    heading: string;
    completed: string;
    markDone: string;
    totalCompleted: string;
    streakLabel: string;
  };
  confusion: {
    eyebrow: string;
    heading: string;
    description: string;
  };
  learningCards: {
    eyebrow: string;
    heading: string;
    description: string;
  };
  footer: {
    purpose: string;
    exploreHeading: string;
    categoriesHeading: string;
    disclaimer: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    brandSubtitle: 'Your Intelligent Waste Companion',
    tagline: 'Sort Smart. Live Green.',
    nav: {
      home: 'Home',
      explore: 'Explore Waste',
      imageId: 'Image Identification',
      campus: 'Campus Mode',
      challenge: 'Waste Wise Challenge',
      history: 'Search History',
      about: 'About',
      journey: 'My Green Journey',
      helpSort: 'Help Me Sort This',
    },
    a11y: {
      languageLabel: 'Language',
      highContrast: 'High Contrast',
      highContrastOn: 'High contrast on',
      highContrastOff: 'High contrast off',
      openAssistant: 'Open BinWise AI Assistant',
      closeAssistant: 'Close BinWise AI Assistant',
    },
    hero: {
      heading: 'Make Every Waste Decision Smarter',
      description:
        'Your intelligent waste companion helping students, households, and communities identify everyday waste, discover eco-friendly alternatives, and sort confidently across five waste streams.',
      searchPlaceholder: 'Enter a waste item or description...',
      searchButton: 'Search',
      analyzing: 'Analyzing',
      tryExamples: 'Try examples:',
      uploadImage: 'Upload Image',
      helpMeSort: 'Help Me Sort This',
      exploreItems: 'Explore waste items',
      cap1Title: 'Five waste streams',
      cap1Desc:
        'Wet, recyclable dry, residual dry, e-waste, and hazardous special waste.',
      cap2Title: 'AI chat, text & photo',
      cap2Desc:
        'Ask questions, upload a photo, or follow the guided sorting decision tree.',
      cap3Title: 'Private & local-first',
      cap3Desc:
        'Uploaded photos are never stored; progress and history stay in your browser.',
    },
    search: {
      recentTitle: 'Recently searched',
      popularTitle: 'Popular items',
      materialsTitle: 'Search by material',
      categoriesTitle: 'Search by category',
      didYouMean: 'Did you mean',
      matchesTitle: 'Suggestions',
      noSuggestions: 'Press Enter to classify this description live with AI.',
    },
    categories: {
      eyebrow: 'Five Waste Streams',
      heading: 'Know Where Every Item Goes',
      browseGuide: 'Browse full Waste Guide',
      names: {
        wet: 'Wet / Biodegradable Waste',
        'dry-recyclable': 'Dry Recyclable Waste',
        'dry-residual': 'Dry Non-Recyclable / Residual Waste',
        'e-waste': 'E-Waste',
        hazardous: 'Hazardous / Special Waste',
      },
    },
    assistant: {
      title: 'BinWise Assistant',
      subtitle: 'Ask about sorting, alternatives & tips',
      greeting:
        'Hi! I am your BinWise waste companion. Ask me which bin an item belongs in, why certain plastics cannot be recycled, or simple reusable swaps for daily life.',
      placeholder: 'Ask a waste sorting question...',
      send: 'Send',
      reset: 'New chat',
      thinking: 'Thinking...',
      disclaimer:
        'AI guidance can vary from local municipal rules. Always verify hazardous waste and curbside acceptance locally.',
      quickPrompts: [
        "Why aren't chip packets recyclable?",
        'How do I dispose of old chargers?',
        'Greasy pizza box — which bin?',
        'Easy reusable swaps for students',
      ],
    },
    alternatives: {
      heading: 'Smarter Eco Alternatives',
      subheading: 'Practical swaps to reduce this waste stream over time',
    },
    decisionTree: {
      eyebrow: 'Guided Sorting',
      heading: 'Help Me Sort This',
      description:
        'Not sure what to type? Answer five quick questions about the item to find its most likely category—and ask AI for extra context.',
      askAiButton: 'Get AI Explanation & Tips',
      restartButton: 'Start Over',
      recommendedLabel: 'Recommended general category',
      q1: 'What type of material is it mainly made of?',
      q2: 'Is it clean or contaminated with food, grease, or liquids?',
      q3: 'Is it an electronic item (uses power, plugs, or circuits)?',
      q4: 'Does it contain chemicals, paint residue, or batteries?',
      q5: 'Is it damaged, shattered, or broken?',
      back: 'Back',
      localNote:
        'General guidance only—always check your local municipality or campus bin labels for accepted items.',
    },
    journey: {
      eyebrow: 'Personal Dashboard',
      heading: 'My Green Journey',
      description:
        'Track what you have explored, learned, and practised in BinWise—stored privately inside this browser.',
      honestNote:
        'Note: Classifying or searching an item tracks your learning and awareness—it does not verify physical recycling or waste reduction.',
      totalClassified: 'Items classified',
      categoriesExplored: 'Categories explored',
      topCategory: 'Most searched category',
      learningProgress: 'Learning progress',
      categoryChartTitle: 'Searches by waste category',
      weeklyActivityTitle: 'Weekly awareness activity',
      recentItemsTitle: 'Recently classified items',
      emptyRecent: 'Classify your first item to see your learning journey grow.',
    },
    dailyAction: {
      eyebrow: 'Daily Habit',
      heading: 'One Green Action a Day',
      completed: 'Completed Today',
      markDone: 'Mark as Completed',
      totalCompleted: 'Actions completed',
      streakLabel: 'Today’s focus',
    },
    confusion: {
      eyebrow: 'Common Mix-Ups',
      heading: 'Why Is This Confusing?',
      description:
        'Plain-language answers for the everyday waste items people most often sort into the wrong bin.',
    },
    learningCards: {
      eyebrow: 'Knowledge Library',
      heading: 'Environmental Learning Cards',
      description:
        'Reliable, practical facts, myths vs. facts, and everyday waste-reduction habits—without exaggerated claims.',
    },
    footer: {
      purpose:
        'BINWISE – Your Intelligent Waste Companion helps students, households, and communities identify waste, discover reusable alternatives, understand confusing materials, and build smarter daily sorting habits.',
      exploreHeading: 'Explore BinWise',
      categoriesHeading: 'Waste Categories',
      disclaimer:
        'AI classifications are guidance only and should be verified against local municipal rules. Uploaded photos are never stored permanently.',
    },
  },
  kn: {
    brandSubtitle: 'ನಿಮ್ಮ ಬುದ್ಧಿವಂತ ತ್ಯಾಜ್ಯ ಸಂಗಾತಿ',
    tagline: 'ಬುದ್ಧಿವಂತಿಕೆಯಿಂದ ವಿಂಗಡಿಸಿ. ಹಸಿರಾಗಿ ಬದುಕಿ.',
    nav: {
      home: 'ಮುಖಪುಟ',
      explore: 'ತ್ಯಾಜ್ಯ ಅನ್ವೇಷಿಸಿ',
      imageId: 'ಚಿತ್ರ ಗುರುತಿಸುವಿಕೆ',
      campus: 'ಕ್ಯಾಂಪಸ್ ಮೋಡ್',
      challenge: 'ಕ್ವಿಜ್ ಸವಾಲು',
      history: 'ಹುಡುಕಾಟ ಇತಿಹಾಸ',
      about: 'ನಮ್ಮ ಬಗ್ಗೆ',
      journey: 'ನನ್ನ ಹಸಿರು ಪಯಣ',
      helpSort: 'ವಿಂಗಡಿಸಲು ಸಹಾಯ',
    },
    a11y: {
      languageLabel: 'ಭಾಷೆ',
      highContrast: 'ಹೆಚ್ಚಿನ ಕಾಂಟ್ರಾಸ್ಟ್',
      highContrastOn: 'ಹೆಚ್ಚಿನ ಕಾಂಟ್ರಾಸ್ಟ್ ಆನ್ ಆಗಿದೆ',
      highContrastOff: 'ಹೆಚ್ಚಿನ ಕಾಂಟ್ರಾಸ್ಟ್ ಆಫ್ ಆಗಿದೆ',
      openAssistant: 'ಬಿನ್‌ವೈಸ್ AI ಸಹಾಯಕವನ್ನು ತೆರೆಯಿರಿ',
      closeAssistant: 'ಬಿನ್‌ವೈಸ್ AI ಸಹಾಯಕವನ್ನು ಮುಚ್ಚಿರಿ',
    },
    hero: {
      heading: 'ಪ್ರತಿ ತ್ಯಾಜ್ಯ ನಿರ್ಧಾರವನ್ನೂ ಬುದ್ಧಿವಂತಿಕೆಯಿಂದ ತೆಗೆದುಕೊಳ್ಳಿ',
      description:
        'ವಿದ್ಯಾರ್ಥಿಗಳು, ಕುಟುಂಬಗಳು ಮತ್ತು ಸಮುದಾಯಗಳು ಐದು ತ್ಯಾಜ್ಯ ವಿಭಾಗಗಳಲ್ಲಿ ತ್ಯಾಜ್ಯವನ್ನು ಸರಿಯಾಗಿ ಗುರುತಿಸಲು, ಪರಿಸರ ಸ್ನೇಹಿ ಪರ್ಯಾಯಗಳನ್ನು ತಿಳಿಯಲು ಮತ್ತು ಸರಿಯಾಗಿ ವಿಲೇವಾರಿ ಮಾಡಲು ನೆರವಾಗುವ ಬುದ್ಧಿವಂತ ತ್ಯಾಜ್ಯ ಸಂಗಾತಿ.',
      searchPlaceholder: 'ತ್ಯಾಜ್ಯ ವಸ್ತುವಿನ ಹೆಸರು ಅಥವಾ ವಿವರ ಬರೆಯಿರಿ...',
      searchButton: 'ಹುಡುಕಿ',
      analyzing: 'ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ',
      tryExamples: 'ಉದಾಹರಣೆಗಳು:',
      uploadImage: 'ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
      helpMeSort: 'ವಿಂಗಡಿಸಲು ಸಹಾಯ ಮಾಡಿ',
      exploreItems: 'ತ್ಯಾಜ್ಯ ವಸ್ತುಗಳನ್ನು ನೋಡಿ',
      cap1Title: 'ಐದು ತ್ಯಾಜ್ಯ ವಿಭಾಗಗಳು',
      cap1Desc:
        'ಹಸಿ ತ್ಯಾಜ್ಯ, ಮರುಬಳಕೆ ಒಣ ತ್ಯಾಜ್ಯ, ಮರುಬಳಕೆಯಾಗದ ಒಣ ತ್ಯಾಜ್ಯ, ಇ-ತ್ಯಾಜ್ಯ ಮತ್ತು ಅಪಾಯಕಾರಿ ತ್ಯಾಜ್ಯ.',
      cap2Title: 'AI ಚಾಟ್, ಹುಡುಕಾಟ ಮತ್ತು ಚಿತ್ರ',
      cap2Desc:
        'ಪ್ರಶ್ನೆ ಕೇಳಿ, ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಮಾರ್ಗದರ್ಶಿ ವಿಂಗಡಣೆ ಪ್ರಶ್ನೆಗಳನ್ನು ಅನುಸರಿಸಿ.',
      cap3Title: 'ಖಾಸಗಿ ಮತ್ತು ಸುರಕ್ಷಿತ',
      cap3Desc:
        'ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಚಿತ್ರಗಳನ್ನು ಸಂಗ್ರಹಿಸಲಾಗುವುದಿಲ್ಲ; ಇತಿಹಾಸ ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುತ್ತದೆ.',
    },
    search: {
      recentTitle: 'ಇತ್ತೀಚಿನ ಹುಡುಕಾಟಗಳು',
      popularTitle: 'ಜನಪ್ರಿಯ ವಸ್ತುಗಳು',
      materialsTitle: 'ವಸ್ತುವಿನ ಪ್ರಕಾರ ಹುಡುಕಿ',
      categoriesTitle: 'ವಿಭಾಗದ ಪ್ರಕಾರ ಹುಡುಕಿ',
      didYouMean: 'ನೀವು ಹುಡುಕಿದ್ದು ಇದೇನಾ',
      matchesTitle: 'ಸಲಹೆಗಳು',
      noSuggestions: 'AI ಮೂಲಕ ನೇರವಾಗಿ ಪರಿಶೀಲಿಸಲು Enter ಒತ್ತಿರಿ.',
    },
    categories: {
      eyebrow: 'ಐದು ತ್ಯಾಜ್ಯ ವಿಭಾಗಗಳು',
      heading: 'ಪ್ರತಿ ವಸ್ತು ಯಾವ ಡಬ್ಬಿಗೆ ಸೇರಬೇಕು ತಿಳಿಯಿರಿ',
      browseGuide: 'ಸಂಪೂರ್ಣ ತ್ಯಾಜ್ಯ ಮಾರ್ಗದರ್ಶಿ ನೋಡಿ',
      names: {
        wet: 'ಹಸಿ / ಜೈವಿಕ ವಿಘಟನೀಯ ತ್ಯಾಜ್ಯ',
        'dry-recyclable': 'ಮರುಬಳಕೆ ಮಾಡಬಹುದಾದ ಒಣ ತ್ಯಾಜ್ಯ',
        'dry-residual': 'ಮರುಬಳಕೆಯಾಗದ ಒಣ ತ್ಯಾಜ್ಯ',
        'e-waste': 'ಇ-ತ್ಯಾಜ್ಯ (ಎಲೆಕ್ಟ್ರಾನಿಕ್)',
        hazardous: 'ಅಪಾಯಕಾರಿ / ವಿಶೇಷ ತ್ಯಾಜ್ಯ',
      },
    },
    assistant: {
      title: 'ಬಿನ್‌ವೈಸ್ AI ಸಹಾಯಕ',
      subtitle: 'ವಿಂಗಡಣೆ, ಪರ್ಯಾಯಗಳು ಮತ್ತು ಸಲಹೆ ಕೇಳಿ',
      greeting:
        'ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಬಿನ್‌ವೈಸ್ ತ್ಯಾಜ್ಯ ಸಂಗಾತಿ. ಯಾವುದೇ ವಸ್ತು ಯಾವ ಡಬ್ಬಿಗೆ ಸೇರಬೇಕು, ಕೆಲವು ಪ್ಲಾಸ್ಟಿಕ್‌ಗಳು ಏಕೆ ಮರುಬಳಕೆಯಾಗುವುದಿಲ್ಲ ಅಥವಾ ಮರುಬಳಕೆ ಮಾಡಬಹುದಾದ ಪರ್ಯಾಯಗಳ ಬಗ್ಗೆ ಕೇಳಿ.',
      placeholder: 'ತ್ಯಾಜ್ಯ ವಿಂಗಡಣೆ ಬಗ್ಗೆ ಪ್ರಶ್ನೆ ಕೇಳಿ...',
      send: 'ಕಳುಹಿಸಿ',
      reset: 'ಹೊಸ ಚಾಟ್',
      thinking: 'ಆಲೋಚಿಸಲಾಗುತ್ತಿದೆ...',
      disclaimer:
        'ಸ್ಥಳೀಯ ನಗರಸಭೆ ಅಥವಾ ಕ್ಯಾಂಪಸ್ ನಿಯಮಗಳು ಬದಲಾಗಬಹುದು. ಅಪಾಯಕಾರಿ ತ್ಯಾಜ್ಯವನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ವಿಲೇವಾರಿ ಮಾಡಿ.',
      quickPrompts: [
        'ಚಿಪ್ಸ್ ಪ್ಯಾಕೆಟ್‌ಗಳು ಏಕೆ ಮರುಬಳಕೆಯಾಗುವುದಿಲ್ಲ?',
        'ಹಳೆಯ ಚಾರ್ಜರ್‌ಗಳನ್ನು ಹೇಗೆ ವಿಲೇವಾರಿ ಮಾಡುವುದು?',
        'ಎಣ್ಣೆ ಅಂಟಿದ ಪಿಜ್ಜಾ ಬಾಕ್ಸ್ ಯಾವ ಡಬ್ಬಿಗೆ?',
        'ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಸುಲಭ ಮರುಬಳಕೆ ಸಲಹೆಗಳು',
      ],
    },
    alternatives: {
      heading: 'ಉತ್ತಮ ಪರಿಸರ ಸ್ನೇಹಿ ಪರ್ಯಾಯಗಳು',
      subheading: 'ತ್ಯಾಜ್ಯವನ್ನು ಕಡಿಮೆ ಮಾಡಲು ಸುಲಭ ದೈನಂದಿನ ಬದಲಾವಣೆಗಳು',
    },
    decisionTree: {
      eyebrow: 'ಮಾರ್ಗದರ್ಶಿ ವಿಂಗಡಣೆ',
      heading: 'ಇದನ್ನು ವಿಂಗಡಿಸಲು ಸಹಾಯ ಮಾಡಿ',
      description:
        'ವಸ್ತುವಿನ ಹೆಸರು ಗೊತ್ತಿಲ್ಲವೇ? ಐದು ಸರಳ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ ಸರಿಯಾದ ತ್ಯಾಜ್ಯ ವಿಭಾಗವನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.',
      askAiButton: 'AI ವಿವರಣೆ ಮತ್ತು ಸಲಹೆ ಪಡೆಯಿರಿ',
      restartButton: 'ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ',
      recommendedLabel: 'ಶಿಫಾರಸು ಮಾಡಿದ ಸಾಮಾನ್ಯ ವಿಭಾಗ',
      q1: 'ಈ ವಸ್ತು ಮುಖ್ಯವಾಗಿ ಯಾವ ರೀತಿಯ ಪದಾರ್ಥದಿಂದ ಮಾಡಲ್ಪಟ್ಟಿದೆ?',
      q2: 'ಇದು ಸ್ವಚ್ಛವಾಗಿದೆಯೇ ಅಥವಾ ಆಹಾರ/ಎಣ್ಣೆಯಿಂದ ಕಲುಷಿತವಾಗಿದೆಯೇ?',
      q3: 'ಇದು ಎಲೆಕ್ಟ್ರಾನಿಕ್ ವಸ್ತುವೇ (ವಿದ್ಯುತ್, ಕೇಬಲ್ ಅಥವಾ ಸರ್ಕ್ಯೂಟ್)?',
      q4: 'ಇದರಲ್ಲಿ ರಾಸಾಯನಿಕಗಳು, ಪೇಂಟ್ ಅಥವಾ ಬ್ಯಾಟರಿಗಳಿವೆಯೇ?',
      q5: 'ಇದು ಹಾನಿಗೊಳಗಾಗಿದೆಯೇ ಅಥವಾ ಒಡೆದಿದೆಯೇ?',
      back: 'ಹಿಂದೆ',
      localNote:
        'ಇದು ಸಾಮಾನ್ಯ ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ—ನಿಮ್ಮ ಸ್ಥಳೀಯ ನಿಯಮಗಳನ್ನು ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಿ.',
    },
    journey: {
      eyebrow: 'ವೈಯಕ್ತಿಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      heading: 'ನನ್ನ ಹಸಿರು ಪಯಣ',
      description:
        'ನೀವು ಬಿನ್‌ವೈಸ್‌ನಲ್ಲಿ ಕಲಿತ ಮತ್ತು ಅನ್ವೇಷಿಸಿದ ವಿಷಯಗಳನ್ನು ಇಲ್ಲಿ ನೋಡಿ. ಎಲ್ಲಾ ಮಾಹಿತಿ ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುತ್ತದೆ.',
      honestNote:
        'ಸೂಚನೆ: ವಸ್ತುವನ್ನು ಹುಡುಕುವುದು ನಿಮ್ಮ ಕಲಿಕೆಯನ್ನು ತೋರಿಸುತ್ತದೆ—ಇದು ಭೌತಿಕ ಮರುಬಳಕೆಯ ದೃಢೀಕರಣವಲ್ಲ.',
      totalClassified: 'ವಿಂಗಡಿಸಿದ ವಸ್ತುಗಳು',
      categoriesExplored: 'ನೋಡಿದ ವಿಭಾಗಗಳು',
      topCategory: 'ಹೆಚ್ಚು ಹುಡುಕಿದ ವಿಭಾಗ',
      learningProgress: 'ಕಲಿಕಾ ಪ್ರಗತಿ',
      categoryChartTitle: 'ತ್ಯಾಜ್ಯ ವಿಭಾಗದ ಪ್ರಕಾರ ಹುಡುಕಾಟಗಳು',
      weeklyActivityTitle: 'ವಾರದ ಜಾಗೃತಿ ಚಟುವಟಿಕೆ',
      recentItemsTitle: 'ಇತ್ತೀಚೆಗೆ ವರ್ಗೀಕರಿಸಿದ ವಸ್ತುಗಳು',
      emptyRecent: 'ನಿಮ್ಮ ಪಯಣ ಪ್ರಾರಂಭಿಸಲು ಮೊದಲ ವಸ್ತುವನ್ನು ಹುಡುಕಿ.',
    },
    dailyAction: {
      eyebrow: 'ದೈನಂದಿನ ಅಭ್ಯಾಸ',
      heading: 'ದಿನಕ್ಕೆ ಒಂದು ಹಸಿರು ಹೆಜ್ಜೆ',
      completed: 'ಇಂದು ಪೂರ್ಣಗೊಂಡಿದೆ',
      markDone: 'ಪೂರ್ಣಗೊಂಡಿದೆ ಎಂದು ಗುರುತಿಸಿ',
      totalCompleted: 'ಪೂರ್ಣಗೊಂಡ ಕಾರ್ಯಗಳು',
      streakLabel: 'ಇಂದಿನ ಗಮನ',
    },
    confusion: {
      eyebrow: 'ಸಾಮಾನ್ಯ ಗೊಂದಲಗಳು',
      heading: 'ಇದು ಏಕೆ ಗೊಂದಲಮಯವಾಗಿದೆ?',
      description:
        'ಸಾಮಾನ್ಯವಾಗಿ ತಪ್ಪಾಗಿ ವಿಂಗಡಿಸಲಾಗುವ ವಸ್ತುಗಳ ಬಗ್ಗೆ ಸರಳ ವಿವರಣೆಗಳು.',
    },
    learningCards: {
      eyebrow: 'ಜ್ಞಾನ ಭಂಡಾರ',
      heading: 'ಪರಿಸರ ಕಲಿಕಾ ಕಾರ್ಡ್‌ಗಳು',
      description:
        'ವಿಶ್ವಾಸಾರ್ಹ ಮರುಬಳಕೆ ಮಾಹಿತಿ, ತಪ್ಪು ಕಲ್ಪನೆಗಳು ಮತ್ತು ವಾಸ್ತವ, ಹಾಗೂ ತ್ಯಾಜ್ಯ ಕಡಿಮೆ ಮಾಡುವ ಸಲಹೆಗಳು.',
    },
    footer: {
      purpose:
        'ಬಿನ್‌ವೈಸ್ – ನಿಮ್ಮ ಬುದ್ಧಿವಂತ ತ್ಯಾಜ್ಯ ಸಂಗಾತಿ ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಕುಟುಂಬಗಳಿಗೆ ತ್ಯಾಜ್ಯವನ್ನು ಸರಿಯಾಗಿ ಗುರುತಿಸಲು ಮತ್ತು ಪರಿಸರ ಸ್ನೇಹಿ ಅಭ್ಯಾಸಗಳನ್ನು ಬೆಳೆಸಲು ನೆರವಾಗುತ್ತದೆ.',
      exploreHeading: 'ಬಿನ್‌ವೈಸ್ ಅನ್ವೇಷಿಸಿ',
      categoriesHeading: 'ತ್ಯಾಜ್ಯ ವಿಭಾಗಗಳು',
      disclaimer:
        'AI ಮಾರ್ಗದರ್ಶನವನ್ನು ಸ್ಥಳೀಯ ನಿಯಮಗಳೊಂದಿಗೆ ಪರಿಶೀಲಿಸಿ. ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಚಿತ್ರಗಳನ್ನು ಶಾಶ್ವತವಾಗಿ ಸಂಗ್ರಹಿಸಲಾಗುವುದಿಲ್ಲ.',
    },
  },
};

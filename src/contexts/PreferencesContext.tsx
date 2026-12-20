import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { TRANSLATIONS, type Language, type Translations } from '../i18n/translations';

const LANGUAGE_KEY = 'binwise_language_v1';
const CONTRAST_KEY = 'binwise_high_contrast_v1';

interface PreferencesContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  highContrast: boolean;
  toggleHighContrast: () => void;
  t: Translations;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

function loadInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_KEY);
    return saved === 'kn' ? 'kn' : 'en';
  } catch {
    return 'en';
  }
}

function loadInitialContrast(): boolean {
  try {
    return window.localStorage.getItem(CONTRAST_KEY) === 'high';
  } catch {
    return false;
  }
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => loadInitialLanguage());
  const [highContrast, setHighContrast] = useState<boolean>(() => loadInitialContrast());

  useEffect(() => {
    document.documentElement.lang = language === 'kn' ? 'kn' : 'en';
    try {
      window.localStorage.setItem(LANGUAGE_KEY, language);
    } catch {
      // Ignore storage errors gracefully
    }
  }, [language]);

  useEffect(() => {
    if (highContrast) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
    try {
      window.localStorage.setItem(CONTRAST_KEY, highContrast ? 'high' : 'normal');
    } catch {
      // Ignore storage errors gracefully
    }
  }, [highContrast]);

  const setLanguage = (lang: Language) => setLanguageState(lang);
  const toggleLanguage = () => setLanguageState((prev) => (prev === 'en' ? 'kn' : 'en'));
  const toggleHighContrast = () => setHighContrast((prev) => !prev);

  const value = useMemo<PreferencesContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      highContrast,
      toggleHighContrast,
      t: TRANSLATIONS[language],
    }),
    [language, highContrast]
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error('usePreferences must be used within PreferencesProvider');
  }
  return ctx;
}

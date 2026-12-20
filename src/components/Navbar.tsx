import { useEffect, useState } from 'react';
import {
  Camera,
  Compass,
  Contrast,
  GraduationCap,
  History,
  Home,
  Info,
  Languages,
  Menu,
  Trophy,
  X,
  type LucideIcon,
} from 'lucide-react';
import { usePreferences } from '../contexts/PreferencesContext';
import { BinWiseLogo } from './BinWiseLogo';
import type { NavPage } from '../data/wasteData';

interface NavbarProps {
  activePage: NavPage;
  onNavigate: (page: NavPage) => void;
  savedCount?: number;
}

export function Navbar({ activePage, onNavigate, savedCount = 0 }: NavbarProps) {
  const { language, toggleLanguage, highContrast, toggleHighContrast, t } =
    usePreferences();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems: { id: NavPage; label: string; icon: LucideIcon }[] = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'explore', label: t.nav.explore, icon: Compass },
    { id: 'image-id', label: t.nav.imageId, icon: Camera },
    { id: 'campus', label: t.nav.campus, icon: GraduationCap },
    { id: 'challenge', label: t.nav.challenge, icon: Trophy },
    { id: 'history', label: t.nav.history, icon: History },
    { id: 'about', label: t.nav.about, icon: Info },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (page: NavPage) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 border-b ${
        scrolled
          ? 'bg-[#FAF8F2]/95 backdrop-blur-md border-[#D2DCCF] shadow-soft'
          : 'bg-[#FAF8F2]/90 backdrop-blur-sm border-[#DDE3D8]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-4">
        {/* Brand Lockup */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F2] rounded-xl whitespace-nowrap shrink-0 flex flex-col items-start"
          aria-label="Go to BinWise home page"
        >
          <BinWiseLogo compact />
        </button>

        {/* Desktop Single-Line Navigation (7 requested items) */}
        <nav
          className="hidden xl:flex items-center gap-4 text-[13px] font-medium"
          aria-label="Primary navigation"
        >
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A] rounded-sm ${
                  isActive
                    ? 'text-[#143B28] font-semibold'
                    : 'text-[#4F6357] hover:text-[#143B28]'
                }`}
              >
                <span>{item.label}</span>
                {item.id === 'history' && savedCount > 0 && (
                  <span
                    className={`font-mono text-[10px] tabular-nums px-1.5 py-0.5 rounded-md leading-none ${
                      isActive
                        ? 'bg-[#EAF5EE] text-[#1F6E4A]'
                        : 'bg-[#EDF3EC] text-[#4F6357]'
                    }`}
                  >
                    {savedCount}
                  </span>
                )}
                {isActive && (
                  <span
                    className="absolute left-0 right-0 -bottom-[20px] h-[2.5px] bg-[#1F6E4A] rounded-t-full"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Desktop Accessibility Controls */}
        <div className="hidden xl:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={`${t.a11y.languageLabel}: ${language === 'en' ? 'English — switch to Kannada' : 'Kannada — switch to English'}`}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-[#CDD7CA] hover:border-[#1F6E4A] text-xs font-semibold text-[#162B20] whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A]"
          >
            <Languages className="w-3.5 h-3.5 text-[#1F6E4A]" aria-hidden="true" />
            <span>{language === 'en' ? 'EN | ಕನ್ನಡ' : 'ಕನ್ನಡ | EN'}</span>
          </button>

          <button
            type="button"
            onClick={toggleHighContrast}
            aria-pressed={highContrast}
            title={highContrast ? t.a11y.highContrastOn : t.a11y.highContrastOff}
            aria-label={highContrast ? t.a11y.highContrastOn : t.a11y.highContrastOff}
            className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A] ${
              highContrast
                ? 'bg-[#143B28] text-white border-[#143B28]'
                : 'bg-white text-[#4F6357] border-[#CDD7CA] hover:border-[#1F6E4A] hover:text-[#162B20]'
            }`}
          >
            <Contrast className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Tablet/Mobile Controls + Menu Toggle */}
        <div className="flex items-center gap-2 xl:hidden shrink-0">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={`${t.a11y.languageLabel}: ${language === 'en' ? 'English — switch to Kannada' : 'Kannada — switch to English'}`}
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#CDD7CA] text-xs font-semibold text-[#162B20] whitespace-nowrap"
          >
            <Languages className="w-3.5 h-3.5 text-[#1F6E4A]" aria-hidden="true" />
            {language === 'en' ? 'ಕನ್ನಡ' : 'EN'}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('image-id')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#EDF3EC] hover:bg-[#DDE9DE] text-[#143B28] text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <Camera className="w-3.5 h-3.5 text-[#1F6E4A]" aria-hidden="true" />
            {t.hero.uploadImage}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#162B20] hover:bg-[#EDF3EC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Tablet & Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden animate-settle border-t border-[#DDE3D8] bg-[#FAF8F2] px-5 sm:px-8 py-4 shadow-soft space-y-4">
          <nav
            className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-1.5"
            aria-label="Mobile navigation"
          >
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`min-h-[46px] px-4 rounded-xl text-left text-[15px] flex items-center justify-between gap-3 transition-colors ${
                    isActive
                      ? 'bg-[#EAF5EE] text-[#143B28] font-semibold'
                      : 'text-[#3F5347] hover:bg-[#F2F0E6] hover:text-[#162B20] font-medium'
                  }`}
                >
                  <span className="inline-flex items-center gap-3">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-[#1F6E4A]' : 'text-[#617368]'
                      }`}
                      aria-hidden="true"
                    />
                    {item.label}
                  </span>
                  {item.id === 'history' && savedCount > 0 && (
                    <span className="font-mono text-xs tabular-nums px-2 py-0.5 rounded-md bg-white text-[#1F6E4A] border border-[#C6E2CF]">
                      {savedCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Mobile Accessibility Bar */}
          <div className="max-w-7xl mx-auto pt-3 border-t border-[#DDE3D8] flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#CDD7CA] text-xs font-semibold text-[#162B20]"
            >
              <Languages className="w-4 h-4 text-[#1F6E4A]" aria-hidden="true" />
              {language === 'en' ? 'Switch to ಕನ್ನಡ (Kannada)' : 'Switch to English'}
            </button>

            <button
              type="button"
              onClick={toggleHighContrast}
              aria-pressed={highContrast}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors ${
                highContrast
                  ? 'bg-[#143B28] text-white border-[#143B28]'
                  : 'bg-white text-[#162B20] border-[#CDD7CA]'
              }`}
            >
              <Contrast className="w-4 h-4" aria-hidden="true" />
              {t.a11y.highContrast}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

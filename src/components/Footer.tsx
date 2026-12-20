import { usePreferences } from '../contexts/PreferencesContext';
import { BinWiseLogo } from './BinWiseLogo';
import { WASTE_CATEGORIES, type NavPage, type WasteCategoryId } from '../data/wasteData';

interface FooterProps {
  onNavigate: (page: NavPage) => void;
  onOpenCategory: (category: WasteCategoryId) => void;
  onScrollToSection?: (sectionId: string) => void;
}

export function Footer({
  onNavigate,
  onOpenCategory,
  onScrollToSection,
}: FooterProps) {
  const { t } = usePreferences();

  const handleAnchor = (sectionId: string) => {
    if (onScrollToSection) {
      onScrollToSection(sectionId);
      return;
    }
    onNavigate('home');
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 80);
  };

  return (
    <footer className="bg-[#143B28] text-[#E9F1EC] mt-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Project Name & Purpose */}
          <div className="md:col-span-5 space-y-4">
            <BinWiseLogo dark />
            <p className="text-[15px] text-[#CBE0D3] font-semibold tracking-wide">
              BINWISE – {t.brandSubtitle}
            </p>
            <p className="text-sm leading-relaxed text-[#B5CEC0] max-w-sm">
              {t.footer.purpose}
            </p>
            <p className="text-xs font-medium text-[#9FD5B2] tracking-wide">
              {t.tagline}
            </p>
          </div>

          {/* Complete Navigation Links */}
          <div className="md:col-span-3 space-y-3.5">
            <h3 className="text-sm font-semibold text-white">
              {t.footer.exploreHeading}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CBE0D3]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors"
                >
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchor('help-me-sort')}
                  className="hover:text-white transition-colors"
                >
                  {t.nav.helpSort}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchor('my-green-journey')}
                  className="hover:text-white transition-colors"
                >
                  {t.nav.journey}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('explore')}
                  className="hover:text-white transition-colors"
                >
                  {t.nav.explore}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('image-id')}
                  className="hover:text-white transition-colors"
                >
                  {t.nav.imageId}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('campus')}
                  className="hover:text-white transition-colors"
                >
                  {t.nav.campus}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('challenge')}
                  className="hover:text-white transition-colors"
                >
                  {t.nav.challenge}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('history')}
                  className="hover:text-white transition-colors"
                >
                  {t.nav.history}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors"
                >
                  {t.nav.about}
                </button>
              </li>
            </ul>
          </div>

          {/* Five Waste Categories */}
          <div className="md:col-span-4 space-y-3.5">
            <h3 className="text-sm font-semibold text-white">
              {t.footer.categoriesHeading}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CBE0D3]">
              {WASTE_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    onClick={() => onOpenCategory(category.id)}
                    className="hover:text-white transition-colors text-left"
                  >
                    {t.categories.names[category.id]}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B5CEC0]">
          <p>
            © {new Date().getFullYear()} BINWISE – {t.brandSubtitle}. {t.tagline}
          </p>
          <p className="max-w-lg sm:text-right">{t.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}

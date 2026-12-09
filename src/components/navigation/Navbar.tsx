import { useEffect, useRef, useState } from 'react';
import { Menu } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NavLink, useLocation } from 'react-router-dom';
import { Logo } from '@/components/ui/Logo';
import { AudioControlBar } from '@/features/audio/AudioControlBar';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MobileMenu, type NavItem } from './MobileMenu';

const NAV_ITEMS: NavItem[] = [
  { to: '/', labelKey: 'nav.home' },
  { to: '/explore', labelKey: 'nav.explore' },
  { to: '/atlas', labelKey: 'nav.atlas' },
  { to: '/districts', labelKey: 'nav.districts' },
  { to: '/maa-ganga', labelKey: 'nav.maaGanga' },
  { to: '/about', labelKey: 'nav.about' },
];

export function Navbar() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-40 transition-colors duration-300 ${
          isScrolled
            ? 'border-b-2 border-terracotta bg-surface/98 shadow-[0_2px_0_0_rgba(48,36,28,0.12)]'
            : isHome
              ? 'border-b border-transparent bg-gradient-to-b from-[#EBD9B7]/78 via-[#EBD9B7]/35 to-transparent'
              : 'border-b border-terracotta/30 bg-background/90'
        }`}
      >
        <div className="mx-auto flex h-[var(--nav-height)] max-w-[var(--container-max)] items-center justify-between gap-2 px-3 sm:px-8">
          <Logo />

          <nav aria-label={t('nav.primaryNav')} className="hidden items-center gap-4 md:flex">
            {NAV_ITEMS.map((item, idx) => (
              <div key={item.to} className="flex items-center gap-4">
                {idx > 0 ? (
                  <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-terracotta/70" />
                ) : null}
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative py-2 text-sm font-medium tracking-wide transition-colors ${
                      isActive ? 'text-primary' : 'text-text hover:text-primary'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{t(item.labelKey)}</span>
                      {isActive ? (
                        <span
                          aria-hidden="true"
                          className="absolute right-0 bottom-0 left-0 h-[2px] bg-primary"
                        />
                      ) : null}
                    </>
                  )}
                </NavLink>
              </div>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <AudioControlBar />
            <LanguageSwitcher />
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-dialog"
              aria-label={t('nav.openMenu')}
              className="inline-flex h-11 w-11 items-center justify-center border border-terracotta bg-surface text-text transition-colors hover:border-primary hover:text-primary md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        navItems={NAV_ITEMS}
        returnFocusToRef={menuButtonRef}
      />
    </>
  );
}

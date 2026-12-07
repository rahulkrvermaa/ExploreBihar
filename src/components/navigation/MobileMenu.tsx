import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import { MithilaBorder } from '@/components/heritage/MithilaBorder';
import { Logo } from '@/components/ui/Logo';
import { LanguageSwitcher } from './LanguageSwitcher';

export interface NavItem {
  to: string;
  labelKey: string;
}

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavItem[];
  returnFocusToRef: React.RefObject<HTMLButtonElement | null>;
}

export function MobileMenu({ isOpen, onClose, navItems, returnFocusToRef }: MobileMenuProps) {
  const { t } = useTranslation();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        returnFocusToRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, returnFocusToRef]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      ref={dialogRef}
      id="mobile-navigation-dialog"
      role="dialog"
      aria-modal="true"
      aria-label={t('nav.mobileNav')}
      className="fixed inset-0 z-50 flex flex-col justify-between border-4 border-terracotta bg-background md:hidden"
    >
      <MithilaBorder variant="terracotta" />

      <div className="flex flex-1 flex-col justify-between px-6 py-5">
        <div className="flex items-center justify-between border-b border-terracotta/40 pb-4">
          <Logo onClick={onClose} />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t('nav.closeMenu')}
            className="inline-flex h-11 w-11 items-center justify-center border border-terracotta bg-surface text-text transition-colors hover:border-primary hover:text-primary"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label={t('nav.mobileNav')} className="my-auto flex flex-col gap-2 py-6">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `font-display border-b border-terracotta/30 py-3 text-3xl transition-colors ${
                  isActive ? 'text-primary' : 'text-text hover:text-primary'
                }`
              }
            >
              {t(item.labelKey)}
            </NavLink>
          ))}
          <NavLink
            to="/credits"
            onClick={onClose}
            className={({ isActive }) =>
              `font-display border-b border-terracotta/30 py-3 text-3xl transition-colors ${
                isActive ? 'text-primary' : 'text-text hover:text-primary'
              }`
            }
          >
            {t('nav.credits')}
          </NavLink>
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-terracotta/40 pt-4">
          <span className="text-xs font-medium tracking-wider text-text-muted uppercase">
            {t('brand.tagline')}
          </span>
          <LanguageSwitcher />
        </div>
      </div>

      <MithilaBorder variant="forest" />
    </div>
  );
}

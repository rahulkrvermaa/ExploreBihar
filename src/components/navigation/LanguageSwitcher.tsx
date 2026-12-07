import { useTranslation } from 'react-i18next';
import type { Language } from '@/types';

interface LanguageSwitcherProps {
  className?: string;
}

export function LanguageSwitcher({ className = '' }: LanguageSwitcherProps) {
  const { i18n, t } = useTranslation();
  const currentLang: Language = i18n.language === 'hi' ? 'hi' : 'en';

  const handleSelect = (lang: Language) => {
    if (lang !== currentLang) {
      void i18n.changeLanguage(lang);
    }
  };

  return (
    <div
      role="group"
      aria-label={t('language.label')}
      className={`inline-flex items-center border border-terracotta bg-surface p-0.5 ${className}`}
    >
      <button
        type="button"
        onClick={() => handleSelect('en')}
        aria-pressed={currentLang === 'en'}
        aria-label={t('language.switchToEn')}
        className={`min-h-[36px] px-2.5 py-1 text-xs font-semibold tracking-wider transition-colors ${
          currentLang === 'en' ? 'bg-primary text-surface' : 'text-text-muted hover:text-text'
        }`}
      >
        {t('language.en')}
      </button>
      <button
        type="button"
        onClick={() => handleSelect('hi')}
        aria-pressed={currentLang === 'hi'}
        aria-label={t('language.switchToHi')}
        className={`min-h-[36px] px-2.5 py-1 text-xs font-semibold transition-colors ${
          currentLang === 'hi' ? 'bg-primary text-surface' : 'text-text-muted hover:text-text'
        }`}
      >
        {t('language.hi')}
      </button>
    </div>
  );
}

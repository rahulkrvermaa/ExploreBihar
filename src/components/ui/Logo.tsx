import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

interface LogoProps {
  onClick?: () => void;
  className?: string;
}

export function Logo({ onClick, className = '' }: LogoProps) {
  const { t } = useTranslation();

  return (
    <Link
      to="/"
      onClick={onClick}
      className={`group inline-flex items-center gap-3 text-text transition-colors hover:text-primary ${className}`}
      aria-label={`${t('brand.name')} — ${t('brand.subtitle')}`}
    >
      <span
        aria-hidden="true"
        className="flex h-9 w-9 items-center justify-center border-2 border-primary bg-surface font-display text-lg font-semibold text-primary shadow-[inset_0_0_0_2px_#E5D2AF] transition-colors group-hover:bg-primary group-hover:text-surface"
      >
        आ
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-semibold tracking-wide text-text">
          {t('brand.name')}
        </span>
        <span className="mt-0.5 text-[10px] font-medium tracking-[0.18em] text-text-muted uppercase">
          {t('brand.subtitle')}
        </span>
      </span>
    </Link>
  );
}

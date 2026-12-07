import { useTranslation } from 'react-i18next';

interface SkipToContentProps {
  targetId?: string;
}

export function SkipToContent({ targetId = 'main-content' }: SkipToContentProps) {
  const { t } = useTranslation();

  return (
    <a
      href={`#${targetId}`}
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:border focus:border-gold focus:bg-surface focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-text focus:shadow-lg"
    >
      {t('nav.skipToContent')}
    </a>
  );
}

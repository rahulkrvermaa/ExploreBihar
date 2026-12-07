import { useTranslation } from 'react-i18next';
import { HeritageFrame } from '@/components/heritage/HeritageFrame';
import { CinematicButton } from '@/components/ui/CinematicButton';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function NotFoundPage() {
  const { t } = useTranslation();

  useDocumentTitle(`${t('notFound.code')} — ${t('notFound.title')} | ${t('brand.name')}`);

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-[var(--container-max)] flex-col items-center justify-center px-5 pt-28 pb-20 text-center sm:px-8">
      <HeritageFrame className="max-w-lg">
        <p className="font-mono text-xs font-semibold tracking-[0.3em] text-primary uppercase">
          {t('notFound.code')}
        </p>
        <h1 className="font-display mt-4 text-[length:var(--text-h1)] text-text">
          {t('notFound.title')}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-text-muted">{t('notFound.body')}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <CinematicButton to="/" variant="primary">
            {t('notFound.returnHome')}
          </CinematicButton>
          <CinematicButton to="/districts" variant="secondary">
            {t('notFound.browseDistricts')}
          </CinematicButton>
        </div>
      </HeritageFrame>
    </div>
  );
}

export default NotFoundPage;

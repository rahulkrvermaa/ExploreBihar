import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { MithilaBorder } from '@/components/heritage/MithilaBorder';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="border-t-2 border-terracotta bg-surface">
      <MithilaBorder variant="terracotta" />
      <div className="mx-auto max-w-[var(--container-max)] px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-semibold text-text">{t('brand.name')}</p>
            <p className="mt-1 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
              {t('brand.tagline')}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-text-muted">
              {t('footer.description')}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
              {t('footer.navigation')}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-text hover:text-primary">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/explore" className="text-text hover:text-primary">
                  {t('nav.explore')}
                </Link>
              </li>
              <li>
                <Link to="/atlas" className="text-text hover:text-primary">
                  {t('nav.atlas')}
                </Link>
              </li>
              <li>
                <Link to="/districts" className="text-text hover:text-primary">
                  {t('nav.districts')}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
              {t('footer.documentation')}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="text-text hover:text-primary">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link to="/credits" className="text-text hover:text-primary">
                  {t('nav.credits')}
                </Link>
              </li>
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-text-muted">
              {t('footer.authenticityNote')}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-terracotta/40 pt-6 text-xs text-text-muted sm:flex-row sm:items-center">
          <span>
            {t('brand.name')} — {t('brand.subtitle')}
          </span>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span>{t('footer.madeInBihar')}</span>
            <span aria-hidden="true" className="text-terracotta/70">
              •
            </span>
            <a
              href="https://my-portfolio01432.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline-offset-4 transition-colors hover:text-text hover:underline"
            >
              Rahul Verma — Developer &amp; Problem Solver
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { useTranslation } from 'react-i18next';
import { HeritageFrame } from '@/components/heritage/HeritageFrame';
import { CinematicButton } from '@/components/ui/CinematicButton';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function AboutPage() {
  const { t } = useTranslation();

  useDocumentTitle(`${t('about.title')} | ${t('brand.name')}`);

  const rules = t('about.authenticityRules', { returnObjects: true }) as string[];

  return (
    <div className="mx-auto max-w-[var(--container-max)] px-5 pt-28 pb-24 sm:px-8 sm:pt-36">
      <SectionHeading
        as="h1"
        eyebrow={t('about.eyebrow')}
        title={t('about.title')}
        subtitle={t('about.subtitle')}
        showDivider
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <section className="lg:col-span-6">
          <HeritageFrame accent="secondary" className="h-full">
            <h2 className="font-display text-2xl text-text sm:text-3xl">
              {t('about.missionHeading')}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-text-muted sm:text-base">
              {t('about.missionBody')}
            </p>

            <h2 className="font-display mt-8 text-2xl text-text sm:text-3xl">
              {t('about.roadmapHeading')}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-text-muted sm:text-base">
              {t('about.roadmapBody')}
            </p>
          </HeritageFrame>
        </section>

        <section className="lg:col-span-6">
          <HeritageFrame accent="primary" className="h-full">
            <h2 className="font-display text-2xl text-primary sm:text-3xl">
              {t('about.authenticityHeading')}
            </h2>
            <ul className="mt-5 space-y-4">
              {Array.isArray(rules)
                ? rules.map((rule) => (
                    <li
                      key={rule}
                      className="flex items-start gap-3 text-sm leading-relaxed text-text"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-primary"
                      />
                      <span>{rule}</span>
                    </li>
                  ))
                : null}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <CinematicButton to="/credits" variant="secondary">
                {t('nav.credits')}
              </CinematicButton>
              <CinematicButton to="/districts" variant="primary">
                {t('home.districtsCta')}
              </CinematicButton>
            </div>
          </HeritageFrame>
        </section>
      </div>
    </div>
  );
}

export default AboutPage;

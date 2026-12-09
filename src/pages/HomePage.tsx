import { ArrowRight } from 'lucide-react';
import { lazy, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { MithilaBorder } from '@/components/heritage/MithilaBorder';
import { CinematicButton } from '@/components/ui/CinematicButton';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { DISTRICTS } from '@/data/districts';
import { DistrictListItem } from '@/features/districts/DistrictListItem';
import { CinematicJourney } from '@/features/immersive/CinematicJourney';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const AtlasPreviewSection = lazy(() =>
  import('@/features/map/components/AtlasPreviewSection').then((m) => ({
    default: m.AtlasPreviewSection,
  })),
);

const MaaGangaPreviewSection = lazy(() =>
  import('@/features/maa-ganga/components/MaaGangaPreviewSection').then((m) => ({
    default: m.MaaGangaPreviewSection,
  })),
);

export function HomePage() {
  const { t } = useTranslation();

  useDocumentTitle(`${t('brand.name')} — ${t('brand.subtitle')}`);

  return (
    <>
      <CinematicJourney />

      <Suspense fallback={<div className="min-h-[24rem] bg-surface" aria-hidden="true" />}>
        <MaaGangaPreviewSection />
      </Suspense>

      <Suspense fallback={<div className="min-h-[24rem] bg-background" aria-hidden="true" />}>
        <AtlasPreviewSection />
      </Suspense>

      <section aria-labelledby="districts-highlight-heading" className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8">
          <SectionHeading
            eyebrow={t('districts.eyebrow')}
            title={t('home.districtsHighlightHeading')}
            subtitle={t('home.districtsHighlightBody')}
            showDivider
            action={
              <div className="flex flex-wrap gap-3">
                <CinematicButton
                  to="/districts"
                  variant="primary"
                  icon={<ArrowRight className="h-4 w-4" />}
                >
                  {t('home.districtsHighlightCta')}
                </CinematicButton>
                <CinematicButton to="/experiences/3d" variant="secondary">
                  3D Heritage
                </CinematicButton>
                <CinematicButton to="/credits" variant="secondary">
                  {t('nav.credits')}
                </CinematicButton>
              </div>
            }
          />

          <div className="mt-10 border-t border-b border-terracotta/50 bg-background/60 px-4 py-2 sm:px-6">
            <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {DISTRICTS.slice(0, 6).map((district) => (
                <DistrictListItem key={district.id} district={district} />
              ))}
            </div>
          </div>

          <MithilaBorder variant="indigo" tradition="sujani" className="mt-10" />
        </div>
      </section>
    </>
  );
}

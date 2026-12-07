import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { HeritageFrame } from '@/components/heritage/HeritageFrame';
import { MithilaBorder } from '@/components/heritage/MithilaBorder';
import { PaintedDivider } from '@/components/heritage/PaintedDivider';
import { AssetFallback } from '@/components/media/AssetFallback';
import { DocumentaryVideo } from '@/components/media/DocumentaryVideo';
import { getAssetById } from '@/data/assets';
import { getChapterBySlug } from '@/data/chapters';
import type { AssetRecord, CinematicSceneConfig, Language } from '@/types';
import { DocumentaryTextReveal } from './DocumentaryTextReveal';
import { PhotoParallax } from './PhotoParallax';
import { SceneAttribution } from './SceneAttribution';

interface CinematicSceneProps {
  scene: CinematicSceneConfig;
}

export function CinematicScene({ scene }: CinematicSceneProps) {
  const { i18n, t } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';
  const chapter = scene.chapterId ? getChapterBySlug(scene.chapterId) : undefined;

  const assets = scene.mediaAssetIds
    .map((id) => getAssetById(id))
    .filter((a): a is AssetRecord => Boolean(a));

  const primaryAsset = assets[0];
  const secondaryAssets = assets.slice(1);
  const isFullBleed =
    scene.transitionType === 'full-bleed-zoom' || scene.transitionType === 'calm-contemplation';
  const isWallMural = scene.environment === 'wall';

  return (
    <section
      id={chapter ? `chapter-${chapter.id}` : scene.id}
      data-chapter-id={chapter?.id ?? ''}
      aria-labelledby={`${scene.id}-heading`}
      className={`scroll-mt-20 overflow-x-clip border-b-2 border-terracotta ${
        isWallMural ? 'bg-background' : 'bg-surface'
      }`}
    >
      {isFullBleed && primaryAsset ? (
        /* Environment B: Full-screen Documentary Scene */
        <div className="relative">
          <div className="relative min-h-[70vh] w-full overflow-hidden sm:min-h-[82vh]">
            <PhotoParallax
              asset={primaryAsset}
              desktopMotion={scene.desktopAnimation}
              mobileMotion={scene.mobileAnimation}
              sizes="100vw"
              className="absolute inset-0 h-full w-full"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1510]/88 via-[#1E1510]/35 to-transparent"
            />

            <div className="relative z-10 mx-auto flex min-h-[70vh] max-w-[var(--container-max)] flex-col justify-end px-5 py-12 sm:min-h-[82vh] sm:px-8 sm:py-16">
              <DocumentaryTextReveal className="max-w-2xl border-l-4 border-accent bg-surface/95 p-6 sm:p-8">
                {chapter ? (
                  <p className="font-mono text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                    {t('chapters.chapterLabel')} {chapter.sequence}
                  </p>
                ) : null}
                <h2
                  id={`${scene.id}-heading`}
                  className="font-display mt-2 text-[length:var(--text-h2)] text-text"
                >
                  {scene.heading[lang]}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
                  {scene.description[lang]}
                </p>

                {chapter ? (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-terracotta/30 pt-4">
                    <div className="flex flex-wrap gap-2">
                      {chapter.relatedDistrictSlugs.slice(0, 3).map((slug) => (
                        <Link
                          key={slug}
                          to={`/districts/${slug}`}
                          className="border border-terracotta/45 bg-background px-2.5 py-1 text-xs font-medium text-text capitalize hover:border-primary hover:text-primary"
                        >
                          {slug.replace(/-/g, ' ')}
                        </Link>
                      ))}
                    </div>
                    <Link
                      to={`/explore#${chapter.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-primary uppercase hover:text-text"
                    >
                      <span>{t('nav.explore')}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                ) : null}
              </DocumentaryTextReveal>

              <SceneAttribution
                asset={primaryAsset}
                variant="overlay-pill"
                className="mt-4 max-w-3xl"
              />
            </div>
          </div>

          {secondaryAssets.length > 0 ? (
            <div className="mx-auto max-w-[var(--container-max)] px-5 py-12 sm:px-8">
              <div className="grid gap-8 md:grid-cols-2">
                {secondaryAssets.map((extra) =>
                  extra.type === 'video' ? (
                    <DocumentaryVideo key={extra.id} asset={extra} />
                  ) : (
                    <figure key={extra.id}>
                      <HeritageFrame className="p-3 sm:p-4">
                        <PhotoParallax
                          asset={extra}
                          desktopMotion={scene.desktopAnimation}
                          mobileMotion={scene.mobileAnimation}
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="aspect-[16/9] w-full"
                        />
                        <SceneAttribution asset={extra} variant="folio-caption" />
                      </HeritageFrame>
                    </figure>
                  ),
                )}
              </div>
            </div>
          ) : null}
        </div>
      ) : (
        /* Environment A / Hybrid: Editorial Heritage Wall & Asymmetric Documentary Composition */
        <div className="mx-auto max-w-[var(--container-max)] px-5 py-16 sm:px-8 sm:py-24">
          {isWallMural ? (
            <MithilaBorder variant="terracotta" tradition="madhubani" className="mb-10" />
          ) : null}

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <DocumentaryTextReveal
              className={`min-w-0 lg:col-span-5 ${scene.order % 2 === 0 ? 'lg:order-2' : 'lg:order-1'}`}
            >
              <HeritageFrame
                accent={scene.order % 3 === 0 ? 'indigo' : 'primary'}
                tradition={scene.transitionType === 'living-mural' ? 'sujani' : 'double'}
              >
                {chapter ? (
                  <p className="font-mono text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                    {t('chapters.chapterLabel')} {chapter.sequence}
                  </p>
                ) : null}
                <h2
                  id={`${scene.id}-heading`}
                  className="font-display mt-3 text-[length:var(--text-h2)] text-text"
                >
                  {scene.heading[lang]}
                </h2>
                <PaintedDivider className="my-4" />
                <p className="text-sm leading-relaxed text-text-muted sm:text-base">
                  {scene.description[lang]}
                </p>

                {scene.transitionType === 'living-mural' ? (
                  <p className="mt-4 border-l-2 border-accent pl-3 text-xs text-text-muted">
                    {lang === 'hi'
                      ? 'नोट: मधुबनी, मंजुषा, टिकुली कला और छठ पूजा के सत्यापित छायाचित्र प्रदर्शित हैं; सुजनी व सिक्की शिल्प के स्वतंत्र छायाचित्र आगामी चरणों में जोड़े जाएँगे।'
                      : 'Note: Verified Madhubani, Manjusha, Tikuli, and Chhath Puja photographs are shown; standalone Sujani and Sikki craft photographs remain pending source clearance.'}
                  </p>
                ) : null}

                {chapter ? (
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-terracotta/30 pt-4">
                    <div className="flex flex-wrap gap-2">
                      {chapter.relatedDistrictSlugs.slice(0, 3).map((slug) => (
                        <Link
                          key={slug}
                          to={`/districts/${slug}`}
                          className="border border-terracotta/45 bg-background px-2.5 py-1 text-xs font-medium text-text capitalize hover:border-primary hover:text-primary"
                        >
                          {slug.replace(/-/g, ' ')}
                        </Link>
                      ))}
                    </div>
                    <Link
                      to={`/explore#${chapter.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-primary uppercase hover:text-text"
                    >
                      <span>{t('nav.explore')}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                ) : null}
              </HeritageFrame>
            </DocumentaryTextReveal>

            <div
              className={`min-w-0 space-y-6 lg:col-span-7 ${
                scene.order % 2 === 0 ? 'lg:order-1' : 'lg:order-2'
              }`}
            >
              {primaryAsset ? (
                <figure className="min-w-0">
                  <HeritageFrame className="p-3 sm:p-4">
                    <PhotoParallax
                      asset={primaryAsset}
                      desktopMotion={scene.desktopAnimation}
                      mobileMotion={scene.mobileAnimation}
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="aspect-[16/10] w-full"
                    />
                    <SceneAttribution asset={primaryAsset} variant="folio-caption" />
                  </HeritageFrame>
                </figure>
              ) : (
                <AssetFallback title={scene.heading[lang]} />
              )}

              {secondaryAssets.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2">
                  {secondaryAssets.map((extra) =>
                    extra.type === 'video' ? (
                      <DocumentaryVideo key={extra.id} asset={extra} className="sm:col-span-2" />
                    ) : (
                      <figure key={extra.id} className="min-w-0">
                        <HeritageFrame className="p-2.5 sm:p-3">
                          <PhotoParallax
                            asset={extra}
                            desktopMotion={scene.desktopAnimation}
                            mobileMotion={scene.mobileAnimation}
                            sizes="(max-width: 768px) 100vw, 35vw"
                            className="aspect-[4/3] w-full"
                          />
                          <SceneAttribution asset={extra} variant="folio-caption" />
                        </HeritageFrame>
                      </figure>
                    ),
                  )}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

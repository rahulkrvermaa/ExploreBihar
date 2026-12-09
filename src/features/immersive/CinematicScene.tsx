import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { HeritageFrame } from '@/components/heritage/HeritageFrame';
import { MithilaBorder } from '@/components/heritage/MithilaBorder';
import { PaintedDivider } from '@/components/heritage/PaintedDivider';
import { AssetFallback } from '@/components/media/AssetFallback';
import { DocumentaryVideo } from '@/components/media/DocumentaryVideo';
import { getAssetById } from '@/data/assets';
import { BIHAR_OUTLINE_PATHS, BIHAR_OUTLINE_VIEWBOX } from '@/data/biharOutlineSvg';
import { getChapterBySlug } from '@/data/chapters';
import type { AssetRecord, CinematicSceneConfig, Language } from '@/types';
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
              className="aspect-[4/3] sm:absolute sm:inset-0 sm:h-full sm:w-full"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden sm:block bg-gradient-to-t from-[#1E1510]/88 via-[#1E1510]/35 to-transparent"
            />

            <div className="relative z-10 mx-auto flex max-w-[var(--container-max)] flex-col justify-end px-5 py-6 sm:min-h-[82vh] sm:px-8 sm:py-16">
              <div className="max-w-2xl border-l-4 border-accent bg-surface/95 p-6 sm:p-8">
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
                      {chapter.id === 'discover-bihar' ? (
                        <Link
                          to="/atlas?district=patna"
                          state={{ journeyChapter: chapter.id }}
                          className="inline-flex items-center gap-3 font-semibold text-sm text-primary underline underline-offset-4"
                        >
                          <svg
                            viewBox={BIHAR_OUTLINE_VIEWBOX}
                            aria-hidden="true"
                            className="w-20 shrink-0"
                          >
                            {BIHAR_OUTLINE_PATHS.map(({ slug, d }) => (
                              <path
                                key={slug}
                                d={d}
                                fill={
                                  slug === 'patna' ? 'var(--color-primary)' : 'var(--color-accent)'
                                }
                                stroke="var(--color-surface)"
                                strokeWidth="1.5"
                              />
                            ))}
                          </svg>
                          {lang === 'hi' ? 'मानचित्र पर पटना देखें' : 'Find Patna on the map'}
                        </Link>
                      ) : (
                        chapter.relatedDistrictSlugs.slice(0, 3).map((slug) => (
                          <Link
                            key={slug}
                            to={`/districts/${slug}`}
                            className="border border-terracotta/45 bg-background px-2.5 py-1 text-xs font-medium text-text capitalize hover:border-primary hover:text-primary"
                          >
                            {slug.replace(/-/g, ' ')}
                          </Link>
                        ))
                      )}
                    </div>
                    <Link
                      to={`/explore/${chapter.slug}`}
                      state={{ journeyChapter: chapter.id }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-primary uppercase hover:text-text"
                    >
                      <span>{lang === 'hi' ? 'पूरा अध्याय पढ़ें' : 'Read the chapter'}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                ) : null}
              </div>

              <SceneAttribution
                asset={primaryAsset}
                variant="overlay-pill"
                className="mt-4 max-w-3xl"
              />
            </div>
          </div>

          {secondaryAssets.length > 0 ? (
            <div className="mx-auto max-w-[var(--container-max)] px-5 py-6 sm:px-8 sm:py-8">
              <div
                className={
                  secondaryAssets.length === 1 ? 'mx-auto max-w-4xl' : 'grid gap-5 md:grid-cols-2'
                }
              >
                {secondaryAssets.map((extra) =>
                  extra.type === 'video' ? (
                    <DocumentaryVideo key={extra.id} asset={extra} />
                  ) : (
                    <figure key={extra.id}>
                      <HeritageFrame className="p-2 sm:p-3">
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
        <div className="mx-auto max-w-[var(--container-max)] px-5 py-10 sm:px-8 sm:py-14">
          {isWallMural ? (
            <MithilaBorder variant="terracotta" tradition="madhubani" className="mb-6" />
          ) : null}

          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-x-8">
            <div
              className={`order-2 min-w-0 lg:col-span-5 ${scene.order % 2 === 0 ? 'lg:order-2' : 'lg:order-1'}`}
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
                      to={`/explore/${chapter.slug}`}
                      state={{ journeyChapter: chapter.id }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-primary uppercase hover:text-text"
                    >
                      <span>{lang === 'hi' ? 'पूरा अध्याय पढ़ें' : 'Read the chapter'}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                ) : null}
              </HeritageFrame>
            </div>

            <div className={`contents ${scene.order % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}`}>
              {primaryAsset ? (
                <figure
                  className={`order-1 min-w-0 lg:col-span-7 ${scene.order % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <HeritageFrame className="p-2 sm:p-3">
                    <PhotoParallax
                      asset={primaryAsset}
                      desktopMotion={scene.desktopAnimation}
                      mobileMotion={scene.mobileAnimation}
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className={
                        scene.transitionType === 'living-mural'
                          ? 'aspect-[4/5] w-full [&_img]:object-contain'
                          : 'aspect-[16/10] w-full'
                      }
                    />
                    {primaryAsset.id === 'img-nalanda-mahavihara' && (
                      <details className="border-l-2 border-primary bg-background px-4 py-3 text-sm text-text">
                        <summary className="cursor-pointer font-semibold text-primary">
                          {lang === 'hi'
                            ? 'सामने के छोटे स्तूप देखिए'
                            : 'Look closer at the small stupas'}
                        </summary>
                        <p className="mt-2 leading-relaxed">
                          {lang === 'hi'
                            ? 'बड़े ढाँचे के सामने गोल, सीढ़ीदार स्तूपों की कतार देखिए। इन छोटे स्तूपों को श्रद्धा अर्पित करने के लिए बनाया जाता था।'
                            : 'In front of the tall brick structure, look for the small round monuments built up in tiers. These votive stupas were offerings of devotion.'}
                        </p>
                      </details>
                    )}
                    <SceneAttribution asset={primaryAsset} variant="folio-caption" />
                  </HeritageFrame>
                </figure>
              ) : (
                <AssetFallback title={scene.heading[lang]} />
              )}

              {secondaryAssets.length > 0 ? (
                <div
                  className={`order-3 lg:col-span-12 ${secondaryAssets.length === 1 ? 'mx-auto w-full max-w-4xl' : 'grid gap-5 sm:grid-cols-2'}`}
                >
                  {secondaryAssets.map((extra) =>
                    extra.type === 'video' ? (
                      <DocumentaryVideo key={extra.id} asset={extra} className="sm:col-span-2" />
                    ) : (
                      <figure key={extra.id} className="min-w-0">
                        <HeritageFrame className="p-2 sm:p-3">
                          <PhotoParallax
                            asset={extra}
                            desktopMotion={scene.desktopAnimation}
                            mobileMotion={scene.mobileAnimation}
                            sizes="(max-width: 768px) 100vw, 35vw"
                            className="aspect-[16/9] w-full"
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

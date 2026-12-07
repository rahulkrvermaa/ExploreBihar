import { ArrowRight, ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { HeritageFrame } from '@/components/heritage/HeritageFrame';
import { PaintedDivider } from '@/components/heritage/PaintedDivider';
import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getAssetById } from '@/data/assets';
import { CHAPTERS } from '@/data/chapters';
import { getChapterStoryBySlug } from '@/data/content/chapters';
import { getDistrictBySlug } from '@/data/districts';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { Language } from '@/types';

const ACCENT_CYCLE: Array<'primary' | 'secondary' | 'indigo'> = ['primary', 'secondary', 'indigo'];

export function ExplorePage() {
  const { i18n, t } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';

  useDocumentTitle(`${t('chapters.title')} | ${t('brand.name')}`);

  return (
    <div className="mx-auto max-w-[var(--container-max)] px-5 pt-28 pb-24 sm:px-8 sm:pt-36">
      <SectionHeading
        as="h1"
        eyebrow={t('chapters.eyebrow')}
        title={t('chapters.title')}
        subtitle={t('chapters.subtitle')}
        showDivider
      />

      <div className="mt-10 space-y-12">
        {CHAPTERS.map((chapter, index) => {
          const primaryAsset = chapter.assetIds[0] ? getAssetById(chapter.assetIds[0]) : undefined;
          const story = getChapterStoryBySlug(chapter.slug);
          const isReversed = index % 2 === 1;
          const accent = ACCENT_CYCLE[index % ACCENT_CYCLE.length] ?? 'primary';

          return (
            <article key={chapter.id} id={chapter.slug} className="scroll-mt-24">
              <div className="grid items-start gap-8 lg:grid-cols-12">
                <div
                  className={`min-w-0 lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <HeritageFrame accent={accent} className="space-y-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-terracotta/30 pb-3">
                        <span className="font-mono text-xs font-semibold tracking-[0.2em] text-primary">
                          {t('chapters.chapterLabel')} {chapter.sequence}
                        </span>
                        <span className="border border-terracotta/45 bg-background px-2.5 py-0.5 text-[11px] font-medium text-text-muted">
                          {t(`chapters.status.${chapter.verificationStatus}`)}
                        </span>
                      </div>

                      <h2 className="font-display mt-4 text-[length:var(--text-h2)] text-text">
                        {chapter.title[lang]}
                      </h2>
                      <p className="mt-2 text-base font-medium text-primary">
                        {chapter.subtitle[lang]}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-text-muted sm:text-base">
                        {chapter.description[lang]}
                      </p>

                      {story && (
                        <div className="mt-5 space-y-4">
                          <blockquote className="border-l-2 border-primary/70 bg-background/80 px-4 py-3 font-serif text-sm leading-relaxed italic text-text-muted">
                            {story.openingQuoteOrNote[lang]}
                          </blockquote>

                          {story.sections.length > 0 && (
                            <div>
                              <h3 className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                                {lang === 'hi' ? 'अध्याय के प्रमुख विषय' : 'Inside This Chapter'}
                              </h3>
                              <ul className="mt-2.5 divide-y divide-terracotta/25 border border-terracotta/30 bg-background/60">
                                {story.sections.slice(0, 3).map((sec, secIdx) => (
                                  <li key={sec.id} className="px-3.5 py-2.5">
                                    <Link
                                      to={`/explore/${chapter.slug}#${sec.id}`}
                                      className="group flex items-baseline justify-between gap-3"
                                    >
                                      <span className="text-xs font-semibold text-text transition-colors group-hover:text-primary sm:text-sm">
                                        <span className="mr-2 font-mono text-[11px] text-primary">
                                          0{secIdx + 1}
                                        </span>
                                        {sec.title[lang]}
                                      </span>
                                      <ArrowRight
                                        className="h-3.5 w-3.5 shrink-0 text-terracotta transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                                        aria-hidden="true"
                                      />
                                    </Link>
                                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-text-muted">
                                      {sec.body[lang]}
                                    </p>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      )}

                      <div className="mt-5">
                        <Link
                          to={`/explore/${chapter.slug}`}
                          className="inline-flex items-center gap-2 border border-primary bg-primary/10 px-4 py-2 text-xs font-semibold tracking-[0.14em] text-primary uppercase transition-colors hover:bg-primary hover:text-surface"
                        >
                          <span>{lang === 'hi' ? 'पूरा अध्याय पढ़ें' : 'Read Documentary Chapter'}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>

                    <div className="space-y-5 border-t border-terracotta/30 pt-5">
                      <div>
                        <h3 className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                          {t('chapters.relatedDistricts')}
                        </h3>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {chapter.relatedDistrictSlugs.map((slug) => {
                            const district = getDistrictBySlug(slug);
                            return (
                              <Link
                                key={slug}
                                to={`/districts/${slug}`}
                                className="border border-terracotta/45 bg-background px-3 py-1.5 text-xs font-medium text-text transition-colors hover:border-primary hover:text-primary"
                              >
                                {district ? district.name[lang] : slug}
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                          {t('chapters.sources')}
                        </h3>
                        <ul className="mt-2 space-y-1.5 text-xs text-text-muted">
                          {chapter.sources.map((src) => (
                            <li key={src.url}>
                              <a
                                href={src.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 text-text-muted underline decoration-terracotta/50 underline-offset-4 transition-colors hover:text-primary"
                              >
                                <span>
                                  {src.title} — {src.organization}
                                </span>
                                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </HeritageFrame>
                </div>

                <div
                  className={`min-w-0 space-y-5 lg:col-span-5 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <MediaPlaceholder
                    asset={primaryAsset}
                    title={primaryAsset ? primaryAsset.title[lang] : t('chapters.futureMedia')}
                    note={primaryAsset ? primaryAsset.altText[lang] : t('placeholder.noMedia')}
                    locationLabel={primaryAsset?.actualLocation ?? 'Bihar'}
                    aspectRatio="4/3"
                  />
                  {chapter.assetIds.slice(1).map((assetId) => {
                    const extra = getAssetById(assetId);
                    if (!extra || extra.verificationStatus !== 'verified') return null;
                    return (
                      <MediaPlaceholder
                        key={extra.id}
                        asset={extra}
                        title={extra.title[lang]}
                        locationLabel={extra.actualLocation}
                        aspectRatio="16/9"
                      />
                    );
                  })}
                </div>
              </div>

              {index < CHAPTERS.length - 1 ? <PaintedDivider className="mt-10" /> : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default ExplorePage;

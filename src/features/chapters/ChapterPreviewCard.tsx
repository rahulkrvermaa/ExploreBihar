import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { HeritageFrame } from '@/components/heritage/HeritageFrame';
import { PaintedDivider } from '@/components/heritage/PaintedDivider';
import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder';
import { getAssetById } from '@/data/assets';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import type { Chapter, Language } from '@/types';

interface ChapterPreviewCardProps {
  chapter: Chapter;
  index: number;
}

const ACCENT_CYCLE: Array<'primary' | 'secondary' | 'indigo'> = ['primary', 'secondary', 'indigo'];

export function ChapterPreviewCard({ chapter, index }: ChapterPreviewCardProps) {
  const { i18n, t } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';
  const folioRef = useRef<HTMLElement>(null);
  const isReversed = index % 2 === 1;
  const accent = ACCENT_CYCLE[index % ACCENT_CYCLE.length] ?? 'primary';
  const primaryAsset = chapter.assetIds[0] ? getAssetById(chapter.assetIds[0]) : undefined;

  useScrollReveal(folioRef, { y: 18, duration: 0.65 });

  return (
    <article ref={folioRef} id={`chapter-${chapter.id}`} className="py-10 sm:py-14">
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
          <HeritageFrame accent={accent} tradition={index % 3 === 2 ? 'sujani' : 'double'}>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-terracotta/30 pb-3">
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                {t('chapters.chapterLabel')} {chapter.sequence}
              </span>
              <span className="border border-terracotta/45 bg-background px-2.5 py-0.5 text-[11px] font-medium text-text-muted">
                {t(`chapters.status.${chapter.verificationStatus}`)}
              </span>
            </div>

            <h3 className="font-display mt-5 text-3xl text-text sm:text-4xl">
              {chapter.title[lang]}
            </h3>
            <p className="mt-2 text-base font-medium text-primary">{chapter.subtitle[lang]}</p>

            <p className="mt-4 text-sm leading-relaxed text-text-muted sm:text-base">
              {chapter.description[lang]}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-terracotta/30 pt-4">
              <div className="flex flex-wrap gap-2">
                {chapter.relatedDistrictSlugs.slice(0, 3).map((slug) => (
                  <Link
                    key={slug}
                    to={`/districts/${slug}`}
                    className="border border-terracotta/45 bg-background px-2.5 py-1 text-xs font-medium text-text capitalize transition-colors hover:border-primary hover:text-primary"
                  >
                    {slug.replace(/-/g, ' ')}
                  </Link>
                ))}
              </div>

              <Link
                to={`/explore#${chapter.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-primary uppercase transition-colors hover:text-text"
              >
                <span>{t('nav.explore')}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </HeritageFrame>
        </div>

        <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
          <MediaPlaceholder
            asset={primaryAsset}
            title={primaryAsset ? primaryAsset.title[lang] : t('chapters.futureMedia')}
            note={primaryAsset ? primaryAsset.altText[lang] : t('placeholder.noMedia')}
            locationLabel={`${t('chapters.chapterLabel')} ${chapter.sequence} • Bihar`}
            aspectRatio="16/9"
          />
        </div>
      </div>

      <PaintedDivider className="mt-10 sm:mt-14" />
    </article>
  );
}

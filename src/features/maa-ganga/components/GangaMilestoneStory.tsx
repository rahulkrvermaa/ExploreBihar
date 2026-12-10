import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Compass, MapPin, Sparkles } from 'lucide-react';
import { PaintedDivider } from '@/components/heritage/PaintedDivider';
import { ResponsivePicture } from '@/components/media/ResponsivePicture';
import { getAssetById } from '@/data/assets';
import type { Language } from '@/types';
import { GANGA_MILESTONES, type GangaMilestone } from '../data/gangaStory';

interface GangaMilestoneStoryProps {
  lang: Language;
  milestone: GangaMilestone;
  activeIndex: number;
  onPrev: () => void;
  onNext: () => void;
  onSelectMilestone: (index: number) => void;
}

export function GangaMilestoneStory({
  lang,
  milestone,
  activeIndex,
  onPrev,
  onNext,
  onSelectMilestone,
}: GangaMilestoneStoryProps) {
  const asset = getAssetById(milestone.assetId);

  return (
    <article
      aria-live="polite"
      className="heritage-double-frame w-full max-w-full overflow-hidden bg-surface p-4 text-text shadow-[0_18px_45px_rgba(12,29,34,0.35)] sm:p-6"
    >
      {/* Top step & time-of-day bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-terracotta/35 pb-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-primary uppercase">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {lang === 'hi'
            ? `पड़ाव ${milestone.stepNumber} / ${GANGA_MILESTONES.length}`
            : `Stop ${milestone.stepNumber} of ${GANGA_MILESTONES.length}`}
        </span>
        <span className="inline-flex items-center gap-1.5 border border-accent/60 bg-accent/15 px-2.5 py-0.5 text-xs font-semibold text-text">
          <Sparkles className="h-3 w-3 text-primary" aria-hidden="true" />
          {milestone.timeLabel[lang]}
        </span>
      </div>

      {/* City / Location title */}
      <h3 className="mt-4 font-display text-2xl font-semibold text-text sm:text-3xl">
        {milestone.name[lang]}
      </h3>
      <p className="mt-1 text-xs font-semibold tracking-[0.12em] text-secondary uppercase">
        {milestone.riverTag[lang]}
      </p>

      <PaintedDivider className="my-3.5" />

      {/* Verified lazy-loaded heritage image */}
      {asset && asset.localPath ? (
        <figure className="w-full max-w-full overflow-hidden border border-terracotta/50 bg-background">
          <div className="aspect-[16/10] w-full overflow-hidden">
            <ResponsivePicture
              asset={asset}
              lang={lang}
              sizes="(max-width: 1024px) 100vw, 38vw"
              className="transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
          <figcaption className="border-t border-terracotta/30 bg-background/80 px-3 py-2 text-xs font-medium text-text-muted">
            {asset.title[lang]}
          </figcaption>
        </figure>
      ) : null}

      {/* Cultural & Ecological narratives */}
      <p className="mt-4 text-sm leading-relaxed text-text sm:text-base">
        {milestone.culturalNote[lang]}
      </p>

      <div className="mt-4 border-l-2 border-secondary bg-background/70 px-3.5 py-2.5">
        <p className="flex items-start gap-2 text-xs leading-relaxed text-text-muted sm:text-sm">
          <Compass className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
          <span>{milestone.ecologicalNote[lang]}</span>
        </p>
      </div>

      {/* District deep-link & keyboard step controls */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-terracotta/30 pt-4">
        <Link
          to={`/districts/${milestone.districtSlugs[0]}`}
          className="text-xs font-semibold tracking-wider text-primary underline-offset-4 hover:underline"
        >
          {lang === 'hi' ? 'ज़िला विवरण देखें →' : 'Explore District Profile →'}
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrev}
            disabled={activeIndex === 0}
            aria-label={lang === 'hi' ? 'पिछला पड़ाव' : 'Previous stop'}
            className="inline-flex h-9 w-9 items-center justify-center border border-terracotta/60 bg-background text-text transition-colors hover:border-primary hover:bg-primary hover:text-surface disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div
            className="flex items-center gap-1.5"
            role="tablist"
            aria-label={lang === 'hi' ? 'नदी पड़ाव' : 'River stops'}
          >
            {GANGA_MILESTONES.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`${m.stepNumber}. ${m.name[lang]}`}
                onClick={() => onSelectMilestone(idx)}
                className={`h-2.5 transition-all ${
                  idx === activeIndex
                    ? 'w-6 bg-primary'
                    : 'w-2.5 bg-terracotta/40 hover:bg-primary/70'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={onNext}
            disabled={activeIndex === GANGA_MILESTONES.length - 1}
            aria-label={lang === 'hi' ? 'अगला पड़ाव' : 'Next stop'}
            className="inline-flex h-9 w-9 items-center justify-center border border-terracotta/60 bg-background text-text transition-colors hover:border-primary hover:bg-primary hover:text-surface disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

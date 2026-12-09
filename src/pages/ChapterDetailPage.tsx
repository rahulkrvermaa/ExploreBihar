import {
  ArrowLeft,
  ArrowRight,
  Compass,
  ExternalLink,
  Layers3,
  MapPin,
  ZoomIn,
} from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { HeritageFrame } from '@/components/heritage/HeritageFrame';
import { HistoricalTimeline } from '@/components/heritage/HistoricalTimeline';
import { InteractiveArtModal } from '@/components/heritage/InteractiveArtModal';
import { MithilaBorder } from '@/components/heritage/MithilaBorder';
import { PaintedDivider } from '@/components/heritage/PaintedDivider';
import { SourcesList } from '@/components/heritage/SourcesList';
import { CinematicButton } from '@/components/ui/CinematicButton';
import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder';
import { getAssetById } from '@/data/assets';
import { CHAPTERS, getChapterBySlug } from '@/data/chapters';
import { getChapterStoryBySlug } from '@/data/content/chapters';
import { HERITAGE_3D_EXPERIENCES } from '@/data/content/experiences3d';
import { getSourcesByIds } from '@/data/content/sources';
import { getTimelineEventsByIds } from '@/data/content/timelines';
import { CULTURAL_TRADITIONS } from '@/data/content/traditions';
import { getDistrictBySlug } from '@/data/districts';
import { getLandmarkById } from '@/data/landmarks';
import { NarrationPanel } from '@/features/audio/NarrationPanel';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { CulturalTradition } from '@/types/content';
import type { Language } from '@/types';

const CHAPTER_TRADITIONS = ['madhubani', 'manjusha', 'sujani'] as const;

export function ChapterDetailPage() {
  const { chapterSlug = '' } = useParams<{ chapterSlug: string }>();
  const { i18n, t } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';
  const secondaryLang: Language = lang === 'hi' ? 'en' : 'hi';
  const [selectedTradition, setSelectedTradition] = useState<CulturalTradition | null>(null);

  const { state } = useLocation();
  const navigate = useNavigate();
  const chapter = getChapterBySlug(chapterSlug);
  const story = getChapterStoryBySlug(chapterSlug);

  useDocumentTitle(
    chapter
      ? `${chapter.title[lang]} | ${t('brand.name')}`
      : `${lang === 'hi' ? 'अध्याय नहीं मिला' : 'Chapter Not Found'} | ${t('brand.name')}`,
  );

  if (!chapter || !story) {
    return (
      <div className="mx-auto max-w-[var(--container-max)] px-5 pt-32 pb-24 text-center sm:px-8">
        <HeritageFrame className="mx-auto max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">
            {t('explore.eyebrow')}
          </p>
          <h1 className="font-display mt-4 text-[length:var(--text-h1)] text-text">
            {lang === 'hi' ? 'अध्याय उपलब्ध नहीं है' : 'Chapter Not Found'}
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm text-text-muted">
            {lang === 'hi'
              ? `पता "${chapterSlug}" के लिए कोई दस्तावेज़ी अध्याय नहीं मिला।`
              : `No documentary chapter was found for "${chapterSlug}".`}
          </p>
          <div className="mt-8">
            <CinematicButton
              to="/explore"
              variant="secondary"
              className="border-primary/40 text-primary"
            >
              <ArrowLeft className="h-4 w-4" />
              {lang === 'hi' ? 'सभी अध्यायों पर लौटें' : 'Back to All Chapters'}
            </CinematicButton>
          </div>
        </HeritageFrame>
      </div>
    );
  }

  const chapterIndex = CHAPTERS.findIndex((c) => c.slug === chapter.slug);
  const prevChapter = chapterIndex > 0 ? CHAPTERS[chapterIndex - 1] : undefined;
  const nextChapter =
    chapterIndex >= 0 && chapterIndex < CHAPTERS.length - 1
      ? CHAPTERS[chapterIndex + 1]
      : undefined;

  const primaryAsset = chapter.assetIds[0] ? getAssetById(chapter.assetIds[0]) : undefined;
  const events = getTimelineEventsByIds(story.timelineEventIds);
  const landmarks = story.landmarkIds
    .map((id) => getLandmarkById(id))
    .filter((lm): lm is NonNullable<typeof lm> => Boolean(lm));
  const districts = chapter.relatedDistrictSlugs
    .map((slug) => getDistrictBySlug(slug))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));
  const future3d = story.future3dExperienceId
    ? HERITAGE_3D_EXPERIENCES.find((e) => e.id === story.future3dExperienceId)
    : undefined;

  const borderTradition = CHAPTER_TRADITIONS[Math.max(0, chapterIndex) % CHAPTER_TRADITIONS.length];

  const allSourceIds = [
    ...story.sourceIds,
    ...story.sections.flatMap((s) => s.sourceIds),
    ...events.flatMap((e) => e.sourceIds),
  ];

  return (
    <article className="mx-auto max-w-[var(--container-max)] px-5 pt-28 pb-24 sm:px-8 sm:pt-32">
      {state?.journeyChapter && (
        <button
          type="button"
          className="mb-4 text-sm font-semibold text-primary underline"
          onClick={() => navigate(-1)}
        >
          {lang === 'hi' ? 'कहानी पर लौटें' : 'Return to the story'}
        </button>
      )}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/explore"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-primary uppercase hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          {lang === 'hi' ? 'सभी 8 अध्याय' : 'All 8 Chapters'}
        </Link>
        <span className="text-xs font-semibold tracking-[0.18em] text-text-muted uppercase">
          {t('chapters.chapterLabel')} {chapter.sequence}
        </span>
      </div>

      <MithilaBorder tradition={borderTradition} className="mt-6" />

      <header className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="min-w-0 lg:col-span-7">
          <p className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">
            {chapter.subtitle[lang]}
          </p>
          <h1 className="font-display mt-3 text-[length:var(--text-h1)] leading-tight text-text">
            {chapter.title[lang]}
          </h1>
          <p className="mt-2 font-serif text-lg text-text-muted">{chapter.title[secondaryLang]}</p>
          <p className="mt-5 text-base leading-relaxed text-text-muted">
            {chapter.description[lang]}
          </p>

          <blockquote className="mt-6 border-l-4 border-primary bg-surface/85 px-5 py-4 text-sm leading-relaxed text-text italic">
            {story.openingQuoteOrNote[lang]}
          </blockquote>

          <NarrationPanel
            title={chapter.title[lang]}
            lang={lang}
            hindiTrack={`/assets/audio/hi/${chapter.slug}.mp3`}
            text={[
              story.openingQuoteOrNote[lang],
              ...story.sections.map(
                (s) => `${s.title[lang]}${lang === 'hi' ? '।' : '.'} ${s.body[lang]}`,
              ),
            ].join(' ')}
          />
        </div>

        <div className="min-w-0 lg:col-span-5">
          <MediaPlaceholder
            title={chapter.title[lang]}
            note={chapter.description[lang]}
            locationLabel={primaryAsset?.actualLocation ?? 'Bihar'}
            asset={primaryAsset}
            aspectRatio="4/3"
            priority
          />
        </div>
      </header>

      <PaintedDivider className="my-12" />

      <section
        aria-label={lang === 'hi' ? 'दस्तावेज़ी अनुभाग' : 'Documentary Sections'}
        className="space-y-8"
      >
        {story.sections.map((section) => {
          const sectionAssets = (section.mediaAssetIds ?? [])
            .map((id) => getAssetById(id))
            .filter((a): a is NonNullable<typeof a> => Boolean(a));
          const sectionSources = getSourcesByIds(section.sourceIds);

          return (
            <HeritageFrame
              key={section.id}
              tradition={borderTradition === 'sujani' ? 'sujani' : 'double'}
            >
              <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
                <div className={'lg:col-span-12'}>
                  <h2 className="font-display text-2xl text-text sm:text-3xl">
                    {section.title[lang]}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-text-muted">
                    {section.body[lang]}
                  </p>

                  {section.uncertaintyNote && (
                    <p className="mt-4 border-l-2 border-amber-700/60 bg-amber-950/5 px-3.5 py-2.5 text-xs leading-relaxed text-text-muted">
                      <strong className="text-text">
                        {lang === 'hi' ? 'ऐतिहासिक सीमा टिप्पणी: ' : 'Historical Boundary Note: '}
                      </strong>
                      {section.uncertaintyNote[lang]}
                    </p>
                  )}

                  {sectionSources.length > 0 && (
                    <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-text-muted">
                      <span className="font-semibold text-text">
                        {lang === 'hi' ? 'स्रोत:' : 'Cited:'}
                      </span>
                      {sectionSources.map((src) => (
                        <a
                          key={src.id}
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-primary hover:underline"
                        >
                          {src.institution}
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {sectionAssets.length > 0 && (
                  <div
                    className={`lg:col-span-12 ${sectionAssets.length === 1 ? 'mx-auto w-full max-w-4xl' : 'grid content-start gap-4 sm:grid-cols-2'}`}
                  >
                    {sectionAssets.map((asset) => (
                      <MediaPlaceholder
                        key={asset.id}
                        title={asset.title[lang]}
                        locationLabel={asset.actualLocation}
                        asset={asset}
                        aspectRatio="4/3"
                      />
                    ))}
                  </div>
                )}
              </div>
            </HeritageFrame>
          );
        })}
      </section>

      {chapter.slug === 'living-culture' && (
        <section aria-labelledby="traditions-heading" className="mt-12">
          <h2 id="traditions-heading" className="font-display text-2xl text-text sm:text-3xl">
            {lang === 'hi' ? 'प्रमुख जीवित कला परंपराएँ' : 'Living Craft & Art Traditions'}
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {CULTURAL_TRADITIONS.map((tr) => {
              const asset = tr.assetIds[0] ? getAssetById(tr.assetIds[0]) : undefined;
              return (
                <div key={tr.id} className="border border-border bg-surface/85 p-5">
                  <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
                    {tr.region[lang]}
                  </p>
                  <h3 className="font-display mt-1.5 text-xl text-text">{tr.name[lang]}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">{tr.summary[lang]}</p>
                  {asset && (
                    <div className="mt-4 space-y-2.5">
                      <MediaPlaceholder title={tr.name[lang]} asset={asset} aspectRatio="16/9" />
                      <button
                        type="button"
                        onClick={() => setSelectedTradition(tr)}
                        className="inline-flex items-center gap-1.5 border border-primary/40 bg-background px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary hover:text-surface"
                      >
                        <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{lang === 'hi' ? 'कलाकृति ज़ूम कर देखें' : 'Inspect Artwork'}</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      <HistoricalTimeline events={events} lang={lang} />

      <InteractiveArtModal
        tradition={selectedTradition}
        asset={
          selectedTradition?.assetIds[0] ? getAssetById(selectedTradition.assetIds[0]) : undefined
        }
        lang={lang}
        onClose={() => setSelectedTradition(null)}
      />

      {landmarks.length > 0 && (
        <section aria-labelledby="chapter-landmarks-heading" className="mt-12">
          <h2
            id="chapter-landmarks-heading"
            className="font-display text-2xl text-text sm:text-3xl"
          >
            {lang === 'hi' ? 'संबंधित सत्यापित धरोहर स्थल' : 'Related Verified Heritage Sites'}
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {landmarks.map((lm) => (
              <Link
                key={lm.id}
                to={`/heritage/${lm.id}`}
                className="group border border-border bg-surface/85 p-4 transition-colors hover:border-primary"
              >
                <p className="text-[11px] font-semibold tracking-[0.16em] text-primary uppercase">
                  {lm.category}
                </p>
                <h3 className="font-display mt-1 text-lg text-text group-hover:text-primary">
                  {lm.name[lang]}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs text-text-muted">
                  {lm.description[lang]}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {districts.length > 0 && (
        <section aria-labelledby="chapter-districts-heading" className="mt-12">
          <h2
            id="chapter-districts-heading"
            className="font-display text-2xl text-text sm:text-3xl"
          >
            {lang === 'hi' ? 'इस अध्याय से जुड़े ज़िले' : 'Connected Districts'}
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {districts.map((d) => (
              <Link
                key={d.slug}
                to={`/districts/${d.slug}`}
                className="inline-flex items-center gap-2 border border-border bg-surface px-4 py-2 text-sm text-text transition-colors hover:border-primary hover:text-primary"
              >
                <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>{d.name[lang]}</span>
              </Link>
            ))}
            {districts[0] && (
              <Link
                to={`/atlas?district=${districts[0].slug}`}
                className="inline-flex items-center gap-2 border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-medium text-primary hover:bg-primary/15"
              >
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'hi' ? 'मानचित्र एटलस में देखें' : 'View in Heritage Atlas'}</span>
              </Link>
            )}
          </div>
        </section>
      )}

      {future3d && (
        <section
          aria-labelledby="future-3d-heading"
          className="mt-12 border border-dashed border-primary/45 bg-surface/75 p-5"
        >
          <div className="flex items-start gap-3">
            <Layers3 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-primary uppercase">
                {lang === 'hi'
                  ? 'आगामी चरण 6 — 3D विरासत कक्ष (प्रतीक्षित)'
                  : 'Phase 6 Readiness — 3D Heritage Slot (Planned)'}
              </p>
              <h2 id="future-3d-heading" className="font-display mt-1 text-xl text-text">
                {future3d.title[lang]}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-text-muted">
                {future3d.reconstructionLimitations[lang]}
              </p>
              <p className="mt-2 text-[11px] text-text-muted">
                {future3d.modelFormat} · {future3d.captureTechnology} · {future3d.license}
              </p>
            </div>
          </div>
        </section>
      )}

      <SourcesList sourceIds={allSourceIds} lang={lang} />

      <nav
        aria-label={lang === 'hi' ? 'अध्याय नेविगेशन' : 'Chapter navigation'}
        className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6"
      >
        {prevChapter ? (
          <Link
            to={`/explore/${prevChapter.slug}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>
              {prevChapter.sequence} · {prevChapter.title[lang]}
            </span>
          </Link>
        ) : (
          <span />
        )}

        {nextChapter && (
          <Link
            to={`/explore/${nextChapter.slug}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            <span>
              {nextChapter.sequence} · {nextChapter.title[lang]}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </nav>
    </article>
  );
}

export default ChapterDetailPage;

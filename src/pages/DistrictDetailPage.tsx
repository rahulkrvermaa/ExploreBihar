import { ArrowLeft, Compass, ExternalLink, Landmark } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { HeritageFrame } from '@/components/heritage/HeritageFrame';
import { HistoricalTimeline } from '@/components/heritage/HistoricalTimeline';
import { MithilaBorder } from '@/components/heritage/MithilaBorder';
import { PaintedDivider } from '@/components/heritage/PaintedDivider';
import { SourcesList } from '@/components/heritage/SourcesList';
import { ResponsivePicture } from '@/components/media/ResponsivePicture';
import { NarrationPanel } from '@/features/audio/NarrationPanel';
import { CinematicButton } from '@/components/ui/CinematicButton';
import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder';
import { getAssetById } from '@/data/assets';
import { getChapterBySlug } from '@/data/chapters';
import { getDistrictStoryBySlug } from '@/data/content/districts';
import { getDistrictEnrichmentBySlug } from '@/data/content/enrichment';
import { getTimelineEventsByIds } from '@/data/content/timelines';
import { getDistrictBySlug } from '@/data/districts';
import { getLandmarkById } from '@/data/landmarks';
import { DistrictCultureSection } from '@/features/districts/components/DistrictCultureSection';
import { DistrictFestivalSection } from '@/features/districts/components/DistrictFestivalSection';
import { DistrictFoodSection } from '@/features/districts/components/DistrictFoodSection';
import { DistrictHeritageSection } from '@/features/districts/components/DistrictHeritageSection';
import { DistrictSectionNav } from '@/features/districts/components/DistrictSectionNav';
import { DistrictSpecialtiesSection } from '@/features/districts/components/DistrictSpecialtiesSection';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { RegionalVariant } from '@/types/content';
import type { Language } from '@/types';

const VARIANT_STYLES: Record<
  RegionalVariant,
  {
    border: 'madhubani' | 'manjusha' | 'sujani';
    accent: 'primary' | 'secondary' | 'indigo';
    frame: 'double' | 'sujani';
  }
> = {
  'mithila-folio': { border: 'madhubani', accent: 'primary', frame: 'double' },
  'magadha-chronicle': { border: 'madhubani', accent: 'secondary', frame: 'double' },
  'anga-scroll': { border: 'manjusha', accent: 'indigo', frame: 'double' },
  'heritage-ledger': { border: 'sujani', accent: 'primary', frame: 'sujani' },
};

export function DistrictDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const { i18n, t } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';
  const secondaryLang: Language = lang === 'hi' ? 'en' : 'hi';

  const district = getDistrictBySlug(slug);
  const story = getDistrictStoryBySlug(slug);
  const enrichment = getDistrictEnrichmentBySlug(slug);
  const galleryAssets = (district?.mediaAssetIds ?? [])
    .map((id) => getAssetById(id))
    .filter(
      (asset): asset is NonNullable<typeof asset> =>
        Boolean(asset) && asset?.verificationStatus === 'verified',
    );
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null);

  const activeAsset =
    galleryAssets.find((asset) => asset.id === selectedAssetId) ?? galleryAssets[0];

  useDocumentTitle(
    district
      ? `${district.name.en} (${district.name.hi}) — Culture, Food, Festivals & Heritage | ${t('brand.name')}`
      : `${t('districts.notFoundTitle')} | ${t('brand.name')}`,
    district
      ? {
          description:
            story?.summary[lang] ??
            `Explore ${district.name.en} (${district.name.hi}) district in Bihar: famous food, culture, festivals, heritage monuments, and official sources.`,
          canonicalPath: `/districts/${district.slug}`,
          ogImage: activeAsset?.localPath ?? null,
          jsonLd: {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'TouristDestination',
                name: `${district.name.en} (${district.name.hi}), Bihar`,
                description: story?.summary.en ?? `Cultural and heritage profile of ${district.name.en}, Bihar.`,
                url: `https://explorebihar.vercel.app/districts/${district.slug}`,
                ...(district.coordinates
                  ? {
                      geo: {
                        '@type': 'GeoCoordinates',
                        latitude: district.coordinates.lat,
                        longitude: district.coordinates.lng,
                      },
                    }
                  : {}),
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'Home',
                    item: 'https://explorebihar.vercel.app/',
                  },
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'Districts',
                    item: 'https://explorebihar.vercel.app/districts',
                  },
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: district.name.en,
                    item: `https://explorebihar.vercel.app/districts/${district.slug}`,
                  },
                ],
              },
            ],
          },
        }
      : undefined,
  );

  if (!district) {
    return (
      <div className="mx-auto max-w-[var(--container-max)] px-5 pt-32 pb-24 text-center sm:px-8">
        <HeritageFrame className="mx-auto max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">
            {t('districts.eyebrow')}
          </p>
          <h1 className="font-display mt-4 text-[length:var(--text-h1)] text-text">
            {t('districts.notFoundTitle')}
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm text-text-muted">
            {t('districts.notFoundBody', { slug })}
          </p>
          <div className="mt-8">
            <CinematicButton
              to="/districts"
              variant="primary"
              icon={<ArrowLeft className="h-4 w-4" />}
            >
              {t('districts.backToDistricts')}
            </CinematicButton>
          </div>
        </HeritageFrame>
      </div>
    );
  }

  const variantStyle = story
    ? VARIANT_STYLES[story.regionalVariant]
    : VARIANT_STYLES['heritage-ledger'];
  const events = story ? getTimelineEventsByIds(story.timelineEventIds) : [];
  const landmarks = (story?.landmarkIds ?? [])
    .map((id) => getLandmarkById(id))
    .filter((lm): lm is NonNullable<typeof lm> => Boolean(lm));
  const enrichmentSourceIds = enrichment
    ? [
        ...enrichment.foods.flatMap((f) => f.sourceIds),
        ...enrichment.culturalTraditions.flatMap((c) => c.sourceIds),
        ...enrichment.festivals.flatMap((f) => f.sourceIds),
        ...enrichment.heritageSites.flatMap((h) => h.sourceIds),
        ...enrichment.localSpecialties.flatMap((s) => s.sourceIds),
      ]
    : [];
  const allSourceIds = Array.from(
    new Set([...(story?.sourceIds ?? []), ...events.flatMap((e) => e.sourceIds), ...enrichmentSourceIds]),
  );
  const enrichedNarrationText = [
    story?.summary[lang],
    story?.livingCulture[lang],
    enrichment?.foods[0]
      ? `${enrichment.foods[0].name[lang]}: ${enrichment.foods[0].shortDescription[lang]}`
      : null,
    enrichment?.festivals[0]
      ? `${enrichment.festivals[0].name[lang]}: ${enrichment.festivals[0].description[lang]}`
      : null,
    enrichment?.heritageSites[0]
      ? `${enrichment.heritageSites[0].name[lang]}: ${enrichment.heritageSites[0].description[lang]}`
      : null,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      data-regional-variant={story?.regionalVariant ?? 'heritage-ledger'}
      className="mx-auto max-w-[var(--container-max)] px-5 pt-28 pb-24 sm:px-8 sm:pt-36"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/districts"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-primary uppercase transition-colors hover:text-text"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t('districts.backToDistricts')}</span>
        </Link>

        <Link
          to={`/atlas?district=${district.slug}`}
          className="inline-flex items-center gap-2 border border-primary/40 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/15"
        >
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{lang === 'hi' ? 'मानचित्र एटलस में देखें' : 'View in Heritage Atlas'}</span>
        </Link>
      </div>

      <MithilaBorder tradition={variantStyle.border} className="mt-6" />

      <div id="overview" className="mt-8 grid scroll-mt-[8.5rem] gap-10 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <HeritageFrame accent={variantStyle.accent} tradition={variantStyle.frame}>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-block border border-terracotta/50 bg-background px-3 py-1 text-[11px] font-semibold tracking-wider text-primary uppercase">
                {t(`chapters.status.${district.verificationStatus}`)}
              </span>
              {story && (
                <span className="inline-block border border-primary/35 bg-primary/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-primary uppercase">
                  {story.regionalTraditionLabel[lang]}
                </span>
              )}
            </div>

            <h1 className="font-display mt-4 text-[length:var(--text-h1)] text-text">
              {district.name[lang]}
            </h1>
            <p className="font-display mt-1 text-xl font-medium text-primary">
              {district.name[secondaryLang]}
            </p>
            {story?.subtitle && (
              <p className="mt-2 font-serif text-base italic text-text-muted">
                {story.subtitle[lang]}
              </p>
            )}

            <PaintedDivider className="my-5" />

            <div className="border-l-2 border-primary bg-background/80 p-4 text-sm leading-relaxed text-text-muted">
              {story
                ? story.summary[lang]
                : district.description
                  ? district.description[lang]
                  : t('districts.unpublishedNotice')}
            </div>

            {story && (
              <NarrationPanel
                lang={lang}
                title={district.name[lang]}
                text={enrichedNarrationText}
                hindiTrack={`/assets/audio/hi/${district.slug}.mp3`}
              />
            )}
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="border-b border-terracotta/35 pb-3">
                <dt className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                  {t('districts.headquarters')}
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-text">
                  {district.headquarters
                    ? district.headquarters[lang]
                    : t('districts.notSpecified')}
                </dd>
              </div>
              <div className="border-b border-terracotta/35 pb-3">
                <dt className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                  {t('districts.division')}
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-text">
                  {district.division ? district.division[lang] : t('districts.notSpecified')}
                </dd>
              </div>
              {district.coordinates && (
                <div className="border-b border-terracotta/35 pb-3">
                  <dt className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                    {t('districts.coordinates')}
                  </dt>
                  <dd className="mt-1.5 font-mono text-xs text-text-muted">
                    {district.coordinates.lat}, {district.coordinates.lng}
                  </dd>
                </div>
              )}
            </dl>

            {story?.interactiveExperience && (
              <section className="mt-6 border border-primary/35 bg-primary/5 p-4">
                <h2 className="font-display text-lg text-primary">
                  {lang === 'hi' ? 'इंटरैक्टिव 3D अनुभव' : 'Interactive Experience'}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                  {story.interactiveExperience[lang]}
                </p>
                <Link
                  to="/heritage/3d-manokamna-darbhanga-candidate/3d"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-primary uppercase hover:underline"
                >
                  <span>
                    {lang === 'hi' ? 'मनोकामना मंदिर 3D देखें →' : 'Open Manokamna Temple 3D →'}
                  </span>
                </Link>
              </section>
            )}

            {landmarks.length > 0 && (
              <div id="places" className="mt-6 scroll-mt-[8.5rem]">
                <h2 className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                  {lang === 'hi' ? 'सत्यापित धरोहर स्थल' : 'Verified Heritage Landmarks'}
                </h2>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {landmarks.map((lm) => (
                    <Link
                      key={lm.id}
                      to={`/heritage/${lm.id}`}
                      className="inline-flex items-center gap-1.5 border border-primary/40 bg-primary/5 px-3.5 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/15"
                    >
                      <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lm.name[lang]}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {district.slug === 'saran' && (
              <a
                className="mt-6 inline-flex items-center gap-2 font-semibold text-primary underline underline-offset-4"
                href="https://sonepurmela.in/"
                target="_blank"
                rel="noreferrer"
              >
                {lang === 'hi'
                  ? 'सोनपुर मेले का कार्यक्रम और आगंतुक जानकारी'
                  : 'Sonpur Mela programme and visitor guide'}
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            )}
            {district.relatedChapterSlugs.length > 0 ? (
              <div className="mt-8">
                <h2 className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                  {t('districts.relatedChapters')}
                </h2>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {district.relatedChapterSlugs.map((chapterSlug) => {
                    const chapter = getChapterBySlug(chapterSlug);
                    return (
                      <Link
                        key={chapterSlug}
                        to={`/explore/${chapterSlug}`}
                        className="border border-terracotta/50 bg-background px-3.5 py-2 text-xs font-medium text-text transition-colors hover:border-primary hover:text-primary"
                      >
                        {chapter ? `${chapter.sequence} — ${chapter.title[lang]}` : chapterSlug}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ) : null}

            <div className="mt-8 border-t border-terracotta/35 pt-6">
              <h2 className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                {t('districts.sources')}
              </h2>
              <ul className="mt-3 space-y-2 text-xs text-text-muted">
                {story && (
                  <li>
                    <a
                      href={story.officialWebsiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-primary underline decoration-terracotta/50 underline-offset-4 hover:text-text"
                    >
                      <span>
                        {lang === 'hi'
                          ? `${district.name.hi} आधिकारिक ज़िला पोर्टल`
                          : `${district.name.en} Official District Portal`}
                      </span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </li>
                )}
                {district.sources.map((src) => (
                  <li key={src.url}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 underline decoration-terracotta/50 underline-offset-4 transition-colors hover:text-primary"
                    >
                      <span>
                        {src.title} ({src.organization})
                      </span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </HeritageFrame>
        </div>

        <div id="gallery" className="min-w-0 scroll-mt-[8.5rem] space-y-5 lg:col-span-5">
          <MediaPlaceholder
            asset={activeAsset}
            title={
              activeAsset
                ? activeAsset.title[lang]
                : `${district.name[lang]} — ${t('districts.mediaAssets')}`
            }
            note={t('placeholder.noMedia')}
            locationLabel={activeAsset?.actualLocation ?? `${district.name.en}, Bihar`}
            aspectRatio="4/3"
            priority
          />

          {galleryAssets.length > 1 && (
            <div className="border border-terracotta/45 bg-surface/90 p-4">
              <div className="mb-3 flex items-center justify-between gap-2 border-b border-terracotta/30 pb-2">
                <h2 className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                  {lang === 'hi'
                    ? `${district.name.hi} के प्रमुख स्थल (${galleryAssets.length})`
                    : `Places & Landscapes (${galleryAssets.length})`}
                </h2>
                <span className="font-mono text-[11px] text-text-muted">
                  {lang === 'hi' ? 'चुनें' : 'Select view'}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
                {galleryAssets.map((asset) => {
                  const isActive = activeAsset?.id === asset.id;
                  return (
                    <button
                      key={asset.id}
                      type="button"
                      onClick={() => setSelectedAssetId(asset.id)}
                      aria-pressed={isActive}
                      className={`group overflow-hidden border text-left transition-all ${
                        isActive
                          ? 'border-primary ring-2 ring-primary/30'
                          : 'border-terracotta/40 hover:border-primary/70'
                      }`}
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-background">
                        <ResponsivePicture
                          asset={asset}
                          lang={lang}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <p className="line-clamp-2 px-2.5 py-2 text-[11px] font-medium leading-snug text-text">
                        {asset.title[lang]}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sticky In-Page Section Navigation */}
      <div className="mt-6">
        <DistrictSectionNav lang={lang} />
      </div>

      {/* Compact Structured Cultural, Culinary, Festival, Heritage & Specialty Sections */}
      <div className="mt-6 space-y-6">
        {story ? (
          <div className="grid gap-4 lg:grid-cols-2">
            <section id="history" className="scroll-mt-[8.5rem] border border-terracotta/40 bg-surface/85 p-4 sm:p-5">
              <h2 className="font-display text-xl text-text">
                {lang === 'hi' ? 'ऐतिहासिक संदर्भ' : 'Historical Context'}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                {story.historicalContext[lang]}
              </p>
            </section>
            <section id="geography" className="scroll-mt-[8.5rem] border border-terracotta/40 bg-surface/85 p-4 sm:p-5">
              <h2 className="font-display text-xl text-text">
                {lang === 'hi' ? 'भूगोल एवं प्रकृति' : 'Geography & Natural Landscape'}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                {story.geographyAndNature[lang]}
              </p>
            </section>
          </div>
        ) : null}

        {enrichment ? (
          <DistrictFoodSection lang={lang} foods={enrichment.foods} />
        ) : null}

        <DistrictCultureSection
          lang={lang}
          livingCultureSummary={story?.livingCulture[lang]}
          traditions={enrichment?.culturalTraditions ?? []}
        />

        {enrichment ? (
          <DistrictFestivalSection lang={lang} festivals={enrichment.festivals} />
        ) : null}

        {enrichment ? (
          <DistrictHeritageSection
            lang={lang}
            districtSlug={district.slug}
            heritageSites={enrichment.heritageSites}
          />
        ) : null}

        {enrichment ? (
          <DistrictSpecialtiesSection
            lang={lang}
            specialties={enrichment.localSpecialties}
          />
        ) : null}

        {story?.placesToDiscover || story?.districtToday ? (
          <div className="grid gap-4 border-t border-terracotta/40 pt-6 lg:grid-cols-2">
            {story?.placesToDiscover ? (
              <section className="border border-terracotta/40 bg-surface/85 p-4 sm:p-5">
                <h2 className="font-display text-xl text-text">
                  {lang === 'hi' ? 'खोजने योग्य स्थान' : 'Places to Discover'}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {story.placesToDiscover[lang]}
                </p>
              </section>
            ) : null}
            {story?.districtToday ? (
              <section className="border border-terracotta/40 bg-surface/85 p-4 sm:p-5">
                <h2 className="font-display text-xl text-text">
                  {lang === 'hi' ? 'आज का ज़िला' : 'District Today'}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {story.districtToday[lang]}
                </p>
              </section>
            ) : null}
          </div>
        ) : null}
      </div>

      {events.length > 0 && <HistoricalTimeline events={events} lang={lang} />}
      {allSourceIds.length > 0 && <SourcesList sourceIds={allSourceIds} lang={lang} />}
    </div>
  );
}

export default DistrictDetailPage;

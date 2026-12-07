import { ArrowLeft, Compass, ExternalLink, Layers3, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { HeritageFrame } from '@/components/heritage/HeritageFrame';
import { PaintedDivider } from '@/components/heritage/PaintedDivider';
import { CinematicButton } from '@/components/ui/CinematicButton';
import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder';
import { getAssetById } from '@/data/assets';
import { getChapterBySlug } from '@/data/chapters';
import { HERITAGE_3D_EXPERIENCES } from '@/data/content/experiences3d';
import { getDistrictBySlug } from '@/data/districts';
import { getLandmarkById } from '@/data/landmarks';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { Language } from '@/types';

export function HeritageDetailPage() {
  const { landmarkSlug = '' } = useParams<{ landmarkSlug: string }>();
  const { i18n, t } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';
  const secondaryLang: Language = lang === 'hi' ? 'en' : 'hi';

  const landmark = getLandmarkById(landmarkSlug);

  useDocumentTitle(
    landmark
      ? `${landmark.name[lang]} | ${t('brand.name')}`
      : `${lang === 'hi' ? 'धरोहर स्थल नहीं मिला' : 'Heritage Site Not Found'} | ${t('brand.name')}`,
  );

  if (!landmark) {
    return (
      <div className="mx-auto max-w-[var(--container-max)] px-5 pt-32 pb-24 text-center sm:px-8">
        <HeritageFrame className="mx-auto max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">
            {lang === 'hi' ? 'धरोहर अभिलेख' : 'Heritage Archive'}
          </p>
          <h1 className="font-display mt-4 text-[length:var(--text-h1)] text-text">
            {lang === 'hi' ? 'धरोहर स्थल उपलब्ध नहीं है' : 'Heritage Site Not Found'}
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm text-text-muted">
            {lang === 'hi'
              ? `"${landmarkSlug}" के लिए कोई सत्यापित धरोहर अभिलेख नहीं मिला।`
              : `No verified heritage record was found for "${landmarkSlug}".`}
          </p>
          <div className="mt-8">
            <CinematicButton
              to="/atlas"
              variant="secondary"
              className="border-primary/40 text-primary"
            >
              <ArrowLeft className="h-4 w-4" />
              {lang === 'hi' ? 'धरोहर मानचित्र पर लौटें' : 'Back to Heritage Atlas'}
            </CinematicButton>
          </div>
        </HeritageFrame>
      </div>
    );
  }

  const district = getDistrictBySlug(landmark.districtSlug);
  const chapter = getChapterBySlug(landmark.relatedChapterSlug);
  const primaryAsset = landmark.assetIds[0] ? getAssetById(landmark.assetIds[0]) : undefined;
  const future3d = HERITAGE_3D_EXPERIENCES.find((e) => e.landmarkId === landmark.id);

  return (
    <article className="mx-auto max-w-[var(--container-max)] px-5 pt-28 pb-24 sm:px-8 sm:pt-32">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to={`/atlas?district=${landmark.districtSlug}`}
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-primary uppercase hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          {lang === 'hi' ? 'धरोहर मानचित्र पर लौटें' : 'Back to Heritage Atlas'}
        </Link>
        <span className="border border-primary/35 bg-primary/10 px-3 py-1 text-xs font-semibold tracking-[0.16em] text-primary uppercase">
          {landmark.category}
        </span>
      </div>

      <header className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
            {district ? district.name[lang] : landmark.districtSlug}
          </p>
          <h1 className="font-display mt-3 text-[length:var(--text-h1)] leading-tight text-text">
            {landmark.name[lang]}
          </h1>
          <p className="mt-2 font-serif text-lg text-text-muted">{landmark.name[secondaryLang]}</p>
          <p className="mt-5 text-base leading-relaxed text-text-muted">
            {landmark.description[lang]}
          </p>

          <dl className="mt-6 grid gap-3 border border-border bg-surface/85 p-4 text-xs sm:grid-cols-2">
            <div>
              <dt className="font-semibold tracking-[0.14em] text-text-muted uppercase">
                {lang === 'hi' ? 'सत्यापित निर्देशांक' : 'Verified Coordinates'}
              </dt>
              <dd className="mt-1 font-mono text-text">
                {landmark.latitude.toFixed(4)}° N, {landmark.longitude.toFixed(4)}° E
              </dd>
            </div>
            <div>
              <dt className="font-semibold tracking-[0.14em] text-text-muted uppercase">
                {lang === 'hi' ? 'निर्देशांक स्रोत' : 'Coordinate Source'}
              </dt>
              <dd className="mt-1 text-text">{landmark.coordinateSource}</dd>
            </div>
            <div>
              <dt className="font-semibold tracking-[0.14em] text-text-muted uppercase">
                {lang === 'hi' ? 'सत्यापन तिथि' : 'Verification Date'}
              </dt>
              <dd className="mt-1 text-text">{landmark.verificationDate}</dd>
            </div>
            <div>
              <dt className="font-semibold tracking-[0.14em] text-text-muted uppercase">
                {lang === 'hi' ? 'आधिकारिक संदर्भ' : 'Official Reference'}
              </dt>
              <dd className="mt-1">
                <a
                  href={landmark.officialReferenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                >
                  {lang === 'hi' ? 'बाहरी अभिलेख देखें' : 'View Official Record'}
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </dd>
            </div>
          </dl>

          {landmark.boundaryNote && (
            <p className="mt-4 border-l-2 border-amber-700/60 bg-amber-950/5 px-4 py-3 text-xs leading-relaxed text-text-muted">
              <strong className="text-text">
                {lang === 'hi' ? 'भौगोलिक सीमा टिप्पणी: ' : 'Geographic Boundary Note: '}
              </strong>
              {landmark.boundaryNote}
            </p>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <CinematicButton to={`/atlas?district=${landmark.districtSlug}`} variant="primary">
              <Compass className="h-4 w-4" />
              {lang === 'hi' ? 'मानचित्र एटलस में खोलें' : 'Open in Heritage Atlas'}
            </CinematicButton>
            {district && (
              <CinematicButton
                to={`/districts/${district.slug}`}
                variant="secondary"
                className="border-primary/40 text-primary"
              >
                <MapPin className="h-4 w-4" />
                {district.name[lang]}
              </CinematicButton>
            )}
          </div>
        </div>

        <div className="lg:col-span-6">
          <MediaPlaceholder
            title={landmark.name[lang]}
            note={landmark.description[lang]}
            locationLabel={district?.name[lang]}
            asset={primaryAsset}
            aspectRatio="4/3"
            priority
          />
        </div>
      </header>

      <PaintedDivider className="my-12" />

      <div className="grid gap-6 md:grid-cols-2">
        {chapter && (
          <HeritageFrame>
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              {t('chapters.chapterLabel')} {chapter.sequence}
            </p>
            <h2 className="font-display mt-2 text-2xl text-text">{chapter.title[lang]}</h2>
            <p className="mt-2 text-sm text-text-muted">{chapter.description[lang]}</p>
            <div className="mt-5">
              <CinematicButton
                to={`/explore/${chapter.slug}`}
                variant="secondary"
                className="border-primary/40 text-primary"
              >
                {lang === 'hi' ? 'पूरा अध्याय पढ़ें' : 'Read Full Documentary Chapter'}
              </CinematicButton>
            </div>
          </HeritageFrame>
        )}

        {future3d && (
          <HeritageFrame tradition="sujani">
            <div className="flex items-start gap-3">
              <Layers3 className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                  {lang === 'hi' ? 'चरण 6 — 3D विरासत तैयारी' : 'Phase 6 — 3D Heritage Readiness'}
                </p>
                <h2 className="font-display mt-1 text-2xl text-text">{future3d.title[lang]}</h2>
                <p className="mt-2 text-sm text-text-muted">
                  {future3d.reconstructionLimitations[lang]}
                </p>
                <p className="mt-3 text-xs text-text-muted">
                  {future3d.modelFormat} · {future3d.captureTechnology} · {future3d.license}
                </p>
                <div className="mt-4">
                  <Link
                    to={`/heritage/${landmark.id}/3d`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                  >
                    {future3d.publicationStatus === 'available'
                      ? lang === 'hi'
                        ? '3D दर्शक खोलें'
                        : 'Open 3D Viewer'
                      : lang === 'hi'
                        ? '3D तैयारी एवं अनुपलब्धता स्थिति देखें'
                        : 'View 3D Readiness & Status'}
                  </Link>
                </div>
              </div>
            </div>
          </HeritageFrame>
        )}
      </div>
    </article>
  );
}

export default HeritageDetailPage;

import { ArrowLeft, Compass, ExternalLink, Layers3 } from 'lucide-react';
import { lazy, Suspense, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { HeritageFrame } from '@/components/heritage/HeritageFrame';
import { HeritageGateway } from '@/components/heritage/HeritageGateway';
import { MithilaBorder } from '@/components/heritage/MithilaBorder';
import { PaintedDivider } from '@/components/heritage/PaintedDivider';
import { CinematicButton } from '@/components/ui/CinematicButton';
import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder';
import { getAssetById } from '@/data/assets';
import { get3DExperienceById, get3DExperienceByLandmarkId } from '@/data/content/experiences3d';
import { getLandmarkById } from '@/data/landmarks';
import { HeritageModelViewer } from '@/features/heritage3d/components/HeritageModelViewer';
import type { Heritage3DExperience } from '@/features/heritage3d/types';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { Language } from '@/types';

const GaussianSplatViewer = lazy(() =>
  import('@/features/heritage3d/components/GaussianSplatViewer').then((m) => ({
    default: m.GaussianSplatViewer,
  })),
);

export function Heritage3DPage() {
  const { landmarkSlug = '' } = useParams<{ landmarkSlug: string }>();
  const { i18n, t } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';

  const [devFixture, setDevFixture] = useState<Heritage3DExperience | null>(null);
  const [renderMode, setRenderMode] = useState<'photogrammetry' | 'splat'>('photogrammetry');
  const [showNalandaEmbed, setShowNalandaEmbed] = useState(false);

  useEffect(() => {
    if (import.meta.env.DEV && landmarkSlug === 'fixture-synthetic-test') {
      import('@/features/heritage3d/fixtures/syntheticTestFixture').then((mod) => {
        setDevFixture(mod.SYNTHETIC_TEST_FIXTURE_EXPERIENCE);
      });
    }
  }, [landmarkSlug]);

  const isFixtureRoute = import.meta.env.DEV && landmarkSlug === 'fixture-synthetic-test';
  const landmark = isFixtureRoute ? undefined : getLandmarkById(landmarkSlug);
  const baseExperience = isFixtureRoute
    ? devFixture
    : (get3DExperienceByLandmarkId(landmarkSlug) ?? get3DExperienceById(landmarkSlug));

  const splatCounterpart =
    baseExperience?.id === '3d-manokamna-darbhanga-candidate'
      ? get3DExperienceById('3d-manokamna-darbhanga-splat-candidate')
      : undefined;

  const experience = renderMode === 'splat' && splatCounterpart ? splatCounterpart : baseExperience;

  useDocumentTitle(
    experience
      ? `${experience.title[lang]} | ${t('brand.name')}`
      : `${lang === 'hi' ? '3D अनुभव उपलब्ध नहीं' : '3D Experience Unavailable'} | ${t('brand.name')}`,
  );

  if (isFixtureRoute && !experience) {
    return (
      <div className="mx-auto max-w-[var(--container-max)] px-5 pt-32 pb-24 text-center sm:px-8">
        <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
          Loading dev fixture…
        </p>
      </div>
    );
  }

  if (!experience) {
    return (
      <div className="mx-auto max-w-[var(--container-max)] px-5 pt-32 pb-24 text-center sm:px-8">
        <HeritageFrame className="mx-auto max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">
            {lang === 'hi' ? '3D विरासत कक्ष' : '3D Heritage Archive'}
          </p>
          <h1 className="font-display mt-4 text-[length:var(--text-h1)] text-text">
            {lang === 'hi' ? '3D अनुभव उपलब्ध नहीं है' : '3D Experience Not Available'}
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm text-text-muted">
            {lang === 'hi'
              ? `"${landmarkSlug}" के लिए अभी कोई अनुमोदित 3D पुनर्निर्माण पंजीकृत नहीं है।`
              : `No approved 3D reconstruction is currently registered for "${landmarkSlug}".`}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <CinematicButton to="/experiences/3d" variant="primary">
              <Layers3 className="h-4 w-4" />
              {lang === 'hi' ? 'सभी 3D स्थिति देखें' : 'View 3D Registry Status'}
            </CinematicButton>
            <CinematicButton
              to="/atlas"
              variant="secondary"
              className="border-primary/40 text-primary"
            >
              <Compass className="h-4 w-4" />
              {lang === 'hi' ? 'धरोहर मानचित्र' : 'Heritage Atlas'}
            </CinematicButton>
          </div>
        </HeritageFrame>
      </div>
    );
  }

  const posterAsset = experience.previewAssetId
    ? getAssetById(experience.previewAssetId)
    : undefined;
  const districtSlug = experience.districtId.replace(/^district-/, '');
  const isNalandaSlot = experience.id === '3d-nalanda-slot';

  return (
    <article className="mx-auto max-w-[var(--container-max)] px-5 pt-28 pb-24 sm:px-8 sm:pt-32">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to={landmark ? `/heritage/${landmark.id}` : '/experiences/3d'}
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-primary uppercase hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {landmark
              ? lang === 'hi'
                ? `${landmark.name.hi} विवरण पर लौटें`
                : `Back to ${landmark.name.en}`
              : lang === 'hi'
                ? '3D संग्रह पर लौटें'
                : 'Back to 3D Archive'}
          </span>
        </Link>

        <span className="border border-primary/35 bg-primary/10 px-3 py-1 text-xs font-semibold tracking-[0.14em] text-primary uppercase">
          {experience.developmentOnly
            ? lang === 'hi'
              ? 'निजी विकास मोड'
              : 'Private Dev Mode'
            : experience.publicationStatus}
        </span>
      </div>

      <MithilaBorder tradition="madhubani" className="mt-6" />

      <header className="mt-8">
        <h1 className="font-display text-[length:var(--text-h1)] leading-tight text-text">
          {experience.title[lang]}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-text-muted">
          {experience.description[lang]}
        </p>
      </header>

      <section
        aria-label={lang === 'hi' ? 'धरोहर प्रवेश और छायाचित्र' : 'Heritage Gateway & Photography'}
        className="mt-10"
      >
        <HeritageFrame tradition="sujani">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="flex items-center gap-4 lg:col-span-5">
              <HeritageGateway className="hidden h-28 w-24 shrink-0 sm:block" />
              <div className="space-y-2.5">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-primary uppercase">
                  {lang === 'hi'
                    ? 'अध्याय प्रवेश · वास्तविक छायाचित्र'
                    : 'Documentary Prelude · Authentic Record'}
                </p>
                <h2 className="font-display text-2xl text-text">
                  {lang === 'hi' ? 'वास्तविक स्मारक परिचय' : 'Entering the Heritage Space'}
                </h2>
                <p className="text-sm leading-relaxed text-text-muted">
                  {experience.reconstructionLimitations[lang]}
                </p>
              </div>
            </div>
            <div className="lg:col-span-7">
              <MediaPlaceholder
                title={experience.title[lang]}
                note={experience.attribution}
                asset={posterAsset}
                aspectRatio="16/9"
              />
            </div>
          </div>
        </HeritageFrame>
      </section>

      {splatCounterpart && (
        <section
          aria-label={lang === 'hi' ? '3D प्रदर्शन मोड चयन' : '3D Representation Mode Switcher'}
          className="mt-10 border border-border bg-surface/85 p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="max-w-xl">
              <h2 className="font-display text-lg text-text">
                {lang === 'hi' ? 'प्रदर्शन तकनीक चुनें' : 'Select Reconstruction Mode'}
              </h2>
              <p className="mt-1 text-xs text-text-muted">
                {renderMode === 'photogrammetry'
                  ? lang === 'hi'
                    ? 'मोड A (फोटोग्रामेट्री GLB): 529,713 त्रिभुजों का ठोस वास्तुशिल्प मॉडल और हॉटस्पॉट निरीक्षण।'
                    : 'Mode A (Photogrammetry GLB): Solid 529,713-triangle architectural mesh with surface hotspots.'
                  : lang === 'hi'
                    ? 'मोड B (गॉसियन स्प्लैटिंग): 2,145,109 स्प्लैट्स का फोटोरियलिस्टिक परिवेशीय दृश्य।'
                    : 'Mode B (Gaussian Splatting): Photorealistic 2,145,109-splat radiance-field environmental capture.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setRenderMode('photogrammetry')}
                className={`border px-4 py-2 text-xs font-semibold transition-colors ${
                  renderMode === 'photogrammetry'
                    ? 'border-primary bg-primary text-surface'
                    : 'border-border bg-background text-text hover:border-primary'
                }`}
              >
                {lang === 'hi' ? 'मोड A · फोटोग्रामेट्री GLB' : 'Mode A · Photogrammetry (GLB)'}
              </button>
              <button
                type="button"
                onClick={() => setRenderMode('splat')}
                className={`border px-4 py-2 text-xs font-semibold transition-colors ${
                  renderMode === 'splat'
                    ? 'border-primary bg-primary text-surface'
                    : 'border-border bg-background text-text hover:border-primary'
                }`}
              >
                {lang === 'hi'
                  ? 'मोड B · फोटोरियलिस्टिक स्प्लैट'
                  : 'Mode B · Photorealistic Capture (Splat)'}
              </button>
            </div>
          </div>
        </section>
      )}

      <PaintedDivider className="my-10" />

      <section
        aria-label={lang === 'hi' ? 'इंटरैक्टिव 3D पुनर्निर्माण' : 'Interactive 3D Reconstruction'}
      >
        {renderMode === 'splat' && splatCounterpart ? (
          <Suspense
            fallback={
              <HeritageFrame className="p-8 text-center">
                <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                  {lang === 'hi'
                    ? 'गॉसियन स्प्लैट रेंडरर लोड हो रहा है…'
                    : 'Loading Gaussian Splat Renderer…'}
                </p>
              </HeritageFrame>
            }
          >
            <GaussianSplatViewer
              experience={splatCounterpart}
              lang={lang}
              onReturnToPhoto={() => setRenderMode('photogrammetry')}
            />
          </Suspense>
        ) : (
          <HeritageModelViewer experience={experience} lang={lang} />
        )}
      </section>

      {isNalandaSlot && (
        <section
          aria-labelledby="nalanda-external-heading"
          className="mt-10 border border-border bg-surface/85 p-6"
        >
          <h2 id="nalanda-external-heading" className="font-display text-xl text-text">
            {lang === 'hi'
              ? 'बाहरी Sketchfab स्कैन संदर्भ (नालंदा मठ कक्ष)'
              : 'External Sketchfab Scan Reference (Nalanda Monastery Room)'}
          </h2>
          <p className="mt-2 text-sm text-text-muted">
            {lang === 'hi'
              ? 'निर्माता truth-seeker द्वारा Scaniverse से निर्मित CC BY-NC-SA स्कैन (196,166 शीर्ष) Sketchfab पर उपलब्ध है। स्थानीय डाउनलोड हेतु आधिकारिक Sketchfab लॉगिन आवश्यक है।'
              : 'A Scaniverse mobile capture by creator truth-seeker (CC BY-NC-SA, 196,166 vertices) is hosted externally on Sketchfab. Downloading the original file requires logging into Sketchfab directly; authentication is never bypassed.'}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setShowNalandaEmbed((v) => !v)}
              className="border border-primary bg-primary px-4 py-2 text-xs font-semibold text-surface hover:bg-text"
            >
              {showNalandaEmbed
                ? lang === 'hi'
                  ? 'बाहरी एम्बेड बंद करें'
                  : 'Hide External Sketchfab Embed'
                : lang === 'hi'
                  ? 'बाहरी Sketchfab दर्शक लोड करें'
                  : 'Load External Sketchfab Viewer'}
            </button>
            <a
              href="https://sketchfab.com/3d-models/87ca44d0d4f34879b54b4fafe067fe0c"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-primary/40 bg-background px-4 py-2 text-xs font-semibold text-primary hover:bg-primary/10"
            >
              <span>{lang === 'hi' ? 'Sketchfab पृष्ठ खोलें' : 'Open on Sketchfab'}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          {showNalandaEmbed && (
            <div className="mt-5 aspect-video w-full overflow-hidden border border-border">
              <iframe
                title="Nalanda Monastery Room — External Sketchfab Embed (truth-seeker, CC BY-NC-SA)"
                src="https://sketchfab.com/models/87ca44d0d4f34879b54b4fafe067fe0c/embed"
                allow="autoplay; fullscreen; xr-spatial-tracking"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          )}
        </section>
      )}

      <PaintedDivider className="my-12" />

      <section aria-labelledby="provenance-heading">
        <HeritageFrame accent="secondary">
          <h2 id="provenance-heading" className="font-display text-2xl text-text">
            {lang === 'hi' ? 'उत्पत्ति एवं लाइसेंस अभिलेख' : 'Model Provenance & Licensing'}
          </h2>
          <dl className="mt-5 grid gap-4 text-xs sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <dt className="font-semibold text-primary uppercase">
                {lang === 'hi' ? 'संकलन विधि' : 'Capture Method'}
              </dt>
              <dd className="mt-1 text-text">{experience.captureMethod}</dd>
            </div>
            <div>
              <dt className="font-semibold text-primary uppercase">
                {lang === 'hi' ? 'श्रेय एवं निर्माता' : 'Attribution'}
              </dt>
              <dd className="mt-1 text-text">{experience.attribution}</dd>
            </div>
            <div>
              <dt className="font-semibold text-primary uppercase">
                {lang === 'hi' ? 'पुनर्निर्माण पहचानकर्ता' : 'Reconstruction ID'}
              </dt>
              <dd className="mt-1 font-mono text-text">
                {experience.reconstructionIdentifier ?? '—'}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-primary uppercase">
                {lang === 'hi' ? 'प्रारूप एवं आकार' : 'Format & Size'}
              </dt>
              <dd className="mt-1 text-text">
                {experience.modelFormat}
                {experience.fileSize ? ` · ${experience.fileSize}` : ''}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-primary uppercase">
                {lang === 'hi' ? 'लाइसेंस' : 'License'}
              </dt>
              <dd className="mt-1 text-text">{experience.originalLicence}</dd>
            </div>
            <div>
              <dt className="font-semibold text-primary uppercase">
                {lang === 'hi' ? 'SHA-256 सत्यापन' : 'SHA-256 Checksum'}
              </dt>
              <dd className="mt-1 truncate font-mono text-text-muted">
                {experience.checksum ?? '—'}
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-border pt-5">
            <CinematicButton to={`/atlas?district=${districtSlug}`} variant="primary">
              <Compass className="h-4 w-4" />
              {lang === 'hi' ? 'बिहार धरोहर मानचित्र पर लौटें' : 'Return to Heritage Atlas'}
            </CinematicButton>
            <CinematicButton
              to={`/districts/${districtSlug}`}
              variant="secondary"
              className="border-primary/40 text-primary"
            >
              {lang === 'hi' ? 'ज़िला पृष्ठ देखें' : 'View District Profile'}
            </CinematicButton>
          </div>
        </HeritageFrame>
      </section>
    </article>
  );
}

export default Heritage3DPage;

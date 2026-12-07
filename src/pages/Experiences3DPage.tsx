import { ExternalLink, Layers3 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { HeritageFrame } from '@/components/heritage/HeritageFrame';
import { MithilaBorder } from '@/components/heritage/MithilaBorder';
import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder';
import { getAssetById } from '@/data/assets';
import { HERITAGE_3D_EXPERIENCES } from '@/data/content/experiences3d';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { Language } from '@/types';

export function Experiences3DPage() {
  const { i18n, t } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';

  useDocumentTitle(
    `${lang === 'hi' ? '3D विरासत अभिलेख' : '3D Heritage Archive'} | ${t('brand.name')}`,
  );

  return (
    <div className="mx-auto max-w-[var(--container-max)] px-5 pt-28 pb-24 sm:px-8 sm:pt-32">
      <p className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">
        {lang === 'hi' ? 'चरण 6 — 3D विरासत स्थिति' : 'Phase 6 — 3D Heritage Registry'}
      </p>
      <h1 className="font-display mt-3 text-[length:var(--text-h1)] text-text">
        {lang === 'hi' ? '3D स्मारक पुनर्निर्माण स्थिति' : '3D Monument Reconstruction Status'}
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-text-muted">
        {lang === 'hi'
          ? 'आपन बिहार केवल सत्यापित और कानूनी रूप से अनुमोदित (CC0 / CC BY) फोटोग्रामेट्री मॉडलों को ही स्थानीय रूप से होस्ट करता है। गैर-व्यावसायिक या अनुमति-प्रतीक्षित मॉडल पारदर्शी रूप से अपने मूल बाहरी स्रोतों से जुड़े हैं।'
          : 'Aapan Bihar only hosts local 3D photogrammetry models that have verified provenance and open reuse rights (CC0 / CC BY). Non-commercial or permission-gated reconstructions remain transparently linked to their external archives.'}
      </p>

      <MithilaBorder tradition="madhubani" className="my-8" />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {HERITAGE_3D_EXPERIENCES.map((exp) => {
          const poster = exp.previewAssetId ? getAssetById(exp.previewAssetId) : undefined;
          const targetSlug = exp.landmarkId.startsWith('lm-') ? exp.landmarkId : exp.id;
          return (
            <HeritageFrame key={exp.id} className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-primary uppercase">
                    <Layers3 className="h-3.5 w-3.5" aria-hidden="true" />
                    {exp.publicationStatus}
                  </span>
                  <span className="text-[11px] font-medium text-text-muted">{exp.license}</span>
                </div>

                <h2 className="font-display mt-3 text-xl text-text">{exp.title[lang]}</h2>

                <div className="mt-4">
                  <MediaPlaceholder title={exp.title[lang]} asset={poster} aspectRatio="16/9" />
                </div>

                <p className="mt-4 text-xs leading-relaxed text-text-muted">
                  {exp.reconstructionLimitations[lang]}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <Link
                  to={`/heritage/${targetSlug}/3d`}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  {lang === 'hi' ? 'स्थिति विवरण देखें' : 'View Status & Fallback'}
                </Link>
                {exp.modelSource.startsWith('http') && (
                  <a
                    href={exp.modelSource}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-text-muted hover:text-primary"
                  >
                    <span>{lang === 'hi' ? 'मूल स्रोत' : 'Original Source'}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </HeritageFrame>
          );
        })}
      </div>
    </div>
  );
}

export default Experiences3DPage;

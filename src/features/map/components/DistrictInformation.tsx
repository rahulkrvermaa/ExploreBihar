import { ArrowRight, ExternalLink, MapPin, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { HeritageFrame } from '@/components/heritage/HeritageFrame';
import { PaintedDivider } from '@/components/heritage/PaintedDivider';
import { HeritageMedia } from '@/components/media/HeritageMedia';
import { getAssetById } from '@/data/assets';
import { getChapterBySlug } from '@/data/chapters';
import { getDistrictBySlug } from '@/data/districts';
import type { VerifiedLandmark } from '@/data/landmarks';
import type { Language } from '@/types';

interface DistrictInformationProps {
  districtSlug: string | null;
  landmark: VerifiedLandmark | null;
  onClose: () => void;
}

export function DistrictInformation({ districtSlug, landmark, onClose }: DistrictInformationProps) {
  const { i18n, t } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';

  if (landmark) {
    const lmAsset = landmark.assetIds[0] ? getAssetById(landmark.assetIds[0]) : undefined;
    const district = getDistrictBySlug(landmark.districtSlug);

    return (
      <aside aria-live="polite" aria-label={landmark.name[lang]}>
        <HeritageFrame accent="secondary">
          <div className="flex items-start justify-between gap-3 border-b border-terracotta/35 pb-3">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.18em] text-primary uppercase">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{landmark.category}</span>
              </p>
              <h2 className="font-display mt-1 text-2xl text-text">{landmark.name[lang]}</h2>
              {district ? (
                <p className="text-xs font-medium text-text-muted">
                  {district.name.en} • {district.name.hi}
                </p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t('nav.closeMenu')}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-terracotta/50 bg-background text-text hover:border-primary hover:text-primary"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4">
            <HeritageMedia
              asset={lmAsset}
              fallbackTitle={landmark.name[lang]}
              locationLabel={district ? `${district.name.en}, Bihar` : 'Bihar'}
              aspectRatio="16/9"
            />
          </div>

          <p className="mt-4 text-sm leading-relaxed text-text-muted">
            {landmark.description[lang]}
          </p>

          <dl className="mt-4 space-y-2 border-t border-terracotta/30 pt-3 text-xs text-text-muted">
            <div>
              <dt className="font-semibold text-primary uppercase">Coordinates (WGS84)</dt>
              <dd className="font-mono">
                {landmark.latitude.toFixed(4)}° N, {landmark.longitude.toFixed(4)}° E (
                {landmark.coordinateSource})
              </dd>
            </div>
            {landmark.boundaryNote ? <dd className="italic">{landmark.boundaryNote}</dd> : null}
          </dl>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-terracotta/30 pt-4">
            <a
              href={landmark.officialReferenceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-primary underline underline-offset-4"
            >
              <span>{t('credits.sourceLabel')}</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>

            <Link
              to={`/heritage/${landmark.id}`}
              className="inline-flex items-center gap-1.5 border border-primary/50 bg-background px-3.5 py-2 text-xs font-semibold text-primary transition-colors hover:border-primary hover:bg-primary/10"
            >
              <span>{lang === 'hi' ? 'धरोहर विवरण' : 'Site Details'}</span>
            </Link>

            <Link
              to={`/districts/${landmark.districtSlug}`}
              className="inline-flex items-center gap-1.5 border border-primary bg-primary px-4 py-2 text-xs font-semibold text-surface transition-colors hover:bg-text"
            >
              <span>{lang === 'hi' ? 'ज़िला देखें' : 'Explore District'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </HeritageFrame>
      </aside>
    );
  }

  const district = districtSlug ? getDistrictBySlug(districtSlug) : undefined;
  if (!district) {
    return (
      <aside aria-live="polite">
        <HeritageFrame accent="indigo">
          <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            {lang === 'hi' ? 'मानचित्र निर्देश' : 'Atlas Guide'}
          </p>
          <h2 className="font-display mt-2 text-2xl text-text">
            {lang === 'hi' ? 'किसी ज़िले या स्थल का चयन करें' : 'Select a District or Landmark'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-text-muted">
            {lang === 'hi'
              ? 'सत्यापित छायाचित्र, संबंधित अध्याय और आधिकारिक स्रोत देखने के लिए मानचित्र पर किसी भी ज़िले या चिह्न पर क्लिक करें।'
              : 'Click or tap any of the 38 districts or verified landmark markers on the map to inspect its verified records, photographs, and chapters.'}
          </p>
        </HeritageFrame>
      </aside>
    );
  }

  const primaryAsset = district.mediaAssetIds[0]
    ? getAssetById(district.mediaAssetIds[0])
    : undefined;

  return (
    <aside aria-live="polite" aria-label={district.name[lang]}>
      <HeritageFrame accent="primary">
        <div className="flex items-start justify-between gap-3 border-b border-terracotta/35 pb-3">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-primary uppercase">
              {lang === 'hi' ? 'चयनित ज़िला' : 'Selected District'}
            </p>
            <h2 className="font-display mt-1 text-3xl text-text">{district.name[lang]}</h2>
            <p className="font-display text-lg font-medium text-primary">
              {lang === 'hi' ? district.name.en : district.name.hi}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('nav.closeMenu')}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-terracotta/50 bg-background text-text hover:border-primary hover:text-primary"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4">
          <HeritageMedia
            asset={primaryAsset}
            fallbackTitle={`${district.name[lang]} — ${t('districts.mediaAssets')}`}
            locationLabel={`${district.name.en}, Bihar`}
            aspectRatio="16/9"
          />
        </div>

        <PaintedDivider className="my-4" />

        <p className="text-sm leading-relaxed text-text-muted">
          {district.description ? district.description[lang] : t('districts.unpublishedNotice')}
        </p>

        {district.relatedChapterSlugs.length > 0 ? (
          <div className="mt-4">
            <h3 className="text-xs font-semibold tracking-wider text-primary uppercase">
              {t('districts.relatedChapters')}
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {district.relatedChapterSlugs.map((slug) => {
                const ch = getChapterBySlug(slug);
                return (
                  <Link
                    key={slug}
                    to={`/explore#${slug}`}
                    className="border border-terracotta/45 bg-background px-2.5 py-1 text-xs font-medium text-text hover:border-primary hover:text-primary"
                  >
                    {ch ? `${ch.sequence} — ${ch.title[lang]}` : slug}
                  </Link>
                );
              })}
            </div>
          </div>
        ) : null}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-terracotta/30 pt-4">
          {district.sources[0] ? (
            <a
              href={district.sources[0].url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-text-muted underline underline-offset-4 hover:text-primary"
            >
              <span>{t('districts.sources')}</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          ) : null}

          <Link
            to={`/districts/${district.slug}`}
            className="inline-flex items-center gap-1.5 border border-primary bg-primary px-4 py-2 text-xs font-semibold text-surface transition-colors hover:bg-text"
          >
            <span>{lang === 'hi' ? 'ज़िला पृष्ठ खोलें' : 'Explore District'}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </HeritageFrame>
    </aside>
  );
}

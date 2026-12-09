import { Compass, Landmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PaintedDivider } from '@/components/heritage/PaintedDivider';
import { ResponsivePicture } from '@/components/media/ResponsivePicture';
import { getAssetById } from '@/data/assets';
import type { Language } from '@/types';
import type { DistrictHeritageEntry, HeritageCategory } from '@/types/content';

interface DistrictHeritageSectionProps {
  lang: Language;
  districtSlug: string;
  heritageSites: DistrictHeritageEntry[];
}

const HERITAGE_CATEGORY_LABELS: Record<HeritageCategory, { en: string; hi: string }> = {
  monument: { en: 'Historical Monument', hi: 'ऐतिहासिक स्मारक' },
  temple: { en: 'Ancient Temple', hi: 'प्राचीन मंदिर' },
  'mosque-shrine': { en: 'Mosque & Sufi Shrine', hi: 'मस्जिद एवं सूफ़ी दरगाह' },
  buddhist: { en: 'Buddhist Heritage', hi: 'बौद्ध धरोहर' },
  jain: { en: 'Jain Heritage', hi: 'जैन धरोहर' },
  sikh: { en: 'Sikh Heritage', hi: 'सिख धरोहर' },
  fort: { en: 'Historic Fort', hi: 'ऐतिहासिक किला' },
  archaeological: { en: 'Archaeological Site', hi: 'पुरातत्व स्थल' },
  museum: { en: 'Museum', hi: 'संग्रहालय' },
  personality: { en: 'Historical Personality', hi: 'ऐतिहासिक विभूति' },
  'freedom-movement': { en: 'Freedom Movement Site', hi: 'स्वाधीनता संग्राम स्थल' },
  architecture: { en: 'Traditional Architecture', hi: 'पारंपरिक स्थापत्य' },
};

export function DistrictHeritageSection({
  lang,
  districtSlug,
  heritageSites,
}: DistrictHeritageSectionProps) {
  if (heritageSites.length === 0) return null;

  return (
    <section
      id="heritage"
      aria-labelledby="district-heritage-heading"
      className="scroll-mt-[8.5rem] border-t border-terracotta/40 pt-6"
    >
      <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
        <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{lang === 'hi' ? 'विरासत अभिलेखागार' : 'Monument & Spiritual Archive'}</span>
      </p>
      <h2
        id="district-heritage-heading"
        className="font-display mt-0.5 text-xl text-text sm:text-2xl"
      >
        {lang === 'hi' ? 'ऐतिहासिक एवं आध्यात्मिक धरोहर' : 'Historical & Spiritual Heritage'}
      </h2>
      <p lang="hi" className="text-xs font-medium text-primary">
        ऐतिहासिक एवं आध्यात्मिक धरोहर
      </p>

      <PaintedDivider className="my-3.5 max-w-xs" />

      <div className={`grid gap-4 ${heritageSites.length > 1 ? 'md:grid-cols-2' : 'grid-cols-1'}`}>
        {heritageSites.map((site) => {
          const asset = site.assetId ? getAssetById(site.assetId) : undefined;
          const cat = HERITAGE_CATEGORY_LABELS[site.category];
          const isSingleWithImage = heritageSites.length === 1 && Boolean(asset?.localPath);

          return (
            <article
              key={site.id}
              className={`border border-terracotta/45 bg-surface/90 p-4 sm:p-5 ${
                isSingleWithImage ? 'grid items-center gap-5 lg:grid-cols-12' : 'flex flex-col justify-between'
              }`}
            >
              {asset && asset.localPath ? (
                <div
                  className={`overflow-hidden border border-terracotta/40 ${
                    isSingleWithImage ? 'lg:col-span-4' : 'mb-3'
                  }`}
                >
                  <div className="aspect-[16/9] w-full overflow-hidden">
                    <ResponsivePicture
                      asset={asset}
                      lang={lang}
                      sizes="(max-width: 768px) 100vw, 45vw"
                    />
                  </div>
                </div>
              ) : null}

              <div className={isSingleWithImage ? 'lg:col-span-8' : ''}>
                <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="border border-primary/40 bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary uppercase">
                    {cat[lang]}
                  </span>
                  {site.period ? (
                    <span className="border border-terracotta/35 bg-background px-2.5 py-0.5 text-[11px] font-medium text-text-muted">
                      {site.period[lang]}
                    </span>
                  ) : null}
                </div>

                <h3 className="font-display mt-2.5 text-xl font-semibold text-text">
                  {site.name[lang]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {site.description[lang]}
                </p>
                {site.culturalSignificance ? (
                  <p className="mt-2 text-xs leading-relaxed text-text">
                    <strong className="font-semibold text-primary">
                      {lang === 'hi' ? 'सांस्कृतिक महत्व: ' : 'Significance: '}
                    </strong>
                    {site.culturalSignificance[lang]}
                  </p>
                ) : null}

                <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-terracotta/25 pt-2.5 text-xs">
                  <span className="text-text-muted">
                    {lang === 'hi' ? 'स्थान: ' : 'Location: '}
                    <strong className="text-text">{site.location[lang]}</strong>
                  </span>

                  {site.coordinates ? (
                    <Link
                      to={`/atlas?district=${districtSlug}`}
                      className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                    >
                      <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {lang === 'hi' ? 'मानचित्र पर देखें' : 'View on Atlas'} ({site.coordinates.lat.toFixed(2)},{' '}
                        {site.coordinates.lng.toFixed(2)})
                      </span>
                    </Link>
                  ) : null}

                  {site.landmarkId ? (
                    <Link
                      to={`/heritage/${site.landmarkId}`}
                      className="font-semibold text-secondary hover:underline"
                    >
                      {lang === 'hi' ? 'पूर्ण धरोहर लेख →' : 'Full Heritage Record →'}
                    </Link>
                  ) : null}
                </div>
              </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

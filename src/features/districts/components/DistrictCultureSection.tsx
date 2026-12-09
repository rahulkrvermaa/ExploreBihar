import { Palette } from 'lucide-react';
import { PaintedDivider } from '@/components/heritage/PaintedDivider';
import { ResponsivePicture } from '@/components/media/ResponsivePicture';
import { getAssetById } from '@/data/assets';
import type { Language } from '@/types';
import type { CultureCategory, DistrictCultureEntry } from '@/types/content';

interface DistrictCultureSectionProps {
  lang: Language;
  livingCultureSummary?: string;
  traditions: DistrictCultureEntry[];
}

const CULTURE_CATEGORY_LABELS: Record<CultureCategory, { en: string; hi: string }> = {
  language: { en: 'Language & Dialect', hi: 'भाषा एवं बोली' },
  'folk-music': { en: 'Folk Music', hi: 'लोक संगीत' },
  'folk-dance': { en: 'Folk Dance', hi: 'लोक नृत्य' },
  'traditional-art': { en: 'Traditional Art', hi: 'पारंपरिक कला' },
  handicraft: { en: 'Handicraft', hi: 'हस्तशिल्प' },
  customs: { en: 'Community Customs', hi: 'सामुदायिक परंपरा' },
  occupation: { en: 'Traditional Occupation', hi: 'पारंपरिक व्यवसाय' },
  institution: { en: 'Cultural Institution', hi: 'सांस्कृतिक संस्थान' },
  'oral-history': { en: 'Oral History', hi: 'मौखिक इतिहास' },
};

export function DistrictCultureSection({
  lang,
  livingCultureSummary,
  traditions,
}: DistrictCultureSectionProps) {
  if (!livingCultureSummary && traditions.length === 0) return null;

  return (
    <section
      id="culture"
      aria-labelledby="district-culture-heading"
      className="scroll-mt-[8.5rem] border-t border-terracotta/40 pt-6"
    >
      <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
        <Palette className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{lang === 'hi' ? 'सांस्कृतिक पहचान' : 'Cultural Identity'}</span>
      </p>
      <h2 id="district-culture-heading" className="font-display mt-0.5 text-xl text-text sm:text-2xl">
        {lang === 'hi' ? 'लोक संस्कृति एवं परंपराएँ' : 'Living Culture & Traditions'}
      </h2>
      <p lang="hi" className="text-xs font-medium text-primary">
        लोक संस्कृति एवं परंपराएँ
      </p>

      <PaintedDivider className="my-3.5 max-w-xs" />

      {livingCultureSummary ? (
        <p className="border-l-2 border-secondary bg-surface/75 px-3.5 py-2.5 text-sm leading-relaxed text-text-muted">
          {livingCultureSummary}
        </p>
      ) : null}

      {traditions.length > 0 ? (
        <div className={`mt-4 grid gap-4 ${traditions.length > 1 ? 'md:grid-cols-2' : 'grid-cols-1'}`}>
          {traditions.map((item) => {
            const asset = item.assetId ? getAssetById(item.assetId) : undefined;
            const cat = CULTURE_CATEGORY_LABELS[item.category];
            const isSingleWithImage = traditions.length === 1 && Boolean(asset?.localPath);

            return (
              <article
                key={item.id}
                className={`border border-terracotta/40 bg-surface/85 p-4 sm:p-5 ${
                  isSingleWithImage ? 'grid items-center gap-5 lg:grid-cols-12' : 'flex flex-col justify-between'
                }`}
              >
                {asset && asset.localPath ? (
                  <div
                    className={`overflow-hidden border border-terracotta/45 ${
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

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="border border-secondary/45 bg-secondary/10 px-2 py-0.5 text-[11px] font-semibold text-secondary uppercase">
                      {cat[lang]}
                    </span>
                    <span className="text-[11px] font-medium text-text-muted">
                      {item.associationScope === 'district-specific'
                        ? lang === 'hi'
                          ? 'ज़िला-विशिष्ट'
                          : 'District Tradition'
                        : lang === 'hi'
                          ? 'क्षेत्रीय परंपरा'
                          : 'Regional Tradition'}
                    </span>
                  </div>

                  <h3 className="font-display mt-2 text-lg font-semibold text-text">
                    {item.name[lang]}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                    {item.description[lang]}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      ) : null}
    </section>
  );
}

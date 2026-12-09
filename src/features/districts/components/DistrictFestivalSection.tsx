import { Calendar, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PaintedDivider } from '@/components/heritage/PaintedDivider';
import { ResponsivePicture } from '@/components/media/ResponsivePicture';
import { getAssetById } from '@/data/assets';
import type { Language } from '@/types';
import type { DistrictFestivalEntry } from '@/types/content';

interface DistrictFestivalSectionProps {
  lang: Language;
  festivals: DistrictFestivalEntry[];
}

export function DistrictFestivalSection({ lang, festivals }: DistrictFestivalSectionProps) {
  const sorted = useMemo(
    () => [...festivals].sort((a, b) => a.seasonSortOrder - b.seasonSortOrder),
    [festivals],
  );
  const [selectedId, setSelectedId] = useState<string>(sorted[0]?.id ?? '');

  if (sorted.length === 0) return null;

  const active = sorted.find((f) => f.id === selectedId) ?? sorted[0]!;
  const asset = active.assetId ? getAssetById(active.assetId) : undefined;

  return (
    <section
      id="festivals"
      aria-labelledby="district-festivals-heading"
      className="scroll-mt-[8.5rem] border-t border-terracotta/40 pt-6"
    >
      <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{lang === 'hi' ? 'उत्सव एवं मेला पंचांग' : 'Seasonal Calendar'}</span>
      </p>
      <h2
        id="district-festivals-heading"
        className="font-display mt-0.5 text-xl text-text sm:text-2xl"
      >
        {lang === 'hi' ? 'पर्व एवं स्थानीय मेले' : 'Festivals & Local Fairs'}
      </h2>
      <p lang="hi" className="text-xs font-medium text-primary">
        पर्व एवं स्थानीय मेले
      </p>

      <PaintedDivider className="my-3.5 max-w-xs" />

      {/* Interactive Seasonal Timeline Selector */}
      <div
        role="tablist"
        aria-label={lang === 'hi' ? 'पर्व समयरेखा' : 'Festival seasonal timeline'}
        className="flex flex-wrap gap-2"
      >
        {sorted.map((fest) => {
          const isCurrent = fest.id === active.id;
          return (
            <button
              key={fest.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => setSelectedId(fest.id)}
              className={`border px-3.5 py-2 text-left transition-colors ${
                isCurrent
                  ? 'border-primary bg-primary text-surface'
                  : 'border-terracotta/45 bg-surface text-text hover:border-primary'
              }`}
            >
              <span className="block text-[10px] font-semibold tracking-wider uppercase opacity-85">
                {fest.seasonOrMonth[lang]}
              </span>
              <span className="font-display text-sm font-semibold">{fest.name[lang]}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Festival Spotlight */}
      <article className="mt-5 grid items-center gap-6 border border-terracotta/50 bg-surface p-5 sm:grid-cols-12 sm:p-6">
        {asset && asset.localPath ? (
          <div className="overflow-hidden border border-terracotta/45 sm:col-span-5">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <ResponsivePicture
                asset={asset}
                lang={lang}
                sizes="(max-width: 640px) 100vw, 35vw"
              />
            </div>
          </div>
        ) : null}

        <div className={asset && asset.localPath ? 'sm:col-span-7' : 'sm:col-span-12'}>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 border border-accent/60 bg-accent/15 px-2.5 py-0.5 text-[11px] font-semibold text-text">
              <Sparkles className="h-3 w-3 text-primary" aria-hidden="true" />
              {active.seasonOrMonth[lang]}
            </span>
            <span className="border border-primary/35 bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary uppercase">
              {active.associationScope === 'district-specific'
                ? lang === 'hi'
                  ? 'स्थानीय विशिष्ट पर्व/मेला'
                  : 'Locally Distinctive'
                : lang === 'hi'
                  ? 'बिहार में व्यापक पर्व'
                  : 'Celebrated Across Bihar'}
            </span>
          </div>

          <h3 className="font-display mt-3 text-xl font-semibold text-text sm:text-2xl">
            {active.name[lang]}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-text-muted">
            {active.description[lang]}
          </p>

          <dl className="mt-4 grid gap-3 border-t border-terracotta/25 pt-3 text-xs sm:grid-cols-2">
            <div>
              <dt className="font-semibold tracking-wider text-primary uppercase">
                {lang === 'hi' ? 'प्रमुख अनुष्ठान' : 'Main Rituals'}
              </dt>
              <dd className="mt-1 text-text-muted">{active.rituals[lang]}</dd>
            </div>
            <div>
              <dt className="font-semibold tracking-wider text-primary uppercase">
                {lang === 'hi' ? 'पर्व-विशेष व्यंजन' : 'Associated Foods'}
              </dt>
              <dd className="mt-1 text-text-muted">{active.associatedFoods[lang]}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="font-semibold tracking-wider text-primary uppercase">
                {lang === 'hi' ? 'प्रमुख आयोजन स्थल' : 'Celebration Locations'}
              </dt>
              <dd className="mt-1 text-text-muted">{active.locations[lang]}</dd>
            </div>
          </dl>
        </div>
      </article>
    </section>
  );
}

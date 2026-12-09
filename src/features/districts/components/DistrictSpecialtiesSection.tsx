import { Award, BadgeCheck } from 'lucide-react';
import { PaintedDivider } from '@/components/heritage/PaintedDivider';
import type { Language } from '@/types';
import type { DistrictSpecialtyEntry, SpecialtyCategory } from '@/types/content';

interface DistrictSpecialtiesSectionProps {
  lang: Language;
  specialties: DistrictSpecialtyEntry[];
}

const SPECIALTY_CATEGORY_LABELS: Record<SpecialtyCategory, { en: string; hi: string }> = {
  'gi-registered': { en: 'GI-Registered Product', hi: 'GI-पंजीकृत उत्पाद' },
  odop: { en: 'ODOP Designated', hi: 'ODOP चयनित उत्पाद' },
  handloom: { en: 'Handloom & Weaving', hi: 'हथकरघा एवं बुनाई' },
  handicraft: { en: 'Handicraft', hi: 'हस्तशिल्प' },
  agriculture: { en: 'Agricultural Specialty', hi: 'कृषि विशिष्टता' },
  industry: { en: 'Traditional Industry', hi: 'पारंपरिक उद्योग' },
};

export function DistrictSpecialtiesSection({
  lang,
  specialties,
}: DistrictSpecialtiesSectionProps) {
  if (specialties.length === 0) return null;

  return (
    <section
      id="specialties"
      aria-labelledby="district-specialties-heading"
      className="scroll-mt-[8.5rem] border-t border-terracotta/40 pt-6"
    >
      <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
        <Award className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{lang === 'hi' ? 'शिल्प, कृषि एवं उद्योग' : 'Craft, Produce & GI Registry'}</span>
      </p>
      <h2
        id="district-specialties-heading"
        className="font-display mt-0.5 text-xl text-text sm:text-2xl"
      >
        {lang === 'hi' ? 'जिले की विशेष पहचान' : 'Local Products & Specialties'}
      </h2>
      <p lang="hi" className="text-xs font-medium text-primary">
        जिले की विशेष पहचान
      </p>

      <PaintedDivider className="my-3.5 max-w-xs" />

      <div className={`grid gap-4 ${specialties.length > 1 ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
        {specialties.map((item) => {
          const cat = SPECIALTY_CATEGORY_LABELS[item.category];
          return (
            <article
              key={item.id}
              className="flex flex-col justify-between border border-terracotta/45 bg-surface/90 p-4"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="border border-terracotta/45 bg-background px-2.5 py-0.5 text-[11px] font-semibold text-text-muted uppercase">
                    {cat[lang]}
                  </span>
                  {item.isGiRegistered ? (
                    <span className="inline-flex items-center gap-1 border border-secondary bg-secondary/15 px-2.5 py-0.5 text-[11px] font-semibold text-secondary">
                      <BadgeCheck className="h-3 w-3" aria-hidden="true" />
                      {lang === 'hi' ? 'आधिकारिक GI टैग' : 'Official GI Registered'}
                    </span>
                  ) : null}
                  {item.isOdop ? (
                    <span className="border border-primary/50 bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                      {lang === 'hi' ? 'ODOP उत्पाद' : 'ODOP'}
                    </span>
                  ) : null}
                </div>

                <h3 className="font-display mt-3 text-xl font-semibold text-text">
                  {item.name[lang]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {item.description[lang]}
                </p>
              </div>

              {item.giOrOdopNote ? (
                <p className="mt-4 border-t border-terracotta/25 pt-2.5 text-xs font-medium text-primary">
                  {item.giOrOdopNote[lang]}
                </p>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}

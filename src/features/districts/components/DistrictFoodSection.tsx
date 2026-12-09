import { Utensils } from 'lucide-react';
import { PaintedDivider } from '@/components/heritage/PaintedDivider';
import type { Language } from '@/types';
import type { DistrictFoodEntry, FoodAssociationScope, FoodCategory } from '@/types/content';

interface DistrictFoodSectionProps {
  lang: Language;
  foods: DistrictFoodEntry[];
}

const SCOPE_LABELS: Record<FoodAssociationScope, { en: string; hi: string; cls: string }> = {
  'district-specific': {
    en: 'District-Specific Specialty',
    hi: 'ज़िला-विशिष्ट व्यंजन',
    cls: 'border-primary/45 bg-primary/12 text-primary',
  },
  'regional-cuisine': {
    en: 'Regional Cuisine',
    hi: 'क्षेत्रीय व्यंजन',
    cls: 'border-secondary/45 bg-secondary/12 text-secondary',
  },
  'statewide-cuisine': {
    en: 'Statewide Cuisine',
    hi: 'संपूर्ण बिहार का व्यंजन',
    cls: 'border-terracotta/55 bg-background text-text-muted',
  },
};

const CATEGORY_LABELS: Record<FoodCategory, { en: string; hi: string }> = {
  dish: { en: 'Traditional Dish', hi: 'पारंपरिक व्यंजन' },
  sweet: { en: 'Traditional Sweet', hi: 'पारंपरिक मिठाई' },
  'street-food': { en: 'Street Food', hi: 'स्थानीय चाट/नाश्ता' },
  beverage: { en: 'Traditional Beverage', hi: 'पारंपरिक पेय' },
  produce: { en: 'Seasonal Produce', hi: 'मौसमी उपज' },
  'festival-food': { en: 'Festival Food', hi: 'पर्व-विशेष व्यंजन' },
  'gi-tagged': { en: 'GI-Tagged Food', hi: 'GI-टैग प्राप्त' },
};

export function DistrictFoodSection({ lang, foods }: DistrictFoodSectionProps) {
  if (foods.length === 0) return null;

  return (
    <section
      id="food"
      aria-labelledby="district-food-heading"
      className="scroll-mt-[8.5rem] border-t border-terracotta/40 pt-6"
    >
      <div>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
          <Utensils className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{lang === 'hi' ? 'स्वाद एवं पाक-कला' : 'Culinary Heritage'}</span>
        </p>
        <h2 id="district-food-heading" className="font-display mt-0.5 text-xl text-text sm:text-2xl">
          {lang === 'hi' ? 'प्रसिद्ध व्यंजन एवं स्थानीय स्वाद' : 'Famous Food & Local Cuisine'}
        </h2>
        <p lang="hi" className="text-xs font-medium text-primary">
          प्रसिद्ध व्यंजन एवं स्थानीय स्वाद
        </p>
      </div>

      <PaintedDivider className="my-3.5 max-w-xs" />

      <div className={`grid gap-4 ${foods.length > 1 ? 'md:grid-cols-2' : 'grid-cols-1'}`}>
        {foods.map((food) => {
          const scope = SCOPE_LABELS[food.associationScope];
          const category = CATEGORY_LABELS[food.category];
          const isSingle = foods.length === 1;

          return (
            <article
              key={food.id}
              className={`border border-terracotta/45 bg-surface/90 p-4 sm:p-5 ${
                isSingle ? 'grid items-center gap-6 lg:grid-cols-12' : 'flex flex-col justify-between'
              }`}
            >
              <div className={isSingle ? 'lg:col-span-7' : ''}>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`border px-2.5 py-0.5 text-[11px] font-semibold uppercase ${scope.cls}`}
                  >
                    {scope[lang]}
                  </span>
                  <span className="border border-terracotta/35 bg-background px-2.5 py-0.5 text-[11px] font-medium text-text-muted">
                    {category[lang]}
                  </span>
                </div>

                <h3 className="font-display mt-3 text-xl font-semibold text-text sm:text-2xl">
                  {food.name[lang]}
                </h3>
                <p className="text-sm font-medium text-primary">
                  {food.name[lang === 'hi' ? 'en' : 'hi']}
                </p>

                <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
                  {food.shortDescription[lang]}
                </p>

                {food.culturalSignificance ? (
                  <p className="mt-2.5 border-l-2 border-primary/60 pl-3 text-xs leading-relaxed text-text">
                    {food.culturalSignificance[lang]}
                  </p>
                ) : null}
              </div>

              <dl
                className={`grid gap-3 text-xs ${
                  isSingle
                    ? 'border-t border-terracotta/25 pt-3 sm:grid-cols-2 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6'
                    : 'mt-4 border-t border-terracotta/25 pt-3 sm:grid-cols-2'
                }`}
              >
                <div>
                  <dt className="font-semibold tracking-wider text-primary uppercase">
                    {lang === 'hi' ? 'मुख्य सामग्री' : 'Key Ingredients'}
                  </dt>
                  <dd className="mt-1 text-text-muted">
                    {food.ingredients.map((i) => i[lang]).join(', ')}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold tracking-wider text-primary uppercase">
                    {lang === 'hi' ? 'प्रमुख स्थान' : 'Associated Locality'}
                  </dt>
                  <dd className="mt-1 text-text-muted">{food.locality[lang]}</dd>
                </div>
              </dl>
            </article>
          );
        })}
      </div>
    </section>
  );
}

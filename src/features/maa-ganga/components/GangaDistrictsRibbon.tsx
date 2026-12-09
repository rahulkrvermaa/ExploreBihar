import { Link } from 'react-router-dom';
import { MithilaBorder } from '@/components/heritage/MithilaBorder';
import type { Language } from '@/types';
import { GANGA_DISTRICTS, type GangaMilestone } from '../data/gangaStory';

interface GangaDistrictsRibbonProps {
  lang: Language;
  activeMilestone: GangaMilestone;
  selectedDistrictSlug: string | null;
  onSelectDistrict: (slug: string, milestoneId: GangaMilestone['id']) => void;
}

export function GangaDistrictsRibbon({
  lang,
  activeMilestone,
  selectedDistrictSlug,
  onSelectDistrict,
}: GangaDistrictsRibbonProps) {
  const activeSet = new Set(activeMilestone.districtSlugs);

  return (
    <div className="border-t-2 border-b-2 border-terracotta/60 bg-surface py-12 text-text sm:py-16">
      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8">
        <MithilaBorder variant="forest" tradition="sujani" className="mb-8" />

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              {lang === 'hi'
                ? 'गंगा तट के १२ ज़िले (पश्चिम से पूर्व)'
                : '12 Riverbank Districts · West to East'}
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-text sm:text-3xl">
              {lang === 'hi'
                ? 'बक्सर से कटिहार तक माँ गंगा के तटवर्ती क्षेत्र'
                : 'Districts Shaped by the Ganga Across Bihar'}
            </h3>
          </div>
          <Link
            to="/districts"
            className="text-xs font-semibold tracking-wider text-primary underline-offset-4 hover:underline"
          >
            {lang === 'hi' ? 'सभी ३८ ज़िले देखें →' : 'View All 38 Districts →'}
          </Link>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {GANGA_DISTRICTS.map((dist, idx) => {
            const isHighlighted =
              selectedDistrictSlug === dist.slug || activeSet.has(dist.slug);
            return (
              <div
                key={dist.slug}
                className={`group flex flex-col justify-between border p-3.5 transition-all ${
                  isHighlighted
                    ? 'border-primary bg-background shadow-[0_6px_18px_rgba(138,44,38,0.12)]'
                    : 'border-terracotta/40 bg-background/55 hover:border-primary/70 hover:bg-background'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectDistrict(dist.slug, dist.milestoneId)}
                  className="text-left focus:outline-none"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-lg font-semibold text-text">
                      {idx + 1}. {dist.name[lang]}
                    </span>
                    <span
                      className={`px-2 py-0.5 text-[11px] font-semibold ${
                        dist.bank === 'north'
                          ? 'bg-indigo/15 text-indigo'
                          : dist.bank === 'south'
                            ? 'bg-primary/12 text-primary'
                            : 'bg-secondary/15 text-secondary'
                      }`}
                    >
                      {dist.bankLabel[lang]}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-snug text-text-muted">
                    {dist.highlight[lang]}
                  </p>
                </button>
                <div className="mt-3 flex justify-end border-t border-terracotta/25 pt-2">
                  <Link
                    to={`/districts/${dist.slug}`}
                    className="text-[11px] font-semibold text-primary hover:underline"
                  >
                    {lang === 'hi' ? 'ज़िला पृष्ठ →' : 'District Profile →'}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

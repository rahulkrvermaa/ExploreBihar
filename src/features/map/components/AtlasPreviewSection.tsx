import { ArrowRight, Compass } from 'lucide-react';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { HeritageFrame } from '@/components/heritage/HeritageFrame';
import { MithilaBorder } from '@/components/heritage/MithilaBorder';
import { PaintedDivider } from '@/components/heritage/PaintedDivider';
import { CinematicButton } from '@/components/ui/CinematicButton';
import { BIHAR_OUTLINE_PATHS, BIHAR_OUTLINE_VIEWBOX } from '@/data/biharOutlineSvg';
import { getDistrictBySlug } from '@/data/districts';
import type { Language } from '@/types';

const SHORT_EN_LABELS: Record<string, string> = {
  'west-champaran': 'W. Champaran',
  'east-champaran': 'E. Champaran',
};

function getPolygonCentroid(d: string): { x: number; y: number } {
  const matches = d.matchAll(/(\d+(?:\.\d+)?),(\d+(?:\.\d+)?)/g);
  let sx = 0;
  let sy = 0;
  let count = 0;
  for (const m of matches) {
    sx += Number.parseFloat(m[1]);
    sy += Number.parseFloat(m[2]);
    count += 1;
  }
  if (count === 0) return { x: 300, y: 210 };
  return { x: sx / count, y: sy / count };
}

export function AtlasPreviewSection() {
  const { i18n } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';

  const districtShapes = useMemo(
    () =>
      BIHAR_OUTLINE_PATHS.map((item) => {
        const district = getDistrictBySlug(item.slug);
        const center = getPolygonCentroid(item.d);
        const label =
          lang === 'en' && SHORT_EN_LABELS[item.slug]
            ? SHORT_EN_LABELS[item.slug]
            : (district?.name[lang] ?? item.slug);
        return { ...item, center, label };
      }),
    [lang],
  );

  return (
    <section
      aria-labelledby="atlas-preview-heading"
      className="overflow-x-clip border-b-2 border-terracotta bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8">
        <MithilaBorder variant="indigo" tradition="madhubani" className="mb-10" />

        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <HeritageFrame accent="indigo">
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'hi' ? 'विरासत मानचित्रावली' : 'Interactive Heritage Atlas'}</span>
              </p>

              <h2
                id="atlas-preview-heading"
                className="font-display mt-3 text-[length:var(--text-h2)] text-text"
              >
                {lang === 'hi' ? 'एक बिहार, 38 ज़िले' : 'One Bihar. Thirty-eight districts.'}
              </h2>

              <p className="font-display mt-1 text-xl font-medium text-primary">
                {lang === 'hi'
                  ? 'One Bihar. Thirty-eight districts. Countless stories.'
                  : 'एक बिहार, 38 जिले • अनगिनत कहानियाँ'}
              </p>

              <PaintedDivider className="my-4" />

              <p className="text-sm leading-relaxed text-text-muted sm:text-base">
                {lang === 'hi'
                  ? 'गंगा के मैदानों से लेकर दक्षिण की पहाड़ियों तक, बिहार के सभी 38 ज़िलों, ऐतिहासिक स्थलों और स्थानीय संस्कृति का संवादात्मक मानचित्र।'
                  : 'Explore all 38 districts, their historic landmarks, river plains, and living cultural traditions across Bihar.'}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <CinematicButton
                  to="/atlas"
                  variant="primary"
                  icon={<ArrowRight className="h-4 w-4" />}
                >
                  {lang === 'hi' ? 'विरासत मानचित्र खोलें' : 'Explore the Heritage Atlas'}
                </CinematicButton>
              </div>
            </HeritageFrame>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <HeritageFrame accent="primary" className="p-4 sm:p-6">
              <Link
                to="/atlas"
                aria-label={
                  lang === 'hi' ? 'बिहार विरासत मानचित्र खोलें' : 'Open Bihar Heritage Atlas'
                }
                className="group block focus-visible:outline-2 focus-visible:outline-primary"
              >
                <svg
                  viewBox={BIHAR_OUTLINE_VIEWBOX}
                  className="h-auto w-full"
                  role="img"
                  aria-label={
                    lang === 'hi'
                      ? 'बिहार के सभी 38 ज़िलों का मानचित्र'
                      : 'Map of all 38 districts of Bihar'
                  }
                >
                  {districtShapes.map((item) => (
                    <path
                      key={item.slug}
                      d={item.d}
                      fill="#F5EBD8"
                      stroke="#8A2C26"
                      strokeWidth="1.1"
                      className="transition-colors duration-200 group-hover:fill-[#EEDCC0]"
                    />
                  ))}
                  {districtShapes.map((item) => (
                    <g key={`lbl-${item.slug}`} className="pointer-events-none select-none">
                      <circle cx={item.center.x} cy={item.center.y - 4.5} r="1.4" fill="#8A2C26" />
                      <text
                        x={item.center.x}
                        y={item.center.y + 2}
                        textAnchor="middle"
                        fontSize="6.1"
                        fontWeight="600"
                        fill="#2B1E16"
                        stroke="#F5EBD8"
                        strokeWidth="1.8"
                        paintOrder="stroke"
                        strokeLinejoin="round"
                      >
                        {item.label}
                      </text>
                    </g>
                  ))}
                </svg>
              </Link>
              <p className="mt-3 border-t border-terracotta/30 pt-2.5 text-xs text-text-muted">
                {lang === 'hi'
                  ? 'सभी 38 ज़िलों और प्रमुख स्थलों को देखने के लिए मानचित्र पर क्लिक करें'
                  : 'Click anywhere on the map to explore all 38 districts in the Heritage Atlas'}
              </p>
            </HeritageFrame>
          </div>
        </div>
      </div>
    </section>
  );
}

import { ArrowRight, Compass } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { HeritageFrame } from '@/components/heritage/HeritageFrame';
import { MithilaBorder } from '@/components/heritage/MithilaBorder';
import { PaintedDivider } from '@/components/heritage/PaintedDivider';
import { CinematicButton } from '@/components/ui/CinematicButton';
import { BIHAR_OUTLINE_PATHS, BIHAR_OUTLINE_VIEWBOX } from '@/data/biharOutlineSvg';
import type { Language } from '@/types';

export function AtlasPreviewSection() {
  const { i18n } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';

  return (
    <section
      aria-labelledby="atlas-preview-heading"
      className="border-b-2 border-terracotta bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8">
        <MithilaBorder variant="indigo" tradition="madhubani" className="mb-10" />

        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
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
                  ? 'सत्यापित WGS84 भौगोलिक सीमाओं, वास्तविक स्थलाकृति और ऐतिहासिक स्थलों के साथ बिहार के सभी 38 ज़िलों का संवादात्मक मानचित्र।'
                  : 'Explore all 38 districts through verified WGS84 administrative boundaries, documented landmarks, and real elevation terrain.'}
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

          <div className="lg:col-span-7">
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
                      ? 'बिहार के 38 ज़िलों की सत्यापित भौगोलिक रूपरेखा'
                      : 'Verified geographic outline of all 38 districts of Bihar'
                  }
                >
                  {BIHAR_OUTLINE_PATHS.map((item) => (
                    <path
                      key={item.slug}
                      d={item.d}
                      fill="#F5EBD8"
                      stroke="#8A2C26"
                      strokeWidth="1.2"
                      className="transition-colors duration-200 group-hover:fill-[#EEDCC0]"
                    />
                  ))}
                </svg>
              </Link>
              <p className="mt-3 border-t border-terracotta/30 pt-2.5 text-xs text-text-muted">
                {lang === 'hi'
                  ? 'सत्यापित भौगोलिक सीमा डेटा: DataMeet Census 2011 (CC BY 2.5 India) • मानचित्र पर क्लिक करें'
                  : 'Derived from verified DataMeet Census 2011 boundaries (CC BY 2.5 India) • Click to open interactive atlas'}
              </p>
            </HeritageFrame>
          </div>
        </div>
      </div>
    </section>
  );
}

import { ArrowRight, Waves } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { HeritageFrame } from '@/components/heritage/HeritageFrame';
import { MithilaBorder } from '@/components/heritage/MithilaBorder';
import { PaintedDivider } from '@/components/heritage/PaintedDivider';
import { CinematicButton } from '@/components/ui/CinematicButton';
import { BIHAR_STATE_PATH, GANGA_RIVER_PATH, MAP_VIEWBOX } from '../data/gangaGeo';
import { MAA_GANGA_META } from '../data/gangaStory';
import type { Language } from '@/types';

export function MaaGangaPreviewSection() {
  const { i18n } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';

  return (
    <section
      aria-labelledby="maa-ganga-preview-heading"
      className="overflow-x-clip border-b-2 border-terracotta bg-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8">
        <MithilaBorder variant="forest" tradition="madhubani" className="mb-10" />

        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Interactive River Map Teaser */}
          <div className="min-w-0 lg:col-span-6">
            <div className="heritage-double-frame bg-[#0d2b34] p-4 shadow-[0_18px_40px_rgba(12,29,34,0.28)] sm:p-6">
              <svg
                viewBox={MAP_VIEWBOX}
                role="img"
                aria-label={
                  lang === 'hi'
                    ? 'बिहार में माँ गंगा के प्रवाह का मानचित्र'
                    : 'Map of Maa Ganga flowing through Bihar'
                }
                className="h-auto w-full"
              >
                <path
                  d={BIHAR_STATE_PATH}
                  fill="#22352c"
                  stroke="rgba(209, 154, 42, 0.45)"
                  strokeWidth="2"
                />
                <path
                  d={GANGA_RIVER_PATH}
                  fill="none"
                  stroke="#1d7485"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeOpacity="0.45"
                />
                <path
                  d={GANGA_RIVER_PATH}
                  fill="none"
                  stroke="#e8b84b"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
              <div className="mt-3 flex items-center justify-between border-t border-accent/25 pt-3 text-xs text-[#d9cab3]">
                <span>{lang === 'hi' ? 'चौसा (बक्सर) → कटिहार' : 'Chausa (Buxar) → Katihar'}</span>
                <span className="font-semibold text-[#ffcf6e]">
                  {lang === 'hi' ? '१२ तटवर्ती ज़िले' : '12 Riverbank Districts'}
                </span>
              </div>
            </div>
          </div>

          {/* Editorial Invitation */}
          <div className="min-w-0 lg:col-span-6">
            <HeritageFrame accent="primary" className="bg-background">
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                <Waves className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{MAA_GANGA_META.eyebrow[lang]}</span>
              </p>

              <p
                lang="hi"
                className="mt-3 text-xl font-semibold text-primary sm:text-2xl"
                style={{ fontFamily: 'var(--font-display-hi)' }}
              >
                {MAA_GANGA_META.hindiSubtitle}
              </p>

              <h2
                id="maa-ganga-preview-heading"
                className="font-display mt-1 text-[length:var(--text-h2)] text-text"
              >
                {MAA_GANGA_META.title[lang]}
              </h2>

              <PaintedDivider className="my-4" />

              <p className="text-sm leading-relaxed text-text-muted sm:text-base">
                {MAA_GANGA_META.introBody[lang]}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <CinematicButton
                  to="/maa-ganga"
                  variant="primary"
                  icon={<ArrowRight className="h-4 w-4" />}
                >
                  {lang === 'hi' ? 'माँ गंगा यात्रा आरंभ करें' : 'Experience Maa Ganga Journey'}
                </CinematicButton>
              </div>
            </HeritageFrame>
          </div>
        </div>
      </div>
    </section>
  );
}

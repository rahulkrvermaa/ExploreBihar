import { HeartHandshake, ShieldCheck } from 'lucide-react';
import { HeritageFrame } from '@/components/heritage/HeritageFrame';
import { PaintedDivider } from '@/components/heritage/PaintedDivider';
import { ResponsivePicture } from '@/components/media/ResponsivePicture';
import { getAssetById } from '@/data/assets';
import type { Language } from '@/types';
import { CHHATH_FINALE } from '../data/gangaStory';

interface GangaChhathFinaleProps {
  lang: Language;
  staticMode: boolean;
}

export function GangaChhathFinale({ lang, staticMode }: GangaChhathFinaleProps) {
  const chhathAsset = getAssetById(CHHATH_FINALE.assetId);

  return (
    <div className="bg-background py-14 text-text sm:py-20">
      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8">
        <HeritageFrame accent="primary" className="w-full max-w-full overflow-hidden bg-surface">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Respectful Chhath Puja visual + verified photography */}
            <div className="relative min-w-0 lg:col-span-6">
              {chhathAsset && chhathAsset.localPath ? (
                <div className="w-full max-w-full overflow-hidden border border-terracotta/60 bg-background">
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <ResponsivePicture
                      asset={chhathAsset}
                      lang={lang}
                      sizes="(max-width: 1024px) 100vw, 48vw"
                    />
                  </div>
                  <div className="border-t border-terracotta/30 bg-background/85 px-3.5 py-2 text-xs font-medium text-text-muted">
                    {chhathAsset.title[lang]}
                  </div>
                </div>
              ) : null}

              {/* Respectful SVG Arghya & floating diyas foreground motif */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border border-terracotta/45 bg-[#0e2a33] px-4 py-3 text-[#f6ede0]">
                <svg
                  viewBox="0 0 220 48"
                  className="h-10 w-44 shrink-0"
                  aria-hidden="true"
                >
                  {/* Setting sun halo */}
                  <circle cx="34" cy="24" r="14" fill="#d97724" opacity="0.35" />
                  <circle cx="34" cy="24" r="8" fill="#ffcf6e" opacity="0.92" />
                  {/* Ripples on water */}
                  <line x1="12" y1="36" x2="208" y2="36" stroke="#268796" strokeWidth="1.5" />
                  <line x1="28" y1="42" x2="188" y2="42" stroke="#e8b84b" strokeWidth="1" opacity="0.7" />
                  {/* Three floating earthen diyas */}
                  {[90, 134, 176].map((x, idx) => (
                    <g key={x} transform={`translate(${x}, 31)`}>
                      <path d="M-7,2 Q0,8 7,2 Z" fill="#b66a43" />
                      <path
                        d="M0,-7 Q3,-2 0,2 Q-3,-2 0,-7 Z"
                        fill="#ffdf8a"
                        className={staticMode ? '' : 'ganga-diya-flame'}
                        style={staticMode ? undefined : { animationDelay: `${idx * 0.5}s` }}
                      />
                    </g>
                  ))}
                </svg>
                <p className="text-xs font-semibold tracking-wider text-[#ffdf8a] uppercase">
                  {lang === 'hi' ? 'संध्या अर्घ्य · पावन आस्था' : 'Sandhya Arghya · Sacred Gratitude'}
                </p>
              </div>
            </div>

            {/* Narrative & Conservation Pledge */}
            <div className="min-w-0 lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                {CHHATH_FINALE.eyebrow[lang]}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-text sm:text-3xl">
                {CHHATH_FINALE.title[lang]}
              </h3>

              <PaintedDivider className="my-4" />

              <blockquote className="border-l-2 border-primary bg-background/75 px-4 py-3">
                <p
                  lang="hi"
                  className="text-base font-semibold text-primary sm:text-lg"
                  style={{ fontFamily: 'var(--font-display-hi)' }}
                >
                  “गंगा सिर्फ एक नदी नहीं, बिहार की आत्मा है।”
                </p>
                <p className="mt-1 font-display text-sm font-medium italic text-text sm:text-base">
                  “Not just a river, but a living connection between our past, present and future.”
                </p>
              </blockquote>

              <p className="mt-4 text-sm leading-relaxed text-text-muted sm:text-base">
                {CHHATH_FINALE.body[lang]}
              </p>

              <div className="mt-6 border border-secondary/45 bg-secondary/10 p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-secondary"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-display text-lg font-semibold text-text">
                      {CHHATH_FINALE.pledgeTitle[lang]}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-text-muted sm:text-sm">
                      {CHHATH_FINALE.pledgeBody[lang]}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-secondary">
                  <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {lang === 'hi'
                      ? 'प्लास्टिक-मुक्त घाट · गांगेय डॉल्फ़िन संरक्षण'
                      : 'Plastic-Free Ghats · Gangetic Dolphin Conservation'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </HeritageFrame>
      </div>
    </div>
  );
}

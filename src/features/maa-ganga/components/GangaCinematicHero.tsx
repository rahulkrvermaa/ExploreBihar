import { ArrowDown, Play, Volume2, VolumeX } from 'lucide-react';
import { HeritageFrame } from '@/components/heritage/HeritageFrame';
import { MithilaBorder } from '@/components/heritage/MithilaBorder';
import { PaintedDivider } from '@/components/heritage/PaintedDivider';
import type { Language } from '@/types';
import { MAA_GANGA_META } from '../data/gangaStory';

interface GangaCinematicHeroProps {
  lang: Language;
  staticMode: boolean;
  audioMuted: boolean;
  onToggleAudio: () => void;
  onBeginJourney: () => void;
}

export function GangaCinematicHero({
  lang,
  staticMode,
  audioMuted,
  onToggleAudio,
  onBeginJourney,
}: GangaCinematicHeroProps) {
  const journeyStats = [
    { value: '445 km', label: lang === 'hi' ? 'बिहार में प्रवाह' : 'Course in Bihar' },
    { value: '12', label: lang === 'hi' ? 'तटवर्ती ज़िले' : 'Riverbank Districts' },
    { value: '06', label: lang === 'hi' ? 'प्रमुख पड़ाव' : 'Sacred Stops' },
    { value: '04', label: lang === 'hi' ? 'सूर्य-काल अवस्थाएँ' : 'Phases of Light' },
  ];

  return (
    <div className="relative overflow-hidden border-b-2 border-terracotta bg-background pt-24 pb-12 text-text sm:pt-32 sm:pb-16">
      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8">
        <MithilaBorder variant="indigo" tradition="madhubani" className="mb-8" />

        {/* Top Eyebrow & Audio Control */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">
            {MAA_GANGA_META.eyebrow[lang]}
          </p>

          <button
            type="button"
            onClick={onToggleAudio}
            aria-pressed={!audioMuted}
            className="inline-flex min-h-10 items-center gap-2 border border-terracotta bg-surface px-3.5 py-1.5 text-xs font-semibold text-text transition-colors hover:border-primary hover:text-primary"
          >
            {audioMuted ? (
              <VolumeX className="h-4 w-4 text-primary" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4 text-secondary" aria-hidden="true" />
            )}
            <span>
              {audioMuted
                ? lang === 'hi'
                  ? 'नदी ध्वनि सुनें'
                  : 'River Ambience (Muted)'
                : lang === 'hi'
                  ? 'नदी ध्वनि बंद करें'
                  : 'River Ambience (On)'}
            </span>
          </button>
        </div>

        {/* Matched Aapan Bihar 2-Column Editorial + Layered River Landscape */}
        <div className="mt-6 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-6">
            <p
              lang="hi"
              className="text-2xl font-semibold tracking-wide text-primary sm:text-3xl"
              style={{ fontFamily: 'var(--font-display-hi)' }}
            >
              {MAA_GANGA_META.hindiSubtitle}
            </p>

            <h1
              id="maa-ganga-heading"
              className="mt-2 font-display text-[length:var(--text-h1)] font-semibold text-text"
            >
              {MAA_GANGA_META.title[lang]}
            </h1>

            <PaintedDivider className="my-4 max-w-md" />

            <p className="text-sm leading-relaxed text-text-muted sm:text-base">
              {MAA_GANGA_META.introBody[lang]}
            </p>

            {/* 4 Key River Metrics */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {journeyStats.map((stat) => (
                <div
                  key={stat.label}
                  className="border border-terracotta/50 bg-surface px-3 py-2.5 shadow-[0_2px_0_0_rgba(182,106,67,0.18)]"
                >
                  <p className="font-display text-xl font-semibold text-primary sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-text-muted">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBeginJourney}
                className="inline-flex min-h-11 items-center gap-2.5 border border-primary bg-primary px-6 py-3 text-sm font-semibold tracking-wide text-surface transition-colors hover:bg-maroon"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>
                  {lang === 'hi' ? 'गंगा यात्रा आरंभ करें' : 'Begin River Journey'}
                </span>
              </button>

              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase">
                <ArrowDown
                  className={`h-4 w-4 ${staticMode ? '' : 'animate-bounce'}`}
                  aria-hidden="true"
                />
                <span>{MAA_GANGA_META.scrollCue[lang]}</span>
              </span>
            </div>
          </div>

          {/* Layered River Landscape Framed in Aapan Bihar's Heritage Double Frame */}
          <div className="min-w-0 lg:col-span-6">
            <HeritageFrame accent="primary" className="w-full max-w-full overflow-hidden bg-surface p-2 sm:p-3">
              <div className="relative w-full overflow-hidden border border-terracotta/60 bg-[#0d2b34]">
                <svg
                  viewBox="0 0 720 420"
                  role="img"
                  aria-label={
                    lang === 'hi'
                      ? 'प्रातःकालीन गंगा तट, मंदिर शिखर, नौका और उगते सूर्य का दृश्य'
                      : 'Morning Ganga riverfront with temple ghat, wooden boats, birds, and golden reflections'
                  }
                  className="block h-auto w-full max-w-full"
                >
                  <defs>
                    <linearGradient id="heroscene-sky" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#2a1c28" />
                      <stop offset="48%" stopColor="#7a3b34" />
                      <stop offset="100%" stopColor="#d9893d" />
                    </linearGradient>
                    <linearGradient id="heroscene-water" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#14515e" />
                      <stop offset="100%" stopColor="#09242c" />
                    </linearGradient>
                    <radialGradient id="heroscene-sun" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#ffdf8a" stopOpacity="0.95" />
                      <stop offset="60%" stopColor="#e07a38" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#e07a38" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Dawn sky */}
                  <rect x="0" y="0" width="720" height="238" fill="url(#heroscene-sky)" />

                  {/* Rising sun & glow */}
                  <circle cx="480" cy="176" r="78" fill="url(#heroscene-sun)" />
                  <circle cx="480" cy="176" r="24" fill="#ffdf8a" opacity="0.92" />

                  {/* Distant alluvial bank */}
                  <path
                    d="M0,214 Q190,192 380,210 T720,206 L720,242 L0,242 Z"
                    fill="#1f2e29"
                    opacity="0.78"
                  />

                  {/* Temple Ghat Silhouette */}
                  <g fill="#1c1614" opacity="0.94">
                    <rect x="28" y="216" width="132" height="26" />
                    <path d="M52,216 L52,172 L70,132 L88,172 L88,216 Z" />
                    <line x1="70" y1="132" x2="70" y2="120" stroke="#ffcf6e" strokeWidth="1.5" />
                    <path d="M102,216 L102,188 L116,162 L130,188 L130,216 Z" />
                    <path d="M160,222 L226,222 L242,238 L160,238 Z" />
                  </g>

                  {/* Subtle Flying Birds */}
                  <g
                    className={staticMode ? '' : 'ganga-bird-glide'}
                    stroke="#f5ebd8"
                    strokeWidth="1.5"
                    fill="none"
                    strokeLinecap="round"
                    opacity="0.82"
                  >
                    <path d="M290,94 Q297,87 304,94 Q311,87 318,94" />
                    <path d="M330,108 Q336,102 342,108 Q348,102 354,108" />
                    <path d="M366,86 Q371,81 376,86 Q381,81 386,86" opacity="0.65" />
                  </g>

                  {/* River Water Surface */}
                  <rect x="0" y="236" width="720" height="184" fill="url(#heroscene-water)" />

                  {/* Golden Sunlight Reflections */}
                  <g stroke="#ffdf8a" strokeLinecap="round" opacity="0.6">
                    <line x1="444" y1="256" x2="516" y2="256" strokeWidth="2" />
                    <line x1="426" y1="278" x2="534" y2="278" strokeWidth="2.4" />
                    <line x1="412" y1="304" x2="548" y2="304" strokeWidth="2.6" />
                    <line x1="436" y1="334" x2="524" y2="334" strokeWidth="1.8" />
                  </g>

                  {/* Slowly Moving Boats */}
                  <g
                    transform="translate(210, 294)"
                    className={staticMode ? '' : 'ganga-boat-float'}
                  >
                    <path d="M0,12 Q32,24 66,12 L54,20 L12,20 Z" fill="#1b1410" />
                    <path d="M30,12 L30,-8 L48,6 Z" fill="#f5ebd8" opacity="0.82" />
                  </g>
                  <g
                    transform="translate(555, 278)"
                    className={staticMode ? '' : 'ganga-boat-float'}
                    style={{ animationDelay: '1.8s' }}
                  >
                    <path d="M0,10 Q24,19 48,10 L39,16 L9,16 Z" fill="#1b1410" opacity="0.82" />
                  </g>

                  {/* Subtle Morning Mist Band */}
                  <rect
                    x="0"
                    y="220"
                    width="720"
                    height="28"
                    fill="#f5ebd8"
                    opacity="0.12"
                    className={staticMode ? '' : 'ganga-mist-drift'}
                  />
                </svg>

                <div className="flex items-center justify-between border-t border-accent/30 bg-[#0b1f26] px-3.5 py-2 text-xs text-[#d9cab3]">
                  <span>
                    {lang === 'hi'
                      ? 'प्रभात वेला · चौसा प्रवेश से कटिहार संगम तक'
                      : 'Dawn · From Chausa Entry to Katihar Confluence'}
                  </span>
                  <span className="font-semibold text-[#ffcf6e]">
                    {lang === 'hi' ? 'माँ गंगा' : 'Maa Ganga'}
                  </span>
                </div>
              </div>
            </HeritageFrame>
          </div>
        </div>
      </div>
    </div>
  );
}

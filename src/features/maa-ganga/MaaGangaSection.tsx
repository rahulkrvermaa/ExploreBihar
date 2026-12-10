import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Maximize2,
  Minimize2,
  Pause,
  PauseCircle,
  Play,
  PlayCircle,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { audioEngine } from '@/features/audio/audioEngine';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { Language } from '@/types';
import { useGangaScroll } from './animations/useGangaScroll';
import { GangaAtmosphere } from './components/GangaAtmosphere';
import { GangaChhathFinale } from './components/GangaChhathFinale';
import { GangaCinematicHero } from './components/GangaCinematicHero';
import { GangaDistrictsRibbon } from './components/GangaDistrictsRibbon';
import { GangaMilestoneStory } from './components/GangaMilestoneStory';
import { GangaRiverMap } from './components/GangaRiverMap';
import { MILESTONE_COORDS } from './data/gangaGeo';
import { GANGA_MILESTONES, type GangaMilestone } from './data/gangaStory';
import './styles/maa-ganga.css';

function detectLowPowerDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const cores = navigator.hardwareConcurrency;
  return typeof cores === 'number' && cores > 0 && cores <= 2;
}

interface MaaGangaSectionProps {
  headingLevel?: 'h1' | 'h2';
}

export function MaaGangaSection({ headingLevel = 'h2' }: MaaGangaSectionProps) {
  const { i18n } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';
  const prefersReducedMotion = useReducedMotion();

  const [userStaticMode, setUserStaticMode] = useState<boolean>(() => detectLowPowerDevice());
  const staticMode = prefersReducedMotion || userStaticMode;

  const [audioMuted, setAudioMuted] = useState<boolean>(() => audioEngine.getState().muted);
  const [selectedDistrictSlug, setSelectedDistrictSlug] = useState<string | null>(null);
  const [cameraFollow, setCameraFollow] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [manualProgress, setManualProgress] = useState<number | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return audioEngine.subscribe(() => {
      setAudioMuted(audioEngine.getState().muted);
    });
  }, []);

  const { progress: scrollProgress, activeMilestoneIndex, setManualMilestoneIndex } =
    useGangaScroll({
      sectionRef,
      trackRef,
      introRef,
      staticMode,
    });

  const effectiveProgress = manualProgress ?? scrollProgress;

  // Guided Play / Pause auto-progression across the 445 km journey
  useEffect(() => {
    if (!isPlaying || staticMode) return;
    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      setManualProgress((prev) => {
        const current = prev ?? scrollProgress;
        const next = current + dt * 0.045;
        if (next >= 1) {
          setIsPlaying(false);
          setManualMilestoneIndex(GANGA_MILESTONES.length - 1);
          return 1;
        }
        // Sync active milestone
        let bestIdx = 0;
        let bestDist = Infinity;
        GANGA_MILESTONES.forEach((m, idx) => {
          const target = MILESTONE_COORDS[m.id]?.progress ?? idx / 5;
          const dist = Math.abs(next - target);
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = idx;
          }
        });
        setManualMilestoneIndex(bestIdx);
        return next;
      });
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying, staticMode, scrollProgress, setManualMilestoneIndex]);

  // Clear manual progress override when user scrolls naturally (desktop wheel or mobile touch)
  useEffect(() => {
    if (manualProgress === null || isPlaying) return;
    const clearManual = () => setManualProgress(null);
    window.addEventListener('wheel', clearManual, { passive: true, once: true });
    window.addEventListener('touchmove', clearManual, { passive: true, once: true });
    return () => {
      window.removeEventListener('wheel', clearManual);
      window.removeEventListener('touchmove', clearManual);
    };
  }, [manualProgress, isPlaying]);

  const activeMilestone = useMemo(
    () => GANGA_MILESTONES[activeMilestoneIndex] ?? GANGA_MILESTONES[0]!,
    [activeMilestoneIndex],
  );

  const handleToggleRiverAudio = useCallback(async () => {
    const state = audioEngine.getState();
    if (state.muted) {
      await audioEngine.activate('amb-river-swale');
    } else {
      audioEngine.mute();
    }
  }, []);

  const handleJumpToMilestone = useCallback(
    (index: number) => {
      setIsPlaying(false);
      const clamped = Math.max(0, Math.min(GANGA_MILESTONES.length - 1, index));
      const target = GANGA_MILESTONES[clamped];
      setManualMilestoneIndex(clamped);
      if (target) {
        setManualProgress(MILESTONE_COORDS[target.id]?.progress ?? 0.5);
      }
      setSelectedDistrictSlug(null);

      // On mobile (< 1024px), scroll the selected milestone card into view below the sticky map
      if (typeof window !== 'undefined' && window.innerWidth < 1024) {
        const card = document.querySelector<HTMLElement>(
          `[data-mobile-milestone-idx="${clamped}"]`,
        );
        if (card && typeof card.scrollIntoView === 'function') {
          card.scrollIntoView({
            behavior: staticMode ? 'auto' : 'smooth',
            block: 'center',
          });
        }
      }
    },
    [setManualMilestoneIndex, staticMode],
  );

  const handleSelectMilestoneById = useCallback(
    (milestoneId: GangaMilestone['id']) => {
      const idx = GANGA_MILESTONES.findIndex((m) => m.id === milestoneId);
      if (idx !== -1) handleJumpToMilestone(idx);
    },
    [handleJumpToMilestone],
  );

  const handleSelectDistrict = useCallback(
    (slug: string, milestoneId?: GangaMilestone['id']) => {
      setSelectedDistrictSlug(slug);
      if (milestoneId) handleSelectMilestoneById(milestoneId);
    },
    [handleSelectMilestoneById],
  );

  const handleBeginJourney = useCallback(() => {
    if (typeof trackRef.current?.scrollIntoView === 'function') {
      trackRef.current.scrollIntoView({
        behavior: staticMode ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }, [staticMode]);

  const handleRestartJourney = useCallback(() => {
    setIsPlaying(false);
    setManualMilestoneIndex(0);
    setManualProgress(0.08);
    setSelectedDistrictSlug(null);
    if (typeof trackRef.current?.scrollIntoView === 'function') {
      trackRef.current.scrollIntoView({
        behavior: staticMode ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }, [setManualMilestoneIndex, staticMode]);

  const riverKm = Math.round(effectiveProgress * 445);

  return (
    <section
      id="maa-ganga"
      ref={sectionRef}
      aria-labelledby="maa-ganga-heading"
      data-time={activeMilestone.timeOfDay}
      data-static-mode={staticMode ? 'true' : 'false'}
      data-heading-level={headingLevel}
      className="maa-ganga-section"
    >
      {/* 1. Cinematic Full-Viewport Hero */}
      <div ref={introRef}>
        <GangaCinematicHero
          lang={lang}
          staticMode={staticMode}
          audioMuted={audioMuted}
          onToggleAudio={handleToggleRiverAudio}
          onBeginJourney={handleBeginJourney}
        />
      </div>

      {/* 2. Scroll-Driven Continuous River Stage */}
      <div className="relative overflow-x-clip py-6 sm:py-10">
        <GangaAtmosphere
          timeOfDay={activeMilestone.timeOfDay}
          progress={effectiveProgress}
          staticMode={staticMode}
        />

        <div
          ref={trackRef}
          className={`relative z-10 mx-auto max-w-[var(--container-max)] px-4 sm:px-8 ${
            staticMode ? 'pb-8' : 'pb-8 lg:min-h-[260vh] lg:pb-0'
          }`}
        >
          <div
            className={`${
              staticMode ? '' : 'lg:sticky lg:top-[calc(var(--nav-height)+0.75rem)]'
            } space-y-4 py-3`}
          >
            {/* Interactive Journey Control Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border border-accent/40 bg-[#0b1c22]/90 px-4 py-2.5 text-xs text-[#f6ede0] backdrop-blur-sm">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (staticMode) return;
                    setIsPlaying((p) => !p);
                  }}
                  disabled={staticMode}
                  aria-pressed={isPlaying}
                  className="inline-flex min-h-9 items-center gap-1.5 border border-[#ffcf6e]/70 bg-[#8a2c26] px-3 py-1 font-semibold text-[#f6ede0] transition-colors hover:bg-[#6e1f1b] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lang === 'hi' ? 'रोकें' : 'Pause'}</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lang === 'hi' ? 'यात्रा चलाएँ' : 'Play Journey'}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleRestartJourney}
                  className="inline-flex min-h-9 items-center gap-1.5 border border-accent/40 bg-[#10242a] px-3 py-1 font-medium text-[#d9cab3] transition-colors hover:border-accent hover:text-[#f6ede0]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'hi' ? 'पुनः आरंभ' : 'Restart'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCameraFollow((v) => !v)}
                  aria-pressed={cameraFollow}
                  disabled={staticMode}
                  className="inline-flex min-h-9 items-center gap-1.5 border border-accent/40 bg-[#10242a] px-3 py-1 font-medium text-[#d9cab3] transition-colors hover:border-accent hover:text-[#f6ede0] disabled:opacity-50"
                >
                  {cameraFollow ? (
                    <Minimize2 className="h-3.5 w-3.5 text-[#ffcf6e]" aria-hidden="true" />
                  ) : (
                    <Maximize2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  )}
                  <span>
                    {cameraFollow
                      ? lang === 'hi'
                        ? 'संपूर्ण बिहार'
                        : 'Full Bihar'
                      : lang === 'hi'
                        ? 'ज़ूम कैमरा'
                        : 'Camera Zoom'}
                  </span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-semibold text-[#ffdf8a]">
                  {lang === 'hi'
                    ? `${riverKm} / 445 किमी · ${Math.round(effectiveProgress * 100)}%`
                    : `${riverKm} / 445 km · ${Math.round(effectiveProgress * 100)}%`}
                </span>

                <button
                  type="button"
                  onClick={handleToggleRiverAudio}
                  aria-pressed={!audioMuted}
                  aria-label={audioMuted ? 'Unmute river ambience' : 'Mute river ambience'}
                  className="inline-flex min-h-9 items-center gap-1.5 border border-accent/40 bg-[#10242a] px-2.5 py-1 text-[#d9cab3] transition-colors hover:border-accent hover:text-[#f6ede0]"
                >
                  {audioMuted ? (
                    <VolumeX className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5 text-[#ffcf6e]" aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">
                    {audioMuted
                      ? lang === 'hi'
                        ? 'मौन'
                        : 'Muted'
                      : lang === 'hi'
                        ? 'ध्वनि'
                        : 'Audio On'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setUserStaticMode((v) => !v);
                  }}
                  aria-pressed={staticMode}
                  disabled={prefersReducedMotion}
                  className="inline-flex min-h-9 items-center gap-1.5 border border-accent/35 bg-[#10242a] px-2.5 py-1 text-[#d9cab3] transition-colors hover:border-accent hover:text-[#f6ede0] disabled:opacity-60"
                >
                  {staticMode ? (
                    <PlayCircle className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  ) : (
                    <PauseCircle className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  )}
                  <span>
                    {staticMode
                      ? lang === 'hi'
                        ? 'स्थिर मोड'
                        : 'Static: On'
                      : lang === 'hi'
                        ? 'सरल दृश्य'
                        : 'Static'}
                  </span>
                </button>
              </div>
            </div>

            <div className="grid items-start gap-5 lg:grid-cols-12 lg:gap-8">
              {/* Geographically Accurate Bihar Map & Layered Ganga Stream */}
              <div
                className={`min-w-0 lg:col-span-7 ${
                  staticMode ? '' : 'sticky top-[calc(var(--nav-height)+0.25rem)] z-20 lg:static'
                }`}
              >
                <div className="w-full max-w-full overflow-hidden border border-accent/45 bg-[#0c1d22]/92 p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:p-5">
                  {/* West-to-East Progress Bar */}
                  <div className="mb-3 flex items-center justify-between gap-3 text-xs font-medium text-[#d9cab3]">
                    <span>
                      {lang === 'hi' ? 'पश्चिम: चौसा (बक्सर)' : 'West: Chausa (Buxar)'}
                    </span>
                    <div
                      className="h-1.5 flex-1 overflow-hidden bg-[#17353d]"
                      aria-hidden="true"
                    >
                      <div
                        className="h-full bg-gradient-to-r from-[#268796] via-[#e8b84b] to-[#ffcf6e] transition-all duration-150"
                        style={{ width: `${Math.round(effectiveProgress * 100)}%` }}
                      />
                    </div>
                    <span>{lang === 'hi' ? 'पूर्व: कटिहार' : 'East: Katihar'}</span>
                  </div>

                  <GangaRiverMap
                    lang={lang}
                    activeMilestone={activeMilestone}
                    activeDistrictSlug={selectedDistrictSlug}
                    progress={effectiveProgress}
                    staticMode={staticMode}
                    cameraFollow={cameraFollow}
                    onSelectMilestone={handleSelectMilestoneById}
                    onSelectDistrict={(slug) => handleSelectDistrict(slug)}
                  />

                  {/* Milestone quick-jump strip */}
                  <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:mt-3 sm:flex-wrap sm:overflow-visible sm:pb-0 [&::-webkit-scrollbar]:hidden">
                    {GANGA_MILESTONES.map((m, idx) => {
                      const isCurrent = idx === activeMilestoneIndex;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => handleJumpToMilestone(idx)}
                          className={`shrink-0 border px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                            isCurrent
                              ? 'border-[#ffcf6e] bg-primary text-[#f6ede0]'
                              : 'border-accent/35 bg-[#10242a] text-[#d9cab3] hover:border-accent hover:text-[#f6ede0]'
                          }`}
                        >
                          {m.stepNumber}. {m.name[lang].split(' (')[0]}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Desktop: single active story folio beside the sticky map */}
              <div className="hidden min-w-0 lg:col-span-5 lg:block">
                <GangaMilestoneStory
                  lang={lang}
                  milestone={activeMilestone}
                  activeIndex={activeMilestoneIndex}
                  onPrev={() => handleJumpToMilestone(activeMilestoneIndex - 1)}
                  onNext={() => handleJumpToMilestone(activeMilestoneIndex + 1)}
                  onSelectMilestone={handleJumpToMilestone}
                />
              </div>

              {/* Mobile / Tablet: all 6 milestone cards flow naturally below the sticky map */}
              <div className="min-w-0 space-y-5 lg:hidden">
                {GANGA_MILESTONES.map((m, idx) => (
                  <div key={m.id} data-mobile-milestone-idx={idx} className="scroll-mt-[22rem]">
                    <GangaMilestoneStory
                      lang={lang}
                      milestone={m}
                      activeIndex={idx}
                      onPrev={() => handleJumpToMilestone(idx - 1)}
                      onNext={() => handleJumpToMilestone(idx + 1)}
                      onSelectMilestone={handleJumpToMilestone}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. All 12 Riverbank Districts Explorer */}
      <div className="relative z-10">
        <GangaDistrictsRibbon
          lang={lang}
          activeMilestone={activeMilestone}
          selectedDistrictSlug={selectedDistrictSlug}
          onSelectDistrict={handleSelectDistrict}
        />
      </div>

      {/* 4. Chhath Puja Finale & River Conservation */}
      <div className="relative z-10">
        <GangaChhathFinale lang={lang} staticMode={staticMode} />
      </div>
    </section>
  );
}

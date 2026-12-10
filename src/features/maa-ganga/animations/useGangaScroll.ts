import { useEffect, useState, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MILESTONE_COORDS } from '../data/gangaGeo';
import { GANGA_MILESTONES } from '../data/gangaStory';

gsap.registerPlugin(ScrollTrigger);

interface UseGangaScrollOptions {
  sectionRef: RefObject<HTMLElement | null>;
  trackRef: RefObject<HTMLDivElement | null>;
  introRef: RefObject<HTMLDivElement | null>;
  staticMode: boolean;
}

interface UseGangaScrollResult {
  progress: number;
  activeMilestoneIndex: number;
  setManualMilestoneIndex: (index: number) => void;
}

export function useGangaScroll({
  sectionRef,
  trackRef,
  introRef,
  staticMode,
}: UseGangaScrollOptions): UseGangaScrollResult {
  const [progress, setProgress] = useState(0.08);
  const [activeMilestoneIndex, setActiveMilestoneIndex] = useState(0);

  useEffect(() => {
    if (staticMode || typeof window === 'undefined') {
      return;
    }

    const ctx = gsap.context(() => {
      if (trackRef.current) {
        ScrollTrigger.create({
          trigger: trackRef.current,
          start: 'top top+=90',
          end: 'bottom bottom-=90',
          scrub: 0.35,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = Math.max(0.05, Math.min(1, self.progress));
            setProgress(p);

            let bestIdx = 0;
            let bestDist = Infinity;
            GANGA_MILESTONES.forEach((m, idx) => {
              const target = MILESTONE_COORDS[m.id]?.progress ?? idx / 5;
              const dist = Math.abs(p - target);
              if (dist < bestDist) {
                bestDist = dist;
                bestIdx = idx;
              }
            });
            setActiveMilestoneIndex(bestIdx);
          },
        });
      }
    }, sectionRef);

    // Ensure ScrollTrigger recalculates after lazy route mount and image/layout settling
    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    let resizeTimer: number | undefined;
    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && trackRef.current) {
      let isFirstObserve = true;
      resizeObserver = new ResizeObserver(() => {
        if (isFirstObserve) {
          isFirstObserve = false;
          return;
        }
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          ScrollTrigger.refresh();
        }, 150);
      });
      resizeObserver.observe(trackRef.current);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(resizeTimer);
      resizeObserver?.disconnect();
      ctx.revert();
    };
  }, [sectionRef, trackRef, introRef, staticMode]);

  const setManualMilestoneIndex = (index: number) => {
    const clamped = Math.max(0, Math.min(GANGA_MILESTONES.length - 1, index));
    setActiveMilestoneIndex(clamped);
    const m = GANGA_MILESTONES[clamped];
    if (m) {
      const targetProgress = MILESTONE_COORDS[m.id]?.progress ?? 0.5;
      setProgress(targetProgress);
    }
  };

  return {
    progress,
    activeMilestoneIndex,
    setManualMilestoneIndex,
  };
}

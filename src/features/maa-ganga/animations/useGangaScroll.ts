import { useEffect, useState, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GANGA_MILESTONES } from '../data/gangaStory';
import { MILESTONE_COORDS } from '../data/gangaGeo';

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
          start: 'top 15%',
          end: 'bottom 80%',
          scrub: 0.35,
          onUpdate: (self) => {
            const p = Math.max(0.05, Math.min(1, self.progress));
            setProgress(p);

            // Map scroll progress to closest milestone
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

    return () => ctx.revert();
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

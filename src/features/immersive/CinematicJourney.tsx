import { useEffect, useState } from 'react';
import { CHAPTERS } from '@/data/chapters';
import { CINEMATIC_SCENES } from '@/data/scenes';
import { HeroSection } from '@/features/hero/HeroSection';
import { ChapterProgress } from './ChapterProgress';
import { CinematicScene } from './CinematicScene';
import { GatewayTransition } from './GatewayTransition';

export function CinematicJourney() {
  const [activeChapterId, setActiveChapterId] = useState<string | null>(CHAPTERS[0]?.id ?? null);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const chapterElements = document.querySelectorAll<HTMLElement>('[data-chapter-id]');
    if (chapterElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const chapterId = entry.target.getAttribute('data-chapter-id');
            if (chapterId) {
              setActiveChapterId(chapterId);
            }
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 },
    );

    chapterElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSelectChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    const target = document.getElementById(`chapter-${chapterId}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const gatewayScene = CINEMATIC_SCENES.find((s) => s.transitionType === 'gateway-mask');
  const chapterScenes = CINEMATIC_SCENES.filter((s) => s.chapterId !== null);

  return (
    <>
      <ChapterProgress
        chapters={CHAPTERS}
        activeChapterId={activeChapterId}
        onSelectChapter={handleSelectChapter}
      />

      {/* Scene 1: Heritage Opening Wall */}
      <HeroSection />

      {/* Scene 2: Decorative Gateway Transition */}
      {gatewayScene ? <GatewayTransition scene={gatewayScene} /> : null}

      {/* Scenes 3–10: Continuous 8-Chapter Documentary Journey */}
      <div id="chapters-preview">
        {chapterScenes.map((scene) => (
          <CinematicScene key={scene.id} scene={scene} />
        ))}
      </div>
    </>
  );
}

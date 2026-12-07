import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from 'react-i18next';
import { HeritageGateway } from '@/components/heritage/HeritageGateway';
import { MithilaBorder } from '@/components/heritage/MithilaBorder';
import { ResponsivePicture } from '@/components/media/ResponsivePicture';
import { getAssetById } from '@/data/assets';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { CinematicSceneConfig, Language } from '@/types';
import { SceneAttribution } from './SceneAttribution';

gsap.registerPlugin(ScrollTrigger);

interface GatewayTransitionProps {
  scene: CinematicSceneConfig;
}

export function GatewayTransition({ scene }: GatewayTransitionProps) {
  const { i18n } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';
  const sectionRef = useRef<HTMLElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const archRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const gatewayAsset = scene.mediaAssetIds[0] ? getAssetById(scene.mediaAssetIds[0]) : undefined;

  useEffect(() => {
    const section = sectionRef.current;
    const portal = portalRef.current;
    const arch = archRef.current;
    if (!section || !portal || !arch || prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: portal,
          start: 'top 95%',
          end: 'top 35%',
          scrub: 0.5,
        },
      });

      tl.fromTo(
        portal,
        { clipPath: 'inset(6% 8% 6% 8%)', scale: 0.97 },
        { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, ease: 'none' },
        0,
      );

      tl.fromTo(arch, { opacity: 0.85, scale: 1 }, { opacity: 0, scale: 1.05, ease: 'none' }, 0);
    });

    return () => mm.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id={scene.id}
      aria-labelledby={`${scene.id}-heading`}
      className="relative overflow-hidden border-b-2 border-terracotta bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">
            {lang === 'hi'
              ? 'कलात्मक संक्रमण • मौलिक डिजिटल तोरण'
              : 'Artistic Transition • Original Digital Archway'}
          </p>
          <h2
            id={`${scene.id}-heading`}
            className="font-display mt-3 text-[length:var(--text-h2)] text-text"
          >
            {scene.heading[lang]}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
            {scene.description[lang]}
          </p>
        </div>

        <div className="relative mx-auto mt-10 max-w-5xl">
          <div
            ref={portalRef}
            className="heritage-double-frame relative aspect-[16/9] overflow-hidden bg-surface"
          >
            {gatewayAsset && gatewayAsset.localPath ? (
              <ResponsivePicture
                asset={gatewayAsset}
                lang={lang}
                sizes="(max-width: 1024px) 100vw, 1024px"
              />
            ) : null}

            {/* Original decorative gateway overlay receding on scroll */}
            <div
              ref={archRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center bg-background/25"
            >
              <HeritageGateway className="h-[92%] w-auto opacity-80" />
            </div>
          </div>

          {gatewayAsset ? (
            <SceneAttribution asset={gatewayAsset} variant="folio-caption" className="mt-2" />
          ) : null}
        </div>
      </div>

      <MithilaBorder variant="terracotta" tradition="madhubani" className="mt-14" />
    </section>
  );
}

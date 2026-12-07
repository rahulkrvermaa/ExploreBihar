import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from 'react-i18next';
import { AssetFallback } from '@/components/media/AssetFallback';
import { ResponsivePicture } from '@/components/media/ResponsivePicture';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { AssetRecord, Language, SceneMotionSpec } from '@/types';

gsap.registerPlugin(ScrollTrigger);

interface PhotoParallaxProps {
  asset: AssetRecord;
  desktopMotion: SceneMotionSpec;
  mobileMotion: SceneMotionSpec;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

export function PhotoParallax({
  asset,
  desktopMotion,
  mobileMotion,
  priority = false,
  sizes = '100vw',
  className = '',
}: PhotoParallaxProps) {
  const { i18n } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';
  const containerRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const media = mediaRef.current;
    if (!container || !media || prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      gsap.fromTo(
        media,
        { scale: desktopMotion.scaleFrom, y: 0 },
        {
          scale: desktopMotion.scaleTo,
          y: desktopMotion.parallaxY,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: desktopMotion.scrub === false ? 0.6 : desktopMotion.scrub,
          },
        },
      );
    });

    mm.add('(max-width: 767px)', () => {
      if (mobileMotion.scaleTo !== mobileMotion.scaleFrom || mobileMotion.parallaxY !== 0) {
        gsap.fromTo(
          media,
          { scale: mobileMotion.scaleFrom, y: 0 },
          {
            scale: mobileMotion.scaleTo,
            y: mobileMotion.parallaxY,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: container,
              start: 'top 85%',
              once: true,
            },
          },
        );
      }
    });

    return () => mm.revert();
  }, [desktopMotion, mobileMotion, prefersReducedMotion]);

  if (failed || asset.verificationStatus !== 'verified' || !asset.localPath) {
    return (
      <AssetFallback
        title={asset.title[lang]}
        locationLabel={asset.actualLocation}
        className={className}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full max-w-full overflow-hidden bg-background ${className}`}
    >
      <div ref={mediaRef} className="h-full w-full will-change-transform">
        <ResponsivePicture
          asset={asset}
          lang={lang}
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
        />
      </div>
    </div>
  );
}

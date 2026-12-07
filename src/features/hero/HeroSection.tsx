import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { MithilaMuralBackdrop } from '@/components/heritage/MithilaMuralBackdrop';
import { ResponsivePicture } from '@/components/media/ResponsivePicture';
import { getAssetById } from '@/data/assets';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { Language } from '@/types';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const { i18n } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';
  const prefersReducedMotion = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const wallLayerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const gatewayRef = useRef<HTMLDivElement>(null);
  const portalPhotoRef = useRef<HTMLDivElement>(null);
  const footerCueRef = useRef<HTMLDivElement>(null);

  const heroAsset = getAssetById('img-ganga-patna-hero');

  useEffect(() => {
    const section = sectionRef.current;
    const wallLayer = wallLayerRef.current;
    const title = titleRef.current;
    const gateway = gatewayRef.current;
    const portalPhoto = portalPhotoRef.current;
    const footerCue = footerCueRef.current;

    if (
      !section ||
      !wallLayer ||
      !title ||
      !gateway ||
      !portalPhoto ||
      !footerCue ||
      prefersReducedMotion
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      const leftMural = section.querySelector('[data-mural-left]');
      const rightMural = section.querySelector('[data-mural-right]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.85,
        },
      });

      // 0–25%: Early scrolling — subtle foreground mural & background wall depth separation
      tl.to(wallLayer, { scale: 1.07, duration: 0.35, ease: 'none' }, 0);
      if (leftMural) {
        tl.to(leftMural, { x: -56, scale: 1.05, duration: 0.45, ease: 'none' }, 0);
      }
      if (rightMural) {
        tl.to(rightMural, { x: 56, scale: 1.05, duration: 0.45, ease: 'none' }, 0);
      }
      tl.to(footerCue, { opacity: 0, y: 12, duration: 0.22, ease: 'none' }, 0.08);

      // 25–55%: Intermediate scrolling — camera moves toward the architectural gateway
      tl.to(title, { opacity: 0, y: -28, scale: 1.06, duration: 0.32, ease: 'none' }, 0.2);
      tl.to(
        gateway,
        {
          scale: 1.55,
          y: -18,
          duration: 0.4,
          ease: 'power1.in',
        },
        0.15,
      );

      // 55–100%: Advanced & final transition — gateway expands beyond viewport so Ganga fills screen
      tl.to(
        gateway,
        {
          scale: 3.35,
          y: -36,
          duration: 0.45,
          ease: 'power2.inOut',
        },
        0.55,
      );
      tl.to(
        portalPhoto,
        {
          scale: 1.06,
          duration: 0.85,
          ease: 'none',
        },
        0.15,
      );
      tl.to(wallLayer, { opacity: 0.2, duration: 0.35, ease: 'none' }, 0.65);
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className={`relative border-b-2 border-terracotta bg-[#DFCAA3] ${
        prefersReducedMotion ? 'min-h-dvh' : 'min-h-[195dvh]'
      }`}
    >
      <div className="sticky top-0 flex h-dvh flex-col justify-between overflow-hidden pt-[var(--nav-height)] [perspective:1200px]">
        {/* Coordinated Layer 1 & 2: Lime-plaster wall texture + feathered Mithila/Manjusha frescoes */}
        <div
          ref={wallLayerRef}
          className="pointer-events-none absolute inset-0 origin-center will-change-transform"
        >
          <MithilaMuralBackdrop lang={lang} />
        </div>

        {/* Coordinated Layer 3 & 4: Wall Typography + Textured Architectural Gateway Opening */}
        <div className="relative z-10 mx-auto flex w-full max-w-[var(--container-max)] flex-1 flex-col items-center justify-center px-4 pt-2 pb-28 will-change-transform sm:px-8 sm:py-2">
          <h1
            ref={titleRef}
            id="hero-heading"
            className="text-center will-change-transform drop-shadow-[0_1px_1px_rgba(245,235,216,0.85)]"
          >
            <span className="block font-serif text-4xl font-bold tracking-wide text-[#7A1E19] sm:text-6xl lg:text-[4.15rem]">
              आपन बिहार
            </span>
            <span className="font-display mt-1 block text-sm font-semibold tracking-[0.32em] text-[#2B1E16] uppercase sm:text-lg">
              Aapan Bihar
            </span>
          </h1>

          {/* Textured Heritage Cusped Gateway Frame + Deep Recessed Ganga View */}
          <div
            ref={gatewayRef}
            className="relative mt-2.5 h-[37dvh] min-h-[225px] w-full max-w-[268px] origin-[50%_58%] will-change-transform sm:mt-4 sm:h-[57dvh] sm:max-w-[560px] lg:h-[61dvh] lg:max-w-[660px]"
          >
            {/* Authentic Ganga at Patna landscape recessed inside the archway opening */}
            {heroAsset && (
              <div
                ref={portalPhotoRef}
                style={{ clipPath: 'url(#bihar-gateway-clip)' }}
                className="absolute inset-0 z-10 overflow-hidden will-change-transform"
              >
                <ResponsivePicture
                  asset={heroAsset}
                  lang={lang}
                  className="h-full w-full object-cover object-center"
                  priority
                />
                {/* Subtle architectural reveal soffit shadow at inner arch rim; preserves natural photo colours */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 shadow-[inset_0_16px_26px_rgba(32,20,14,0.34),inset_12px_0_18px_rgba(32,20,14,0.22),inset_-12px_0_18px_rgba(32,20,14,0.22)]"
                />
              </div>
            )}

            {/* Textured Carved Sandstone & Earthen Archway Surround */}
            <svg
              aria-hidden="true"
              viewBox="0 0 660 500"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full drop-shadow-[0_10px_22px_rgba(43,30,22,0.28)]"
            >
              <defs>
                <clipPath id="bihar-gateway-clip" clipPathUnits="objectBoundingBox">
                  <path d="M 0.095,0.975 L 0.095,0.40 C 0.095,0.24 0.205,0.16 0.325,0.135 C 0.388,0.068 0.445,0.036 0.50,0.028 C 0.555,0.036 0.612,0.068 0.675,0.135 C 0.795,0.16 0.905,0.24 0.905,0.40 L 0.905,0.975 Z" />
                </clipPath>

                <linearGradient id="sandstone-frame" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#B8875B" />
                  <stop offset="48%" stopColor="#9A6141" />
                  <stop offset="100%" stopColor="#6D3B28" />
                </linearGradient>

                <linearGradient id="inner-moulding" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#D7B78E" />
                  <stop offset="55%" stopColor="#A66D49" />
                  <stop offset="100%" stopColor="#5D3222" />
                </linearGradient>

                <filter id="masonry-grain" x="0%" y="0%" width="100%" height="100%">
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.65"
                    numOctaves="2"
                    result="noise"
                  />
                  <feColorMatrix
                    type="matrix"
                    values="0 0 0 0 0.28  0 0 0 0 0.17  0 0 0 0 0.11  0 0 0 0.14 0"
                    in="noise"
                    result="grain"
                  />
                  <feComposite in="grain" in2="SourceGraphic" operator="atop" />
                </filter>
              </defs>

              {/* Outer stepped sandstone pilaster & arch surround (hollow ring around opening) */}
              <path
                d="M 28 494 L 28 192 C 28 96 112 52 198 42 C 244 10 286 2 330 0 C 374 2 416 10 462 42 C 548 52 632 96 632 192 L 632 494 L 597 494 L 597 200 C 597 120 524 80 445 68 C 404 34 366 18 330 14 C 294 18 256 34 215 68 C 136 80 63 120 63 200 L 63 494 Z"
                fill="url(#sandstone-frame)"
                filter="url(#masonry-grain)"
              />

              {/* Carved inner lime-sandstone archivolt bevel */}
              <path
                d="M 52 488 L 52 198 C 52 114 130 72 210 61 C 253 28 292 14 330 10 C 368 14 407 28 450 61 C 530 72 608 114 608 198 L 608 488"
                fill="none"
                stroke="url(#inner-moulding)"
                strokeWidth="7"
              />

              {/* Deep inner masonry jamb shadow line */}
              <path
                d="M 62 488 L 62 200 C 62 120 136 80 215 68 C 256 34 294 18 330 14 C 366 18 404 34 445 68 C 524 80 598 120 598 200 L 598 488"
                fill="none"
                stroke="#2B1E16"
                strokeWidth="3"
              />

              {/* Outer recessed mortar shadow contour */}
              <path
                d="M 28 494 L 28 192 C 28 96 112 52 198 42 C 244 10 286 2 330 0 C 374 2 416 10 462 42 C 548 52 632 96 632 192 L 632 494"
                fill="none"
                stroke="#3A2319"
                strokeWidth="2.5"
              />

              {/* Carved Pilaster Base Plinths & Grounded Threshold Sill */}
              <rect
                x="14"
                y="486"
                width="632"
                height="13"
                rx="1"
                fill="#7D4931"
                stroke="#3A2319"
                strokeWidth="2"
              />
              <rect
                x="24"
                y="478"
                width="44"
                height="10"
                fill="#A66D49"
                stroke="#3A2319"
                strokeWidth="1.5"
              />
              <rect
                x="592"
                y="478"
                width="44"
                height="10"
                fill="#A66D49"
                stroke="#3A2319"
                strokeWidth="1.5"
              />
            </svg>
          </div>
        </div>

        {/* Coordinated Layer 5: Subtle Scroll Prompt & Discreet Readable Asset Attribution */}
        <div
          ref={footerCueRef}
          className="relative z-10 mx-auto flex w-full max-w-[var(--container-max)] flex-col items-center justify-between gap-1 px-5 pb-3 will-change-transform sm:flex-row sm:px-8"
        >
          <span className="hidden text-[11px] font-medium text-[#2B1E16]/85 sm:inline">
            {heroAsset
              ? `${heroAsset.title[lang]} • ${heroAsset.creator} (${heroAsset.license})`
              : ''}
          </span>

          <a
            href="#chapters-preview"
            aria-label={
              lang === 'hi'
                ? 'बिहार की यात्रा शुरू करें — नीचे स्क्रॉल करें'
                : 'Begin the Journey — Scroll to discover Bihar'
            }
            className="inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold tracking-[0.2em] text-[#7A1E19] uppercase transition-colors hover:text-[#2B1E16] focus-visible:outline-2 focus-visible:outline-primary"
          >
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang === 'hi' ? 'बिहार की यात्रा शुरू करें' : 'Scroll to discover Bihar'}</span>
          </a>

          <span className="hidden text-[11px] font-medium text-[#2B1E16]/85 md:inline">
            Mithila Paintings: R. Singh (2020) &amp; Soni Jha
          </span>
        </div>
      </div>
    </section>
  );
}

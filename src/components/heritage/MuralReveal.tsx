import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface MuralRevealProps {
  children: ReactNode;
  className?: string;
  direction?: 'left' | 'right' | 'up';
}

export function MuralReveal({ children, className = '', direction = 'left' }: MuralRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion) return;

    const fromClip =
      direction === 'left'
        ? 'inset(0 18% 0 0)'
        : direction === 'right'
          ? 'inset(0 0 0 18%)'
          : 'inset(14% 0 0 0)';

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: fromClip, opacity: 0.75 },
        {
          clipPath: 'inset(0 0% 0 0)',
          opacity: 1,
          duration: 0.85,
          ease: 'power2.out',
          clearProps: 'clipPath,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [direction, prefersReducedMotion]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

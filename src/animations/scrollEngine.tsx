import { createContext, useContext, useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface ScrollEngineContextValue {
  scrollToTop: (immediate?: boolean) => void;
  refreshScrollTriggers: () => void;
}

const ScrollEngineContext = createContext<ScrollEngineContextValue>({
  scrollToTop: () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  },
  refreshScrollTriggers: () => {
    ScrollTrigger.refresh();
  },
});

export function ScrollEngineProvider({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    if (
      prefersReducedMotion ||
      typeof window === 'undefined' ||
      typeof ResizeObserver === 'undefined'
    ) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
      autoRaf: false,
    });

    lenisRef.current = lenis;
    if (!window.location.hash) {
      lenis.scrollTo(0, { immediate: true });
    }

    const handleScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on('scroll', handleScroll);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.off('scroll', handleScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  const scrollToTop = (immediate = true) => {
    if (lenisRef.current && !prefersReducedMotion) {
      lenisRef.current.scrollTo(0, { immediate });
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
    }
  };

  const refreshScrollTriggers = () => {
    ScrollTrigger.refresh();
  };

  return (
    <ScrollEngineContext.Provider
      value={{
        scrollToTop,
        refreshScrollTriggers,
      }}
    >
      {children}
    </ScrollEngineContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useScrollEngine(): ScrollEngineContextValue {
  return useContext(ScrollEngineContext);
}

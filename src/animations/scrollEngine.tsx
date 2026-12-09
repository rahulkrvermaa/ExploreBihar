import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface ScrollEngineContextValue {
  scrollToPosition: (top: number, immediate?: boolean) => void;
  refreshScrollTriggers: () => void;
}

const ScrollEngineContext = createContext<ScrollEngineContextValue>({
  scrollToPosition: (top) => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top, behavior: 'instant' });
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

  const scrollToPosition = useCallback(
    (top: number, immediate = true) => {
      if (lenisRef.current && !prefersReducedMotion) {
        lenisRef.current.scrollTo(top, { immediate });
      } else if (typeof window !== 'undefined') {
        window.scrollTo({ top, behavior: immediate ? 'instant' : 'smooth' });
      }
    },
    [prefersReducedMotion],
  );

  const refreshScrollTriggers = useCallback(() => {
    ScrollTrigger.refresh();
  }, []);

  return (
    <ScrollEngineContext.Provider
      value={{
        scrollToPosition,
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

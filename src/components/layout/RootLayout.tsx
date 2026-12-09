import { useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import { useScrollEngine } from '@/animations/scrollEngine';
import { SkipToContent } from '@/components/accessibility/SkipToContent';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/navigation/Navbar';
import { ScrollProgress } from '@/components/navigation/ScrollProgress';

export function RootLayout() {
  const { pathname, key } = useLocation();
  const navigation = useNavigationType();
  const journeyPositions = useRef(new Map<string, number>());
  const { scrollToPosition, refreshScrollTriggers } = useScrollEngine();

  const journeyKey = pathname === '/' ? key : null;
  const returning = journeyKey !== null && navigation === 'POP';

  useLayoutEffect(() => {
    const positions = journeyPositions.current;
    const top = returning && journeyKey ? (positions.get(journeyKey) ?? 0) : 0;
    scrollToPosition(top, true);
    const remember = () => {
      if (journeyKey) positions.set(journeyKey, window.scrollY);
    };
    if (journeyKey) window.addEventListener('scroll', remember, { passive: true });
    const timer = window.setTimeout(() => {
      refreshScrollTriggers();
    }, 50);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', remember);
    };
  }, [journeyKey, returning, pathname, scrollToPosition, refreshScrollTriggers]);

  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-clip bg-background text-text">
      <div className="plaster-overlay" aria-hidden="true" />
      <SkipToContent />
      <ScrollProgress />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

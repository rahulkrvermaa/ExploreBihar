import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useScrollEngine } from '@/animations/scrollEngine';
import { SkipToContent } from '@/components/accessibility/SkipToContent';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/navigation/Navbar';
import { ScrollProgress } from '@/components/navigation/ScrollProgress';

export function RootLayout() {
  const { pathname } = useLocation();
  const { scrollToTop, refreshScrollTriggers } = useScrollEngine();

  useEffect(() => {
    scrollToTop(true);
    const timer = window.setTimeout(() => {
      refreshScrollTriggers();
    }, 50);

    return () => window.clearTimeout(timer);
  }, [pathname, scrollToTop, refreshScrollTriggers]);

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

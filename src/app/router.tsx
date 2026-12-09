import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { RouteLoader } from '@/components/feedback/RouteLoader';
import { RootLayout } from '@/components/layout/RootLayout';
import { HomePage } from '@/pages/HomePage';

const ExplorePage = lazy(() => import('@/pages/ExplorePage'));
const ChapterDetailPage = lazy(() => import('@/pages/ChapterDetailPage'));
const AtlasPage = lazy(() => import('@/pages/AtlasPage'));
const HeritageDetailPage = lazy(() => import('@/pages/HeritageDetailPage'));
const Heritage3DPage = lazy(() => import('@/pages/Heritage3DPage'));
const Experiences3DPage = lazy(() => import('@/pages/Experiences3DPage'));
const DistrictsPage = lazy(() => import('@/pages/DistrictsPage'));
const DistrictDetailPage = lazy(() => import('@/pages/DistrictDetailPage'));
const MaaGangaPage = lazy(() => import('@/pages/MaaGangaPage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const CreditsPage = lazy(() => import('@/pages/CreditsPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/explore"
          element={
            <Suspense fallback={<RouteLoader />}>
              <ExplorePage />
            </Suspense>
          }
        />
        <Route
          path="/explore/:chapterSlug"
          element={
            <Suspense fallback={<RouteLoader />}>
              <ChapterDetailPage />
            </Suspense>
          }
        />
        <Route
          path="/atlas"
          element={
            <Suspense fallback={<RouteLoader />}>
              <AtlasPage />
            </Suspense>
          }
        />
        <Route
          path="/heritage/:landmarkSlug"
          element={
            <Suspense fallback={<RouteLoader />}>
              <HeritageDetailPage />
            </Suspense>
          }
        />
        <Route
          path="/heritage/:landmarkSlug/3d"
          element={
            <Suspense fallback={<RouteLoader />}>
              <Heritage3DPage />
            </Suspense>
          }
        />
        <Route
          path="/experiences/3d"
          element={
            <Suspense fallback={<RouteLoader />}>
              <Experiences3DPage />
            </Suspense>
          }
        />
        <Route
          path="/districts"
          element={
            <Suspense fallback={<RouteLoader />}>
              <DistrictsPage />
            </Suspense>
          }
        />
        <Route
          path="/districts/:slug"
          element={
            <Suspense fallback={<RouteLoader />}>
              <DistrictDetailPage />
            </Suspense>
          }
        />
        <Route
          path="/maa-ganga"
          element={
            <Suspense fallback={<RouteLoader />}>
              <MaaGangaPage />
            </Suspense>
          }
        />
        <Route
          path="/about"
          element={
            <Suspense fallback={<RouteLoader />}>
              <AboutPage />
            </Suspense>
          }
        />
        <Route
          path="/credits"
          element={
            <Suspense fallback={<RouteLoader />}>
              <CreditsPage />
            </Suspense>
          }
        />
        <Route
          path="*"
          element={
            <Suspense fallback={<RouteLoader />}>
              <NotFoundPage />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  );
}

import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { MithilaBorder } from '@/components/heritage/MithilaBorder';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getDistrictBySlug } from '@/data/districts';
import type { LandmarkCategory, VerifiedLandmark } from '@/data/landmarks';
import type { Language } from '@/types';
import type { MapMode } from '../types';
import { AtlasControls } from './AtlasControls';
import { BiharMap } from './BiharMap';
import { DistrictInformation } from './DistrictInformation';

export function HeritageAtlas() {
  const { i18n } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';
  const [searchParams, setSearchParams] = useSearchParams();

  const { state } = useLocation();
  const navigate = useNavigate();
  const rawDistrictParam = searchParams.get('district');
  const validDistrict = rawDistrictParam ? getDistrictBySlug(rawDistrictParam) : undefined;
  const selectedDistrictSlug = validDistrict ? validDistrict.slug : null;
  const isInvalidQuery = Boolean(rawDistrictParam && !validDistrict);

  const [selectedLandmark, setSelectedLandmark] = useState<VerifiedLandmark | null>(null);
  const [mode, setMode] = useState<MapMode>('atlas');
  const [category, setCategory] = useState<LandmarkCategory | 'all'>('all');
  const [terrainError, setTerrainError] = useState<string | null>(null);

  const zoomActionRef = useRef<{
    zoomIn: () => void;
    zoomOut: () => void;
    resetView: () => void;
  } | null>(null);

  const handleSelectDistrict = (slug: string | null) => {
    setSearchParams(slug ? { district: slug } : {}, {
      replace: Boolean(state?.journeyChapter),
      state,
    });
  };

  const handleModeChange = (nextMode: MapMode) => {
    setTerrainError(null);
    setMode(nextMode);
  };

  const handleModeFallback = (reason: string) => {
    setMode('atlas');
    setTerrainError(reason);
  };

  return (
    <div className="mx-auto max-w-[var(--container-max)] px-5 pt-28 pb-24 sm:px-8 sm:pt-36">
      {state?.journeyChapter && (
        <button
          type="button"
          className="mb-4 text-sm font-semibold text-primary underline"
          onClick={() => navigate(-1)}
        >
          {lang === 'hi' ? 'कहानी पर लौटें' : 'Return to the story'}
        </button>
      )}
      <SectionHeading
        as="h1"
        eyebrow={lang === 'hi' ? '38 ज़िले • सत्यापित भूगोल' : '38 Districts • Verified Geography'}
        title={lang === 'hi' ? 'आपन बिहार विरासत मानचित्र' : 'Aapan Bihar Heritage Atlas'}
        subtitle={
          lang === 'hi'
            ? 'डेटा-सत्यापित प्रशासनिक सीमाओं, ऐतिहासिक स्थलों और वास्तविक स्थलाकृति के साथ बिहार का संवादात्मक मानचित्र।'
            : 'An interactive cartographic atlas of Bihar grounded in verified Census 2011 district boundaries, documented landmarks, and real elevation terrain.'
        }
        showDivider
      />

      {isInvalidQuery ? (
        <div
          role="alert"
          className="mt-6 border-l-4 border-primary bg-surface px-4 py-3 text-xs text-text"
        >
          {lang === 'hi'
            ? `"${rawDistrictParam}" नाम का कोई सत्यापित ज़िला नहीं मिला। कृपया मानचित्र से कोई मान्य ज़िला चुनें।`
            : `No verified Bihar district matched "${rawDistrictParam}". Please select a valid district from the atlas.`}
        </div>
      ) : null}

      <div className="mt-8">
        <AtlasControls
          mode={mode}
          onModeChange={handleModeChange}
          category={category}
          onCategoryChange={setCategory}
          onSelectDistrict={(slug) => {
            setSelectedLandmark(null);
            handleSelectDistrict(slug);
          }}
          onZoomIn={() => zoomActionRef.current?.zoomIn()}
          onZoomOut={() => zoomActionRef.current?.zoomOut()}
          onResetView={() => zoomActionRef.current?.resetView()}
          terrainError={terrainError}
        />
      </div>

      <div className="mt-6 grid items-start gap-8 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <BiharMap
            selectedDistrictSlug={selectedDistrictSlug}
            onSelectDistrict={handleSelectDistrict}
            onSelectLandmark={setSelectedLandmark}
            mode={mode}
            onModeFallbackToAtlas={handleModeFallback}
            category={category}
            zoomActionRef={zoomActionRef}
          />
        </div>

        <div className="min-w-0 lg:col-span-4">
          <DistrictInformation
            districtSlug={selectedDistrictSlug}
            landmark={selectedLandmark}
            onClose={() => {
              setSelectedLandmark(null);
              handleSelectDistrict(null);
            }}
          />
        </div>
      </div>

      <MithilaBorder variant="terracotta" tradition="manjusha" className="mt-14" />
    </div>
  );
}

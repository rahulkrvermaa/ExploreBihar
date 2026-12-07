import 'maplibre-gl/dist/maplibre-gl.css';
import { useEffect, useRef, useState } from 'react';
import {
  AttributionControl,
  type ErrorEvent as MapLibreErrorEvent,
  type LngLatBoundsLike,
  Map as MapLibreMap,
  Marker,
  setWorkerUrl,
} from 'maplibre-gl';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';

setWorkerUrl(maplibreWorkerUrl);
import { useTranslation } from 'react-i18next';
import { getDistrictBySlug } from '@/data/districts';
import {
  getLandmarksByCategory,
  type LandmarkCategory,
  type VerifiedLandmark,
} from '@/data/landmarks';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { Language } from '@/types';
import { HERITAGE_MAP_COLORS, isWebGLAvailable, MAP_CONFIG } from '../config/mapConfig';
import { createHeritageMapStyle } from '../config/mapStyle';
import type { DistrictCentroidLabel, DistrictFeatureCollection, MapMode } from '../types';
import { computeDistrictCentroids, getCollectionBounds, getFeatureBounds } from '../utils/geoUtils';
import { validateDistrictGeoJSON } from '../utils/validateGeoData';
import { MapFallback } from './MapFallback';

interface BiharMapProps {
  selectedDistrictSlug: string | null;
  onSelectDistrict: (slug: string | null) => void;
  onSelectLandmark: (landmark: VerifiedLandmark | null) => void;
  mode: MapMode;
  onModeFallbackToAtlas: (reason: string) => void;
  category: LandmarkCategory | 'all';
  zoomActionRef: React.MutableRefObject<{
    zoomIn: () => void;
    zoomOut: () => void;
    resetView: () => void;
  } | null>;
}

const CATEGORY_COLORS: Record<LandmarkCategory, string> = {
  heritage: HERITAGE_MAP_COLORS.vermilion,
  spiritual: HERITAGE_MAP_COLORS.turmeric,
  nature: HERITAGE_MAP_COLORS.forestGreen,
  culture: HERITAGE_MAP_COLORS.indigo,
};

export function BiharMap({
  selectedDistrictSlug,
  onSelectDistrict,
  onSelectLandmark,
  mode,
  onModeFallbackToAtlas,
  category,
  zoomActionRef,
}: BiharMapProps) {
  const { i18n } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';
  const prefersReducedMotion = useReducedMotion();

  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const districtsDataRef = useRef<DistrictFeatureCollection | null>(null);
  const initialBoundsRef = useRef<LngLatBoundsLike | null>(null);
  const labelMarkersRef = useRef<Array<{ slug: string; marker: Marker; el: HTMLSpanElement }>>([]);
  const landmarkMarkersRef = useRef<Marker[]>([]);
  const hoveredSlugRef = useRef<string | null>(null);
  const selectedSlugRef = useRef<string | null>(selectedDistrictSlug);

  const [webglSupported, setWebglSupported] = useState<boolean>(() => isWebGLAvailable());
  const [hoveredDistrict, setHoveredDistrict] = useState<string | null>(null);
  const [mapReady, setMapReady] = useState(false);

  // Keep latest callbacks in refs so MapLibre listeners never go stale
  const onSelectDistrictRef = useRef(onSelectDistrict);
  const onSelectLandmarkRef = useRef(onSelectLandmark);
  const onModeFallbackRef = useRef(onModeFallbackToAtlas);

  useEffect(() => {
    onSelectDistrictRef.current = onSelectDistrict;
    onSelectLandmarkRef.current = onSelectLandmark;
    onModeFallbackRef.current = onModeFallbackToAtlas;
  }, [onSelectDistrict, onSelectLandmark, onModeFallbackToAtlas]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !webglSupported) return;

    const abortController = new AbortController();
    let createdMap: MapLibreMap;
    let resizeObserver: ResizeObserver | null = null;

    try {
      createdMap = new MapLibreMap({
        container,
        style: createHeritageMapStyle(),
        center: [85.6, 25.7],
        zoom: 6.4,
        minZoom: MAP_CONFIG.minZoom,
        maxZoom: MAP_CONFIG.maxZoom,
        attributionControl: false,
        dragRotate: true,
      });
    } catch {
      queueMicrotask(() => setWebglSupported(false));
      return;
    }

    const map = createdMap;
    mapRef.current = map;
    map.scrollZoom.enable();

    map.addControl(
      new AttributionControl({
        compact: true,
        customAttribution: MAP_CONFIG.geoAttribution,
      }),
      'bottom-right',
    );

    zoomActionRef.current = {
      zoomIn: () => map?.zoomIn({ duration: prefersReducedMotion ? 0 : 280 }),
      zoomOut: () => map?.zoomOut({ duration: prefersReducedMotion ? 0 : 280 }),
      resetView: () => {
        if (map && initialBoundsRef.current) {
          map.fitBounds(initialBoundsRef.current, {
            padding: { top: 32, bottom: 32, left: 32, right: 32 },
            pitch: 0,
            bearing: 0,
            duration: prefersReducedMotion ? 0 : 650,
          });
        }
        onSelectDistrictRef.current(null);
        onSelectLandmarkRef.current(null);
      },
    };

    map.on('load', async () => {
      if (!map) return;
      try {
        const [distRes, stateRes] = await Promise.all([
          fetch(MAP_CONFIG.districtsGeoUrl, { signal: abortController.signal }),
          fetch(MAP_CONFIG.stateGeoUrl, { signal: abortController.signal }),
        ]);
        const distJson = (await distRes.json()) as DistrictFeatureCollection;
        const stateJson = await stateRes.json();

        const validation = validateDistrictGeoJSON(distJson);
        if (!validation.valid) {
          throw new Error(validation.errors.join('; '));
        }

        // Assign stable numeric IDs for MapLibre feature-state
        distJson.features.forEach((f, idx) => {
          f.id = idx + 1;
        });

        districtsDataRef.current = distJson;
        const bounds = getCollectionBounds(distJson);
        initialBoundsRef.current = bounds;

        map.addSource('bihar-state', { type: 'geojson', data: stateJson });
        map.addSource('bihar-districts', { type: 'geojson', data: distJson });

        map.addLayer({
          id: 'bihar-state-fill',
          type: 'fill',
          source: 'bihar-state',
          paint: {
            'fill-color': HERITAGE_MAP_COLORS.limeWash,
            'fill-opacity': 0.9,
          },
        });

        map.addLayer({
          id: 'bihar-districts-fill',
          type: 'fill',
          source: 'bihar-districts',
          paint: {
            'fill-color': [
              'case',
              ['boolean', ['feature-state', 'selected'], false],
              HERITAGE_MAP_COLORS.vermilion,
              ['boolean', ['feature-state', 'hover'], false],
              HERITAGE_MAP_COLORS.turmeric,
              HERITAGE_MAP_COLORS.limeWash,
            ],
            'fill-opacity': [
              'case',
              ['boolean', ['feature-state', 'selected'], false],
              0.38,
              ['boolean', ['feature-state', 'hover'], false],
              0.35,
              0.85,
            ],
          },
        });

        map.addLayer({
          id: 'bihar-districts-line',
          type: 'line',
          source: 'bihar-districts',
          paint: {
            'line-color': [
              'case',
              ['boolean', ['feature-state', 'selected'], false],
              HERITAGE_MAP_COLORS.vermilion,
              HERITAGE_MAP_COLORS.terracotta,
            ],
            'line-width': ['case', ['boolean', ['feature-state', 'selected'], false], 2.6, 1.1],
          },
        });

        map.addLayer({
          id: 'bihar-state-outline',
          type: 'line',
          source: 'bihar-state',
          paint: {
            'line-color': HERITAGE_MAP_COLORS.charcoal,
            'line-width': 2,
          },
        });

        // Fit initial Bihar bounds cleanly
        map.fitBounds(bounds, {
          padding: { top: 28, bottom: 28, left: 28, right: 28 },
          duration: 0,
        });

        // Create bilingual HTML centroid labels (supports crisp Devanagari shaping)
        const centroids: DistrictCentroidLabel[] = computeDistrictCentroids(distJson);
        labelMarkersRef.current = centroids.map((c) => {
          const el = document.createElement('span');
          el.className =
            'pointer-events-none select-none px-1 text-[10px] font-medium text-[#30241C] bg-[#F5EBD8]/75 whitespace-nowrap';
          const d = getDistrictBySlug(c.slug);
          el.textContent = d ? d.name[lang] : c.slug;
          const marker = new Marker({ element: el, anchor: 'center' })
            .setLngLat([c.lng, c.lat])
            .addTo(map);
          return { slug: c.slug, marker, el };
        });

        // Hover & Click interaction via feature-state
        map.on('mousemove', 'bihar-districts-fill', (e) => {
          if (!map || !e.features || e.features.length === 0) return;
          map.getCanvas().style.cursor = 'pointer';
          const f = e.features[0];
          const slug = String(f?.properties?.slug ?? '');
          if (hoveredSlugRef.current && hoveredSlugRef.current !== slug) {
            const prev = distJson.features.find(
              (ft) => ft.properties.slug === hoveredSlugRef.current,
            );
            if (prev?.id) {
              map.setFeatureState({ source: 'bihar-districts', id: prev.id }, { hover: false });
            }
          }
          if (f?.id) {
            map.setFeatureState({ source: 'bihar-districts', id: f.id }, { hover: true });
          }
          hoveredSlugRef.current = slug;
          setHoveredDistrict(slug);
        });

        map.on('mouseleave', 'bihar-districts-fill', () => {
          if (!map) return;
          map.getCanvas().style.cursor = '';
          if (hoveredSlugRef.current) {
            const prev = distJson.features.find(
              (ft) => ft.properties.slug === hoveredSlugRef.current,
            );
            if (prev?.id) {
              map.setFeatureState({ source: 'bihar-districts', id: prev.id }, { hover: false });
            }
          }
          hoveredSlugRef.current = null;
          setHoveredDistrict(null);
        });

        map.on('click', 'bihar-districts-fill', (e) => {
          const slug = String(e.features?.[0]?.properties?.slug ?? '');
          if (slug) {
            onSelectLandmarkRef.current(null);
            onSelectDistrictRef.current(slug);
          }
        });

        setMapReady(true);
      } catch (err) {
        if (!abortController.signal.aborted) {
          console.error('Failed to load Bihar GeoJSON:', err);
          setWebglSupported(false);
        }
      }
    });

    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        map?.resize();
      });
      resizeObserver.observe(container);
    }

    return () => {
      abortController.abort();
      resizeObserver?.disconnect();
      labelMarkersRef.current.forEach((item) => item.marker.remove());
      labelMarkersRef.current = [];
      landmarkMarkersRef.current.forEach((m) => m.remove());
      landmarkMarkersRef.current = [];
      zoomActionRef.current = null;
      map?.remove();
      mapRef.current = null;
      setMapReady(false);
    };
  }, [webglSupported, prefersReducedMotion, zoomActionRef, lang]);

  // Update bilingual labels when language changes without rebuilding map
  useEffect(() => {
    labelMarkersRef.current.forEach(({ slug, el }) => {
      const d = getDistrictBySlug(slug);
      if (d) {
        el.textContent = d.name[lang];
      }
    });
  }, [lang]);

  // Sync selected district highlight + camera fitBounds
  useEffect(() => {
    const map = mapRef.current;
    const fc = districtsDataRef.current;
    if (!map || !fc || !mapReady) return;

    if (selectedSlugRef.current && selectedSlugRef.current !== selectedDistrictSlug) {
      const prev = fc.features.find((f) => f.properties.slug === selectedSlugRef.current);
      if (prev?.id) {
        map.setFeatureState({ source: 'bihar-districts', id: prev.id }, { selected: false });
      }
    }

    selectedSlugRef.current = selectedDistrictSlug;

    if (selectedDistrictSlug) {
      const target = fc.features.find((f) => f.properties.slug === selectedDistrictSlug);
      if (target) {
        if (target.id) {
          map.setFeatureState({ source: 'bihar-districts', id: target.id }, { selected: true });
        }
        const bounds = getFeatureBounds(target);
        map.fitBounds(bounds, {
          padding: { top: 48, bottom: 48, left: 48, right: 48 },
          maxZoom: 9.2,
          duration: prefersReducedMotion ? 0 : 650,
        });
      }
    }
  }, [selectedDistrictSlug, mapReady, prefersReducedMotion]);

  // Sync verified landmark markers by filter category
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    landmarkMarkersRef.current.forEach((m) => m.remove());
    landmarkMarkersRef.current = [];

    const items = getLandmarksByCategory(category);
    landmarkMarkersRef.current = items.map((lm) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'flex h-6 w-6 items-center justify-center';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('aria-label', `${lm.name.en} — ${lm.name.hi}`);
      btn.title = `${lm.name[lang]}`;
      btn.className =
        'h-4 w-4 rotate-45 cursor-pointer border border-[#30241C] shadow-sm transition-transform hover:scale-125 focus-visible:outline-2 focus-visible:outline-[#A63D2F]';
      btn.style.backgroundColor = CATEGORY_COLORS[lm.category];
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        onSelectDistrictRef.current(lm.districtSlug);
        onSelectLandmarkRef.current(lm);
      });

      wrapper.appendChild(btn);
      return new Marker({ element: wrapper, anchor: 'center' })
        .setLngLat([lm.longitude, lm.latitude])
        .addTo(map);
    });
  }, [category, mapReady, lang]);

  // Lazy-load real elevation terrain only when Terrain View is enabled
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady || !map.isStyleLoaded()) return;

    if (mode === 'terrain') {
      try {
        if (!map.getSource('bihar-terrain')) {
          map.addSource('bihar-terrain', {
            type: 'raster-dem',
            tiles: [MAP_CONFIG.terrainTileUrl],
            tileSize: 256,
            encoding: 'terrarium',
            maxzoom: 12,
          });
        }
        if (!map.getLayer('bihar-hillshade')) {
          map.addLayer(
            {
              id: 'bihar-hillshade',
              type: 'hillshade',
              source: 'bihar-terrain',
              paint: {
                'hillshade-shadow-color': '#5C4636',
                'hillshade-highlight-color': '#F5EBD8',
                'hillshade-exaggeration': 0.35,
              },
            },
            'bihar-districts-line',
          );
        }
        map.setTerrain({
          source: 'bihar-terrain',
          exaggeration: MAP_CONFIG.terrainExaggeration,
        });
        map.easeTo({
          pitch: prefersReducedMotion ? 0 : 42,
          duration: prefersReducedMotion ? 0 : 650,
        });
      } catch {
        onModeFallbackRef.current(
          lang === 'hi'
            ? 'स्थलाकृति डेटा लोड नहीं हो सका; मानक मानचित्र पर लौट रहे हैं।'
            : 'Elevation terrain tiles could not be loaded; reverting to Heritage Atlas.',
        );
      }

      const handleMapError = (e: MapLibreErrorEvent & { sourceId?: string }) => {
        if (e.sourceId === 'bihar-terrain') {
          map.setTerrain(null);
          onModeFallbackRef.current(
            lang === 'hi'
              ? 'बाह्य एलिवेशन टाइल्स उपलब्ध नहीं हैं; समतल मानचित्र प्रदर्शित है।'
              : 'External elevation tiles are unreachable; reverted to flat Heritage Atlas.',
          );
        }
      };

      map.on('error', handleMapError);
      return () => {
        map.off('error', handleMapError);
      };
    } else {
      map.setTerrain(null);
      if (map.getLayer('bihar-hillshade')) {
        map.removeLayer('bihar-hillshade');
      }
      map.easeTo({
        pitch: 0,
        duration: prefersReducedMotion ? 0 : 450,
      });
    }
  }, [mode, mapReady, prefersReducedMotion, lang]);

  if (!webglSupported) {
    return (
      <MapFallback
        selectedDistrictSlug={selectedDistrictSlug}
        onSelectDistrict={(slug) => onSelectDistrict(slug)}
      />
    );
  }

  const hoveredInfo = hoveredDistrict ? getDistrictBySlug(hoveredDistrict) : undefined;

  return (
    <div className="heritage-double-frame relative bg-surface p-2 sm:p-3">
      <div
        ref={containerRef}
        data-lenis-prevent
        className="relative h-[58vh] min-h-[380px] w-full overflow-hidden bg-background sm:h-[66vh]"
      />

      {hoveredInfo ? (
        <div
          aria-live="polite"
          className="pointer-events-none absolute top-5 left-5 z-10 border border-terracotta bg-surface/95 px-3 py-1.5 text-xs font-semibold text-text shadow-sm"
        >
          <span>{hoveredInfo.name[lang]}</span>
          <span className="ml-2 font-normal text-text-muted">
            {lang === 'hi' ? hoveredInfo.name.en : hoveredInfo.name.hi}
          </span>
        </div>
      ) : null}

      {MAP_CONFIG.geoAttribution || mode === 'terrain' ? (
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-terracotta/30 px-1 pt-2 text-[11px] text-text-muted">
          {MAP_CONFIG.geoAttribution ? <span>{MAP_CONFIG.geoAttribution}</span> : <span />}
          {mode === 'terrain' ? (
            <span>
              {MAP_CONFIG.terrainAttribution} • Exaggeration: {MAP_CONFIG.terrainExaggeration}×
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

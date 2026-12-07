export const HERITAGE_MAP_COLORS = {
  limeWash: '#F5EBD8',
  mudPlaster: '#E8D7B6',
  vermilion: '#A63D2F',
  forestGreen: '#345544',
  turmeric: '#CE982D',
  indigo: '#314D70',
  terracotta: '#B66A43',
  charcoal: '#30241C',
} as const;

export const MAP_CONFIG = {
  minZoom: 5.6,
  maxZoom: 12.5,
  terrainExaggeration: 1.5,
  terrainTileUrl: 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',
  terrainAttribution:
    'Elevation: AWS Open Data / Mapzen Terrarium DEM (SRTM, USGS, Copernicus — Public Domain)',
  geoAttribution: 'Boundaries: DataMeet Community Census 2011 (CC BY 2.5 India)',
  districtsGeoUrl: '/assets/geo/boundaries/bihar-districts.geojson',
  stateGeoUrl: '/assets/geo/boundaries/bihar-state.geojson',
} as const;

export function isWebGLAvailable(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl')),
    );
  } catch {
    return false;
  }
}

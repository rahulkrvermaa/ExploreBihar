export type GraphicsQuality = 'auto' | 'low' | 'medium' | 'high';

export const GRAPHICS_QUALITY_STORAGE_KEY = 'biharverse_quality_pref';

const VALID_QUALITIES = new Set<GraphicsQuality>(['auto', 'low', 'medium', 'high']);

export function loadGraphicsQuality(): GraphicsQuality {
  if (typeof window === 'undefined') return 'auto';
  try {
    const val = window.localStorage.getItem(GRAPHICS_QUALITY_STORAGE_KEY) as GraphicsQuality | null;
    return val && VALID_QUALITIES.has(val) ? val : 'auto';
  } catch {
    return 'auto';
  }
}

export function saveGraphicsQuality(quality: GraphicsQuality): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(GRAPHICS_QUALITY_STORAGE_KEY, quality);
  } catch {
    // Ignore storage quota errors
  }
}

export function getEffectivePixelRatio(quality: GraphicsQuality, isMobile: boolean): number {
  const nativeDpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
  switch (quality) {
    case 'low':
      return 1;
    case 'medium':
      return Math.min(nativeDpr, 1.35);
    case 'high':
      return Math.min(nativeDpr, 2);
    case 'auto':
    default:
      return isMobile ? Math.min(nativeDpr, 1.25) : Math.min(nativeDpr, 1.75);
  }
}

export function shouldUseAntialias(quality: GraphicsQuality, isMobile: boolean): boolean {
  if (quality === 'low') return false;
  if (quality === 'high') return true;
  return !isMobile;
}

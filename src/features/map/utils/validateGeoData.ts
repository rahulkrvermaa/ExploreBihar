import type { DistrictFeatureCollection } from '../types';

export interface GeoValidationResult {
  valid: boolean;
  districtCount: number;
  errors: string[];
}

function checkCoord(coord: unknown): boolean {
  if (!Array.isArray(coord) || coord.length < 2) return false;
  const [lng, lat] = coord;
  return (
    typeof lng === 'number' &&
    typeof lat === 'number' &&
    lng >= 83 &&
    lng <= 89 &&
    lat >= 24 &&
    lat <= 28
  );
}

function checkRing(ring: unknown): boolean {
  if (!Array.isArray(ring) || ring.length < 4) return false;
  return checkCoord(ring[0]) && checkCoord(ring[ring.length - 1]);
}

export function validateDistrictGeoJSON(data: unknown): GeoValidationResult {
  const errors: string[] = [];
  if (!data || typeof data !== 'object') {
    return { valid: false, districtCount: 0, errors: ['GeoJSON root is not an object'] };
  }

  const fc = data as Partial<DistrictFeatureCollection>;
  if (fc.type !== 'FeatureCollection' || !Array.isArray(fc.features)) {
    return { valid: false, districtCount: 0, errors: ['Invalid FeatureCollection structure'] };
  }

  if (fc.features.length !== 38) {
    errors.push(`Expected 38 district features, found ${fc.features.length}`);
  }

  const seenSlugs = new Set<string>();
  for (const feature of fc.features) {
    const slug = feature?.properties?.slug;
    if (!slug) {
      errors.push('Feature missing properties.slug');
      continue;
    }
    if (seenSlugs.has(slug)) {
      errors.push(`Duplicate district slug: ${slug}`);
    }
    seenSlugs.add(slug);

    const geom = feature?.geometry as { type?: string; coordinates?: unknown[] } | undefined;
    if (!geom || (geom.type !== 'Polygon' && geom.type !== 'MultiPolygon')) {
      errors.push(`Invalid geometry type for ${slug}: ${String(geom?.type)}`);
      continue;
    }

    if (geom.type === 'Polygon') {
      if (!Array.isArray(geom.coordinates) || !checkRing(geom.coordinates[0])) {
        errors.push(`Invalid Polygon coordinates for ${slug}`);
      }
    } else if (
      !Array.isArray(geom.coordinates) ||
      !checkRing((geom.coordinates[0] as unknown[] | undefined)?.[0])
    ) {
      errors.push(`Invalid MultiPolygon coordinates for ${slug}`);
    }
  }

  return {
    valid: errors.length === 0,
    districtCount: fc.features.length,
    errors,
  };
}

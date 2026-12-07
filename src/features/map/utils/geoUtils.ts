import bbox from '@turf/bbox';
import centroid from '@turf/centroid';
import type { LngLatBoundsLike } from 'maplibre-gl';
import type {
  DistrictCentroidLabel,
  DistrictFeatureCollection,
  DistrictGeoFeature,
} from '../types';

export function getCollectionBounds(fc: DistrictFeatureCollection): LngLatBoundsLike {
  const [minLng, minLat, maxLng, maxLat] = bbox(fc);
  return [
    [minLng, minLat],
    [maxLng, maxLat],
  ];
}

export function getFeatureBounds(feature: DistrictGeoFeature): LngLatBoundsLike {
  const [minLng, minLat, maxLng, maxLat] = bbox(feature);
  return [
    [minLng, minLat],
    [maxLng, maxLat],
  ];
}

export function computeDistrictCentroids(fc: DistrictFeatureCollection): DistrictCentroidLabel[] {
  return fc.features.map((feature) => {
    const pt = centroid(feature);
    const [lng = 85.1, lat = 25.6] = pt.geometry.coordinates;
    return {
      slug: feature.properties.slug,
      lng,
      lat,
    };
  });
}

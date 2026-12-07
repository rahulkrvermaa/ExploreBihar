import type { Feature, FeatureCollection, MultiPolygon, Polygon } from 'geojson';
import type { LandmarkCategory, VerifiedLandmark } from '@/data/landmarks';

export interface DistrictFeatureProperties {
  slug: string;
  districtId: string;
  sourceDistrictName: string;
  censusCode: string | null;
  state: string;
}

export type DistrictGeoFeature = Feature<Polygon | MultiPolygon, DistrictFeatureProperties>;
export type DistrictFeatureCollection = FeatureCollection<
  Polygon | MultiPolygon,
  DistrictFeatureProperties
>;

export interface DistrictCentroidLabel {
  slug: string;
  lng: number;
  lat: number;
}

export type MapMode = 'atlas' | 'terrain';

export interface AtlasFilterState {
  category: LandmarkCategory | 'all';
  searchQuery: string;
}

export interface SelectedGeoTarget {
  districtSlug: string | null;
  landmark: VerifiedLandmark | null;
}

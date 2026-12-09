import type { BilingualText, CameraConfig } from './index';

export interface ContentSource {
  id: string;
  institution: string;
  title: string;
  url: string;
  publicationDate?: string;
  accessDate: string;
  supportedClaim: string;
  verificationStatus: 'verified' | 'pending_verification';
}

export interface HistoricalEvent {
  id: string;
  era: 'BCE' | 'CE';
  yearSortKey: number;
  isApproximate: boolean;
  dateLabel: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  sourceIds: string[];
  relatedDistrictSlugs?: string[];
}

export interface DocumentarySection {
  id: string;
  title: BilingualText;
  body: BilingualText;
  mediaAssetIds?: string[];
  sourceIds: string[];
  uncertaintyNote?: BilingualText;
}

export interface ChapterStory {
  chapterSlug: string;
  openingQuoteOrNote: BilingualText;
  sections: DocumentarySection[];
  timelineEventIds: string[];
  landmarkIds: string[];
  sourceIds: string[];
  future3dExperienceId: string | null;
}

export type RegionalVariant =
  'mithila-folio' | 'magadha-chronicle' | 'anga-scroll' | 'heritage-ledger';

export interface DistrictStory {
  slug: string;
  regionalVariant: RegionalVariant;
  regionalTraditionLabel: BilingualText;
  officialWebsiteUrl: string;
  subtitle?: BilingualText;
  summary: BilingualText;
  historicalContext: BilingualText;
  geographyAndNature: BilingualText;
  livingCulture: BilingualText;
  placesToDiscover?: BilingualText;
  districtToday?: BilingualText;
  localFlavours?: BilingualText;
  interactiveExperience?: BilingualText;
  timelineEventIds: string[];
  landmarkIds: string[];
  sourceIds: string[];
  isPriorityDeepProfile: boolean;
  linguisticReviewStatus: 'reviewed' | 'pending_review';
}

export type DistrictContentVerification =
  | 'verified'
  | 'regional_attributed'
  | 'pending_verification';

export type FoodAssociationScope =
  | 'district-specific'
  | 'regional-cuisine'
  | 'statewide-cuisine';

export type GeneralAssociationScope = 'district-specific' | 'regional' | 'statewide';

export type FoodCategory =
  | 'dish'
  | 'sweet'
  | 'street-food'
  | 'beverage'
  | 'produce'
  | 'festival-food'
  | 'gi-tagged';

export type CultureCategory =
  | 'language'
  | 'folk-music'
  | 'folk-dance'
  | 'traditional-art'
  | 'handicraft'
  | 'customs'
  | 'occupation'
  | 'institution'
  | 'oral-history';

export type FestivalCategory =
  | 'district-fair'
  | 'religious'
  | 'seasonal'
  | 'harvest'
  | 'cultural-event';

export type HeritageCategory =
  | 'monument'
  | 'temple'
  | 'mosque-shrine'
  | 'buddhist'
  | 'jain'
  | 'sikh'
  | 'fort'
  | 'archaeological'
  | 'museum'
  | 'personality'
  | 'freedom-movement'
  | 'architecture';

export type SpecialtyCategory =
  | 'gi-registered'
  | 'odop'
  | 'handloom'
  | 'handicraft'
  | 'agriculture'
  | 'industry';

export interface DistrictFoodEntry {
  id: string;
  name: BilingualText;
  shortDescription: BilingualText;
  culturalSignificance?: BilingualText;
  category: FoodCategory;
  ingredients: BilingualText[];
  locality: BilingualText;
  districtSlug: string;
  associationScope: FoodAssociationScope;
  assetId?: string | null;
  sourceIds: string[];
  verificationStatus: DistrictContentVerification;
  lastVerifiedDate: string;
}

export interface DistrictCultureEntry {
  id: string;
  name: BilingualText;
  category: CultureCategory;
  description: BilingualText;
  districtSlug: string;
  associationScope: GeneralAssociationScope;
  assetId?: string | null;
  sourceIds: string[];
  verificationStatus: DistrictContentVerification;
  lastVerifiedDate: string;
}

export interface DistrictFestivalEntry {
  id: string;
  name: BilingualText;
  category: FestivalCategory;
  description: BilingualText;
  culturalSignificance: BilingualText;
  seasonOrMonth: BilingualText;
  seasonSortOrder: number;
  locations: BilingualText;
  rituals: BilingualText;
  associatedFoods: BilingualText;
  districtSlug: string;
  associationScope: GeneralAssociationScope;
  assetId?: string | null;
  sourceIds: string[];
  verificationStatus: DistrictContentVerification;
  lastVerifiedDate: string;
}

export interface DistrictHeritageEntry {
  id: string;
  name: BilingualText;
  category: HeritageCategory;
  description: BilingualText;
  period?: BilingualText;
  culturalSignificance?: BilingualText;
  location: BilingualText;
  coordinates?: { lat: number; lng: number };
  landmarkId?: string;
  districtSlug: string;
  associationScope: GeneralAssociationScope;
  assetId?: string | null;
  sourceIds: string[];
  verificationStatus: DistrictContentVerification;
  lastVerifiedDate: string;
}

export interface DistrictSpecialtyEntry {
  id: string;
  name: BilingualText;
  category: SpecialtyCategory;
  description: BilingualText;
  isGiRegistered: boolean;
  isOdop: boolean;
  giOrOdopNote?: BilingualText;
  districtSlug: string;
  associationScope: GeneralAssociationScope;
  assetId?: string | null;
  sourceIds: string[];
  verificationStatus: DistrictContentVerification;
  lastVerifiedDate: string;
}

export interface DistrictEnrichment {
  slug: string;
  foods: DistrictFoodEntry[];
  culturalTraditions: DistrictCultureEntry[];
  festivals: DistrictFestivalEntry[];
  heritageSites: DistrictHeritageEntry[];
  localSpecialties: DistrictSpecialtyEntry[];
}

export interface CulturalTradition {
  id: string;
  name: BilingualText;
  region: BilingualText;
  summary: BilingualText;
  assetIds: string[];
  sourceIds: string[];
}

export type Heritage3DPublicationStatus =
  | 'candidate'
  | 'awaiting-permission'
  | 'verified'
  | 'available'
  | 'unavailable'
  | 'failed-validation';

export type Heritage3DPermissionStatus =
  'approved' | 'awaiting-permission' | 'rejected' | 'not-available';

export interface ModelCameraPreset {
  id: string;
  label: BilingualText;
  position: [number, number, number];
  target: [number, number, number];
  fov?: number;
}

export interface ModelHotspot {
  id: string;
  position: [number, number, number];
  cameraPresetId?: string;
  label: BilingualText;
  description: BilingualText;
  sourceReference: string;
  visible: boolean;
}

export interface Heritage3DExperience {
  id: string;
  landmarkId: string;
  districtId: string;
  title: BilingualText;
  description: BilingualText;
  captureMethod: string;
  captureTechnology: string;
  reconstructionDate: string | null;
  reconstructionIdentifier: string | null;
  modelFormat: string;
  modelPath: string | null;
  modelSizeBytes: number | null;
  fileSize: string | null;
  modelChecksumSha256: string | null;
  modelSource: string;
  creator: string;
  license: string;
  licenseUrl: string;
  permissionStatus: Heritage3DPermissionStatus;
  developmentOnly: boolean;
  commercialUseAllowed: boolean;
  publicDistributionAllowed: boolean;
  derivativeDistributionAllowed: boolean;
  originalSource: string;
  originalLicence: string;
  attribution: string;
  checksum: string | null;
  acquisitionMethod: string;
  provenanceStatus: 'verified' | 'candidate' | 'pending';
  modificationRestrictions: BilingualText;
  previewAssetId: string | null;
  cameraConfig: CameraConfig;
  cameraPresets: ModelCameraPreset[];
  coordinateSystemNote: BilingualText;
  hotspots: ModelHotspot[];
  reconstructionLimitations: BilingualText;
  publicationStatus: Heritage3DPublicationStatus;
  verificationStatus:
    'candidate_non_commercial' | 'planned' | 'approved' | 'synthetic_test_fixture';
}

export type Language = 'en' | 'hi';

export interface BilingualText {
  en: string;
  hi: string;
}

export type VerificationStatus = 'verified' | 'pending_verification' | 'placeholder';
export type LicenseVerificationStatus = 'verified' | 'pending' | 'rejected';

export interface SourceReference {
  title: string;
  organization: string;
  url: string;
  verifiedDate?: string;
}

export interface CameraConfig {
  position: [number, number, number];
  target: [number, number, number];
  fov?: number;
}

export interface AudioConfig {
  trackAssetId: string | null;
  ambientLabel: BilingualText | null;
}

export interface Chapter {
  id: string;
  slug: string;
  sequence: string;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  relatedDistrictSlugs: string[];
  assetIds: string[];
  sources: SourceReference[];
  verificationStatus: VerificationStatus;
  cameraConfig: CameraConfig | null;
  audioConfig: AudioConfig | null;
}

export interface DistrictCoordinates {
  lat: number;
  lng: number;
}

export interface District {
  id: string;
  slug: string;
  name: BilingualText;
  alternativeNames: string[];
  headquarters: BilingualText | null;
  division: BilingualText | null;
  description: BilingualText | null;
  coordinates: DistrictCoordinates | null;
  boundaryRef: string | null;
  heritageLocations: BilingualText[];
  naturalAttractions: BilingualText[];
  culturalInfo: BilingualText | null;
  relatedChapterSlugs: string[];
  mediaAssetIds: string[];
  sources: SourceReference[];
  verificationStatus: VerificationStatus;
}

export type AssetType = 'image' | 'video' | 'model' | 'splat' | 'audio' | 'geo' | 'font';

export interface ResponsiveSource {
  width: number;
  height: number;
  path: string;
  sizeBytes: number;
}

export interface VideoMetadata {
  durationSeconds?: number;
  resolution?: string;
  frameRate?: number;
  posterPath?: string;
  codecs?: string[];
}

export interface Model3DMetadata {
  modelFormat: string;
  modelSource: string;
  captureMethod: string;
  modelLicense: string;
  textureInfo: string;
  geometrySize: string;
  limitations: string;
}

export interface AssetRecord {
  id: string;
  type: AssetType;
  category?: string;
  title: BilingualText;
  districtId?: string | null;
  actualLocation: string;
  localPath: string | null;
  originalSourceUrl: string | null;
  originalFileDescriptionUrl?: string | null;
  originalDownloadUrl?: string | null;
  creator: string | null;
  copyrightHolder: string | null;
  license: string;
  licenseUrl?: string | null;
  requiredAttribution: string | null;
  modificationInfo: string | null;
  verificationStatus: VerificationStatus;
  licenseVerificationStatus?: LicenseVerificationStatus;
  altText: BilingualText;
  dimensions?: {
    width: number;
    height: number;
  } | null;
  optimizedDimensions?: {
    width: number;
    height: number;
  } | null;
  fileSizeBytes?: number | null;
  mimeType?: string | null;
  sha256?: string | null;
  downloadDate?: string | null;
  relatedChapters?: string[];
  responsiveSources?: ResponsiveSource[];
  videoMeta?: VideoMetadata | null;
  model3dMeta?: Model3DMetadata | null;
}

export type SceneTransitionType =
  | 'wall-opening'
  | 'gateway-mask'
  | 'full-bleed-zoom'
  | 'asymmetric-folio'
  | 'gallery-sequence'
  | 'calm-contemplation'
  | 'architectural-detail'
  | 'documentary-video'
  | 'living-mural'
  | 'modern-transition';

export interface SceneMotionSpec {
  scaleFrom: number;
  scaleTo: number;
  parallaxY: number;
  scrub: boolean | number;
}

export interface CinematicSceneConfig {
  id: string;
  order: number;
  chapterId: string | null;
  environment: 'wall' | 'documentary' | 'hybrid';
  mediaAssetIds: string[];
  heading: BilingualText;
  description: BilingualText;
  transitionType: SceneTransitionType;
  desktopAnimation: SceneMotionSpec;
  mobileAnimation: SceneMotionSpec;
  scrollDurationVh: number;
  attributionConfig: {
    showInline: boolean;
    variant: 'overlay-pill' | 'folio-caption';
  };
  reducedMotionConfig: {
    mode: 'static' | 'crossfade';
  };
}

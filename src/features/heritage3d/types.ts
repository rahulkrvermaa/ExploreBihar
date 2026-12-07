export type {
  Heritage3DExperience,
  Heritage3DPermissionStatus,
  Heritage3DPublicationStatus,
  ModelCameraPreset,
  ModelHotspot,
} from '@/types/content';

export type ViewerMode = 'guided' | 'free';

export interface ModelLoadProgress {
  loaded: number;
  total: number;
  percent: number | null;
}

export interface ViewerTelemetry {
  drawCalls: number;
  triangles: number;
  geometries: number;
  textures: number;
  devicePixelRatio: number;
}

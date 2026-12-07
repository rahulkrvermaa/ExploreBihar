import * as THREE from 'three';

export function isWebGLAvailable(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return (
      Boolean(
        window.WebGL2RenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('experimental-webgl')),
      ) || Boolean(window.WebGLRenderingContext && canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export function validateLocalModelPath(
  modelPath: string | null | undefined,
  allowPrivateAssets = Boolean(import.meta.env.VITE_PRIVATE_ASSETS_ENABLED),
): modelPath is string {
  if (!modelPath) return false;
  if (modelPath.includes('..') || modelPath.includes('://')) return false;
  const isValidExt = modelPath.endsWith('.glb') || modelPath.endsWith('.gltf');
  if (!isValidExt) return false;
  if (modelPath.startsWith('/assets/models/')) return true;
  if (
    allowPrivateAssets &&
    (modelPath.startsWith('/private-assets/models/') ||
      modelPath.startsWith('/private-assets/fixtures/'))
  ) {
    return true;
  }
  return false;
}

export function validateLocalSplatPath(
  splatPath: string | null | undefined,
  allowPrivateAssets = Boolean(import.meta.env.VITE_PRIVATE_ASSETS_ENABLED),
): splatPath is string {
  if (!splatPath) return false;
  if (splatPath.includes('..') || splatPath.includes('://')) return false;
  const isValidExt =
    splatPath.endsWith('.compressed.ply') ||
    splatPath.endsWith('.ply') ||
    splatPath.endsWith('.splat');
  if (!isValidExt) return false;
  if (splatPath.startsWith('/assets/splats/')) return true;
  return allowPrivateAssets && splatPath.startsWith('/private-assets/splats/');
}

export interface SafeCameraBounds {
  center: THREE.Vector3;
  radius: number;
  minDistance: number;
  maxDistance: number;
}

export function computeSafeCameraBounds(object: THREE.Object3D): SafeCameraBounds {
  const box = new THREE.Box3().setFromObject(object);
  if (box.isEmpty()) {
    return {
      center: new THREE.Vector3(0, 0, 0),
      radius: 1.5,
      minDistance: 1.2,
      maxDistance: 12,
    };
  }
  const sphere = new THREE.Sphere();
  box.getBoundingSphere(sphere);
  const radius = Math.max(sphere.radius, 0.5);
  return {
    center: sphere.center,
    radius,
    minDistance: Math.max(radius * 1.15, 0.8),
    maxDistance: Math.max(radius * 6, 8),
  };
}

export function disposeObject3D(root: THREE.Object3D): void {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    if (mesh.material) {
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const mat of materials) {
        for (const value of Object.values(mat)) {
          if (value && typeof value === 'object' && 'isTexture' in value) {
            (value as THREE.Texture).dispose();
          }
        }
        mat.dispose();
      }
    }
  });
}

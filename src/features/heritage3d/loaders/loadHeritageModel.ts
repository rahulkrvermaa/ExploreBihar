import type { Group, WebGLRenderer } from 'three';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';
import type { ModelLoadProgress } from '../types';
import { validateLocalModelPath } from '../utils/webgl';

export interface LoadedHeritageModel {
  scene: Group;
  meshCount: number;
  triangleCount: number;
}

export async function loadHeritageModel(
  modelPath: string,
  options: {
    renderer?: WebGLRenderer;
    signal?: AbortSignal;
    onProgress?: (progress: ModelLoadProgress) => void;
  } = {},
): Promise<LoadedHeritageModel> {
  if (!validateLocalModelPath(modelPath)) {
    throw new Error(`Rejected unapproved or invalid local model path: ${String(modelPath)}`);
  }

  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);

  let ktx2Loader: KTX2Loader | null = null;
  if (options.renderer) {
    ktx2Loader = new KTX2Loader();
    ktx2Loader.setTranscoderPath('/assets/decoders/basis/');
    ktx2Loader.detectSupport(options.renderer);
    loader.setKTX2Loader(ktx2Loader);
  }

  try {
    const response = await fetch(modelPath, { signal: options.signal });
    if (!response.ok) {
      throw new Error(`Failed to fetch model (${response.status}): ${modelPath}`);
    }

    const contentLength = Number(response.headers.get('content-length') ?? 0);
    const buffer = await response.arrayBuffer();
    if (options.signal?.aborted) {
      throw new DOMException('Model load aborted', 'AbortError');
    }

    options.onProgress?.({
      loaded: buffer.byteLength,
      total: contentLength || buffer.byteLength,
      percent: 100,
    });

    const gltf = await loader.parseAsync(
      buffer,
      modelPath.slice(0, modelPath.lastIndexOf('/') + 1),
    );
    let meshCount = 0;
    let triangleCount = 0;

    gltf.scene.traverse((obj) => {
      if ('isMesh' in obj && obj.isMesh) {
        meshCount += 1;
        const geo = (
          obj as {
            geometry?: { index?: { count: number }; attributes?: { position?: { count: number } } };
          }
        ).geometry;
        if (geo?.index) {
          triangleCount += Math.floor(geo.index.count / 3);
        } else if (geo?.attributes?.position) {
          triangleCount += Math.floor(geo.attributes.position.count / 3);
        }
      }
    });

    return {
      scene: gltf.scene,
      meshCount,
      triangleCount,
    };
  } finally {
    ktx2Loader?.dispose();
  }
}

import { ExternalLink, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import * as pc from 'playcanvas';
import { useCallback, useEffect, useRef, useState } from 'react';
import { HeritageFrame } from '@/components/heritage/HeritageFrame';
import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder';
import { getAssetById } from '@/data/assets';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { Language } from '@/types';
import type { Heritage3DExperience } from '../types';
import { isWebGLAvailable, validateLocalSplatPath } from '../utils/webgl';
import {
  getEffectivePixelRatio,
  loadGraphicsQuality,
  saveGraphicsQuality,
  type GraphicsQuality,
} from '../utils/quality';

interface GaussianSplatViewerProps {
  experience: Heritage3DExperience;
  lang: Language;
  onReturnToPhoto?: () => void;
}

export function GaussianSplatViewer({
  experience,
  lang,
  onReturnToPhoto,
}: GaussianSplatViewerProps) {
  const prefersReducedMotion = useReducedMotion();
  const hostRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<pc.Application | null>(null);
  const cameraEntityRef = useRef<pc.Entity | null>(null);
  const orbitRef = useRef({
    yaw: 0.15,
    pitch: 0.18,
    distance: 2.9,
    target: new pc.Vec3(
      experience.cameraConfig.target[0],
      experience.cameraConfig.target[1],
      experience.cameraConfig.target[2],
    ),
  });

  const [webglSupported] = useState(() => isWebGLAvailable());
  const [status, setStatus] = useState<'loading' | 'ready' | 'error' | 'unavailable'>(() => {
    if (experience.developmentOnly && !import.meta.env.VITE_PRIVATE_ASSETS_ENABLED) {
      return 'unavailable';
    }
    if (!experience.modelPath || !validateLocalSplatPath(experience.modelPath)) {
      return 'unavailable';
    }
    if (experience.permissionStatus !== 'approved') {
      return 'unavailable';
    }
    return 'loading';
  });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activePresetId, setActivePresetId] = useState(
    experience.cameraPresets[0]?.id ?? 'splat-front',
  );
  const [quality, setQuality] = useState<GraphicsQuality>(() => loadGraphicsQuality());

  const posterAsset = experience.previewAssetId
    ? getAssetById(experience.previewAssetId)
    : undefined;

  const updateCameraTransform = useCallback(() => {
    const cam = cameraEntityRef.current;
    if (!cam) return;
    const { yaw, pitch, distance, target } = orbitRef.current;
    const clampedPitch = Math.max(-0.55, Math.min(0.85, pitch));
    const clampedDist = Math.max(1.2, Math.min(8.5, distance));
    const x = target.x + clampedDist * Math.cos(clampedPitch) * Math.sin(yaw);
    const y = target.y + clampedDist * Math.sin(clampedPitch);
    const z = target.z + clampedDist * Math.cos(clampedPitch) * Math.cos(yaw);
    cam.setPosition(x, y, z);
    cam.lookAt(target);
  }, []);

  const handleReset = useCallback(() => {
    orbitRef.current.yaw = 0.15;
    orbitRef.current.pitch = 0.18;
    orbitRef.current.distance = 2.9;
    orbitRef.current.target.set(
      experience.cameraConfig.target[0],
      experience.cameraConfig.target[1],
      experience.cameraConfig.target[2],
    );
    setActivePresetId(experience.cameraPresets[0]?.id ?? 'splat-front');
    updateCameraTransform();
  }, [experience.cameraConfig.target, experience.cameraPresets, updateCameraTransform]);

  const handleZoom = useCallback(
    (delta: number) => {
      orbitRef.current.distance = Math.max(1.2, Math.min(8.5, orbitRef.current.distance + delta));
      updateCameraTransform();
    },
    [updateCameraTransform],
  );

  const handlePreset = useCallback(
    (presetId: string, pos: [number, number, number], target: [number, number, number]) => {
      setActivePresetId(presetId);
      const t = new pc.Vec3(target[0], target[1], target[2]);
      const offset = new pc.Vec3(pos[0] - t.x, pos[1] - t.y, pos[2] - t.z);
      const dist = Math.max(1.2, Math.min(8.5, offset.length()));
      orbitRef.current.target.copy(t);
      orbitRef.current.distance = dist;
      orbitRef.current.pitch = Math.asin(Math.max(-0.9, Math.min(0.9, offset.y / dist)));
      orbitRef.current.yaw = Math.atan2(offset.x, offset.z);
      updateCameraTransform();
    },
    [updateCameraTransform],
  );

  useEffect(() => {
    if (!webglSupported) return;
    if (experience.developmentOnly && !import.meta.env.VITE_PRIVATE_ASSETS_ENABLED) return;
    if (!experience.modelPath || !validateLocalSplatPath(experience.modelPath)) return;
    if (experience.permissionStatus !== 'approved') return;

    const host = hostRef.current;
    if (!host) return;

    const canvas = document.createElement('canvas');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    host.innerHTML = '';
    host.appendChild(canvas);

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const dpr = getEffectivePixelRatio(loadGraphicsQuality(), isMobile);

    const app = new pc.Application(canvas, {
      graphicsDeviceOptions: {
        antialias: false,
        alpha: true,
        powerPreference: 'high-performance',
      },
    });
    app.setCanvasFillMode(pc.FILLMODE_NONE);
    app.setCanvasResolution(pc.RESOLUTION_AUTO);
    app.graphicsDevice.maxPixelRatio = dpr;
    app.resizeCanvas(host.clientWidth || 640, host.clientHeight || 420);
    app.start();
    appRef.current = app;

    const cameraEntity = new pc.Entity('splat-camera');
    cameraEntity.addComponent('camera', {
      clearColor: new pc.Color(0.9, 0.82, 0.69, 1),
      fov: experience.cameraConfig.fov ?? 60,
      nearClip: 0.05,
      farClip: 100,
    });
    app.root.addChild(cameraEntity);
    cameraEntityRef.current = cameraEntity;
    updateCameraTransform();

    let disposed = false;
    const asset = new pc.Asset(experience.id, 'gsplat', {
      url: experience.modelPath,
      filename: 'manokamna-temple-sep2024.compressed.ply',
    });

    asset.on('load', () => {
      if (disposed) return;
      const splatEntity = new pc.Entity('manokamna-gsplat');
      splatEntity.addComponent('gsplat', { asset });
      // Align Project Tirtha Z-up splat capture upright and centered in viewport
      splatEntity.setEulerAngles(-90, 0, 0);
      splatEntity.setLocalPosition(0, -0.9, 0);
      app.root.addChild(splatEntity);
      setStatus('ready');
    });

    asset.on('error', (err: string) => {
      if (disposed) return;
      setStatus('error');
      setErrorMsg(err || 'Failed to load Gaussian Splat dataset.');
    });

    app.assets.add(asset);
    app.assets.load(asset);

    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      orbitRef.current.yaw -= dx * 0.006;
      orbitRef.current.pitch += dy * 0.006;
      updateCameraTransform();
    };
    const onPointerUp = () => {
      dragging = false;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      handleZoom(e.deltaY > 0 ? 0.35 : -0.35);
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('wheel', onWheel, { passive: false });

    const resizeObserver = new ResizeObserver(() => {
      if (disposed || !host) return;
      app.resizeCanvas(host.clientWidth || 640, host.clientHeight || 420);
    });
    resizeObserver.observe(host);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        app.autoRender = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(host);

    return () => {
      disposed = true;
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('wheel', onWheel);
      app.destroy();
      appRef.current = null;
      cameraEntityRef.current = null;
    };
  }, [
    experience.cameraConfig.fov,
    experience.developmentOnly,
    experience.id,
    experience.modelPath,
    experience.permissionStatus,
    handleZoom,
    prefersReducedMotion,
    updateCameraTransform,
    webglSupported,
  ]);

  const showFallback = !webglSupported || status === 'unavailable' || status === 'error';

  return (
    <HeritageFrame className="p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-primary uppercase">
            {lang === 'hi'
              ? 'मोड B · फोटोरियलिस्टिक गॉसियन स्प्लैटिंग'
              : 'Mode B · Photorealistic Gaussian Splatting'}
          </p>
          <h2 className="font-display text-xl text-text sm:text-2xl">{experience.title[lang]}</h2>
        </div>

        {!showFallback && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-label={lang === 'hi' ? 'ज़ूम इन' : 'Zoom in'}
              onClick={() => handleZoom(-0.4)}
              className="inline-flex h-8 w-8 items-center justify-center border border-border bg-background text-text hover:border-primary hover:text-primary"
            >
              <ZoomIn className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={lang === 'hi' ? 'ज़ूम आउट' : 'Zoom out'}
              onClick={() => handleZoom(0.4)}
              className="inline-flex h-8 w-8 items-center justify-center border border-border bg-background text-text hover:border-primary hover:text-primary"
            >
              <ZoomOut className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={lang === 'hi' ? 'कैमरा रीसेट करें' : 'Reset camera view'}
              onClick={handleReset}
              className="inline-flex items-center gap-1 border border-border bg-background px-2.5 py-1 text-xs font-medium text-text hover:border-primary hover:text-primary"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'hi' ? 'रीसेट' : 'Reset'}</span>
            </button>
            <label className="inline-flex items-center gap-1.5 border border-border bg-background px-2 py-1 text-[11px] font-medium text-text">
              <span>{lang === 'hi' ? 'गुणवत्ता' : 'Quality'}</span>
              <select
                aria-label={lang === 'hi' ? 'ग्राफ़िक्स गुणवत्ता' : 'Graphics quality'}
                value={quality}
                onChange={(e) => {
                  const next = e.target.value as GraphicsQuality;
                  setQuality(next);
                  saveGraphicsQuality(next);
                  if (appRef.current) {
                    const mobile = typeof window !== 'undefined' && window.innerWidth < 768;
                    appRef.current.graphicsDevice.maxPixelRatio = getEffectivePixelRatio(
                      next,
                      mobile,
                    );
                  }
                }}
                className="bg-transparent text-[11px] font-semibold text-primary focus:outline-none"
              >
                <option value="auto">{lang === 'hi' ? 'स्वतः' : 'Auto'}</option>
                <option value="low">{lang === 'hi' ? 'कम' : 'Low'}</option>
                <option value="medium">{lang === 'hi' ? 'मध्यम' : 'Medium'}</option>
                <option value="high">{lang === 'hi' ? 'उच्च' : 'High'}</option>
              </select>
            </label>
          </div>
        )}
      </div>

      {showFallback ? (
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <MediaPlaceholder
              title={experience.title[lang]}
              note={experience.reconstructionLimitations[lang]}
              asset={posterAsset}
              aspectRatio="4/3"
            />
          </div>
          <div className="space-y-4 lg:col-span-6">
            <p className="border-l-4 border-primary bg-background/85 p-4 text-sm text-text-muted">
              {errorMsg ?? experience.reconstructionLimitations[lang]}
            </p>
            {experience.modelSource.startsWith('http') && (
              <a
                href={experience.modelSource}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-primary bg-primary px-4 py-2 text-xs font-semibold text-surface hover:bg-text"
              >
                <span>{lang === 'hi' ? 'मूल स्रोत दर्शक खोलें' : 'Open Original External Viewer'}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      ) : (
        <div className="relative">
          <div
            ref={hostRef}
            aria-label={experience.title[lang]}
            role="region"
            className="relative h-[360px] w-full overflow-hidden border border-border bg-background/90 sm:h-[480px]"
          />

          {status === 'loading' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/85 p-6 text-center">
              <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                {lang === 'hi'
                  ? 'गॉसियन स्प्लैट दृश्य लोड हो रहा है (34.93 MB)…'
                  : 'Loading Gaussian Splatting Capture (34.93 MB)…'}
              </p>
              {onReturnToPhoto && (
                <button
                  type="button"
                  onClick={onReturnToPhoto}
                  className="mt-4 border border-primary/50 bg-surface px-3.5 py-1.5 text-xs font-medium text-primary hover:bg-primary hover:text-surface"
                >
                  {lang === 'hi' ? 'छायाचित्र मोड पर लौटें' : 'Return to Photography / Mode A'}
                </button>
              )}
            </div>
          )}

          {experience.cameraPresets.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {experience.cameraPresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handlePreset(preset.id, preset.position, preset.target)}
                  className={`border px-3 py-1.5 text-xs font-medium transition-colors ${
                    activePresetId === preset.id
                      ? 'border-primary bg-primary text-surface'
                      : 'border-border bg-background text-text hover:border-primary hover:text-primary'
                  }`}
                >
                  {preset.label[lang]}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </HeritageFrame>
  );
}

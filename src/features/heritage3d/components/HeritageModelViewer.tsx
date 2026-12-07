import {
  Compass,
  ExternalLink,
  Maximize2,
  Minimize2,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
import { HeritageFrame } from '@/components/heritage/HeritageFrame';
import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder';
import { getAssetById } from '@/data/assets';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { Language } from '@/types';
import { loadHeritageModel } from '../loaders/loadHeritageModel';
import type {
  Heritage3DExperience,
  ModelHotspot,
  ModelLoadProgress,
  ViewerMode,
  ViewerTelemetry,
} from '../types';
import {
  computeSafeCameraBounds,
  disposeObject3D,
  isWebGLAvailable,
  validateLocalModelPath,
} from '../utils/webgl';
import {
  getEffectivePixelRatio,
  loadGraphicsQuality,
  saveGraphicsQuality,
  shouldUseAntialias,
  type GraphicsQuality,
} from '../utils/quality';

interface HeritageModelViewerProps {
  experience: Heritage3DExperience;
  lang: Language;
  enableGuidedScroll?: boolean;
}

interface ProjectedHotspot {
  hotspot: ModelHotspot;
  x: number;
  y: number;
  visible: boolean;
}

export function HeritageModelViewer({
  experience,
  lang,
  enableGuidedScroll = true,
}: HeritageModelViewerProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const hotspotsRef = useRef<ModelHotspot[]>(experience.hotspots);
  const langRef = useRef<Language>(lang);

  const [webglSupported] = useState(() => isWebGLAvailable());
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error' | 'unavailable'>(
    () => {
      if (experience.developmentOnly && !import.meta.env.VITE_PRIVATE_ASSETS_ENABLED) {
        return 'unavailable';
      }
      if (!experience.modelPath || !validateLocalModelPath(experience.modelPath)) {
        return 'unavailable';
      }
      if (experience.permissionStatus !== 'approved') {
        return 'unavailable';
      }
      return 'loading';
    },
  );
  const [progress, setProgress] = useState<ModelLoadProgress>({
    loaded: 0,
    total: 0,
    percent: null,
  });
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [mode, setMode] = useState<ViewerMode>(() =>
    enableGuidedScroll && !prefersReducedMotion && experience.cameraPresets.length > 1
      ? 'guided'
      : 'free',
  );
  const [activePresetId, setActivePresetId] = useState<string>(
    experience.cameraPresets[0]?.id ?? 'default',
  );
  const [activeHotspot, setActiveHotspot] = useState<ModelHotspot | null>(null);
  const [projectedHotspots, setProjectedHotspots] = useState<ProjectedHotspot[]>([]);
  const [telemetry, setTelemetry] = useState<ViewerTelemetry | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [quality, setQuality] = useState<GraphicsQuality>(() => loadGraphicsQuality());

  const posterAsset = experience.previewAssetId
    ? getAssetById(experience.previewAssetId)
    : undefined;

  useEffect(() => {
    hotspotsRef.current = experience.hotspots;
    langRef.current = lang;
  }, [experience.hotspots, lang]);

  const applyCameraPreset = useCallback(
    (
      position: [number, number, number],
      target: [number, number, number],
      fov?: number,
      presetId?: string,
    ) => {
      const camera = cameraRef.current;
      const controls = controlsRef.current;
      if (!camera || !controls) return;

      if (presetId) setActivePresetId(presetId);

      if (prefersReducedMotion) {
        camera.position.set(...position);
        controls.target.set(...target);
        if (fov) {
          camera.fov = fov;
          camera.updateProjectionMatrix();
        }
        controls.update();
        return;
      }

      gsap.to(camera.position, {
        x: position[0],
        y: position[1],
        z: position[2],
        duration: 0.9,
        ease: 'power2.out',
      });
      gsap.to(controls.target, {
        x: target[0],
        y: target[1],
        z: target[2],
        duration: 0.9,
        ease: 'power2.out',
        onUpdate: () => controls.update(),
      });
    },
    [prefersReducedMotion],
  );

  const handleResetView = useCallback(() => {
    const initial = experience.cameraPresets[0] ?? {
      id: 'default',
      position: experience.cameraConfig.position,
      target: experience.cameraConfig.target,
      fov: experience.cameraConfig.fov ?? 42,
    };
    applyCameraPreset(initial.position, initial.target, initial.fov, initial.id);
    setActiveHotspot(null);
  }, [applyCameraPreset, experience.cameraConfig, experience.cameraPresets]);

  const handleZoom = useCallback((factor: number) => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;
    const offset = camera.position.clone().sub(controls.target);
    const nextLength = THREE.MathUtils.clamp(
      offset.length() * factor,
      controls.minDistance,
      controls.maxDistance,
    );
    offset.setLength(nextLength);
    camera.position.copy(controls.target).add(offset);
    controls.update();
  }, []);

  const handleToggleFullscreen = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.()
        .then(() => setIsFullscreen(true))
        .catch(() => {});
    } else {
      document
        .exitFullscreen?.()
        .then(() => setIsFullscreen(false))
        .catch(() => {});
    }
  }, []);

  useEffect(() => {
    if (!webglSupported) return;
    if (experience.developmentOnly && !import.meta.env.VITE_PRIVATE_ASSETS_ENABLED) return;
    if (!experience.modelPath || !validateLocalModelPath(experience.modelPath)) return;
    if (experience.permissionStatus !== 'approved') return;

    const host = canvasHostRef.current;
    if (!host) return;

    const abortController = new AbortController();
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const dpr = getEffectivePixelRatio(loadGraphicsQuality(), isMobile);

    const renderer = new THREE.WebGLRenderer({
      antialias: shouldUseAntialias(loadGraphicsQuality(), isMobile),
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(dpr);
    renderer.setSize(host.clientWidth || 640, host.clientHeight || 420);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    host.innerHTML = '';
    host.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      experience.cameraConfig.fov ?? 42,
      (host.clientWidth || 640) / (host.clientHeight || 420),
      0.1,
      200,
    );
    camera.position.set(...experience.cameraConfig.position);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minPolarAngle = 0.15;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.target.set(...experience.cameraConfig.target);
    controls.enabled = mode === 'free';
    controls.update();
    controlsRef.current = controls;

    // Restrained neutral museum lighting to preserve captured textures
    const ambient = new THREE.AmbientLight(0xffffff, 1.0);
    const hemi = new THREE.HemisphereLight(0xf5ebd8, 0x8d7964, 0.55);
    const dir = new THREE.DirectionalLight(0xfff9ef, 0.75);
    dir.position.set(5, 10, 6);
    scene.add(ambient, hemi, dir);

    let rafId = 0;
    let isOffscreen = false;
    let disposed = false;
    let guidedTrigger: ScrollTrigger | null = null;
    let guidedTimeline: gsap.core.Timeline | null = null;

    const updateHotspots = () => {
      if (!host || hotspotsRef.current.length === 0) return;
      const width = host.clientWidth || 1;
      const height = host.clientHeight || 1;
      const next: ProjectedHotspot[] = hotspotsRef.current
        .filter((h) => h.visible)
        .map((hotspot) => {
          const v = new THREE.Vector3(...hotspot.position).project(camera);
          const inFront = v.z >= -1 && v.z <= 1;
          return {
            hotspot,
            x: (v.x * 0.5 + 0.5) * width,
            y: (-v.y * 0.5 + 0.5) * height,
            visible: inFront,
          };
        });
      setProjectedHotspots(next);
    };

    const animate = () => {
      if (disposed) return;
      rafId = window.requestAnimationFrame(animate);
      if (isOffscreen) return;
      controls.update();
      renderer.render(scene, camera);
      updateHotspots();
    };

    const resizeObserver = new ResizeObserver(() => {
      if (!host || disposed) return;
      const w = host.clientWidth || 640;
      const h = host.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(host);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isOffscreen = !entries[0]?.isIntersecting;
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(host);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setStatus('error');
      setErrorMessage(
        langRef.current === 'hi'
          ? 'WebGL संदर्भ बाधित हुआ। नीचे सत्यापित छायाचित्र देखें।'
          : 'WebGL context was lost. Showing verified photographic fallback.',
      );
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    loadHeritageModel(experience.modelPath, {
      renderer,
      signal: abortController.signal,
      onProgress: (p) => setProgress(p),
    })
      .then((loaded) => {
        if (disposed) {
          disposeObject3D(loaded.scene);
          return;
        }
        scene.add(loaded.scene);
        const bounds = computeSafeCameraBounds(loaded.scene);
        controls.minDistance = bounds.minDistance;
        controls.maxDistance = bounds.maxDistance;
        controls.update();

        setTelemetry({
          drawCalls: renderer.info.render.calls,
          triangles: loaded.triangleCount,
          geometries: renderer.info.memory.geometries,
          textures: renderer.info.memory.textures,
          devicePixelRatio: dpr,
        });
        setStatus('ready');

        if (
          enableGuidedScroll &&
          !prefersReducedMotion &&
          experience.cameraPresets.length > 1 &&
          containerRef.current
        ) {
          guidedTimeline = gsap.timeline({ paused: true });
          for (const preset of experience.cameraPresets.slice(1)) {
            guidedTimeline.to(camera.position, {
              x: preset.position[0],
              y: preset.position[1],
              z: preset.position[2],
              duration: 1,
              ease: 'none',
            });
            guidedTimeline.to(
              controls.target,
              {
                x: preset.target[0],
                y: preset.target[1],
                z: preset.target[2],
                duration: 1,
                ease: 'none',
                onUpdate: () => controls.update(),
              },
              '<',
            );
          }

          guidedTrigger = ScrollTrigger.create({
            trigger: containerRef.current,
            start: 'top center',
            end: 'bottom center',
            scrub: 0.8,
            animation: guidedTimeline,
            onLeave: () => {
              setMode('free');
              controls.enabled = true;
            },
          });
        }

        animate();
      })
      .catch((err: unknown) => {
        if (disposed) return;
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setStatus('error');
        setErrorMessage(err instanceof Error ? err.message : 'Unable to load 3D model.');
      });

    return () => {
      disposed = true;
      abortController.abort();
      window.cancelAnimationFrame(rafId);
      guidedTrigger?.kill();
      guidedTimeline?.kill();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      controls.dispose();
      disposeObject3D(scene);
      renderer.dispose();
      rendererRef.current = null;
      cameraRef.current = null;
      controlsRef.current = null;
    };
  }, [
    enableGuidedScroll,
    experience.cameraConfig,
    experience.cameraPresets,
    experience.developmentOnly,
    experience.modelPath,
    experience.permissionStatus,
    mode,
    prefersReducedMotion,
    webglSupported,
  ]);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.enabled = mode === 'free';
    }
  }, [mode]);

  useEffect(() => {
    saveGraphicsQuality(quality);
    const renderer = rendererRef.current;
    if (!renderer) return;
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const nextDpr = getEffectivePixelRatio(quality, isMobile);
    renderer.setPixelRatio(nextDpr);
    setTelemetry((prev) => (prev ? { ...prev, devicePixelRatio: nextDpr } : prev));
  }, [quality]);

  const showFallback = !webglSupported || status === 'unavailable' || status === 'error';

  return (
    <div ref={containerRef} className="space-y-6">
      <HeritageFrame className="p-4 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-primary uppercase">
              {experience.verificationStatus === 'synthetic_test_fixture'
                ? lang === 'hi'
                  ? 'विकास परीक्षण फिक्स्चर (गैर-उत्पादन)'
                  : 'Synthetic Test Fixture (Non-Production)'
                : lang === 'hi'
                  ? '3D विरासत दर्शक'
                  : '3D Heritage Viewer'}
            </p>
            <h2 className="font-display text-xl text-text sm:text-2xl">{experience.title[lang]}</h2>
          </div>

          {!showFallback && (
            <div className="flex flex-wrap items-center gap-2">
              {experience.cameraPresets.length > 1 && !prefersReducedMotion && (
                <button
                  type="button"
                  onClick={() => setMode((m) => (m === 'guided' ? 'free' : 'guided'))}
                  className="inline-flex items-center gap-1.5 border border-primary/45 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary/15"
                >
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {mode === 'guided'
                      ? lang === 'hi'
                        ? 'निर्देशित मोड से बाहर निकलें'
                        : 'Exit Guided Mode'
                      : lang === 'hi'
                        ? 'निर्देशित यात्रा'
                        : 'Guided Journey'}
                  </span>
                </button>
              )}

              <button
                type="button"
                aria-label={lang === 'hi' ? 'ज़ूम इन' : 'Zoom in'}
                onClick={() => handleZoom(0.8)}
                className="inline-flex h-8 w-8 items-center justify-center border border-border bg-background text-text hover:border-primary hover:text-primary"
              >
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={lang === 'hi' ? 'ज़ूम आउट' : 'Zoom out'}
                onClick={() => handleZoom(1.25)}
                className="inline-flex h-8 w-8 items-center justify-center border border-border bg-background text-text hover:border-primary hover:text-primary"
              >
                <ZoomOut className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={lang === 'hi' ? 'कैमरा रीसेट करें' : 'Reset camera view'}
                onClick={handleResetView}
                className="inline-flex items-center gap-1 border border-border bg-background px-2.5 py-1 text-xs font-medium text-text hover:border-primary hover:text-primary"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'hi' ? 'रीसेट' : 'Reset'}</span>
              </button>
              <button
                type="button"
                aria-label={isFullscreen ? 'Exit fullscreen' : 'View fullscreen'}
                onClick={handleToggleFullscreen}
                className="inline-flex h-8 w-8 items-center justify-center border border-border bg-background text-text hover:border-primary hover:text-primary"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              <label className="inline-flex items-center gap-1.5 border border-border bg-background px-2 py-1 text-[11px] font-medium text-text">
                <span>{lang === 'hi' ? 'गुणवत्ता' : 'Quality'}</span>
                <select
                  aria-label={lang === 'hi' ? 'ग्राफ़िक्स गुणवत्ता' : 'Graphics quality'}
                  value={quality}
                  onChange={(e) => setQuality(e.target.value as GraphicsQuality)}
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
              <div className="border-l-4 border-primary bg-background/85 p-4 text-sm text-text-muted">
                <p className="font-semibold text-text">
                  {!webglSupported
                    ? lang === 'hi'
                      ? 'WebGL उपलब्ध नहीं है'
                      : 'WebGL Unavailable — Photographic Fallback'
                    : status === 'error'
                      ? lang === 'hi'
                        ? '3D मॉडल लोड करने में त्रुटि'
                        : '3D Model Load Failed — Photographic Fallback'
                      : experience.permissionStatus === 'awaiting-permission'
                        ? lang === 'hi'
                          ? 'स्थानीय होस्टिंग अनुमति की प्रतीक्षा में'
                          : 'Awaiting Explicit Hosting Permission'
                        : lang === 'hi'
                          ? 'सत्यापित 3D स्कैन अभी उपलब्ध नहीं है'
                          : 'Verified Open-License 3D Scan Unavailable'}
                </p>
                <p className="mt-2 leading-relaxed">
                  {errorMessage ?? experience.reconstructionLimitations[lang]}
                </p>
              </div>

              <dl className="grid gap-2 border border-border bg-background/70 p-4 text-xs sm:grid-cols-2">
                <div>
                  <dt className="font-semibold text-primary uppercase">
                    {lang === 'hi' ? 'लाइसेंस' : 'License'}
                  </dt>
                  <dd className="mt-0.5 text-text">{experience.license}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-primary uppercase">
                    {lang === 'hi' ? 'पुनर्निर्माण दिनांक' : 'Reconstruction Date'}
                  </dt>
                  <dd className="mt-0.5 text-text">
                    {experience.reconstructionDate ?? (lang === 'hi' ? 'प्रतीक्षित' : 'Pending')}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="font-semibold text-primary uppercase">
                    {lang === 'hi' ? 'प्रतिकृति सीमाएँ' : 'Modification Restrictions'}
                  </dt>
                  <dd className="mt-0.5 text-text-muted">
                    {experience.modificationRestrictions[lang]}
                  </dd>
                </div>
              </dl>

              {experience.modelSource.startsWith('http') && (
                <a
                  href={experience.modelSource}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-primary bg-primary px-4 py-2 text-xs font-semibold text-surface hover:bg-text"
                >
                  <span>
                    {lang === 'hi' ? 'मूल बाहरी स्रोत दर्शक खोलें' : 'Open Original External Viewer'}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        ) : (
          <div className="relative">
            <div
              ref={canvasHostRef}
              aria-label={experience.title[lang]}
              role="region"
              className="relative h-[360px] w-full overflow-hidden border border-border bg-background/90 sm:h-[480px]"
            />

            {status === 'loading' && (
              <div className="absolute inset-0 flex flex-col items-center justify-center border-4 border-double border-terracotta/40 bg-background/90 p-6 text-center">
                <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                  {lang === 'hi' ? '3D मॉडल लोड हो रहा है…' : 'Loading 3D Reconstruction…'}
                </p>
                {progress.percent !== null && progress.total > 0 && (
                  <p className="mt-2 font-mono text-xs text-text-muted">
                    {progress.percent}% · {(progress.loaded / 1048576).toFixed(1)} /{' '}
                    {(progress.total / 1048576).toFixed(1)} MB
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => setStatus('unavailable')}
                  className="mt-4 border border-primary/45 bg-surface px-3.5 py-1.5 text-xs font-medium text-primary hover:bg-primary hover:text-surface"
                >
                  {lang === 'hi' ? 'छायाचित्र दृश्य पर लौटें' : 'Return to Photography'}
                </button>
              </div>
            )}

            {status === 'ready' &&
              projectedHotspots.map(({ hotspot, x, y, visible }) =>
                visible ? (
                  <button
                    key={hotspot.id}
                    type="button"
                    onClick={() => {
                      setActiveHotspot(hotspot);
                      const preset = experience.cameraPresets.find(
                        (p) => p.id === hotspot.cameraPresetId,
                      );
                      if (preset) {
                        setMode('free');
                        applyCameraPreset(preset.position, preset.target, preset.fov, preset.id);
                      }
                    }}
                    style={{ left: `${x}px`, top: `${y}px` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 border border-primary bg-surface/95 px-2.5 py-1 text-[11px] font-semibold text-primary shadow-sm hover:bg-primary hover:text-surface"
                  >
                    {hotspot.label[lang]}
                  </button>
                ) : null,
              )}

            {experience.cameraPresets.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {experience.cameraPresets.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setMode('free');
                      applyCameraPreset(preset.position, preset.target, preset.fov, preset.id);
                    }}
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

            {activeHotspot && (
              <div className="mt-4 border-l-4 border-primary bg-background/85 p-3.5 text-xs">
                <p className="font-semibold text-text">{activeHotspot.label[lang]}</p>
                <p className="mt-1 text-text-muted">{activeHotspot.description[lang]}</p>
                <p className="mt-1 text-[11px] text-text-muted">
                  {lang === 'hi' ? 'स्रोत:' : 'Source:'} {activeHotspot.sourceReference}
                </p>
              </div>
            )}

            {telemetry && (
              <p className="mt-3 font-mono text-[11px] text-text-muted">
                Draw calls: {telemetry.drawCalls} · Triangles: {telemetry.triangles} · DPR:{' '}
                {telemetry.devicePixelRatio}
              </p>
            )}
          </div>
        )}
      </HeritageFrame>

      {experience.hotspots.length > 0 && (
        <section aria-label={lang === 'hi' ? 'मॉडल बिंदु विवरण' : 'Model Hotspot Notes'}>
          <h3 className="font-display text-lg text-text">
            {lang === 'hi' ? 'दस्तावेज़ी दृश्य बिंदु' : 'Documented Viewpoints & Hotspots'}
          </h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {experience.hotspots.map((hs) => (
              <div key={hs.id} className="border border-border bg-surface/80 p-3.5 text-xs">
                <p className="font-semibold text-primary">{hs.label[lang]}</p>
                <p className="mt-1 text-text-muted">{hs.description[lang]}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

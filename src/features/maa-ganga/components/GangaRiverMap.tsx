import { useEffect, useMemo, useRef, useState } from 'react';
import type { Language } from '@/types';
import {
  BIHAR_STATE_PATH,
  computeCameraViewBox,
  GANGA_DISTRICT_GEO,
  GANGA_RIVER_PATH,
  GANGA_TRIBUTARIES,
  MILESTONE_COORDS,
  OTHER_DISTRICT_PATHS,
} from '../data/gangaGeo';
import { GANGA_DISTRICTS, GANGA_MILESTONES, type GangaMilestone } from '../data/gangaStory';

interface GangaRiverMapProps {
  lang: Language;
  activeMilestone: GangaMilestone;
  activeDistrictSlug: string | null;
  progress: number;
  staticMode: boolean;
  cameraFollow: boolean;
  onSelectMilestone: (milestoneId: GangaMilestone['id']) => void;
  onSelectDistrict: (slug: string) => void;
}

const PARTICLE_OFFSETS = [0.05, 0.16, 0.28, 0.41, 0.54, 0.67, 0.8, 0.91];

export function GangaRiverMap({
  lang,
  activeMilestone,
  activeDistrictSlug,
  progress,
  staticMode,
  cameraFollow,
  onSelectMilestone,
  onSelectDistrict,
}: GangaRiverMapProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const riverPathRef = useRef<SVGPathElement | null>(null);
  const particleRefs = useRef<(SVGCircleElement | null)[]>([]);
  const progressRef = useRef(progress);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  const [pathLength, setPathLength] = useState<number>(820);
  const [isInView, setIsInView] = useState<boolean>(true);

  useEffect(() => {
    const pathEl = riverPathRef.current;
    if (!pathEl || typeof pathEl.getTotalLength !== 'function') return;
    const len = pathEl.getTotalLength();
    if (len > 0) setPathLength(len);
  }, []);

  // Pause rAF animations outside viewport for production performance
  useEffect(() => {
    const el = svgRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setIsInView(entries[0].isIntersecting);
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Zero-rerender rAF loop mutating SVG particle coordinates directly
  useEffect(() => {
    const pathEl = riverPathRef.current;
    if (!pathEl || typeof pathEl.getPointAtLength !== 'function' || staticMode || !isInView) {
      return;
    }

    let rafId = 0;
    let phase = 0;

    const tick = () => {
      phase = (phase + 0.0016) % 1;
      const clampedDraw = Math.max(0.08, Math.min(1, progressRef.current));

      for (let i = 0; i < PARTICLE_OFFSETS.length; i++) {
        const circle = particleRefs.current[i];
        if (!circle) continue;
        const t = (PARTICLE_OFFSETS[i]! + phase) % 1;
        if (t <= clampedDraw) {
          const pt = pathEl.getPointAtLength(t * pathLength);
          circle.setAttribute('cx', pt.x.toFixed(1));
          circle.setAttribute('cy', pt.y.toFixed(1));
          circle.setAttribute('opacity', (0.35 + 0.5 * Math.sin(t * Math.PI)).toFixed(2));
        } else {
          circle.setAttribute('opacity', '0');
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [pathLength, staticMode, isInView]);

  const drawProgress = staticMode ? 1 : Math.max(0.06, Math.min(1, progress));
  const dashOffset = pathLength * (1 - drawProgress);
  const viewBox = computeCameraViewBox(progress, cameraFollow && !staticMode);

  const activeDistrictSet = useMemo(
    () => new Set(activeMilestone.districtSlugs),
    [activeMilestone.districtSlugs],
  );

  const activeCoord = MILESTONE_COORDS[activeMilestone.id] ?? MILESTONE_COORDS.buxar;
  const hasMotif = (motif: GangaMilestone['motifs'][number]) =>
    activeMilestone.motifs.includes(motif);

  return (
    <div className="relative w-full max-w-full overflow-hidden select-none">
      <svg
        ref={svgRef}
        viewBox={viewBox}
        role="img"
        aria-label={
          lang === 'hi'
            ? 'बिहार का भौगोलिक मानचित्र और बक्सर से कटिहार तक माँ गंगा का प्रवाह'
            : 'Geographical map of Bihar showing the Ganga River flowing from Buxar to Katihar'
        }
        className="block h-auto w-full max-w-full drop-shadow-[0_18px_40px_rgba(0,0,0,0.45)] transition-[viewBox] duration-300"
      >
        <defs>
          <filter id="ganga-river-glow" x="-12%" y="-12%" width="124%" height="124%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <radialGradient id="ganga-diya-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffcf6e" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#d97724" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#d97724" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="ganga-stream-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1f7b8a" />
            <stop offset="45%" stopColor="#2ca0af" />
            <stop offset="75%" stopColor="#e8b84b" />
            <stop offset="100%" stopColor="#1e6f80" />
          </linearGradient>
        </defs>

        {/* Bihar State Outer Terrain */}
        <path
          d={BIHAR_STATE_PATH}
          fill="var(--ganga-land-fill)"
          fillOpacity="0.9"
          stroke="var(--ganga-land-stroke)"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />

        {/* Interior District Cartography */}
        <g opacity="0.22" stroke="#d19a2a" strokeWidth="0.65" fill="none">
          {OTHER_DISTRICT_PATHS.map((d, idx) => (
            <path key={idx} d={d} />
          ))}
        </g>

        {/* 12 Riverbank Districts */}
        <g>
          {GANGA_DISTRICTS.map((dist) => {
            const geo = GANGA_DISTRICT_GEO[dist.slug];
            if (!geo) return null;
            const isActiveMilestoneDist = activeDistrictSet.has(dist.slug);
            const isSelected = activeDistrictSlug === dist.slug;
            return (
              <path
                key={dist.slug}
                d={geo.path}
                onClick={() => onSelectDistrict(dist.slug)}
                className="cursor-pointer transition-colors duration-300"
                fill={
                  isSelected
                    ? 'rgba(217, 119, 36, 0.36)'
                    : isActiveMilestoneDist
                      ? 'rgba(209, 154, 42, 0.22)'
                      : 'rgba(52, 85, 68, 0.45)'
                }
                stroke={
                  isSelected || isActiveMilestoneDist
                    ? '#f2be6b'
                    : 'rgba(209, 154, 42, 0.42)'
                }
                strokeWidth={isSelected ? 1.8 : isActiveMilestoneDist ? 1.3 : 0.85}
              >
                <title>{`${dist.name[lang]} — ${dist.highlight[lang]}`}</title>
              </path>
            );
          })}
        </g>

        {/* Subtle Agricultural Floodplain / Tal Texture near Mokama–Begusarai */}
        <g opacity="0.24" stroke="#85a86b" strokeWidth="0.9" strokeDasharray="3 5" aria-hidden="true">
          <path d="M492,468 L538,480" />
          <path d="M498,475 L542,487" />
          <path d="M510,425 L555,432" />
        </g>

        {/* Heritage Compass Rose */}
        <g transform="translate(86, 92)" opacity="0.72" aria-hidden="true">
          <circle r="22" fill="none" stroke="#d19a2a" strokeWidth="0.85" strokeDasharray="2 3" />
          <circle r="14" fill="none" stroke="#d19a2a" strokeWidth="0.65" />
          <path
            d="M0,-20 L2.5,-3.5 L20,0 L2.5,3.5 L0,20 L-2.5,3.5 L-20,0 L-2.5,-3.5 Z"
            fill="#e8b84b"
            fillOpacity="0.65"
          />
          <text x="0" y="-25" textAnchor="middle" fill="#ffdf8a" fontSize="8.5" fontWeight="600">
            N
          </text>
        </g>

        {/* Verified Tributaries with Confluence Animations */}
        <g>
          {GANGA_TRIBUTARIES.map((trib) => {
            const isJoined = drawProgress >= trib.triggerProgress;
            return (
              <g key={trib.id} opacity={isJoined ? 0.85 : 0.24} className="transition-opacity duration-500">
                <path
                  d={trib.path}
                  fill="none"
                  stroke={isJoined ? '#4cb8c4' : '#265c66'}
                  strokeWidth={isJoined ? 2.2 : 1.3}
                  strokeLinecap="round"
                />
                {isJoined ? (
                  <circle
                    cx={trib.confluenceX}
                    cy={trib.confluenceY}
                    r="3.2"
                    fill="#8fe3e8"
                    opacity="0.85"
                  />
                ) : null}
                <text
                  x={trib.labelX}
                  y={trib.labelY - 5}
                  textAnchor="middle"
                  fill={isJoined ? '#9ee8ef' : '#7b9da3'}
                  fontSize="7.5"
                  fontWeight="500"
                >
                  {trib.name[lang]}
                </text>
              </g>
            );
          })}
        </g>

        {/* Layer 1: Alluvial Riverbed & Sandbar Margin */}
        <path
          d={GANGA_RIVER_PATH}
          fill="none"
          stroke="rgba(196, 162, 101, 0.24)"
          strokeWidth="17"
          strokeLinecap="round"
        />

        {/* Layer 2: Deep Channel Base */}
        <path
          d={GANGA_RIVER_PATH}
          fill="none"
          stroke="rgba(12, 59, 70, 0.72)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={pathLength}
          strokeDashoffset={dashOffset}
        />

        {/* Layer 3: Mid-stream Directional Current */}
        <path
          ref={riverPathRef}
          d={GANGA_RIVER_PATH}
          fill="none"
          stroke="url(#ganga-stream-grad)"
          strokeWidth="7"
          strokeLinecap="round"
          filter="url(#ganga-river-glow)"
          strokeDasharray={pathLength}
          strokeDashoffset={dashOffset}
        />

        {/* Layer 4: Animated Water Texture */}
        <path
          d={GANGA_RIVER_PATH}
          fill="none"
          stroke="#9ef0f7"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeOpacity="0.52"
          className="ganga-current-shimmer"
          style={{
            clipPath: `inset(0 ${Math.max(0, (1 - drawProgress) * 100)}% 0 0)`,
          }}
        />

        {/* Layer 5: Subtle Surface Sunlight Reflection */}
        <path
          d={GANGA_RIVER_PATH}
          fill="none"
          stroke="#ffeaad"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeOpacity="0.65"
          strokeDasharray={pathLength}
          strokeDashoffset={dashOffset}
        />

        {/* Zero-rerender Flowing Water Reflection Particles */}
        {!staticMode
          ? PARTICLE_OFFSETS.map((_, idx) => (
              <circle
                key={idx}
                ref={(el) => {
                  particleRefs.current[idx] = el;
                }}
                cx={-10}
                cy={-10}
                r={idx % 2 === 0 ? 2 : 1.4}
                fill="#ffe599"
                opacity={0}
              />
            ))
          : null}

        {/* Concentric Water Ripples at Active Milestone */}
        {activeCoord ? (
          <g transform={`translate(${activeCoord.x}, ${activeCoord.y})`}>
            <circle
              r="11"
              fill="none"
              stroke="#ffcf6e"
              strokeWidth="1.1"
              className="ganga-ripple-ring"
            />
            <circle
              r="11"
              fill="none"
              stroke="#4ecdc4"
              strokeWidth="0.9"
              className="ganga-ripple-ring"
              style={{ animationDelay: '1.3s' }}
            />
          </g>
        ) : null}

        {/* Subtle Cultural & Ecological Silhouettes */}
        {hasMotif('temple') ? (
          <g transform={`translate(${activeCoord.x - 16}, ${activeCoord.y - 26})`} opacity="0.92" aria-hidden="true">
            {/* Stepped Ghat + Shikhara */}
            <rect x="0" y="17" width="16" height="3" fill="#b66a43" />
            <path
              d="M4,17 L4,10 L8,3 L12,10 L12,17 Z M6,17 L6,13 L10,13 L10,17 M8,3 L8,0"
              fill="#f2be6b"
              stroke="#2b1e16"
              strokeWidth="0.55"
            />
          </g>
        ) : null}

        {hasMotif('boat') ? (
          <g transform={`translate(${activeCoord.x + 12}, ${activeCoord.y + 8})`} className="ganga-boat-float" aria-hidden="true">
            <path d="M0,6 Q11,12 22,6 L18,10 L4,10 Z M10,6 L10,0 L16,4 Z" fill="#f5ebd8" fillOpacity="0.9" />
          </g>
        ) : null}

        {hasMotif('birds') ? (
          <g
            transform={`translate(${activeCoord.x + 16}, ${activeCoord.y - 34})`}
            className="ganga-bird-glide"
            stroke="#f5ebd8"
            strokeWidth="1.2"
            fill="none"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M0,4 Q4,0 8,4 Q12,0 16,4" />
            <path d="M12,10 Q15,7 18,10 Q21,7 24,10" opacity="0.8" />
          </g>
        ) : null}

        {hasMotif('dolphin') ? (
          <g
            transform={`translate(${MILESTONE_COORDS.bhagalpur.x - 10}, ${MILESTONE_COORDS.bhagalpur.y - 22})`}
            className="ganga-dolphin-arc"
            aria-hidden="true"
          >
            <path
              d="M2,12 Q12,-2 24,8 Q19,10 15,7 Q9,7 4,14 Z"
              fill="#8fe3e8"
              stroke="#0c3b46"
              strokeWidth="0.7"
            />
            <circle cx="20" cy="7" r="0.9" fill="#0c3b46" />
          </g>
        ) : null}

        {hasMotif('diyas') ? (
          <g aria-hidden="true">
            {[
              { dx: -22, dy: 12, delay: '0s' },
              { dx: 20, dy: -8, delay: '0.7s' },
              { dx: 6, dy: 16, delay: '1.2s' },
            ].map((d, i) => (
              <g key={i} transform={`translate(${activeCoord.x + d.dx}, ${activeCoord.y + d.dy})`}>
                <circle r="7.5" fill="url(#ganga-diya-glow)" />
                <path d="M-3.5,1 Q0,4.5 3.5,1 Z" fill="#b66a43" />
                <path
                  d="M0,-4.5 Q2,-1.5 0,1 Q-2,-1.5 0,-4.5 Z"
                  fill="#ffdf8a"
                  className="ganga-diya-flame"
                  style={{ animationDelay: d.delay }}
                />
              </g>
            ))}
          </g>
        ) : null}

        {/* Interactive Milestone Markers (1–6) */}
        {GANGA_MILESTONES.map((m) => {
          const coord = MILESTONE_COORDS[m.id];
          if (!coord) return null;
          const isReached = drawProgress >= coord.progress - 0.04;
          const isCurrent = activeMilestone.id === m.id;
          return (
            <g
              key={m.id}
              transform={`translate(${coord.x}, ${coord.y})`}
              onClick={() => onSelectMilestone(m.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectMilestone(m.id);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`${m.stepNumber}. ${m.name[lang]}`}
              aria-pressed={isCurrent}
              className="cursor-pointer focus:outline-none"
            >
              <circle r={isCurrent ? 16 : 12} fill="transparent" />
              <circle
                r={isCurrent ? 8 : 5.5}
                fill={isCurrent ? '#ffcf6e' : isReached ? '#e8b84b' : '#143f4a'}
                stroke="#112226"
                strokeWidth="1.8"
                className="transition-all duration-300"
              />
              <g transform={`translate(0, ${m.stepNumber % 2 === 0 ? -17 : 23})`}>
                <rect
                  x="-49"
                  y="-10.5"
                  width="98"
                  height="20"
                  rx="2"
                  fill={isCurrent ? 'rgba(138, 44, 38, 0.95)' : 'rgba(17, 34, 38, 0.9)'}
                  stroke={isCurrent ? '#ffcf6e' : 'rgba(209, 154, 42, 0.5)'}
                  strokeWidth="0.9"
                />
                <text
                  textAnchor="middle"
                  y="3"
                  fill={isCurrent ? '#f6ede0' : '#d9cab3'}
                  fontSize="10.5"
                  fontWeight={isCurrent ? '600' : '500'}
                >
                  {m.name[lang].split(' (')[0]}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

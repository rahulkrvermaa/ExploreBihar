import type { TimeOfDay } from '../data/gangaStory';

interface GangaAtmosphereProps {
  timeOfDay: TimeOfDay;
  progress: number;
  staticMode: boolean;
}

/** Computes smooth continuous blend weights across Dawn -> Daylight -> Sunset -> Night */
function computePhaseWeights(progress: number) {
  const p = Math.max(0, Math.min(1, progress));
  const dawn = Math.max(0, 1 - Math.abs(p - 0.1) / 0.26);
  const daylight = Math.max(0, 1 - Math.abs(p - 0.4) / 0.28);
  const sunset = Math.max(0, 1 - Math.abs(p - 0.68) / 0.25);
  const night = Math.max(0, 1 - Math.abs(p - 0.94) / 0.26);
  const total = dawn + daylight + sunset + night || 1;
  return {
    dawn: dawn / total,
    daylight: daylight / total,
    sunset: sunset / total,
    night: night / total,
  };
}

export function GangaAtmosphere({ timeOfDay, progress, staticMode }: GangaAtmosphereProps) {
  const weights = computePhaseWeights(progress);
  const celestialX = 14 + progress * 72;
  const celestialY = timeOfDay === 'daylight' ? 16 : timeOfDay === 'dawn' ? 26 : 29;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* 1. Sunrise / Dawn Layer */}
      <div
        className="absolute inset-0"
        style={{
          opacity: weights.dawn,
          background:
            'radial-gradient(ellipse 75% 50% at 30% 20%, rgba(224, 122, 56, 0.45) 0%, transparent 65%), linear-gradient(180deg, #241926 0%, #613136 45%, #0e3440 100%)',
        }}
      />

      {/* 2. Golden Daylight Layer */}
      <div
        className="absolute inset-0"
        style={{
          opacity: weights.daylight,
          background:
            'radial-gradient(ellipse 75% 50% at 50% 15%, rgba(209, 154, 42, 0.35) 0%, transparent 62%), linear-gradient(180deg, #15343c 0%, #235054 45%, #0b3c47 100%)',
        }}
      />

      {/* 3. Warm Saffron Sunset Layer */}
      <div
        className="absolute inset-0"
        style={{
          opacity: weights.sunset,
          background:
            'radial-gradient(ellipse 75% 52% at 68% 22%, rgba(229, 131, 43, 0.48) 0%, transparent 62%), linear-gradient(180deg, #231620 0%, #6b2d22 44%, #0e2c36 100%)',
        }}
      />

      {/* 4. Deep Blue Night & Illuminated Diya Layer */}
      <div
        className="absolute inset-0"
        style={{
          opacity: weights.night,
          background:
            'radial-gradient(ellipse 72% 48% at 82% 24%, rgba(255, 207, 110, 0.25) 0%, transparent 60%), linear-gradient(180deg, #09101c 0%, #102133 46%, #071b24 100%)',
        }}
      />

      {/* Celestial Sun / Moon Glow */}
      <div
        className="absolute h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl sm:h-64 sm:w-64"
        style={{
          left: `${celestialX}%`,
          top: `${celestialY}%`,
          background:
            timeOfDay === 'evening'
              ? 'radial-gradient(circle, rgba(255, 207, 110, 0.38) 0%, rgba(217, 119, 36, 0.1) 55%, transparent 75%)'
              : 'radial-gradient(circle, rgba(242, 190, 107, 0.45) 0%, rgba(217, 119, 36, 0.15) 52%, transparent 75%)',
          transform: staticMode
            ? 'translate(-50%, -50%)'
            : `translate(-50%, calc(-50% + ${(progress - 0.5) * -18}px))`,
        }}
      />

      {/* Natural mud-wall / handmade paper grain */}
      <div className="ganga-grain-overlay absolute inset-0" />
    </div>
  );
}

/**
 * Original digital decorative border inspired by traditional Bihar folk art:
 * - Madhubani: double-line kachni geometric triangles & dots
 * - Manjusha: temple-pillar & braided narrative scroll border
 * - Sujani: hand-stitched running-stitch textile border
 * Clearly distinguished from historical paintings.
 */
interface MithilaBorderProps {
  className?: string;
  variant?: 'terracotta' | 'indigo' | 'forest';
  tradition?: 'madhubani' | 'manjusha' | 'sujani';
}

const STROKE_MAP = {
  terracotta: '#8A2C26',
  indigo: '#314D70',
  forest: '#345544',
} as const;

export function MithilaBorder({
  className = '',
  variant = 'terracotta',
  tradition = 'madhubani',
}: MithilaBorderProps) {
  const accentStroke = STROKE_MAP[variant];
  const patternId = `heritage-band-${tradition}-${variant}`;

  return (
    <div aria-hidden="true" className={`w-full overflow-hidden select-none ${className}`}>
      <svg
        viewBox="0 0 1200 32"
        preserveAspectRatio="none"
        className="h-6 w-full sm:h-7"
        fill="none"
      >
        <defs>
          {tradition === 'madhubani' ? (
            <pattern id={patternId} width="48" height="32" patternUnits="userSpaceOnUse">
              <path d="M0 2.5 Q24 1.8 48 2.5" stroke="#2B1E16" strokeWidth="1.4" />
              <path d="M0 6.2 Q24 6.8 48 6.2" stroke={accentStroke} strokeWidth="1.2" />
              <path d="M0 25.8 Q24 25.2 48 25.8" stroke={accentStroke} strokeWidth="1.2" />
              <path d="M0 29.5 Q24 30.1 48 29.5" stroke="#2B1E16" strokeWidth="1.4" />
              <polygon
                points="0,25.5 12,8 24,25.5"
                fill="none"
                stroke="#2B1E16"
                strokeWidth="1.2"
              />
              <polygon
                points="24,25.5 36,8 48,25.5"
                fill="none"
                stroke={accentStroke}
                strokeWidth="1.2"
              />
              <circle cx="12" cy="20" r="2.2" fill="#D19A2A" />
              <circle cx="36" cy="20" r="2.2" fill="#345544" />
              <line x1="12" y1="11" x2="12" y2="15" stroke="#2B1E16" strokeWidth="1" />
              <line x1="36" y1="11" x2="36" y2="15" stroke={accentStroke} strokeWidth="1" />
            </pattern>
          ) : tradition === 'manjusha' ? (
            <pattern id={patternId} width="56" height="32" patternUnits="userSpaceOnUse">
              <line x1="0" y1="3" x2="56" y2="3" stroke="#6E1F1B" strokeWidth="1.6" />
              <line x1="0" y1="29" x2="56" y2="29" stroke="#6E1F1B" strokeWidth="1.6" />
              {/* Temple-pillar compartments */}
              <path
                d="M4 29 V12 L14 6 L24 12 V29"
                stroke="#2B1E16"
                strokeWidth="1.4"
                fill="#D19A2A"
                fillOpacity="0.24"
              />
              <path
                d="M32 29 V12 L42 6 L52 12 V29"
                stroke="#345544"
                strokeWidth="1.4"
                fill="#8A2C26"
                fillOpacity="0.18"
              />
              <circle cx="14" cy="18" r="2.2" fill="#8A2C26" />
              <circle cx="42" cy="18" r="2.2" fill="#D19A2A" />
            </pattern>
          ) : (
            <pattern id={patternId} width="44" height="32" patternUnits="userSpaceOnUse">
              {/* Sujani running-stitch textile lines */}
              <line
                x1="0"
                y1="6"
                x2="44"
                y2="6"
                stroke={accentStroke}
                strokeWidth="1.6"
                strokeDasharray="5 4"
              />
              <line
                x1="0"
                y1="16"
                x2="44"
                y2="16"
                stroke="#2B1E16"
                strokeWidth="1.3"
                strokeDasharray="3 5"
              />
              <line
                x1="0"
                y1="26"
                x2="44"
                y2="26"
                stroke={accentStroke}
                strokeWidth="1.6"
                strokeDasharray="5 4"
              />
              <path d="M18 11 L26 21 M26 11 L18 21" stroke="#D19A2A" strokeWidth="1.4" />
            </pattern>
          )}
        </defs>
        <rect width="1200" height="32" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

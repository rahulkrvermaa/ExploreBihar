/**
 * Original decorative doorway/archway frame inspired by traditional Bihar
 * painted wall arches and Manjusha pillar borders. Not a real monument.
 */
interface HeritageGatewayProps {
  className?: string;
  'data-gateway-svg'?: boolean;
}

export function HeritageGateway({ className = '' }: HeritageGatewayProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 440"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Outer double pillar frame */}
      <rect
        x="18"
        y="24"
        width="324"
        height="396"
        stroke="#30241C"
        strokeWidth="2"
        data-stroke-reveal
      />
      <rect
        x="28"
        y="34"
        width="304"
        height="376"
        stroke="#A63D2F"
        strokeWidth="1.5"
        data-stroke-reveal
      />

      {/* Cusped traditional arch */}
      <path
        d="M54 410 V176 C54 128 84 98 118 92 C136 70 156 54 180 48 C204 54 224 70 242 92 C276 98 306 128 306 176 V410"
        stroke="#30241C"
        strokeWidth="2.2"
        fill="#F5EBD8"
        fillOpacity="0.6"
        data-stroke-reveal
      />
      <path
        d="M66 410 V180 C66 138 92 110 124 104 C140 84 158 70 180 64 C202 70 220 84 236 104 C268 110 294 138 294 180 V410"
        stroke="#A63D2F"
        strokeWidth="1.5"
        data-stroke-reveal
      />

      {/* Crown lotus & leaf motif */}
      <circle
        cx="180"
        cy="48"
        r="10"
        fill="#CE982D"
        fillOpacity="0.45"
        stroke="#30241C"
        strokeWidth="1.4"
      />
      <path
        d="M150 48 C160 36 170 36 180 48 C190 36 200 36 210 48"
        stroke="#345544"
        strokeWidth="1.5"
        data-stroke-reveal
      />

      {/* Left & right vertical Manjusha-inspired pillar bands */}
      <line
        x1="41"
        y1="60"
        x2="41"
        y2="395"
        stroke="#345544"
        strokeWidth="1.2"
        strokeDasharray="6 6"
      />
      <line
        x1="319"
        y1="60"
        x2="319"
        y2="395"
        stroke="#345544"
        strokeWidth="1.2"
        strokeDasharray="6 6"
      />
    </svg>
  );
}

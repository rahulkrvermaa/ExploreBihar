/**
 * Hand-painted organic section divider with slight natural irregularity
 * and a central botanical diamond/lotus motif.
 */
interface PaintedDividerProps {
  className?: string;
}

export function PaintedDivider({ className = '' }: PaintedDividerProps) {
  return (
    <div aria-hidden="true" className={`flex items-center gap-3 py-2 select-none ${className}`}>
      <svg viewBox="0 0 360 12" preserveAspectRatio="none" className="h-3 flex-1" fill="none">
        <path
          d="M0 4.2 Q60 2.5 120 4.6 T240 4.0 T360 4.5"
          stroke="#2B1E16"
          strokeOpacity="0.72"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M0 8.2 Q80 9.4 160 7.6 T320 8.5 L360 8.1"
          stroke="#8A2C26"
          strokeOpacity="0.75"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

      <svg width="48" height="24" viewBox="0 0 48 24" fill="none" className="shrink-0">
        <path
          d="M2 12 L15 4 L24 12 L15 20 Z"
          stroke="#2B1E16"
          strokeWidth="1.3"
          fill="#D19A2A"
          fillOpacity="0.4"
        />
        <path
          d="M24 12 L33 4 L46 12 L33 20 Z"
          stroke="#2B1E16"
          strokeWidth="1.3"
          fill="#8A2C26"
          fillOpacity="0.3"
        />
        <circle cx="24" cy="12" r="3.2" fill="#8A2C26" stroke="#2B1E16" strokeWidth="1.1" />
      </svg>

      <svg viewBox="0 0 360 12" preserveAspectRatio="none" className="h-3 flex-1" fill="none">
        <path
          d="M0 4.5 Q75 5.8 150 3.8 T300 4.7 L360 4.1"
          stroke="#2B1E16"
          strokeOpacity="0.72"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M0 8.1 Q90 7.0 180 8.8 T360 7.9"
          stroke="#8A2C26"
          strokeOpacity="0.75"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

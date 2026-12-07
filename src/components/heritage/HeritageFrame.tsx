import type { ReactNode } from 'react';

interface HeritageFrameProps {
  children: ReactNode;
  className?: string;
  accent?: 'primary' | 'secondary' | 'indigo';
  tradition?: 'double' | 'sujani';
}

const ACCENT_CORNER = {
  primary: '#8A2C26',
  secondary: '#345544',
  indigo: '#314D70',
} as const;

export function HeritageFrame({
  children,
  className = '',
  accent = 'primary',
  tradition = 'double',
}: HeritageFrameProps) {
  const cornerStroke = ACCENT_CORNER[accent];
  const frameClass = tradition === 'sujani' ? 'sujani-stitch-border' : 'heritage-double-frame';

  return (
    <div className={`${frameClass} relative bg-surface p-6 sm:p-8 ${className}`}>
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        className="pointer-events-none absolute top-2 left-2"
      >
        <path d="M2 16 V2 H16" stroke={cornerStroke} strokeWidth="1.4" />
        <circle cx="6" cy="6" r="1.8" fill="#D19A2A" />
      </svg>
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        className="pointer-events-none absolute top-2 right-2"
      >
        <path d="M4 2 H18 V16" stroke={cornerStroke} strokeWidth="1.4" />
        <circle cx="14" cy="6" r="1.8" fill="#D19A2A" />
      </svg>
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        className="pointer-events-none absolute bottom-2 left-2"
      >
        <path d="M2 4 V18 H16" stroke={cornerStroke} strokeWidth="1.4" />
        <circle cx="6" cy="14" r="1.8" fill="#D19A2A" />
      </svg>
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        className="pointer-events-none absolute right-2 bottom-2"
      >
        <path d="M4 18 H18 V4" stroke={cornerStroke} strokeWidth="1.4" />
        <circle cx="14" cy="14" r="1.8" fill="#D19A2A" />
      </svg>

      {children}
    </div>
  );
}

import type { ReactNode } from 'react';
import { MithilaBorder } from './MithilaBorder';

interface HeritageWallProps {
  children: ReactNode;
  className?: string;
}

export function HeritageWall({ children, className = '' }: HeritageWallProps) {
  return (
    <div className={`relative border-b-2 border-terracotta bg-background ${className}`}>
      {/* Subtle warm plaster edge shading (no dark/neon gradients) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,235,216,0.55)_0%,transparent_72%)]"
      />

      {/* Top & bottom hand-painted borders (Madhubani & Manjusha traditions) */}
      <div className="relative z-10 pt-2">
        <MithilaBorder variant="terracotta" tradition="madhubani" />
      </div>

      <div className="relative z-10">{children}</div>

      <div className="relative z-10 pb-2">
        <MithilaBorder variant="forest" tradition="manjusha" />
      </div>
    </div>
  );
}

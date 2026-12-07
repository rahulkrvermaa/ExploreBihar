import { X, ZoomIn, ZoomOut } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { HeritageFrame } from '@/components/heritage/HeritageFrame';
import { AuthenticImage } from '@/components/media/AuthenticImage';
import type { AssetRecord, Language } from '@/types';
import type { CulturalTradition } from '@/types/content';

interface InteractiveArtModalProps {
  tradition: CulturalTradition | null;
  asset: AssetRecord | undefined;
  lang: Language;
  onClose: () => void;
}

export function InteractiveArtModal({ tradition, asset, lang, onClose }: InteractiveArtModalProps) {
  const [zoom, setZoom] = useState(1);

  const handleClose = useCallback(() => {
    setZoom(1);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!tradition) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleClose, tradition]);

  if (!tradition || !asset) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={tradition.name[lang]}
      className="fixed inset-0 z-50 flex items-center justify-center bg-text/80 p-4"
    >
      <HeritageFrame className="max-h-[90vh] w-full max-w-4xl overflow-y-auto p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-primary uppercase">
              {tradition.region[lang]}
            </p>
            <h3 className="font-display text-2xl text-text">{tradition.name[lang]}</h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={lang === 'hi' ? 'ज़ूम इन' : 'Zoom in'}
              onClick={() => setZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2))))}
              className="inline-flex h-8 w-8 items-center justify-center border border-border bg-background text-text hover:border-primary"
            >
              <ZoomIn className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={lang === 'hi' ? 'ज़ूम आउट' : 'Zoom out'}
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
              className="inline-flex h-8 w-8 items-center justify-center border border-border bg-background text-text hover:border-primary"
            >
              <ZoomOut className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={lang === 'hi' ? 'बंद करें' : 'Close artwork viewer'}
              onClick={handleClose}
              className="inline-flex h-8 w-8 items-center justify-center border border-primary/50 bg-background text-primary hover:bg-primary hover:text-surface"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-4 overflow-auto border border-border bg-background p-2">
          <div
            style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
            className="transition-transform duration-200"
          >
            <AuthenticImage asset={asset} className="max-h-[55vh] w-full object-contain" priority />
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-text-muted">{tradition.summary[lang]}</p>
        <p className="mt-2 text-xs text-text-muted">
          {asset.creator} · {asset.license} · {asset.actualLocation}
        </p>
      </HeritageFrame>
    </div>
  );
}

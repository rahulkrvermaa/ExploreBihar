import { Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AUDIO_TRACKS } from '@/data/audio';
import type { Language } from '@/types';
import { audioEngine } from './audioEngine';

export function AudioControlBar() {
  const { i18n } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';
  const [state, setState] = useState(() => audioEngine.getState());
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return audioEngine.subscribe(() => {
      setState(audioEngine.getState());
    });
  }, []);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleToggleMute = async () => {
    await audioEngine.toggleMute();
    setOpen(false);
  };

  const handleSelectTrack = async (trackId: string) => {
    await audioEngine.switchTrack(trackId);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={
          state.muted
            ? lang === 'hi'
              ? 'परिवेश ध्वनि नियंत्रण (म्यूट)'
              : 'Ambient audio controls (muted)'
            : lang === 'hi'
              ? 'परिवेश ध्वनि नियंत्रण (सक्रिय)'
              : 'Ambient audio controls (active)'
        }
        className={`inline-flex h-8 items-center gap-1.5 border px-2.5 text-xs font-medium transition-colors ${
          state.muted
            ? 'border-terracotta/40 bg-surface text-text-muted hover:border-primary hover:text-primary'
            : 'border-primary bg-primary/10 text-primary'
        }`}
      >
        {state.muted ? (
          <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span className="hidden lg:inline">
          {state.muted ? (lang === 'hi' ? 'ध्वनि' : 'Sound') : lang === 'hi' ? 'सक्रिय' : 'On'}
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={lang === 'hi' ? 'परिवेश ध्वनि सेटिंग्स' : 'Ambient Audio Settings'}
          className="absolute right-0 z-50 mt-2 w-72 border border-border bg-surface p-4 text-xs shadow-lg"
        >
          <div className="flex items-center justify-between gap-2 border-b border-border pb-2.5">
            <span className="font-semibold tracking-[0.12em] text-primary uppercase">
              {lang === 'hi' ? 'परिवेश ध्वनि' : 'Ambient Sound'}
            </span>
            <button
              type="button"
              onClick={() => void handleToggleMute()}
              className="border border-primary bg-primary px-2.5 py-1 text-[11px] font-semibold text-surface hover:bg-text"
            >
              {state.muted
                ? lang === 'hi'
                  ? 'ध्वनि चालू करें'
                  : 'Enable Sound'
                : lang === 'hi'
                  ? 'म्यूट करें'
                  : 'Mute'}
            </button>
          </div>

          <label className="mt-3 block">
            <span className="text-[11px] font-medium text-text-muted">
              {lang === 'hi' ? 'आवाज़ स्तर' : 'Volume'} ({Math.round(state.volume * 100)}%)
            </span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={state.volume}
              onChange={(e) => audioEngine.setVolume(Number(e.target.value))}
              className="mt-1 w-full accent-primary"
            />
          </label>

          <div className="mt-3 space-y-1.5">
            <span className="text-[11px] font-medium text-text-muted">
              {lang === 'hi' ? 'उदाहरणार्थ परिवेश ट्रैक' : 'Illustrative Ambience'}
            </span>
            {AUDIO_TRACKS.map((track) => (
              <button
                key={track.id}
                type="button"
                onClick={() => void handleSelectTrack(track.id)}
                className={`block w-full border px-2.5 py-1.5 text-left text-[11px] transition-colors ${
                  state.activeTrackId === track.id
                    ? 'border-primary bg-primary/10 font-semibold text-primary'
                    : 'border-border bg-background text-text hover:border-primary/50'
                }`}
              >
                {track.title[lang]}
              </button>
            ))}
          </div>

          {state.activeTrack && (
            <p className="mt-3 border-t border-border pt-2 text-[10px] leading-relaxed text-text-muted">
              {state.activeTrack.provenanceNote[lang]} ({state.activeTrack.license})
            </p>
          )}
        </div>
      )}
    </div>
  );
}

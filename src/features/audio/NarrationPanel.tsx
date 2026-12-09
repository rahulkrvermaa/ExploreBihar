import { Pause, Play, Square } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Language } from '@/types';
import {
  pauseNarration,
  resumeNarration,
  speakNarration,
  stopNarration,
  type NarrationStatus,
} from './narrationEngine';

interface NarrationPanelProps {
  text: string;
  lang: Language;
  title: string;
  hindiTrack?: string;
}

export function NarrationPanel(props: NarrationPanelProps) {
  return <NarrationPlayer key={props.lang + props.text} {...props} />;
}

function NarrationPlayer({ text, lang, title, hindiTrack }: NarrationPanelProps) {
  const [status, setStatus] = useState<NarrationStatus>('idle');
  const [audioFailed, setAudioFailed] = useState(false);
  const useTrack = lang === 'hi' && hindiTrack && !audioFailed;
  const [showTranscript, setShowTranscript] = useState(false);
  const playerRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const player = playerRef.current;
    return () => {
      player?.pause();
      stopNarration(() => {});
    };
  }, [lang, text]);

  return (
    <section
      aria-label={lang === 'hi' ? 'वैकल्पिक पाठ वाचन' : 'Optional Documentary Narration'}
      className="mt-6 border border-border bg-surface/85 p-4 text-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-semibold tracking-[0.14em] text-primary uppercase">
            {lang === 'hi' ? 'हिंदी में सुनें' : 'Listen in English'}
          </p>
          <p className="mt-0.5 text-text-muted">{title}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {useTrack ? (
            <audio
              ref={playerRef}
              controls
              preload="none"
              src={hindiTrack}
              lang="hi-IN"
              aria-label={`${title} — हिंदी वाचन`}
              className="w-60 max-w-full"
              onError={() => setAudioFailed(true)}
            />
          ) : status === 'idle' || status === 'unsupported' || status === 'no-voice' ? (
            <button
              type="button"
              onClick={() => speakNarration(text, lang, setStatus)}
              className="inline-flex items-center gap-1.5 border border-primary bg-primary px-3 py-1.5 font-semibold text-surface hover:bg-text"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'hi' ? 'सुनें' : 'Listen'}</span>
            </button>
          ) : status === 'speaking' ? (
            <button
              type="button"
              onClick={() => pauseNarration(setStatus)}
              className="inline-flex items-center gap-1.5 border border-primary bg-primary/10 px-3 py-1.5 font-semibold text-primary"
            >
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'hi' ? 'रोकें' : 'Pause'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => resumeNarration(setStatus)}
              className="inline-flex items-center gap-1.5 border border-primary bg-primary/10 px-3 py-1.5 font-semibold text-primary"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'hi' ? 'जारी रखें' : 'Resume'}</span>
            </button>
          )}

          {(status === 'speaking' || status === 'paused') && (
            <button
              type="button"
              onClick={() => stopNarration(setStatus)}
              className="inline-flex items-center gap-1 border border-border bg-background px-2.5 py-1.5 font-medium text-text hover:border-primary"
            >
              <Square className="h-3 w-3" aria-hidden="true" />
              <span>{lang === 'hi' ? 'बंद करें' : 'Stop'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowTranscript((v) => !v)}
            className="border border-border bg-background px-2.5 py-1.5 font-medium text-text hover:border-primary"
          >
            {showTranscript
              ? lang === 'hi'
                ? 'प्रतिलिपि छिपाएँ'
                : 'Hide Transcript'
              : lang === 'hi'
                ? 'पाठ प्रतिलिपि'
                : 'Text Transcript'}
          </button>
        </div>
      </div>

      {status === 'no-voice' && (
        <p className="mt-2.5 text-[11px] text-amber-800">
          {lang === 'hi'
            ? 'इस डिवाइस पर हिंदी वाचन आवाज़ उपलब्ध नहीं है। नीचे पूर्ण पाठ प्रतिलिपि पढ़ें।'
            : 'No matching Hindi speech voice is installed on this device. Please read the text transcript below.'}
        </p>
      )}
      {status === 'unsupported' && (
        <p className="mt-2.5 text-[11px] text-text-muted">
          {lang === 'hi'
            ? 'इस ब्राउज़र में स्पीच सिंथेसिस उपलब्ध नहीं है। नीचे पाठ प्रतिलिपि उपलब्ध है।'
            : 'Browser speech synthesis is unavailable here; full text transcript is provided below.'}
        </p>
      )}

      {showTranscript && (
        <p className="mt-3 border-t border-border pt-3 leading-relaxed text-text-muted">{text}</p>
      )}
    </section>
  );
}

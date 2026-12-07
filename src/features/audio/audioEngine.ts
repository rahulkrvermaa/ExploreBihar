import { AUDIO_TRACKS, getAudioTrackById, type AudioTrackRecord } from '@/data/audio';

export const AUDIO_PREFS_STORAGE_KEY = 'biharverse_audio_prefs';

export interface AudioPreferences {
  muted: boolean;
  volume: number;
  activeTrackId: string;
}

const DEFAULT_PREFS: AudioPreferences = {
  muted: true,
  volume: 0.45,
  activeTrackId: AUDIO_TRACKS[0]?.id ?? 'amb-river-swale',
};

function loadPrefs(): AudioPreferences {
  if (typeof window === 'undefined') return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(AUDIO_PREFS_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<AudioPreferences>;
    return {
      // Always start muted unless user explicitly unmutes in current session,
      // while persisting chosen volume & track preference safely.
      muted: true,
      volume:
        typeof parsed.volume === 'number' && parsed.volume >= 0 && parsed.volume <= 1
          ? parsed.volume
          : DEFAULT_PREFS.volume,
      activeTrackId:
        typeof parsed.activeTrackId === 'string' && getAudioTrackById(parsed.activeTrackId)
          ? parsed.activeTrackId
          : DEFAULT_PREFS.activeTrackId,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

function savePrefs(prefs: AudioPreferences): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(AUDIO_PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota errors
  }
}

class HeritageAudioEngine {
  private prefs: AudioPreferences = loadPrefs();
  private audioEl: HTMLAudioElement | null = null;
  private listeners = new Set<() => void>();
  private visibilityAttached = false;

  private notify() {
    this.listeners.forEach((cb) => cb());
  }

  private attachVisibilityHandler() {
    if (this.visibilityAttached || typeof document === 'undefined') return;
    this.visibilityAttached = true;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.audioEl && !this.audioEl.paused) {
        this.audioEl.pause();
      } else if (!document.hidden && !this.prefs.muted && this.audioEl && this.audioEl.paused) {
        this.audioEl.play().catch(() => {});
      }
    });
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  getState(): AudioPreferences & { activeTrack: AudioTrackRecord | undefined } {
    return {
      ...this.prefs,
      activeTrack: getAudioTrackById(this.prefs.activeTrackId),
    };
  }

  async toggleMute(): Promise<void> {
    if (this.prefs.muted) {
      await this.activate(this.prefs.activeTrackId);
    } else {
      this.mute();
    }
  }

  async activate(trackId?: string): Promise<void> {
    this.attachVisibilityHandler();
    const targetId = trackId && getAudioTrackById(trackId) ? trackId : this.prefs.activeTrackId;
    const track = getAudioTrackById(targetId);
    if (!track) return;

    this.prefs = { ...this.prefs, muted: false, activeTrackId: targetId };
    savePrefs(this.prefs);

    if (typeof Audio !== 'undefined') {
      if (!this.audioEl) {
        this.audioEl = new Audio();
        this.audioEl.loop = true;
      }
      if (!this.audioEl.src.endsWith(track.localPath)) {
        this.audioEl.src = track.localPath;
      }
      this.audioEl.volume = this.prefs.volume;
      try {
        await this.audioEl.play();
      } catch {
        // Browser autoplay blocked or JSDOM stub
      }
    }
    this.notify();
  }

  mute(): void {
    this.prefs = { ...this.prefs, muted: true };
    savePrefs(this.prefs);
    if (this.audioEl) {
      this.audioEl.pause();
    }
    this.notify();
  }

  setVolume(volume: number): void {
    const clamped = Math.max(0, Math.min(1, volume));
    this.prefs = { ...this.prefs, volume: clamped };
    savePrefs(this.prefs);
    if (this.audioEl) {
      this.audioEl.volume = clamped;
    }
    this.notify();
  }

  async switchTrack(trackId: string): Promise<void> {
    const track = getAudioTrackById(trackId);
    if (!track) return;
    this.prefs = { ...this.prefs, activeTrackId: trackId };
    savePrefs(this.prefs);
    if (!this.prefs.muted) {
      await this.activate(trackId);
    } else {
      this.notify();
    }
  }

  cleanup(): void {
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.removeAttribute('src');
      this.audioEl.load();
      this.audioEl = null;
    }
    this.prefs = { ...this.prefs, muted: true };
    this.notify();
  }
}

export const audioEngine = new HeritageAudioEngine();

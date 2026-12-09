import type { Language } from '@/types';

export type NarrationStatus = 'idle' | 'speaking' | 'paused' | 'unsupported' | 'no-voice';

export function isSpeechSynthesisSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    'SpeechSynthesisUtterance' in window
  );
}

export function findMatchingVoice(lang: Language): SpeechSynthesisVoice | null {
  if (!isSpeechSynthesisSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  const locale = (voice: SpeechSynthesisVoice) => voice.lang.replaceAll('_', '-').toLowerCase();
  return (
    voices.find((voice) => locale(voice) === `${lang}-in`) ??
    voices.find((voice) => locale(voice).split('-')[0] === lang) ??
    null
  );
}

export function speakNarration(
  text: string,
  lang: Language,
  onStatusChange: (status: NarrationStatus) => void,
): void {
  if (!isSpeechSynthesisSupported()) {
    onStatusChange('unsupported');
    return;
  }

  const voice = findMatchingVoice(lang);
  // Do not silently substitute an English voice for Hindi text if no Hindi voice is installed
  if (lang === 'hi' && !voice) {
    onStatusChange('no-voice');
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
  if (voice) utterance.voice = voice;
  utterance.rate = 0.95;

  utterance.onstart = () => onStatusChange('speaking');
  utterance.onpause = () => onStatusChange('paused');
  utterance.onresume = () => onStatusChange('speaking');
  utterance.onend = () => onStatusChange('idle');
  utterance.onerror = () => onStatusChange('idle');

  onStatusChange('speaking');
  window.speechSynthesis.speak(utterance);
}

export function pauseNarration(onStatusChange: (status: NarrationStatus) => void): void {
  if (!isSpeechSynthesisSupported()) return;
  window.speechSynthesis.pause();
  onStatusChange('paused');
}

export function resumeNarration(onStatusChange: (status: NarrationStatus) => void): void {
  if (!isSpeechSynthesisSupported()) return;
  window.speechSynthesis.resume();
  onStatusChange('speaking');
}

export function stopNarration(onStatusChange: (status: NarrationStatus) => void): void {
  if (!isSpeechSynthesisSupported()) return;
  window.speechSynthesis.cancel();
  onStatusChange('idle');
}

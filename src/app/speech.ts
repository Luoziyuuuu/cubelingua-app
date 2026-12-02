import { getAudioUrl } from '../config/media';

let activeAudio: HTMLAudioElement | null = null;

export function speakEnglish(text: string, audioUrl?: string, rate = 0.92): void {
  if (typeof window === 'undefined') return;

  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }

  if (audioUrl) {
    const audio = new Audio(getAudioUrl(audioUrl));
    activeAudio = audio;
    audio.play().catch(() => {
      speakViaBrowserTts(text, rate);
    });
    return;
  }

  speakViaBrowserTts(text, rate);
}

function speakViaBrowserTts(text: string, rate: number): void {
  if (!('speechSynthesis' in window)) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = rate;

  const voices = window.speechSynthesis.getVoices();
  const preferred =
    voices.find((v) => v.lang === 'en-US' && v.name.includes('Natural')) ||
    voices.find((v) => v.lang.startsWith('en-US')) ||
    voices.find((v) => v.lang.startsWith('en'));
  if (preferred) {
    utterance.voice = preferred;
  }
  window.speechSynthesis.speak(utterance);
}

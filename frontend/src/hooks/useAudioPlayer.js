import { useRef } from 'react';

export function useAudioPlayer() {
  const bgMusicRef = useRef(null);
  const utteranceRef = useRef(null);

  function startMusic() {
    const tracks = ['/music/lullaby1.mp3', '/music/lullaby2.mp3', '/music/lullaby3.mp3'];
    const track = tracks[Math.floor(Math.random() * tracks.length)];
    const audio = new Audio(track);
    audio.loop = true;
    audio.volume = 0.2;
    audio.play().catch(() => {});
    bgMusicRef.current = audio;
  }

  function playNarrationText(text) {
    return new Promise((resolve) => {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utteranceRef.current = utterance;

      // Pick a soft voice if available
      const voices = window.speechSynthesis.getVoices();
      const preferred = voices.find(
        (v) => v.name.includes('Samantha') || v.name.includes('Karen') || v.name.includes('Victoria') || v.lang === 'en-GB'
      );
      if (preferred) utterance.voice = preferred;

      utterance.rate = 0.85;
      utterance.pitch = 1.05;
      utterance.volume = 1;

      utterance.onend = resolve;
      utterance.onerror = resolve; // keep going even on error

      window.speechSynthesis.speak(utterance);
    });
  }

  function stopAll() {
    window.speechSynthesis.cancel();
    if (bgMusicRef.current) {
      bgMusicRef.current.pause();
      bgMusicRef.current = null;
    }
  }

  return { startMusic, playNarrationText, stopAll };
}

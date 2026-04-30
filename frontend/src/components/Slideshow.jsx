import { useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Slide from './Slide.jsx';
import ProgressBar from './ProgressBar.jsx';
import StarField from './StarField.jsx';
import { useAudioPlayer } from '../hooks/useAudioPlayer.js';

export default function Slideshow({ scenes, onEnd }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { startMusic, playNarrationText, stopAll } = useAudioPlayer();
  const playingRef = useRef(false);
  const indexRef = useRef(0);

  useEffect(() => {
    startMusic();
    playSlide(0);
    return () => stopAll();
  }, []);

  async function playSlide(index) {
    if (playingRef.current && indexRef.current !== index) return;
    playingRef.current = true;
    indexRef.current = index;
    setCurrentIndex(index);

    await playNarrationText(scenes[index].narrationText);

    // If still on the same slide (not manually navigated), advance
    if (indexRef.current === index) {
      if (index + 1 < scenes.length) {
        playSlide(index + 1);
      } else {
        stopAll();
        setTimeout(onEnd, 1000);
      }
    }
  }

  function goTo(index) {
    if (index < 0 || index >= scenes.length) return;
    indexRef.current = index;
    playSlide(index);
  }

  return (
    <div className="fixed inset-0 bg-black">
      <StarField />

      <AnimatePresence mode="wait">
        <Slide key={currentIndex} scene={scenes[currentIndex]} />
      </AnimatePresence>

      {/* Navigation arrows */}
      <div className="fixed inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 z-40 pointer-events-none">
        <button
          onClick={() => goTo(currentIndex - 1)}
          disabled={currentIndex === 0}
          className="pointer-events-auto bg-black/30 hover:bg-black/50 text-white rounded-full w-12 h-12 flex items-center justify-center text-xl transition-all disabled:opacity-20"
        >
          ‹
        </button>
        <button
          onClick={() => goTo(currentIndex + 1)}
          disabled={currentIndex === scenes.length - 1}
          className="pointer-events-auto bg-black/30 hover:bg-black/50 text-white rounded-full w-12 h-12 flex items-center justify-center text-xl transition-all disabled:opacity-20"
        >
          ›
        </button>
      </div>

      <ProgressBar current={currentIndex} total={scenes.length} />
    </div>
  );
}

import { motion } from 'framer-motion';
import { useMemo } from 'react';

const sparklePositions = [
  { top: '15%', left: '10%' },
  { top: '25%', right: '12%' },
  { top: '60%', left: '5%' },
  { top: '70%', right: '8%' },
  { top: '40%', left: '88%' },
  { top: '80%', left: '20%' },
  { top: '10%', left: '75%' },
];

export default function Slide({ scene }) {
  const sparkles = useMemo(() =>
    sparklePositions.map((pos, i) => ({
      ...pos,
      delay: i * 0.3,
      emoji: ['✨', '⭐', '💫', '🌟'][i % 4],
    })), []);

  return (
    <motion.div
      key={scene.sceneNumber}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      className="fixed inset-0 z-10"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${scene.imageUrl})` }}
      />

      {/* Dark overlay — stronger at bottom for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />

      {/* Sparkles */}
      {sparkles.map((s, i) => (
        <motion.div
          key={i}
          className="absolute text-xl pointer-events-none select-none"
          style={{ top: s.top, left: s.left, right: s.right }}
          animate={{ y: [0, -14, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 3, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
        >
          {s.emoji}
        </motion.div>
      ))}

      {/* Scene number badge */}
      <div className="absolute top-6 left-6 bg-black/30 backdrop-blur-sm rounded-full px-3 py-1 text-dream-soft text-xs font-body font-bold">
        Scene {scene.sceneNumber}
      </div>

      {/* Narration text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="absolute bottom-0 left-0 right-0 px-6 pb-20 pt-8"
      >
        <p className="font-story text-white text-xl md:text-2xl text-center leading-relaxed drop-shadow-lg max-w-3xl mx-auto">
          {scene.narrationText}
        </p>
      </motion.div>
    </motion.div>
  );
}

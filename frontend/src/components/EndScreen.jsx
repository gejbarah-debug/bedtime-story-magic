import { motion } from 'framer-motion';
import StarField from './StarField.jsx';

export default function EndScreen({ onRestart }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative z-10 px-4">
      <StarField />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="text-center"
      >
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="text-8xl mb-6"
        >
          🌙
        </motion.div>

        <h1 className="font-story text-6xl text-dream-soft mb-3 drop-shadow-lg">
          The End
        </h1>

        <p className="text-purple-300 font-body text-lg mb-10">
          Sweet dreams, little one 💫
        </p>

        {/* Floating stars around */}
        {['✨', '⭐', '🌟', '💫'].map((e, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl"
            style={{
              top: `${30 + Math.sin(i * 90 * Math.PI / 180) * 25}%`,
              left: `${50 + Math.cos(i * 90 * Math.PI / 180) * 30}%`,
            }}
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 2.5, delay: i * 0.5, repeat: Infinity }}
          >
            {e}
          </motion.div>
        ))}

        <motion.button
          onClick={onRestart}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-dream-purple to-dream-pink text-white font-story text-xl px-10 py-4 rounded-2xl shadow-lg shadow-purple-900/50 transition-all"
        >
          ✨ Tell Another Story ✨
        </motion.button>
      </motion.div>
    </div>
  );
}

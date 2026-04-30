import { motion } from 'framer-motion';

const steps = [
  'Weaving your story...',
  'Painting the scenes...',
  'Recording the narration...',
];

export default function LoadingScreen({ step }) {
  const stepIndex = steps.indexOf(step);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative z-10 px-4">
      {/* Animated moon */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="relative mb-8"
      >
        <div className="text-8xl">🌙</div>
        {/* Orbiting stars */}
        {[0, 120, 240].map((deg, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl"
            style={{ top: '50%', left: '50%' }}
            animate={{ rotate: [deg, deg + 360] }}
            transition={{ duration: 4 - i * 0.5, repeat: Infinity, ease: 'linear' }}
          >
            <span
              style={{
                display: 'block',
                transform: `rotate(${deg}deg) translateY(-70px) rotate(-${deg}deg)`,
              }}
            >
              ⭐
            </span>
          </motion.div>
        ))}
      </motion.div>

      {/* Step label */}
      <motion.h2
        key={step}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-story text-2xl text-dream-soft mb-2 text-center"
      >
        {step}
      </motion.h2>
      <p className="text-purple-300 text-sm mb-8">This takes about a minute — magic takes time!</p>

      {/* Progress dots */}
      <div className="flex gap-3">
        {steps.map((s, i) => (
          <motion.div
            key={s}
            className="h-3 rounded-full"
            animate={{
              width: i === stepIndex ? 32 : 12,
              backgroundColor:
                i < stepIndex
                  ? '#7c3aed'
                  : i === stepIndex
                  ? '#c4b5fd'
                  : 'rgba(255,255,255,0.2)',
            }}
            transition={{ duration: 0.4 }}
          />
        ))}
      </div>

      {/* Shimmer bar */}
      <div className="mt-6 w-64 h-1.5 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-dream-purple via-dream-soft to-dream-pink"
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: '50%' }}
        />
      </div>
    </div>
  );
}

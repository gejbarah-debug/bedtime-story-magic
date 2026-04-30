import { motion } from 'framer-motion';

export default function ProgressBar({ current, total }) {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-30">
      {Array.from({ length: total }, (_, i) => (
        <motion.div
          key={i}
          className="rounded-full bg-white/30"
          animate={{
            width: i === current ? 24 : 8,
            height: 8,
            backgroundColor:
              i === current ? 'rgba(196,181,253,0.9)' : 'rgba(255,255,255,0.3)',
            scale: i === current ? 1.2 : 1,
          }}
          transition={{ duration: 0.3 }}
        />
      ))}
    </div>
  );
}

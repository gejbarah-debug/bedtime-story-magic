import { useState } from 'react';
import { motion } from 'framer-motion';

const fields = [
  { key: 'funny', label: '😄 Something Funny', placeholder: 'What made them giggle today?', color: 'from-yellow-400/20 to-orange-400/10' },
  { key: 'nice', label: '💖 Something Nice', placeholder: 'A kind moment or something they enjoyed...', color: 'from-pink-400/20 to-rose-400/10' },
  { key: 'bad', label: '😢 Something Hard', placeholder: 'Something that was tricky or didn\'t go well...', color: 'from-blue-400/20 to-indigo-400/10' },
];

export default function InputForm({ onSubmit, error }) {
  const [form, setForm] = useState({ childName: '', age: '', funny: '', nice: '', bad: '' });

  function handle(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function submit(e) {
    e.preventDefault();
    onSubmit(form);
  }

  const isValid = form.childName && form.age && form.funny && form.nice && form.bad;

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full max-w-lg"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="text-6xl mb-3 inline-block"
          >
            🌙
          </motion.div>
          <h1 className="font-story text-4xl text-dream-soft mb-2">
            Bedtime Story Magic
          </h1>
          <p className="text-purple-300 text-sm font-body">
            Tell me about your day and I'll weave it into a magical story!
          </p>
        </div>

        <form onSubmit={submit} className="space-y-4">
          {/* Child info */}
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/10 space-y-4">
            <div className="flex gap-3">
              <div className="flex-1">
                <label className="block text-purple-200 text-xs font-bold uppercase tracking-wider mb-1">
                  Child's Name
                </label>
                <input
                  name="childName"
                  value={form.childName}
                  onChange={handle}
                  placeholder="Emma"
                  required
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-white placeholder-purple-300/50 focus:outline-none focus:border-dream-soft transition-colors"
                />
              </div>
              <div className="w-24">
                <label className="block text-purple-200 text-xs font-bold uppercase tracking-wider mb-1">
                  Age
                </label>
                <input
                  name="age"
                  type="number"
                  min="2"
                  max="12"
                  value={form.age}
                  onChange={handle}
                  placeholder="6"
                  required
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-white placeholder-purple-300/50 focus:outline-none focus:border-dream-soft transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Day moments */}
          {fields.map((f, i) => (
            <motion.div
              key={f.key}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * (i + 1), duration: 0.5 }}
              className={`bg-gradient-to-br ${f.color} backdrop-blur-md rounded-3xl p-5 border border-white/10`}
            >
              <label className="block text-white font-bold mb-2 font-body">
                {f.label}
              </label>
              <textarea
                name={f.key}
                value={form[f.key]}
                onChange={handle}
                placeholder={f.placeholder}
                required
                rows={2}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:border-white/50 transition-colors resize-none text-sm"
              />
            </motion.div>
          ))}

          {error && (
            <div className="bg-red-500/20 border border-red-400/30 rounded-2xl px-4 py-3 text-red-200 text-sm text-center">
              {error}
            </div>
          )}

          <motion.button
            type="submit"
            disabled={!isValid}
            whileHover={isValid ? { scale: 1.03 } : {}}
            whileTap={isValid ? { scale: 0.97 } : {}}
            className="w-full py-4 rounded-2xl font-story text-xl text-white transition-all duration-200
              bg-gradient-to-r from-dream-purple to-dream-pink
              disabled:opacity-40 disabled:cursor-not-allowed
              shadow-lg shadow-purple-900/50"
          >
            ✨ Create Our Story ✨
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}

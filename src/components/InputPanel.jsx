import { useState } from 'react';
import { motion } from 'framer-motion';

export default function InputPanel({ onAnalyze, isAnalyzing }) {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const num = parseInt(value, 10);
    if (isNaN(num) || num < 0 || num > 100) {
      setError('Enter a value between 0 and 100');
      return;
    }
    setError('');
    onAnalyze(num);
  };

  const handleChange = (e) => {
    setValue(e.target.value);
    if (error) setError('');
  };

  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 z-20 flex justify-center pb-8 sm:pb-10 px-4"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
    >
      <div className="flex flex-col items-center gap-3 w-full max-w-md">
        {/* Error message */}
        <motion.div
          className="h-4 flex items-center"
          initial={false}
          animate={{ opacity: error ? 1 : 0, y: error ? 0 : 5 }}
          transition={{ duration: 0.3 }}
        >
          <span className="text-[10px] font-mono text-red-400/70 tracking-wider">
            {error}
          </span>
        </motion.div>

        {/* Input form */}
        <form
          onSubmit={handleSubmit}
          className="glass rounded-2xl p-1.5 flex items-center gap-1.5 glow-border gradient-border w-full"
        >
          <div className="flex-1 relative">
            <input
              type="number"
              min="0"
              max="100"
              step="1"
              value={value}
              onChange={handleChange}
              placeholder="Enter relaxation index (0-100)"
              className="w-full bg-white/[0.02] rounded-xl px-5 py-3.5 text-sm font-mono text-white/90 placeholder-white/15 outline-none border border-transparent focus:border-white/[0.08] transition-all duration-500 focus:bg-white/[0.03]"
              disabled={isAnalyzing}
              aria-label="Relaxation index score"
            />
          </div>
          <button
            type="submit"
            disabled={isAnalyzing}
            className="relative px-7 py-3.5 rounded-xl text-xs font-medium tracking-[0.15em] uppercase transition-all duration-500 disabled:opacity-30 group overflow-hidden btn-glow"
            style={{
              background:
                'linear-gradient(135deg, rgba(90,70,255,0.25), rgba(50,170,190,0.2))',
              border: '1px solid rgba(110,90,255,0.15)',
            }}
          >
            <span className="relative z-10 text-white/85">
              {isAnalyzing ? (
                <span className="flex items-center gap-2.5">
                  <motion.span
                    className="inline-block w-3 h-3 border border-white/30 border-t-white/80 rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  />
                  Analyzing
                </span>
              ) : (
                'Analyze'
              )}
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/[0.04] to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </button>
        </form>

        {/* Decorative bottom line */}
        <motion.div
          className="w-24 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 1.2 }}
        />
      </div>
    </motion.div>
  );
}

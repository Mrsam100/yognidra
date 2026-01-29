import { motion, AnimatePresence } from 'framer-motion';
import { getFocusLevel } from '../utils/relaxationMapper';

export default function ScoreDisplay({ score, isVisible }) {
  const focusLevel = getFocusLevel(score);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-10 flex flex-col items-center justify-center pointer-events-none select-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          {/* Score number */}
          <motion.div
            className="relative"
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Background glow */}
            <div
              className="absolute inset-0 blur-3xl opacity-10"
              style={{
                background: `radial-gradient(circle, rgba(120,100,255,0.4), transparent)`,
              }}
            />
            <span className="relative text-[7rem] sm:text-[9rem] md:text-[10rem] font-extralight tracking-tighter text-white/[0.85] leading-none font-mono tabular-nums">
              {score}
            </span>
          </motion.div>

          {/* Labels */}
          <motion.div
            className="mt-3 flex flex-col items-center gap-2.5"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-px bg-gradient-to-r from-transparent to-white/15" />
              <span className="text-[9px] font-mono tracking-[0.35em] uppercase text-white/25">
                Relaxation Index
              </span>
              <div className="w-8 h-px bg-gradient-to-l from-transparent to-white/15" />
            </div>

            <motion.div
              key={focusLevel}
              className="flex items-center gap-2"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-1 h-1 rounded-full bg-indigo-400/40" />
              <span className="text-xs font-medium tracking-[0.2em] uppercase text-white/50">
                {focusLevel}
              </span>
              <div className="w-1 h-1 rounded-full bg-indigo-400/40" />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

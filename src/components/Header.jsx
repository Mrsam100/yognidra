import { motion } from 'framer-motion';

export default function Header() {
  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-20 flex items-center justify-between px-6 sm:px-8 py-5"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
    >
      <div className="flex items-center gap-3">
        {/* Animated logo mark */}
        <motion.div
          className="relative w-6 h-6 flex items-center justify-center"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          <div className="absolute w-5 h-5 border border-indigo-400/30 rounded-full" />
          <div className="absolute w-3 h-3 border border-cyan-400/25 rounded-full" />
          <div className="w-1.5 h-1.5 rounded-full bg-indigo-400/60" />
        </motion.div>

        <div>
          <h1 className="text-sm font-light tracking-[0.3em] uppercase text-white/70 leading-none">
            Neuro<span className="font-medium text-white/90">Nidra</span>
          </h1>
          <p className="text-[8px] font-mono tracking-[0.2em] text-white/20 mt-0.5 uppercase">
            Consciousness Interface
          </p>
        </div>
      </div>

      <div className="hidden sm:flex items-center gap-4">
        <div className="flex items-center gap-2 text-[10px] font-mono text-white/20 tracking-wider">
          <motion.span
            className="w-1.5 h-1.5 rounded-full bg-emerald-400/50"
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
          SYSTEM ACTIVE
        </div>
        <div className="w-px h-3 bg-white/10" />
        <span className="text-[10px] font-mono text-white/15 tracking-wider">
          v2.0.4
        </span>
      </div>
    </motion.header>
  );
}

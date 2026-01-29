import { motion, AnimatePresence } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0, x: 80, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
  exit: {
    opacity: 0,
    x: 50,
    filter: 'blur(4px)',
    transition: { duration: 0.4, ease: 'easeIn' },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

function IntensityBadge({ level }) {
  const colorMap = {
    Gentle: {
      bg: 'rgba(52, 211, 153, 0.08)',
      text: '#6ee7b7',
      border: 'rgba(52, 211, 153, 0.15)',
    },
    Moderate: {
      bg: 'rgba(251, 191, 36, 0.08)',
      text: '#fcd34d',
      border: 'rgba(251, 191, 36, 0.15)',
    },
    Deep: {
      bg: 'rgba(129, 140, 248, 0.08)',
      text: '#a5b4fc',
      border: 'rgba(129, 140, 248, 0.15)',
    },
    Transcendent: {
      bg: 'rgba(196, 181, 253, 0.08)',
      text: '#ddd6fe',
      border: 'rgba(196, 181, 253, 0.15)',
    },
  };

  const colors = colorMap[level] || colorMap.Gentle;

  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-mono uppercase tracking-wider shrink-0"
      style={{
        background: colors.bg,
        color: colors.text,
        border: `1px solid ${colors.border}`,
      }}
    >
      <span
        className="w-1 h-1 rounded-full"
        style={{ background: colors.text, opacity: 0.6 }}
      />
      {level}
    </span>
  );
}

function Divider() {
  return (
    <motion.div variants={itemVariants} className="relative py-0.5">
      <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
    </motion.div>
  );
}

export default function AnalysisPanel({ result }) {
  return (
    <AnimatePresence mode="wait">
      {result && (
        <motion.aside
          key={result.score}
          className="fixed right-0 top-0 bottom-0 z-20 flex items-center pr-4 sm:pr-6 pl-4 pointer-events-none"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <div className="glass-strong rounded-2xl p-5 sm:p-6 max-w-[17rem] sm:max-w-xs w-full pointer-events-auto glow-border gradient-border scan-line space-y-4">
            {/* Header */}
            <motion.div variants={itemVariants} className="flex items-center gap-2 mb-1">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-400/50" />
              <span className="text-[9px] font-mono tracking-[0.25em] uppercase text-white/20">
                Analysis Complete
              </span>
            </motion.div>

            {/* Focus Level */}
            <motion.div variants={itemVariants}>
              <p className="text-[9px] font-mono tracking-[0.2em] uppercase text-white/20 mb-1.5">
                Focus Level
              </p>
              <p className="text-base sm:text-lg font-light text-white/90 tracking-wide leading-tight">
                {result.focusLevel}
              </p>
            </motion.div>

            <Divider />

            {/* Neural Analysis */}
            <motion.div variants={itemVariants}>
              <p className="text-[9px] font-mono tracking-[0.2em] uppercase text-white/20 mb-2">
                Neural Analysis
              </p>
              <p className="text-[11px] leading-[1.7] text-white/40 font-light">
                {result.description}
              </p>
            </motion.div>

            <Divider />

            {/* Yoga Recommendation */}
            <motion.div variants={itemVariants}>
              <p className="text-[9px] font-mono tracking-[0.2em] uppercase text-white/20 mb-2.5">
                Recommended Practice
              </p>
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-[13px] font-medium text-white/80 leading-snug">
                    {result.suggestion.name}
                  </h3>
                  <IntensityBadge level={result.suggestion.intensity} />
                </div>
                <div className="flex items-center gap-1.5 text-[9px] font-mono text-white/25">
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="opacity-40"
                  >
                    <circle
                      cx="8"
                      cy="8"
                      r="7"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M8 4v4l2.5 2.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="tracking-wider">{result.suggestion.duration}</span>
                </div>
                <p className="text-[10px] leading-[1.7] text-white/30 font-light">
                  {result.suggestion.description}
                </p>
              </div>
            </motion.div>

            <Divider />

            {/* Coherence bar */}
            <motion.div variants={itemVariants} className="pt-0.5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[9px] font-mono text-white/15 tracking-[0.15em] uppercase">
                  Coherence
                </span>
                <span className="text-[10px] font-mono text-white/30 tabular-nums">
                  {result.score}
                  <span className="text-white/15">/100</span>
                </span>
              </div>
              <div className="h-[3px] rounded-full bg-white/[0.04] overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background:
                      'linear-gradient(90deg, #ff3344, #ff8844, #00ccbb, #7744ff, #d8d0ff)',
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: `${result.score}%` }}
                  transition={{
                    duration: 1.4,
                    ease: [0.16, 1, 0.3, 1],
                    delay: 0.4,
                  }}
                />
              </div>
            </motion.div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

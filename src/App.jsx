import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Scene3D from './components/Scene3D';
import Header from './components/Header';
import ScoreDisplay from './components/ScoreDisplay';
import InputPanel from './components/InputPanel';
import AnalysisPanel from './components/AnalysisPanel';
import { getRelaxationData } from './utils/relaxationMapper';

function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4);
}

export default function App() {
  const [displayScore, setDisplayScore] = useState(50);
  const [targetScore, setTargetScore] = useState(50);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [appReady, setAppReady] = useState(false);

  const animationRef = useRef(null);
  const startScoreRef = useRef(50);

  // Staggered app entrance
  useEffect(() => {
    const timer = setTimeout(() => setAppReady(true), 300);
    return () => clearTimeout(timer);
  }, []);

  // Smooth score animation using requestAnimationFrame
  useEffect(() => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }

    startScoreRef.current = displayScore;
    const startScore = startScoreRef.current;
    const delta = targetScore - startScore;
    if (Math.abs(delta) < 0.5) {
      setDisplayScore(targetScore);
      return;
    }

    const duration = 1800;
    const startTime = performance.now();

    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutQuart(progress);
      const current = Math.round(startScore + delta * eased);

      setDisplayScore(current);

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(tick);
      }
    }

    animationRef.current = requestAnimationFrame(tick);
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [targetScore]);

  const handleAnalyze = useCallback((score) => {
    setIsAnalyzing(true);
    setAnalysisResult(null);

    // Brief processing delay for dramatic effect
    setTimeout(() => {
      const result = getRelaxationData(score);
      setTargetScore(score);
      setAnalysisResult(result);
      setIsAnalyzing(false);
      setHasAnalyzed(true);
    }, 1400);
  }, []);

  return (
    <div className="w-full h-screen relative overflow-hidden bg-[#020206]">
      {/* 3D Scene (full background) */}
      <Scene3D score={displayScore} />

      {/* Ambient overlay gradients */}
      <div className="fixed inset-0 z-[1] pointer-events-none">
        {/* Top fade */}
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#020206]/60 to-transparent" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#020206] via-[#020206]/70 to-transparent" />
        {/* Left edge */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#020206]/40 to-transparent" />
        {/* Right edge */}
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#020206]/40 to-transparent" />
      </div>

      {/* UI Overlays */}
      <AnimatePresence>
        {appReady && (
          <>
            <Header />

            <ScoreDisplay score={displayScore} isVisible={hasAnalyzed} />

            <InputPanel onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />

            <AnalysisPanel result={analysisResult} />
          </>
        )}
      </AnimatePresence>

      {/* Initial prompt (before first analysis) */}
      <AnimatePresence>
        {appReady && !hasAnalyzed && !isAnalyzing && (
          <motion.div
            className="fixed inset-0 z-10 flex flex-col items-center justify-center pointer-events-none"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30, scale: 0.95 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
          >
            <motion.div
              className="flex flex-col items-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 1 }}
            >
              <div className="w-12 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent mb-2" />
              <p className="text-sm font-light tracking-[0.25em] text-white/30 uppercase">
                Neural Meditation Analysis
              </p>
              <p className="text-xs font-mono text-white/15 tracking-widest">
                Enter your relaxation index below
              </p>
              <div className="w-12 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent mt-2" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Analyzing overlay */}
      <AnimatePresence>
        {isAnalyzing && (
          <motion.div
            className="fixed inset-0 z-10 flex flex-col items-center justify-center pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div className="flex flex-col items-center gap-4">
              {/* Animated rings */}
              <div className="relative w-16 h-16">
                <motion.div
                  className="absolute inset-0 border border-white/10 rounded-full"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  className="absolute inset-2 border border-white/15 rounded-full"
                  animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.1, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                />
                <motion.div
                  className="absolute inset-4 border border-indigo-400/20 rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                />
                <div className="absolute inset-[26px] bg-indigo-400/30 rounded-full" />
              </div>

              <motion.span
                className="text-[10px] font-mono tracking-[0.4em] uppercase text-white/25"
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                Processing neural patterns
              </motion.span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Corner decorations */}
      <div className="fixed top-0 left-0 z-[2] pointer-events-none">
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none" className="opacity-[0.07]">
          <path d="M0 30 L0 0 L30 0" stroke="white" strokeWidth="0.5" />
        </svg>
      </div>
      <div className="fixed top-0 right-0 z-[2] pointer-events-none">
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none" className="opacity-[0.07]">
          <path d="M60 30 L60 0 L30 0" stroke="white" strokeWidth="0.5" />
        </svg>
      </div>
      <div className="fixed bottom-0 left-0 z-[2] pointer-events-none">
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none" className="opacity-[0.07]">
          <path d="M0 30 L0 60 L30 60" stroke="white" strokeWidth="0.5" />
        </svg>
      </div>
      <div className="fixed bottom-0 right-0 z-[2] pointer-events-none">
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none" className="opacity-[0.07]">
          <path d="M60 30 L60 60 L30 60" stroke="white" strokeWidth="0.5" />
        </svg>
      </div>
    </div>
  );
}

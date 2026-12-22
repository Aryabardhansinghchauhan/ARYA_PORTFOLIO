import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(false);
      onComplete?.();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 820);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          onClick={() => {
            setVisible(false);
            onComplete?.();
          }}
          role="status"
          aria-label="Loading portfolio"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-obsidian"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-electric/40 bg-midnight/80 shadow-glowCyan">
              <span className="font-display text-xl font-bold tracking-wider text-gradient-cyan">
                AB
              </span>
              <span className="absolute inset-0 rounded-2xl border border-violet-electric/40 animate-ping" />
            </div>

            <div className="mt-6 h-0.5 w-44 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-cyan-electric via-violet-electric to-cyan-electric"
              />
            </div>

            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.26em] text-[#a5a0c8]">
              Initializing Observatory
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

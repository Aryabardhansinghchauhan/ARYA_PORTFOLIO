import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, Box, Mail, Sparkles } from 'lucide-react';
import { HERO_FACTS, PROFILE } from '../../data/portfolioData.js';

export default function Hero({ orbitEnabled, onToggleOrbit }) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.subRoles.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center px-5 pb-16 pt-32 sm:px-8 lg:pt-28"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-3xl">
          {/* Status chip */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-cyan-electric/30 bg-[#0b051d]/75 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-electric opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-electric" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d6d2f0]">
              {PROFILE.availability}
            </span>
          </motion.div>

          {/* Animated Role Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="mb-3 flex h-7 items-center gap-2 overflow-hidden font-mono text-sm uppercase tracking-[0.2em] text-cyan-electric sm:text-base"
          >
            <Sparkles className="h-4 w-4 shrink-0 text-violet-electric" />
            <AnimatePresence mode="wait">
              <motion.span
                key={PROFILE.subRoles[roleIndex]}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35 }}
                className="truncate"
              >
                {PROFILE.subRoles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          {/* Main Display Name */}
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-bold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-[4.65rem]"
          >
            <span className="block">Arya Bardhan</span>
            <span className="text-gradient-electric block">Singh Chauhan</span>
          </motion.h1>

          {/* Summary */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#b2add4] sm:text-lg"
          >
            {PROFILE.heroSummary}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42 }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-electric to-violet-electric px-6 py-3.5 font-display text-sm font-bold tracking-wide text-[#05020d] shadow-glowCyan transition-all hover:scale-[1.02] hover:brightness-110"
            >
              Explore Projects
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 font-display text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-cyan-electric/50 hover:bg-cyan-electric/10"
            >
              <Mail className="h-4 w-4 text-cyan-electric" />
              Contact Me
            </a>

            <button
              type="button"
              onClick={onToggleOrbit}
              aria-pressed={orbitEnabled}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3.5 font-mono text-xs uppercase tracking-wider backdrop-blur-md transition-all ${
                orbitEnabled
                  ? 'border-cyan-electric bg-cyan-electric/20 text-white shadow-glowCyan'
                  : 'border-violet-electric/35 bg-violet-electric/10 text-[#d8d3f2] hover:border-cyan-electric/50 hover:text-cyan-electric'
              }`}
            >
              <Box className="h-4 w-4" />
              {orbitEnabled ? 'Drag 3D Active' : 'Interactive 3D'}
            </button>
          </motion.div>

          {orbitEnabled && (
            <p className="mt-4 font-mono text-xs text-cyan-electric/90">
              Tip: Drag anywhere on the open background to orbit around the 3D core. Click &ldquo;Drag 3D Active&rdquo; to resume scroll parallax.
            </p>
          )}
        </div>

        {/* Verified Quick Facts Bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.54 }}
          className="mt-14 max-w-4xl rounded-2xl glass-panel hairline-top p-5 sm:p-6"
        >
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {HERO_FACTS.map((fact) => (
              <div key={fact.label} className="flex flex-col">
                <span className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {fact.value}
                </span>
                <span className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-electric/90">
                  {fact.label}
                </span>
                <span className="mt-0.5 text-xs text-[#8f89b5]">{fact.hint}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

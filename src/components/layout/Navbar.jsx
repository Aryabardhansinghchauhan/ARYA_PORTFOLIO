import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Box, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../../data/portfolioData.js';

export default function Navbar({ activeSection, orbitEnabled, onToggleOrbit }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
        <nav
          aria-label="Primary navigation"
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5 ${
            scrolled
              ? 'glass-panel-strong shadow-glass'
              : 'border border-white/10 bg-[#070312]/45 backdrop-blur-md'
          }`}
        >
          {/* Brand */}
          <a
            href="#hero"
            className="group flex items-center gap-2.5 font-display text-sm font-bold tracking-wider text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-electric/35 bg-gradient-to-br from-cyan-electric/15 to-violet-electric/20 font-mono text-xs text-cyan-electric transition-transform group-hover:scale-105">
              {PROFILE.monogram}
            </span>
            <span className="hidden sm:inline">
              ARYA<span className="text-cyan-electric">.</span>DEV
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.filter((n) => n.id !== 'hero').map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`relative rounded-xl px-3.5 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                      isActive ? 'text-white' : 'text-[#a5a0c8] hover:text-cyan-electric'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-xl border border-cyan-electric/30 bg-cyan-electric/10"
                      />
                    )}
                    <span className="mr-1.5 text-[10px] text-cyan-electric/70">{item.index}</span>
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleOrbit}
              aria-pressed={orbitEnabled}
              title={orbitEnabled ? 'Exit 3D orbit inspection' : 'Enable interactive 3D orbit drag'}
              className={`hidden items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-all lg:inline-flex ${
                orbitEnabled
                  ? 'border-cyan-electric/70 bg-cyan-electric/20 text-white shadow-glowCyan'
                  : 'border-white/10 bg-white/5 text-[#a5a0c8] hover:border-cyan-electric/40 hover:text-cyan-electric'
              }`}
            >
              <Box className="h-3.5 w-3.5" />
              {orbitEnabled ? '3D Orbit On' : 'Inspect 3D'}
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1 rounded-xl border border-violet-electric/35 bg-violet-electric/15 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white transition-all hover:border-cyan-electric/60 hover:bg-cyan-electric/20 sm:inline-flex"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-4 top-20 z-40 rounded-2xl glass-panel-strong p-5 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={handleNavClick}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 font-mono text-xs uppercase tracking-widest transition-colors ${
                        isActive
                          ? 'bg-cyan-electric/15 text-cyan-electric border border-cyan-electric/30'
                          : 'text-[#d4d0eb] hover:bg-white/5'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-[11px] opacity-60">{item.index}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 flex gap-2 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => {
                  onToggleOrbit();
                  setMobileOpen(false);
                }}
                className="flex-1 rounded-xl border border-cyan-electric/35 bg-cyan-electric/10 px-3 py-2.5 font-mono text-xs uppercase text-cyan-electric"
              >
                {orbitEnabled ? 'Exit 3D Mode' : 'Inspect 3D'}
              </button>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-xl border border-violet-electric/40 bg-violet-electric/20 px-3 py-2.5 text-center font-mono text-xs uppercase text-white"
              >
                GitHub ↗
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

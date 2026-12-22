import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, ArrowUpRight } from 'lucide-react';
import { SKILL_CATEGORIES, SKILLS } from '../../data/portfolioData.js';
import SectionHeading from '../ui/SectionHeading.jsx';
import GlassCard from '../ui/GlassCard.jsx';

export default function Skills({ onSelectProjectById }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedSkill, setSelectedSkill] = useState(SKILLS[0]);

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'all') return SKILLS;
    return SKILLS.filter((skill) => skill.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="skills" className="relative z-10 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          eyebrow="Technology & Skills"
          title="Interactive stack"
          highlight="verified by code."
          subtitle="Filter by layer or select any skill to inspect which of my actual repositories rely on it."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technologies by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          {SKILL_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative rounded-xl border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                  active
                    ? 'border-cyan-electric/60 text-white'
                    : 'border-white/10 bg-white/[0.03] text-[#a5a0c8] hover:border-violet-electric/40 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skill-tab-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-cyan-electric/25 to-violet-electric/25"
                  />
                )}
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Skill Matrix */}
          <div className="lg:col-span-8">
            <motion.div layout className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filteredSkills.map((skill) => {
                  const isSelected = selectedSkill?.name === skill.name;
                  return (
                    <motion.button
                      key={skill.name}
                      layout
                      type="button"
                      onClick={() => setSelectedSkill(skill)}
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.22 }}
                      className={`group flex flex-col items-start rounded-xl border p-4 text-left backdrop-blur-md transition-all ${
                        isSelected
                          ? 'border-cyan-electric/70 bg-gradient-to-br from-cyan-electric/15 to-violet-electric/15 shadow-glowCyan'
                          : 'border-white/10 bg-[#0b051c]/60 hover:border-violet-electric/45 hover:bg-[#120829]/75'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            skill.accent === 'cyan' ? 'bg-cyan-electric' : 'bg-violet-electric'
                          }`}
                        />
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#7c76a3]">
                          {skill.projects.length > 0
                            ? `${skill.projects.length} featured`
                            : 'repo / core'}
                        </span>
                      </div>
                      <span className="mt-3 font-display text-sm font-semibold text-white group-hover:text-cyan-electric">
                        {skill.name}
                      </span>
                      <span className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#9892bd]">
                        {skill.note}
                      </span>
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Right Live Inspector Card + Orbital Radar */}
          <div className="lg:col-span-4">
            <GlassCard
              glowColor={selectedSkill?.accent || 'cyan'}
              className="sticky top-28 flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-electric">
                    Selected Node
                  </span>
                  <Layers className="h-4 w-4 text-violet-electric" />
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  {selectedSkill?.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#b2add4]">
                  {selectedSkill?.note}
                </p>

                {/* Minimal Orbital Constellation Visualization */}
                <div className="my-6 flex items-center justify-center">
                  <svg
                    viewBox="0 0 200 120"
                    className="h-28 w-full max-w-[240px]"
                    aria-hidden="true"
                  >
                    <ellipse
                      cx="100"
                      cy="60"
                      rx="76"
                      ry="26"
                      fill="none"
                      stroke="rgba(0,217,255,0.28)"
                      strokeDasharray="4 4"
                    />
                    <ellipse
                      cx="100"
                      cy="60"
                      rx="52"
                      ry="40"
                      fill="none"
                      stroke="rgba(157,107,255,0.28)"
                    />
                    <circle cx="100" cy="60" r="14" fill="rgba(0,217,255,0.18)" stroke="#00d9ff" />
                    <circle cx="100" cy="60" r="5" fill="#00d9ff" />
                    <circle cx="28" cy="60" r="4" fill="#9d6bff" />
                    <circle cx="172" cy="60" r="4" fill="#00d9ff" />
                    <circle cx="100" cy="20" r="3.5" fill="#c4b5fd" />
                    <circle cx="100" cy="100" r="3.5" fill="#67e8f9" />
                  </svg>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8d87b5]">
                    Connected Featured Repos
                  </span>

                  {selectedSkill?.projects?.length > 0 ? (
                    <div className="mt-3 flex flex-col gap-2">
                      {selectedSkill.projects.map((projId) => (
                        <button
                          key={projId}
                          type="button"
                          onClick={() => onSelectProjectById(projId)}
                          className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-left transition-all hover:border-cyan-electric/50 hover:bg-cyan-electric/10"
                        >
                          <span className="font-mono text-xs text-white">{projId}</span>
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase text-cyan-electric">
                            Inspect
                            <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-3 space-y-2">
                      <p className="text-xs leading-relaxed text-[#9892bd]">
                        {selectedSkill?.extraRepos?.length
                          ? 'Used in additional public repositories on GitHub:'
                          : 'Core foundation across coursework and personal engineering.'}
                      </p>
                      {selectedSkill?.extraRepos?.map((repo) => (
                        <a
                          key={repo}
                          href={`https://github.com/Aryabardhansinghchauhan/${repo}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between rounded-xl border border-violet-electric/30 bg-violet-electric/10 px-3.5 py-2 font-mono text-[11px] text-[#e6e3fa] transition-colors hover:border-cyan-electric/50 hover:text-cyan-electric"
                        >
                          <span className="truncate">{repo}</span>
                          <ArrowUpRight className="h-3 w-3 shrink-0" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}

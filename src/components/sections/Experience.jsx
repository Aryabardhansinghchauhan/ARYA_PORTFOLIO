import React from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, GraduationCap, FileDown } from 'lucide-react';
import { PROFILE, TIMELINE } from '../../data/portfolioData.js';
import SectionHeading from '../ui/SectionHeading.jsx';
import GlassCard from '../ui/GlassCard.jsx';

const TYPE_META = {
  experience: {
    icon: Briefcase,
    color: 'text-cyan-electric border-cyan-electric/45 bg-cyan-electric/15',
    dot: 'bg-cyan-electric shadow-glowCyan',
  },
  education: {
    icon: GraduationCap,
    color: 'text-violet-electric border-violet-electric/45 bg-violet-electric/15',
    dot: 'bg-violet-electric shadow-glowViolet',
  },
  certification: {
    icon: Award,
    color: 'text-emerald-300 border-emerald-400/40 bg-emerald-400/10',
    dot: 'bg-emerald-300',
  },
};

export default function Experience() {
  return (
    <section id="experience" className="relative z-10 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            index="04"
            eyebrow="Experience & Credentials"
            title="Education, leadership"
            highlight="& certifications."
            subtitle="Verified milestones from Arya's academic journey, club leadership, and Coursera certifications."
          />

          <div className="mb-12">
            <a
              href={PROFILE.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-electric/40 bg-cyan-electric/10 px-5 py-3 font-mono text-xs uppercase tracking-wider text-white backdrop-blur-md transition-all hover:border-cyan-electric hover:bg-cyan-electric/20"
            >
              <FileDown className="h-4 w-4 text-cyan-electric" />
              Download Resume PDF
            </a>
          </div>
        </div>

        {/* Vertical Timeline */}
        <div className="relative ml-3 border-l border-white/15 pl-8 sm:ml-4 sm:pl-10">
          {TIMELINE.map((item, idx) => {
            const meta = TYPE_META[item.type] || TYPE_META.education;
            const Icon = meta.icon;

            return (
              <motion.div
                key={`${item.title}-${idx}`}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                className="relative pb-8 last:pb-0"
              >
                {/* Glowing node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[39px] top-6 h-3 w-3 rounded-full ring-4 ring-obsidian sm:-left-[47px] ${meta.dot}`}
                />

                <GlassCard
                  glowColor={item.type === 'experience' ? 'cyan' : 'violet'}
                  tilt={false}
                  className="p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${meta.color}`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <span className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-electric">
                          {item.period}
                        </span>
                        <h3 className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-[#b8b3d6]">
                          {item.organization}
                        </p>
                      </div>
                    </div>

                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#cfc9eb]">
                      {item.badge}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#a5a0c8] sm:pl-[54px]">
                    {item.description}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

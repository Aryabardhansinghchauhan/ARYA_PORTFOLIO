import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Terminal, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData.js';
import SectionHeading from '../ui/SectionHeading.jsx';
import GlassCard from '../ui/GlassCard.jsx';

const CODE_LINES = [
  { num: '01', content: 'const arya = {', tone: 'text-white' },
  { num: '02', content: '  name: "Arya Bardhan Singh Chauhan",', tone: 'text-cyan-electric' },
  { num: '03', content: '  role: "Full Stack Developer",', tone: 'text-[#d4d0eb]' },
  { num: '04', content: '  education: "B.Tech CS, VIT Bhopal (2027)",', tone: 'text-[#c4b5fd]' },
  { num: '05', content: '  coreStack: ["React", "Node", "Express", "MongoDB"],', tone: 'text-cyan-electric' },
  { num: '06', content: '  languages: ["JavaScript", "Python", "SQL", "Java"],', tone: 'text-[#d4d0eb]' },
  { num: '07', content: '  leadership: "Core & PR Lead · The EV Club",', tone: 'text-[#c4b5fd]' },
  { num: '08', content: '  focus: "Clean systems + AI-powered UX"', tone: 'text-cyan-electric' },
  { num: '09', content: '};', tone: 'text-white' },
];

export default function About() {
  return (
    <section id="about" className="relative z-10 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Engineering complete systems,"
          highlight="from UI to API."
          subtitle="Focused on practical full-stack web architecture, AI-powered workflows, and thoughtful interactive interfaces."
        />

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Avatar + Identity Card */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            <GlassCard glowColor="violet" className="h-full p-6 sm:p-7">
              <div className="relative overflow-hidden rounded-xl border border-cyan-electric/25 bg-[#090417]">
                <img
                  src={PROFILE.avatarUrl}
                  alt="Arya Bardhan Singh Chauhan GitHub avatar"
                  loading="lazy"
                  className="aspect-square w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060211] via-transparent to-cyan-electric/10"
                />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-lg border border-white/15 bg-[#060211]/80 px-3 py-2 backdrop-blur-md">
                  <span className="font-mono text-[11px] text-cyan-electric">
                    @{PROFILE.githubUrl.split('/').pop()}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#b2add4]">
                    Since {PROFILE.githubSince}
                  </span>
                </div>
              </div>

              <div className="mt-5 space-y-2.5 text-sm text-[#b2add4]">
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="h-4 w-4 shrink-0 text-cyan-electric" />
                  <span>{PROFILE.educationShort}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-violet-electric" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>

              <a
                href={PROFILE.existingPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-[#e2dff8] transition-colors hover:border-cyan-electric/50 hover:text-cyan-electric"
              >
                Visit Previous Portfolio
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </GlassCard>
          </motion.div>

          {/* Bio + Interactive Code Readout */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="flex flex-col gap-6 lg:col-span-7"
          >
            <GlassCard glowColor="cyan" className="p-6 sm:p-8">
              <div className="space-y-4 text-base leading-relaxed text-[#bdb8da] sm:text-[17px]">
                {PROFILE.aboutParagraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </GlassCard>

            <GlassCard glowColor="violet" tilt={false} className="overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#9b95be]">
                  <Terminal className="h-3.5 w-3.5 text-cyan-electric" />
                  <span>developer.profile.js</span>
                </div>
              </div>

              <div className="overflow-x-auto p-5 font-mono text-xs leading-6 sm:text-[13px]">
                {CODE_LINES.map((line) => (
                  <div key={line.num} className="flex whitespace-pre">
                    <span className="mr-5 select-none text-[#58517d]">{line.num}</span>
                    <span className={line.tone}>{line.content}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

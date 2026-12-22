import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData.js';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#04020a]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row sm:px-8">
        <div>
          <p className="font-display text-sm font-bold tracking-wider text-white">
            {PROFILE.name}
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-[#7f79a6]">
            React · Tailwind CSS · Three.js · Framer Motion
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#a5a0c8] transition-colors hover:border-cyan-electric/50 hover:text-cyan-electric"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#a5a0c8] transition-colors hover:border-cyan-electric/50 hover:text-cyan-electric"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Send email"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#a5a0c8] transition-colors hover:border-cyan-electric/50 hover:text-cyan-electric"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href="#hero"
            aria-label="Back to top"
            className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-xl border border-violet-electric/30 bg-violet-electric/10 px-3 font-mono text-[11px] uppercase tracking-wider text-white transition-colors hover:border-cyan-electric/50 hover:bg-cyan-electric/15"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

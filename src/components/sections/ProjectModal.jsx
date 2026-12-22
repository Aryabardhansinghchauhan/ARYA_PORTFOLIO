import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  FileCode2,
  Server,
  Calendar,
  ArrowRight,
} from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030108]/80 p-4 backdrop-blur-lg sm:p-6"
        >
          <motion.div
            key="modal-content"
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel-strong relative max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-3xl p-6 sm:p-9"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="sticky float-right top-0 z-20 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0b051c]/90 text-[#d4d0eb] transition-colors hover:border-cyan-electric/60 hover:text-cyan-electric"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Title Block */}
            <div className="pr-12">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
                <span className="text-cyan-electric">Case Study {project.index}</span>
                <span className="text-white/25">•</span>
                <span className="text-[#a5a0c8]">{project.category}</span>
                <span className="inline-flex items-center gap-1 rounded-full border border-violet-electric/35 bg-violet-electric/15 px-2.5 py-0.5 text-[10px] text-[#e4e0fb]">
                  {project.status}
                </span>
              </div>

              <h2
                id="project-modal-title"
                className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl"
              >
                {project.title}
              </h2>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-violet-electric">
                {project.subtitle}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-4 font-mono text-xs text-[#9b95be]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-cyan-electric" />
                  Created {project.created} · Updated {project.updated}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-electric to-violet-electric px-5 py-2.5 font-display text-sm font-bold text-[#05020d] shadow-glowCyan transition-transform hover:scale-[1.02]"
                >
                  Open Live Demo
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 font-display text-sm font-semibold text-white transition-colors hover:border-cyan-electric/50 hover:text-cyan-electric"
              >
                <Github className="h-4 w-4" />
                Source Code
              </a>

              {project.backendUrl && (
                <a
                  href={project.backendUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-violet-electric/35 bg-violet-electric/10 px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-[#d9d4f5] transition-colors hover:border-cyan-electric/50 hover:text-cyan-electric"
                >
                  <Server className="h-3.5 w-3.5" />
                  Render Backend
                </a>
              )}
            </div>

            {/* Summary */}
            <p className="mt-7 text-base leading-relaxed text-[#c6c1e2]">{project.summary}</p>

            {/* Architecture Flow Diagram */}
            <div className="mt-8">
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-cyan-electric">
                System Architecture Flow
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {project.architectureFlow.map((node, i) => (
                  <div
                    key={node.step}
                    className="relative rounded-xl border border-white/10 bg-[#0b051c]/75 p-4"
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] text-violet-electric">
                      <span>0{i + 1}</span>
                      {i < project.architectureFlow.length - 1 && (
                        <ArrowRight className="hidden h-3.5 w-3.5 text-cyan-electric/60 lg:block" />
                      )}
                    </div>
                    <div className="mt-2 font-display text-sm font-bold text-white">
                      {node.step}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#9f99c4]">{node.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Highlights & Key Modules */}
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="md:col-span-7">
                <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-cyan-electric">
                  Verified Engineering Highlights
                </h3>
                <ul className="space-y-3">
                  {project.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#c6c1e2]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-electric" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-5">
                <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-violet-electric">
                  Inspected Key Modules
                </h3>
                <div className="space-y-2">
                  {project.keyModules.map((mod) => (
                    <div
                      key={mod}
                      className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-xs text-[#d6d1f0]"
                    >
                      <FileCode2 className="h-3.5 w-3.5 shrink-0 text-violet-electric" />
                      <span className="truncate">{mod}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Full Stack + Language Mix */}
            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/10 pt-6 md:grid-cols-12">
              <div className="md:col-span-8">
                <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#9b95be]">
                  Full Technology Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-cyan-electric/20 bg-cyan-electric/10 px-2.5 py-1 font-mono text-xs text-[#e5e2f9]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-4">
                <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#9b95be]">
                  Language Breakdown
                </h3>
                <div className="flex h-2 w-full overflow-hidden rounded-full bg-white/10">
                  {project.languages.map((l) => (
                    <div
                      key={l.name}
                      style={{ width: `${Math.max(l.percent, 1)}%`, backgroundColor: l.color }}
                    />
                  ))}
                </div>
                <div className="mt-3 space-y-1.5 font-mono text-xs text-[#bdb8da]">
                  {project.languages.map((l) => (
                    <div key={l.name} className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: l.color }}
                        />
                        {l.name}
                      </span>
                      <span>{l.percent}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

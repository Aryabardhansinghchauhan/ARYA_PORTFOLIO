import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Layers, ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECTS, MORE_REPOS, PROFILE } from '../../data/portfolioData.js';
import SectionHeading from '../ui/SectionHeading.jsx';
import GlassCard from '../ui/GlassCard.jsx';

export default function Projects({ onSelectProject }) {
  return (
    <section id="projects" className="relative z-10 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="03"
          eyebrow="Featured Projects"
          title="Built from real"
          highlight="GitHub repositories."
          subtitle="Every description, architecture flow, stack badge, and language ratio is inspected directly from the actual source code and README files."
        />

        {/* Featured 4-Project Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {FEATURED_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.65, delay: idx * 0.07 }}
            >
              <GlassCard
                glowColor={project.accent}
                className="group flex h-full flex-col justify-between p-6 sm:p-8"
              >
                <div>
                  {/* Header row */}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em]">
                        <span
                          className={
                            project.accent === 'cyan'
                              ? 'text-cyan-electric'
                              : 'text-violet-electric'
                          }
                        >
                          {project.index}
                        </span>
                        <span className="h-px w-5 bg-white/20" />
                        <span className="text-[#9e98c3]">{project.category}</span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-bold text-white transition-colors group-hover:text-cyan-electric sm:text-[1.75rem]">
                        {project.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs uppercase tracking-wider text-violet-electric/90">
                        {project.subtitle}
                      </p>
                    </div>

                    <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#c7c2e5]">
                      {project.updated}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="mt-5 text-sm leading-relaxed text-[#b7b2d6] sm:text-[15px]">
                    {project.tagline}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-[#0b051c]/80 px-2.5 py-1 font-mono text-[11px] text-[#d7d3f0]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 6 && (
                      <span className="rounded-lg border border-violet-electric/30 bg-violet-electric/10 px-2.5 py-1 font-mono text-[11px] text-violet-electric">
                        +{project.techStack.length - 6} more
                      </span>
                    )}
                  </div>

                  {/* Verified GitHub Language Composition Bar */}
                  <div className="mt-6">
                    <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#8e88b5]">
                      <span>GitHub Language Mix</span>
                      <span>
                        {project.languages[0].name} {project.languages[0].percent}%
                      </span>
                    </div>
                    <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      {project.languages.map((lang) => (
                        <div
                          key={lang.name}
                          style={{
                            width: `${Math.max(lang.percent, 0.8)}%`,
                            backgroundColor: lang.color,
                          }}
                          title={`${lang.name}: ${lang.percent}%`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-2 rounded-xl border border-cyan-electric/45 bg-cyan-electric/15 px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-white transition-all hover:border-cyan-electric hover:bg-cyan-electric/25"
                  >
                    <Layers className="h-3.5 w-3.5 text-cyan-electric" />
                    Case Study
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-violet-electric/40 bg-violet-electric/15 px-3.5 py-2.5 font-mono text-xs uppercase tracking-wider text-white transition-all hover:border-violet-electric hover:bg-violet-electric/25"
                    >
                      Live Demo
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#b2add4] transition-colors hover:text-cyan-electric"
                  >
                    <Github className="h-4 w-4" />
                    Source
                  </a>
                </div>
              </GlassCard>
            </motion.article>
          ))}
        </div>

        {/* Additional Verified Repositories */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mt-14"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                More from GitHub
              </h3>
              <p className="text-sm text-[#9e98c3]">
                Additional public repositories across Arya&apos;s {PROFILE.githubPublicRepos}-repo profile.
              </p>
            </div>
            <a
              href={`${PROFILE.githubUrl}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-cyan-electric hover:underline"
            >
              View All Repos
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MORE_REPOS.map((repo) => (
              <div
                key={repo.name}
                className="glass-panel flex flex-col justify-between rounded-xl p-4 transition-colors hover:border-cyan-electric/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-display text-sm font-semibold text-white">
                      {repo.name}
                    </span>
                    <span className="shrink-0 rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-cyan-electric">
                      {repo.language}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#9b95be]">{repo.note}</p>
                </div>

                <div className="mt-4 flex items-center gap-4 font-mono text-[11px] uppercase tracking-wider">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#c9c4e6] hover:text-cyan-electric"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Code
                  </a>
                  {repo.liveUrl && (
                    <a
                      href={repo.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-violet-electric hover:text-cyan-electric"
                    >
                      Live
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

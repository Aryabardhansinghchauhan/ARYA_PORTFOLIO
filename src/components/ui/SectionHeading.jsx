import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeading({ index, eyebrow, title, highlight, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 max-w-3xl"
    >
      <div className="mb-4 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-cyan-electric/90">
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-cyan-electric/35 bg-cyan-electric/10 text-[10px] font-semibold">
          {index}
        </span>
        <span className="h-px w-8 bg-gradient-to-r from-cyan-electric/70 to-transparent" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}{' '}
        {highlight && <span className="text-gradient-cyan">{highlight}</span>}
      </h2>

      {subtitle && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#a5a0c8] sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

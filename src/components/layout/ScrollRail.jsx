import React from 'react';
import { NAV_ITEMS } from '../../data/portfolioData.js';

export default function ScrollRail({ scrollProgress, activeSection }) {
  return (
    <aside
      aria-label="Section progress indicator"
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
    >
      <div className="relative h-44 w-px overflow-hidden rounded-full bg-white/10">
        <div
          className="absolute inset-x-0 top-0 rounded-full bg-gradient-to-b from-cyan-electric to-violet-electric transition-all duration-150"
          style={{ height: `${Math.max(8, scrollProgress * 100)}%` }}
        />
      </div>

      <div className="flex flex-col items-center gap-2">
        {NAV_ITEMS.map((item) => {
          const active = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-label={`Jump to ${item.label}`}
              title={`${item.index} — ${item.label}`}
              className="group relative flex items-center justify-center p-1"
            >
              <span
                className={`block rounded-full transition-all duration-200 ${
                  active
                    ? 'h-2.5 w-2.5 bg-cyan-electric shadow-glowCyan'
                    : 'h-1.5 w-1.5 bg-white/25 group-hover:bg-violet-electric'
                }`}
              />
              <span className="pointer-events-none absolute right-6 whitespace-nowrap rounded-md border border-white/10 bg-[#080416]/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white opacity-0 transition-opacity group-hover:opacity-100">
                {item.index} {item.label}
              </span>
            </a>
          );
        })}
      </div>
    </aside>
  );
}

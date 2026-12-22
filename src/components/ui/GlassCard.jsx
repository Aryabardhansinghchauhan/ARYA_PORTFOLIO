import React, { useRef, useState } from 'react';

export default function GlassCard({
  children,
  className = '',
  glowColor = 'cyan',
  tilt = true,
  ...props
}) {
  const cardRef = useRef(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const [transform, setTransform] = useState('');

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    setSpotlight({ x: px * 100, y: py * 100, active: true });

    if (tilt && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      const rx = (0.5 - py) * 5.5;
      const ry = (px - 0.5) * 6.5;
      setTransform(`perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(0)`);
    }
  };

  const handleLeave = () => {
    setSpotlight((s) => ({ ...s, active: false }));
    setTransform('');
  };

  const glowRgba =
    glowColor === 'violet' ? 'rgba(157, 107, 255, 0.20)' : 'rgba(0, 217, 255, 0.18)';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: transform || undefined,
        transition: spotlight.active
          ? 'transform 0.12s ease-out, border-color 0.25s ease'
          : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease',
      }}
      className={`glass-panel relative overflow-hidden rounded-2xl ${className}`}
      {...props}
    >
      {/* Dynamic cursor-tracked specular highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, ${glowRgba}, transparent 60%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

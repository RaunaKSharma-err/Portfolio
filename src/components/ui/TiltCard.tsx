import { useEffect, useState } from 'react';
import type { MouseEvent } from 'react';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
}

/** Cursor-reactive card hover effect (subtle tilt + glow), disabled for reduced motion and touch. */
export function TiltCard({ children, className = '' }: TiltCardProps) {
  const [transform, setTransform] = useState('');
  const [glow, setGlow] = useState({ x: 50, y: 50, opacity: 0 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    setEnabled(!reduced && fine);
  }, []);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!enabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTransform(`perspective(800px) rotateX(${(0.5 - y) * 4}deg) rotateY(${(x - 0.5) * 4}deg)`);
    setGlow({ x: x * 100, y: y * 100, opacity: 1 });
  };

  const onLeave = () => {
    setTransform('');
    setGlow((g) => ({ ...g, opacity: 0 }));
  };

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`relative transition-transform duration-200 ease-out ${className}`}
      style={{ transform }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[13px] transition-opacity duration-300"
        style={{
          opacity: glow.opacity,
          background: `radial-gradient(600px circle at ${glow.x}% ${glow.y}%, rgb(var(--c-accent) / 0.08), transparent 40%)`,
        }}
      />
      {children}
    </div>
  );
}

import React, { useMemo } from 'react';
import { ShiuliFlower, DoodleHeart } from './BengaliMotifs';

interface AmbientLayerProps {
  variant?: 'opening' | 'main';
}

export const AmbientLayer: React.FC<AmbientLayerProps> = ({ variant = 'main' }) => {
  const petals = useMemo(() => {
    const count = variant === 'opening' ? 12 : 8;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 9.3 + 4) % 94}%`,
      size: 16 + (i % 4) * 5,
      duration: `${14 + (i % 5) * 3.5}s`,
      delay: `${-(i * 2.4)}s`,
      driftX: `${(i % 2 === 0 ? 1 : -1) * (35 + (i % 4) * 18)}px`,
      driftRot: `${(i % 2 === 0 ? 1 : -1) * (160 + (i % 3) * 70)}deg`,
    }));
  }, [variant]);

  const sparkles = useMemo(() => {
    const count = variant === 'opening' ? 18 : 10;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 13.7 + 7) % 95}%`,
      top: `${(i * 19.3 + 5) % 92}%`,
      size: 4 + (i % 3) * 2.5,
      duration: `${2.8 + (i % 4) * 0.9}s`,
      delay: `${(i * 0.45) % 3}s`,
    }));
  }, [variant]);

  const hearts = useMemo(() => {
    const count = variant === 'opening' ? 7 : 4;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 14.5 + 8) % 90}%`,
      size: 11 + (i % 3) * 4,
      duration: `${18 + (i % 3) * 4}s`,
      delay: `${-(i * 3.2)}s`,
      driftX: `${(i % 2 === 0 ? -1 : 1) * 28}px`,
      fill: i % 2 === 0 ? '#D99AA7' : '#F3AD75',
    }));
  }, [variant]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Golden sparkles */}
      {sparkles.map((s) => (
        <span
          key={`sp-${s.id}`}
          className="animate-sparkle absolute rounded-full bg-butter shadow-[0_0_8px_rgba(243,173,117,0.85)]"
          style={
            {
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              '--duration': s.duration,
              '--delay': s.delay,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Drifting shiuli flowers */}
      {petals.map((p) => (
        <div
          key={`sh-${p.id}`}
          className="animate-drift absolute -top-8 opacity-80"
          style={
            {
              left: p.left,
              width: p.size,
              height: p.size,
              '--duration': p.duration,
              '--delay': p.delay,
              '--drift-x': p.driftX,
              '--drift-rot': p.driftRot,
            } as React.CSSProperties
          }
        >
          <ShiuliFlower className="h-full w-full drop-shadow-[0_2px_4px_rgba(201,120,93,0.18)]" />
        </div>
      ))}

      {/* Soft floating hearts */}
      {hearts.map((h) => (
        <div
          key={`ht-${h.id}`}
          className="animate-drift absolute -top-8 opacity-60"
          style={
            {
              left: h.left,
              width: h.size,
              height: h.size,
              '--duration': h.duration,
              '--delay': h.delay,
              '--drift-x': h.driftX,
              '--drift-rot': '25deg',
            } as React.CSSProperties
          }
        >
          <DoodleHeart className="h-full w-full" fill={h.fill} />
        </div>
      ))}
    </div>
  );
};

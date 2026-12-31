import React, { useEffect, useRef } from 'react';

interface HeartConfettiProps {
  trigger: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  color: string;
  alpha: number;
  kind: 'heart' | 'sparkle' | 'petal';
  life: number;
  maxLife: number;
}

const COLORS = ['#D99AA7', '#C9785D', '#F3AD75', '#FFE8A3', '#F8DDE1', '#8F4E5F'];

function drawHeart(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath();
  ctx.moveTo(0, size * 0.3);
  ctx.bezierCurveTo(size * 0.5, -size * 0.35, size * 1.1, size * 0.25, 0, size);
  ctx.bezierCurveTo(-size * 1.1, size * 0.25, -size * 0.5, -size * 0.35, 0, size * 0.3);
  ctx.closePath();
  ctx.fill();
}

export const HeartConfetti: React.FC<HeartConfettiProps> = ({ trigger }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (trigger <= 0) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const cx = canvas.width / 2;
    const cy = canvas.height * 0.55;
    const particles: Particle[] = [];

    for (let i = 0; i < 110; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 9;
      const kind: Particle['kind'] =
        i % 5 === 0 ? 'sparkle' : i % 4 === 0 ? 'petal' : 'heart';
      particles.push({
        x: cx + (Math.random() - 0.5) * 160,
        y: cy + (Math.random() - 0.5) * 60,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4.5,
        size: kind === 'sparkle' ? 3 + Math.random() * 4 : 7 + Math.random() * 9,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.14,
        color: COLORS[i % COLORS.length],
        alpha: 1,
        kind,
        life: 0,
        maxLife: 130 + Math.random() * 90,
      });
    }

    let rafId = 0;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = 0;

      for (const p of particles) {
        p.life += 1;
        if (p.life >= p.maxLife) continue;
        alive += 1;

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.11; // soft gravity
        p.vx *= 0.992;
        p.rotation += p.vRot;
        p.alpha = Math.max(0, 1 - Math.pow(p.life / p.maxLife, 1.8));

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;

        if (p.kind === 'heart') {
          drawHeart(ctx, p.size);
        } else if (p.kind === 'petal') {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.85, p.size * 0.42, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (alive > 0) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [trigger]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[80]"
      aria-hidden="true"
    />
  );
};

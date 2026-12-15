'use client';

import { useEffect, useRef } from 'react';

interface WorkspaceHero3DProps {
  mode: 'student' | 'professional';
}

/**
 * Interactive 3D Hero Canvas for /workspace:
 * - Student Mode: 3D Blueprint Gyroscope + Isometric Hardware/CAD Cube with orbiting capstone nodes
 * - Professional Mode: 3D Career Constellation Dodeca-Orbital + Career Milestone Rings
 */
export function WorkspaceHero3DCanvas({ mode }: WorkspaceHero3DProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeRef = useRef<'student' | 'professional'>(mode);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let w = 0;
    let h = 0;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const resize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      mouse.ty = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const project3D = (
      x: number,
      y: number,
      z: number,
      ax: number,
      ay: number,
      cx: number,
      cy: number,
      scaleBase: number
    ) => {
      const y1 = y * Math.cos(ax) - z * Math.sin(ax);
      const z1 = y * Math.sin(ax) + z * Math.cos(ax);
      const x2 = x * Math.cos(ay) + z1 * Math.sin(ay);
      const z2 = -x * Math.sin(ay) + z1 * Math.cos(ay);
      const fov = 3.6;
      const persp = fov / (fov + z2);
      return {
        px: cx + x2 * scaleBase * persp,
        py: cy + y1 * scaleBase * persp,
        z: z2,
        persp,
      };
    };

    let t = 0;
    const render = () => {
      t += 0.018;
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;

      ctx.clearRect(0, 0, w, h);

      const isProf = modeRef.current === 'professional';
      const cx = w > 640 ? w * 0.77 : w * 0.5;
      const cy = h * 0.5;
      const radius = Math.min(w, h) * (w > 640 ? 0.34 : 0.28);

      const ax = t * 0.55 + mouse.y * 0.45;
      const ay = t * 0.75 + mouse.x * 0.55;

      // Ambient Aura Glow behind 3D assembly
      const aura = ctx.createRadialGradient(cx, cy, 8, cx, cy, radius * 1.65);
      if (isProf) {
        aura.addColorStop(0, 'rgba(255, 107, 74, 0.24)');
        aura.addColorStop(0.55, 'rgba(99, 102, 241, 0.14)');
        aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        aura.addColorStop(0, 'rgba(56, 189, 248, 0.24)');
        aura.addColorStop(0.55, 'rgba(234, 88, 12, 0.12)');
        aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
      }
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, w, h);

      // 3D Rotating Orbital Rings (Gyroscope)
      for (let rIdx = 0; rIdx < 3; rIdx++) {
        ctx.beginPath();
        const segs = 48;
        for (let s = 0; s <= segs; s++) {
          const theta = (s / segs) * Math.PI * 2;
          let rx = Math.cos(theta) * 1.18;
          let ry = Math.sin(theta) * 1.18;
          let rz = 0;

          if (rIdx === 1) {
            rz = ry * 0.85;
            ry = ry * 0.52;
          } else if (rIdx === 2) {
            rz = rx * 0.85;
            rx = rx * 0.52;
          }

          const p = project3D(rx, ry, rz, ax + rIdx * 0.4, ay - rIdx * 0.3, cx, cy, radius);
          if (s === 0) ctx.moveTo(p.px, p.py);
          else ctx.lineTo(p.px, p.py);
        }
        ctx.strokeStyle = isProf
          ? rIdx === 0
            ? 'rgba(255, 122, 89, 0.42)'
            : rIdx === 1
            ? 'rgba(129, 140, 248, 0.38)'
            : 'rgba(45, 212, 191, 0.34)'
          : rIdx === 0
          ? 'rgba(56, 189, 248, 0.44)'
          : rIdx === 1
          ? 'rgba(251, 146, 60, 0.36)'
          : 'rgba(147, 197, 253, 0.32)';
        ctx.lineWidth = rIdx === 0 ? 1.8 : 1.3;
        ctx.stroke();
      }

      // Inner 3D Polyhedron:
      // Student Mode -> Dual Nested Engineering Cube + Octahedron Core
      // Professional Mode -> Career Constellation Icosa-Diamond + Satellite Nodes
      const verts: [number, number, number][] = isProf
        ? [
            [0, -1.05, 0],
            [0, 1.05, 0],
            [-0.95, -0.35, 0.35],
            [0.95, -0.35, 0.35],
            [0.58, -0.35, -0.85],
            [-0.58, -0.35, -0.85],
            [-0.58, 0.35, 0.85],
            [0.58, 0.35, 0.85],
            [0.95, 0.35, -0.35],
            [-0.95, 0.35, -0.35],
          ]
        : [
            [-0.74, -0.74, -0.74],
            [0.74, -0.74, -0.74],
            [0.74, 0.74, -0.74],
            [-0.74, 0.74, -0.74],
            [-0.74, -0.74, 0.74],
            [0.74, -0.74, 0.74],
            [0.74, 0.74, 0.74],
            [-0.74, 0.74, 0.74],
            [0, -1.12, 0],
            [0, 1.12, 0],
          ];

      const edges: [number, number][] = isProf
        ? [
            [0, 2], [0, 3], [0, 4], [0, 5],
            [1, 6], [1, 7], [1, 8], [1, 9],
            [2, 6], [6, 7], [7, 3], [3, 8],
            [8, 4], [4, 5], [5, 9], [9, 2],
            [2, 7], [3, 4], [4, 9], [5, 6],
          ]
        : [
            [0, 1], [1, 2], [2, 3], [3, 0],
            [4, 5], [5, 6], [6, 7], [7, 4],
            [0, 4], [1, 5], [2, 6], [3, 7],
            [8, 0], [8, 1], [8, 4], [8, 5],
            [9, 2], [9, 3], [9, 6], [9, 7],
          ];

      const projected = verts.map(([x, y, z]) => project3D(x, y, z, ax, ay, cx, cy, radius));

      for (const [a, b] of edges) {
        const p1 = projected[a];
        const p2 = projected[b];
        const front = p1.z + p2.z < 0;
        ctx.strokeStyle = isProf
          ? front
            ? 'rgba(255, 122, 89, 0.78)'
            : 'rgba(129, 140, 248, 0.34)'
          : front
          ? 'rgba(56, 189, 248, 0.82)'
          : 'rgba(251, 146, 60, 0.34)';
        ctx.lineWidth = front ? 2.0 : 1.2;
        ctx.beginPath();
        ctx.moveTo(p1.px, p1.py);
        ctx.lineTo(p2.px, p2.py);
        ctx.stroke();
      }

      for (const p of projected) {
        const front = p.z < 0;
        ctx.fillStyle = isProf
          ? front
            ? '#FBBF24'
            : '#818CF8'
          : front
          ? '#38BDF8'
          : '#FB923C';
        ctx.beginPath();
        ctx.arc(p.px, p.py, front ? 3.6 : 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Orbiting Milestone Satellites
      for (let k = 0; k < 4; k++) {
        const angle = t * (1.2 + k * 0.15) + k * (Math.PI / 2);
        const sx = Math.cos(angle) * 1.22;
        const sy = Math.sin(angle * 0.7) * 0.48;
        const sz = Math.sin(angle) * 1.22;
        const sp = project3D(sx, sy, sz, ax * 0.5, ay * 0.5, cx, cy, radius);

        ctx.fillStyle = isProf ? '#2DD4BF' : '#FF7A1A';
        ctx.beginPath();
        ctx.arc(sp.px, sp.py, 4.2 * sp.persp, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-90"
    />
  );
}


/**
 * Scroll-driven 3D Deck-of-Cards Container & Card Item:
 * Cards begin stacked/fanned in 3D space and smoothly unfold into grid slots as you scroll down.
 */
import { useState } from 'react';

interface CardDeck3DUnfoldProps {
  children: React.ReactNode;
  className?: string;
}

export function CardDeck3DUnfold({ children, className = '' }: CardDeck3DUnfoldProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [unfoldProgress, setUnfoldProgress] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let rafId = 0;
    const updateProgress = () => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Start unfolding when top enters bottom 92% of viewport; finish by 48% of viewport
      const startY = vh * 0.92;
      const endY = vh * 0.46;
      const raw = (startY - rect.top) / Math.max(startY - endY, 1);
      const clamped = Math.max(0, Math.min(1, raw));

      // Smooth cubic ease-out curve
      const eased = 1 - Math.pow(1 - clamped, 3);
      setUnfoldProgress(eased);
    };

    const onScrollOrResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={
        {
          perspective: '1500px',
          transformStyle: 'preserve-3d',
          '--deck-p': unfoldProgress.toFixed(4),
        } as React.CSSProperties
      }
      className={className}
    >
      {children}
    </div>
  );
}

interface DeckCardItemProps {
  index: number;
  total?: number;
  children: React.ReactNode;
  className?: string;
}

export function DeckCardItem({ index, total = 10, children, className = '' }: DeckCardItemProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  // Stagger each card slightly across the deck unfold (earlier cards lead, later cards fan out behind)
  const col = index % 4;
  const centerBias = (1.5 - col) * 26; // px pull toward deck center when stacked
  const fanYaw = (col - 1.5) * 9;      // deg fan angle when stacked
  const staggerOffset = Math.min(index * 0.045, 0.35);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const py = (e.clientY - rect.top) / Math.max(rect.height, 1);
    el.style.setProperty('--hover-rx', `${((0.5 - py) * 10).toFixed(2)}deg`);
    el.style.setProperty('--hover-ry', `${((px - 0.5) * 10).toFixed(2)}deg`);
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--hover-rx', '0deg');
    el.style.setProperty('--hover-ry', '0deg');
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        {
          '--hover-rx': '0deg',
          '--hover-ry': '0deg',
          '--stagger': staggerOffset.toFixed(3),
          // Local card progress p_i = clamp((--deck-p - stagger) / (1 - stagger), 0, 1)
          '--pi': 'clamp(0, calc((var(--deck-p, 1) - var(--stagger)) / (1 - var(--stagger))), 1)',
          '--inv': 'calc(1 - var(--pi))',
          transformStyle: 'preserve-3d',
          zIndex: Math.max(1, total - index),
          opacity: 'calc(0.35 + 0.65 * var(--pi))',
          transform: `
            translate3d(
              calc(${centerBias}px * var(--inv)),
              calc(${18 + (index % 3) * 8}px * var(--inv)),
              calc(${-index * 14}px * var(--inv))
            )
            rotateX(calc(20deg * var(--inv) + var(--hover-rx)))
            rotateY(calc(${fanYaw}deg * var(--inv) + var(--hover-ry)))
            rotateZ(calc(${(index % 2 === 0 ? -1 : 1) * 2.5}deg * var(--inv)))
            scale(calc(0.92 + 0.08 * var(--pi)))
          `,
        } as React.CSSProperties
      }
      className={`h-full transition-shadow duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

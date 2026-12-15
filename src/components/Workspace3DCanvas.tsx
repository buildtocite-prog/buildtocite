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

import React, { createContext, useContext, useState } from 'react';

const DeckProgressContext = createContext<number>(0);

/**
 * Scroll-driven + Mount-animated 3D Deck-of-Cards Container:
 * Starts stacked like a physical deck of cards, then fans open smoothly as you scroll down
 * (or whenever you switch between Student and Professional tabs).
 */
export function CardDeck3DUnfold({
  children,
  className = '',
  triggerKey = '',
}: {
  children: React.ReactNode;
  className?: string;
  triggerKey?: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [scrollDelta, setScrollDelta] = useState(0);

  // Reset to stacked deck whenever switching Student <-> Professional tab or filter
  useEffect(() => {
    setProgress(0);
    setScrollDelta(0);
  }, [triggerKey]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let rafId = 0;
    const initialTop = el.getBoundingClientRect().top + window.scrollY;

    const measure = () => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Measure both viewport position AND user scroll travel so grids near the fold still unfold visibly!
      const scrolledFromStart = Math.max(0, window.scrollY);
      setScrollDelta(scrolledFromStart);

      // Start unfolding when grid top moves from 95% down viewport up to 22% from top
      const startY = vh * 0.95;
      const endY = vh * 0.22;
      const posProgress = (startY - rect.top) / Math.max(startY - endY, 1);

      // If the grid starts above the fold (initialTop < vh), blend with scroll travel (0 -> 260px scroll)
      const effectiveProgress =
        initialTop < vh * 0.88
          ? Math.min(1, scrolledFromStart / 260)
          : Math.max(0, Math.min(1, posProgress));

      const clamped = Math.max(0, Math.min(1, effectiveProgress));
      // Smooth quintic ease-out
      const eased = 1 - Math.pow(1 - clamped, 3);
      setProgress(eased);
    };

    const onScrollOrResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [triggerKey]);

  return (
    <DeckProgressContext.Provider value={progress}>
      <div
        ref={containerRef}
        data-scroll-delta={scrollDelta}
        style={{ perspective: '1300px', transformStyle: 'preserve-3d' }}
        className={className}
      >
        {children}
      </div>
    </DeckProgressContext.Provider>
  );
}

/**
 * Individual Card inside the 3D Deck:
 * Starts stacked in the center with 34deg 3D tilt, then deals open card-by-card into its grid slot.
 */
export function DeckCardItem({
  index,
  total = 12,
  children,
  className = '',
}: {
  index: number;
  total?: number;
  children: React.ReactNode;
  className?: string;
}) {
  const deckProgress = useContext(DeckProgressContext);
  const [hoverTilt, setHoverTilt] = useState({ rx: 0, ry: 0 });

  // Staggered sequential deal from top card (index 0) to back of deck
  const stagger = Math.min(index * 0.045, 0.42);
  const localP = Math.max(0, Math.min(1, (deckProgress - stagger) / Math.max(1 - stagger, 0.01)));
  const inv = 1 - localP;

  // Strong 3-column deck fan geometry (pulls side columns inward toward center deck when stacked)
  const col = index % 3;
  const tx = ((1 - col) * 95 * inv).toFixed(1);
  const ty = ((36 + Math.floor(index / 3) * 14) * inv).toFixed(1);
  const tz = (-index * 24 * inv).toFixed(1);
  const rx = (34 * inv + hoverTilt.rx).toFixed(2);
  const ry = ((col - 1) * 20 * inv + hoverTilt.ry).toFixed(2);
  const rz = ((index % 2 === 0 ? -7 : 7) * inv).toFixed(2);
  const scale = (0.84 + 0.16 * localP).toFixed(3);
  const opacity = (0.42 + 0.58 * localP).toFixed(3);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const py = (e.clientY - rect.top) / Math.max(rect.height, 1);
    setHoverTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 10,
    });
  };

  const handleMouseLeave = () => {
    setHoverTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        zIndex: Math.max(1, total - index),
        opacity: Number(opacity),
        transform: `translate3d(${tx}px, ${ty}px, ${tz}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${scale})`,
      }}
      className={`h-full transition-[box-shadow] duration-200 will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

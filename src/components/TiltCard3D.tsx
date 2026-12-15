'use client';

import { useEffect, useRef } from 'react';

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  lightGlow?: string;
  darkGlow?: string;
}

export function TiltCard3D({
  children,
  className = '',
  glowColor,
  lightGlow = 'rgba(67, 56, 202, 0.24)',
  darkGlow = 'rgba(56, 189, 248, 0.24)',
}: TiltCard3DProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const py = (e.clientY - rect.top) / Math.max(rect.height, 1);

    const rotateY = (px - 0.5) * 3.0;
    const rotateX = (0.5 - py) * 3.0;
    const isDark = document.documentElement.classList.contains('dark');

    el.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
    el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
    el.style.setProperty('--active-glow', isDark ? (darkGlow ?? glowColor ?? 'rgba(56, 189, 248, 0.24)') : (glowColor ?? lightGlow));
    el.style.setProperty('--glare-opacity', '1');
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--glare-opacity', '0');
  };

  return (
    <div style={{ perspective: '1000px' }} className="h-full">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          {
            '--rx': '0deg',
            '--ry': '0deg',
            '--gx': '50%',
            '--gy': '50%',
            '--active-glow': glowColor ?? lightGlow,
            '--glare-opacity': '0',
            transformStyle: 'preserve-3d',
            transform: 'rotateX(var(--rx)) rotateY(var(--ry))',
          } as React.CSSProperties
        }
        className={`relative h-full transition-[transform,box-shadow,border-color] duration-300 ease-out will-change-transform ${className}`}
      >
        <div
          aria-hidden="true"
          style={{
            opacity: 'var(--glare-opacity)',
            background: 'radial-gradient(460px circle at var(--gx) var(--gy), var(--active-glow), transparent 65%)',
          }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        />
        <div style={{ transform: 'translateZ(6px)' }} className="relative z-10 h-full">
          {children}
        </div>
      </div>
    </div>
  );
}

export function Mini3DObject({
  variant = 'octahedron',
}: {
  variant?: 'octahedron' | 'cube' | 'prism' | 'torus' | 'diamond';
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 64;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let animId = 0;
    let t = Math.random() * 6;

    // High-contrast Light Mode palette (Deep Cobalt, Burnt Orange, Royal Indigo, Emerald)
    const lightPalettes = {
      octahedron: { primary: '#C2410C', secondary: '#0F294A', glow: 'rgba(234, 88, 12, 0.30)' },
      diamond: { primary: '#3730A3', secondary: '#0369A1', glow: 'rgba(67, 56, 202, 0.30)' },
      cube: { primary: '#0F294A', secondary: '#0284C7', glow: 'rgba(2, 132, 199, 0.30)' },
      prism: { primary: '#4338CA', secondary: '#BE185D', glow: 'rgba(79, 70, 229, 0.30)' },
      torus: { primary: '#047857', secondary: '#C2410C', glow: 'rgba(4, 120, 87, 0.30)' },
    };

    // High-contrast Dark Mode palette (Luminous Cyan, Coral, Mint, Gold)
    const darkPalettes = {
      octahedron: { primary: '#FF7A59', secondary: '#FBBF24', glow: 'rgba(255, 122, 89, 0.30)' },
      diamond: { primary: '#38BDF8', secondary: '#2DD4BF', glow: 'rgba(56, 189, 248, 0.30)' },
      cube: { primary: '#38BDF8', secondary: '#818CF8', glow: 'rgba(56, 189, 248, 0.30)' },
      prism: { primary: '#A78BFA', secondary: '#F472B6', glow: 'rgba(167, 139, 250, 0.30)' },
      torus: { primary: '#34D399', secondary: '#FBBF24', glow: 'rgba(52, 211, 153, 0.30)' },
    };

    const rot = (x: number, y: number, z: number, ax: number, ay: number) => {
      const y1 = y * Math.cos(ax) - z * Math.sin(ax);
      const z1 = y * Math.sin(ax) + z * Math.cos(ax);
      const x2 = x * Math.cos(ay) + z1 * Math.sin(ay);
      const z2 = -x * Math.sin(ay) + z1 * Math.cos(ay);
      const fov = 3.2;
      const scale = (fov / (fov + z2)) * 18;
      return { px: size / 2 + x2 * scale, py: size / 2 + y1 * scale, z: z2 };
    };

    const render = () => {
      t += 0.025;
      const isDark = document.documentElement.classList.contains('dark');
      const colors = isDark ? darkPalettes[variant] : lightPalettes[variant];

      ctx.clearRect(0, 0, size, size);

      const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
      g.addColorStop(0, colors.glow);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, size, size);

      let verts: [number, number, number][] = [];
      let edges: [number, number][] = [];

      if (variant === 'octahedron' || variant === 'diamond') {
        const stretch = variant === 'diamond' ? 1.25 : 1.0;
        verts = [
          [0, -stretch, 0],
          [0, stretch, 0],
          [-1, 0, 0],
          [1, 0, 0],
          [0, 0, -1],
          [0, 0, 1],
        ];
        edges = [
          [0, 2], [0, 3], [0, 4], [0, 5],
          [1, 2], [1, 3], [1, 4], [1, 5],
          [2, 4], [4, 3], [3, 5], [5, 2],
        ];
      } else if (variant === 'cube' || variant === 'torus') {
        const s = variant === 'torus' ? 0.75 : 0.85;
        verts = [
          [-s, -s, -s], [s, -s, -s], [s, s, -s], [-s, s, -s],
          [-s, -s, s], [s, -s, s], [s, s, s], [-s, s, s],
        ];
        edges = [
          [0, 1], [1, 2], [2, 3], [3, 0],
          [4, 5], [5, 6], [6, 7], [7, 4],
          [0, 4], [1, 5], [2, 6], [3, 7],
        ];
      } else {
        verts = [
          [0, -0.95, 0],
          [-0.85, 0.75, -0.5],
          [0.85, 0.75, -0.5],
          [0, 0.75, 0.85],
        ];
        edges = [
          [0, 1], [0, 2], [0, 3],
          [1, 2], [2, 3], [3, 1],
        ];
      }

      const proj = verts.map(([x, y, z]) => rot(x, y, z, t * 0.85, t * 1.15));

      for (const [a, b] of edges) {
        const p1 = proj[a];
        const p2 = proj[b];
        ctx.strokeStyle = p1.z + p2.z < 0 ? colors.primary : colors.secondary;
        ctx.lineWidth = p1.z + p2.z < 0 ? 2.3 : 1.6;
        ctx.beginPath();
        ctx.moveTo(p1.px, p1.py);
        ctx.lineTo(p2.px, p2.py);
        ctx.stroke();
      }

      for (const p of proj) {
        ctx.fillStyle = p.z < 0 ? colors.primary : colors.secondary;
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.z < 0 ? 2.8 : 2.0, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: 64, height: 64 }}
      className="shrink-0 rounded-2xl border border-slate-300/90 dark:border-slate-700 bg-white dark:bg-slate-900/95 shadow-xs"
    />
  );
}

export function PageAmbient3DBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let w = 0;
    let h = 0;
    let scrollY = 0;

    const resize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });

    const shapes = Array.from({ length: 16 }, (_, i) => ({
      x: ((i * 197) % 100) / 100,
      y: ((i * 263) % 100) / 100,
      size: 20 + (i % 4) * 10,
      speed: 0.44 + (i % 5) * 0.14,
      phase: i * 1.1,
      palette: i % 3,
    }));

    let t = 0;
    const render = () => {
      t += 0.014;
      const isDark = document.documentElement.classList.contains('dark');
      ctx.clearRect(0, 0, w, h);

      // Distinct rich chromatic washes for Light Mode vs Dark Mode
      const g1 = ctx.createRadialGradient(w * 0.14, h * 0.25, 10, w * 0.14, h * 0.25, 380);
      g1.addColorStop(0, isDark ? 'rgba(56, 189, 248, 0.12)' : 'rgba(67, 56, 202, 0.14)');
      g1.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      const g2 = ctx.createRadialGradient(w * 0.86, h * 0.55, 10, w * 0.86, h * 0.55, 400);
      g2.addColorStop(0, isDark ? 'rgba(255, 107, 74, 0.11)' : 'rgba(234, 88, 12, 0.13)');
      g2.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);

      const g3 = ctx.createRadialGradient(w * 0.5, h * 0.82, 10, w * 0.5, h * 0.82, 360);
      g3.addColorStop(0, isDark ? 'rgba(45, 212, 191, 0.10)' : 'rgba(2, 132, 199, 0.12)');
      g3.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = g3;
      ctx.fillRect(0, 0, w, h);

      for (const s of shapes) {
        const cx = s.x * w + Math.sin(t * s.speed + s.phase) * 24;
        const cy = ((s.y * h - scrollY * (0.12 + s.palette * 0.04)) % h + h) % h;
        const a = t * s.speed + s.phase;

        const pts = [
          [0, -1, 0],
          [0, 1, 0],
          [-1, 0, 0],
          [1, 0, 0],
          [0, 0, -1],
          [0, 0, 1],
        ].map(([x, y, z]) => {
          const y1 = y * Math.cos(a * 0.7) - z * Math.sin(a * 0.7);
          const z1 = y * Math.sin(a * 0.7) + z * Math.cos(a * 0.7);
          const x2 = x * Math.cos(a) + z1 * Math.sin(a);
          return { px: cx + x2 * s.size, py: cy + y1 * s.size };
        });

        if (isDark) {
          ctx.strokeStyle =
            s.palette === 0
              ? 'rgba(56, 189, 248, 0.28)'
              : s.palette === 1
              ? 'rgba(45, 212, 191, 0.28)'
              : 'rgba(255, 107, 74, 0.26)';
        } else {
          // Vivid Deep Cobalt, Royal Indigo & Burnt Amber strokes so 3D shapes are clearly visible in Light Mode
          ctx.strokeStyle =
            s.palette === 0
              ? 'rgba(67, 56, 202, 0.42)'
              : s.palette === 1
              ? 'rgba(15, 41, 74, 0.38)'
              : 'rgba(194, 65, 12, 0.42)';
        }
        ctx.lineWidth = isDark ? 1.4 : 1.75;

        const edges: [number, number][] = [
          [0, 2], [0, 3], [0, 4], [0, 5],
          [1, 2], [1, 3], [1, 4], [1, 5],
          [2, 4], [4, 3], [3, 5], [5, 2],
        ];
        ctx.beginPath();
        for (const [i, j] of edges) {
          ctx.moveTo(pts[i].px, pts[i].py);
          ctx.lineTo(pts[j].px, pts[j].py);
        }
        ctx.stroke();

        // Vertex dots for extra 3D depth perception
        ctx.fillStyle = isDark
          ? 'rgba(56, 189, 248, 0.45)'
          : s.palette === 2
          ? 'rgba(234, 88, 12, 0.55)'
          : 'rgba(67, 56, 202, 0.50)';
        for (const p of pts) {
          ctx.beginPath();
          ctx.arc(p.px, p.py, 2.0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}

export function CtaWave3DBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let w = 0;
    let h = 0;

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

    let t = 0;
    const render = () => {
      t += 0.022;
      ctx.clearRect(0, 0, w, h);

      const cols = 30;
      const rows = 11;
      for (let r = 0; r < rows; r++) {
        const depth = r / rows;
        ctx.beginPath();
        for (let c = 0; c <= cols; c++) {
          const u = c / cols;
          const wave =
            Math.sin(u * 6 + t + r * 0.45) * 15 * (1 - depth * 0.35) +
            Math.cos(u * 3.5 - t * 0.85) * 9;
          const x = u * (w + 80) - 40 + (depth - 0.5) * 45;
          const y = h * (0.24 + depth * 0.72) + wave;
          if (c === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        if (r % 3 === 0) {
          ctx.strokeStyle = `rgba(56, 189, 248, ${(0.32 - depth * 0.14).toFixed(3)})`;
        } else if (r % 3 === 1) {
          ctx.strokeStyle = `rgba(45, 212, 191, ${(0.28 - depth * 0.12).toFixed(3)})`;
        } else {
          ctx.strokeStyle = `rgba(255, 107, 74, ${(0.30 - depth * 0.13).toFixed(3)})`;
        }
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}


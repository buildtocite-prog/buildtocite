'use client';

import { useEffect, useRef } from 'react';

interface Star3D {
  x: number;
  y: number;
  z: number;
  size: number;
  hueIdx: number;
}

interface Comet3D {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  length: number;
  radius: number;
  paletteIdx: number;
  trail: { x: number; y: number; z: number }[];
}

export default function LoginComet3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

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
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e: MouseEvent) => {
      mouse.tx = (e.clientX / Math.max(w, 1) - 0.5) * 2;
      mouse.ty = (e.clientY / Math.max(h, 1) - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    // 3D Starfield distributed across depth z in [0.25 .. 2.2]
    const stars: Star3D[] = Array.from({ length: 75 }, (_, i) => ({
      x: (Math.random() - 0.5) * 2.4,
      y: (Math.random() - 0.5) * 2.0,
      z: 0.25 + Math.random() * 1.95,
      size: 1.1 + Math.random() * 1.8,
      hueIdx: i % 3,
    }));

    const spawnComet = (idx: number, initialSpread = false): Comet3D => {
      const z = 0.45 + (idx % 4) * 0.35 + Math.random() * 0.25;
      const startX = initialSpread ? -1.1 + Math.random() * 2.0 : -1.35 - Math.random() * 0.6;
      const startY = initialSpread ? -0.9 + Math.random() * 1.4 : -1.05 + Math.random() * 0.95;
      const speed = (0.0085 + Math.random() * 0.0065) / Math.sqrt(z);
      return {
        x: startX,
        y: startY,
        z,
        vx: speed * 1.35,
        vy: speed * 0.78,
        vz: -0.0012,
        length: 18 + Math.floor(Math.random() * 12),
        radius: 2.8 + Math.random() * 1.8,
        paletteIdx: idx % 3,
        trail: [],
      };
    };

    const comets: Comet3D[] = Array.from({ length: 7 }, (_, i) => spawnComet(i, true));

    // Distinct Light Mode vs Dark Mode Color Palettes
    const lightCometColors = [
      { head: '#EA580C', mid: 'rgba(234, 88, 12, 0.45)', tail: 'rgba(234, 88, 12, 0)' },     // Burnt Amber
      { head: '#0F294A', mid: 'rgba(15, 41, 74, 0.42)', tail: 'rgba(15, 41, 74, 0)' },       // Deep Cobalt Navy
      { head: '#4338CA', mid: 'rgba(67, 56, 202, 0.42)', tail: 'rgba(67, 56, 202, 0)' },    // Royal Indigo
    ];

    const darkCometColors = [
      { head: '#FF7A1A', mid: 'rgba(255, 122, 26, 0.52)', tail: 'rgba(255, 122, 26, 0)' },   // Solar Amber-Coral
      { head: '#38BDF8', mid: 'rgba(56, 189, 248, 0.52)', tail: 'rgba(56, 189, 248, 0)' },   // Luminous Cyan
      { head: '#2DD4BF', mid: 'rgba(45, 212, 191, 0.48)', tail: 'rgba(45, 212, 191, 0)' },   // Electric Mint
    ];

    const project = (x: number, y: number, z: number) => {
      const fov = 1.25;
      const depth = Math.max(z, 0.2);
      const scale = fov / depth;
      const px = w * 0.5 + (x + mouse.x * 0.08 * (1 / depth)) * w * 0.52 * scale;
      const py = h * 0.48 + (y + mouse.y * 0.08 * (1 / depth)) * h * 0.52 * scale;
      return { px, py, scale };
    };

    let t = 0;
    const render = () => {
      t += 0.014;
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      const isDark = document.documentElement.classList.contains('dark');
      ctx.clearRect(0, 0, w, h);

      // Atmospheric Celestial Horizon Glows
      const skyGlow1 = ctx.createRadialGradient(w * 0.22, h * 0.18, 10, w * 0.22, h * 0.18, w * 0.55);
      skyGlow1.addColorStop(0, isDark ? 'rgba(56, 189, 248, 0.14)' : 'rgba(67, 56, 202, 0.10)');
      skyGlow1.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = skyGlow1;
      ctx.fillRect(0, 0, w, h);

      const skyGlow2 = ctx.createRadialGradient(w * 0.82, h * 0.78, 10, w * 0.82, h * 0.78, w * 0.5);
      skyGlow2.addColorStop(0, isDark ? 'rgba(255, 122, 26, 0.12)' : 'rgba(234, 88, 12, 0.09)');
      skyGlow2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = skyGlow2;
      ctx.fillRect(0, 0, w, h);

      // Subtle 3D Orbital Arcs across the sky
      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.12)' : 'rgba(15, 41, 74, 0.11)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(w * 0.5, h * 0.52, w * 0.44, h * 0.22, -0.24 + mouse.x * 0.04, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Render 3D Parallax Stars
      for (const s of stars) {
        const twinkle = 0.55 + 0.45 * Math.sin(t * 2.2 + s.x * 12);
        const p = project(s.x, s.y, s.z);
        const r = Math.max(0.8, s.size * p.scale * 0.75);
        if (isDark) {
          ctx.fillStyle =
            s.hueIdx === 0
              ? `rgba(248, 250, 252, ${(0.75 * twinkle).toFixed(2)})`
              : s.hueIdx === 1
              ? `rgba(56, 189, 248, ${(0.65 * twinkle).toFixed(2)})`
              : `rgba(251, 191, 36, ${(0.55 * twinkle).toFixed(2)})`;
        } else {
          ctx.fillStyle =
            s.hueIdx === 0
              ? `rgba(15, 41, 74, ${(0.34 * twinkle).toFixed(2)})`
              : s.hueIdx === 1
              ? `rgba(67, 56, 202, ${(0.34 * twinkle).toFixed(2)})`
              : `rgba(234, 88, 12, ${(0.36 * twinkle).toFixed(2)})`;
        }
        ctx.beginPath();
        ctx.arc(p.px, p.py, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update & Render 3D Comets Streaking Across the Sky
      const paletteSet = isDark ? darkCometColors : lightCometColors;
      for (let i = 0; i < comets.length; i++) {
        const c = comets[i];
        c.x += c.vx;
        c.y += c.vy;
        c.z = Math.max(0.28, c.z + c.vz);

        c.trail.unshift({ x: c.x, y: c.y, z: c.z });
        if (c.trail.length > c.length) {
          c.trail.pop();
        }

        const headProj = project(c.x, c.y, c.z);
        const col = paletteSet[c.paletteIdx];

        // Respawn comet cleanly once it exits bottom-right sky
        if (headProj.px > w + 160 || headProj.py > h + 160) {
          comets[i] = spawnComet(i, false);
          continue;
        }

        if (c.trail.length > 1) {
          const tailEnd = c.trail[c.trail.length - 1];
          const tailProj = project(tailEnd.x, tailEnd.y, tailEnd.z);

          const grad = ctx.createLinearGradient(headProj.px, headProj.py, tailProj.px, tailProj.py);
          grad.addColorStop(0, col.head);
          grad.addColorStop(0.35, col.mid);
          grad.addColorStop(1, col.tail);

          ctx.strokeStyle = grad;
          ctx.lineCap = 'round';
          ctx.lineWidth = Math.max(1.6, c.radius * headProj.scale * 1.15);
          ctx.beginPath();
          ctx.moveTo(headProj.px, headProj.py);
          for (let j = 1; j < c.trail.length; j++) {
            const tp = project(c.trail[j].x, c.trail[j].y, c.trail[j].z);
            ctx.lineTo(tp.px, tp.py);
          }
          ctx.stroke();
        }

        // Luminous 3D Comet Nucleus & Halo
        const headR = Math.max(2.2, c.radius * headProj.scale * 0.9);
        const halo = ctx.createRadialGradient(
          headProj.px,
          headProj.py,
          0.5,
          headProj.px,
          headProj.py,
          headR * 4.2
        );
        halo.addColorStop(0, isDark ? '#FFFFFF' : col.head);
        halo.addColorStop(0.35, col.mid);
        halo.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(headProj.px, headProj.py, headR * 4.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isDark ? '#FFFFFF' : col.head;
        ctx.beginPath();
        ctx.arc(headProj.px, headProj.py, headR * 0.75, 0, Math.PI * 2);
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
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}

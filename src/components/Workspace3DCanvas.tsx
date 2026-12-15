'use client';

import React, { useEffect, useRef, useState } from 'react';

interface WorkspaceHero3DProps {
  mode: 'student' | 'professional';
}

/**
 * High-Impact 3D Hero Stage for /workspace:
 * - Student Mode: 3D Geodesic Engineering Signal Sphere with live travelling data packets & depth-sorted nodes
 * - Professional Mode: 3D Rising Career Double-Helix with cross-linked skill rungs & orbital rings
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

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

    // Fibonacci sphere points for Student Engineering Lattice
    const sphereCount = 44;
    const spherePts: [number, number, number][] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < sphereCount; i++) {
      const y = 1 - (i / (sphereCount - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      spherePts.push([Math.cos(theta) * r, y, Math.sin(theta) * r]);
    }

    // Build nearest-neighbor edges for the 3D sphere
    const sphereEdges: [number, number][] = [];
    for (let i = 0; i < sphereCount; i++) {
      for (let j = i + 1; j < sphereCount; j++) {
        const dx = spherePts[i][0] - spherePts[j][0];
        const dy = spherePts[i][1] - spherePts[j][1];
        const dz = spherePts[i][2] - spherePts[j][2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 0.68) {
          sphereEdges.push([i, j]);
        }
      }
    }

    const project = (
      x: number,
      y: number,
      z: number,
      rotX: number,
      rotY: number,
      cx: number,
      cy: number,
      scale: number
    ) => {
      const y1 = y * Math.cos(rotX) - z * Math.sin(rotX);
      const z1 = y * Math.sin(rotX) + z * Math.cos(rotX);
      const x2 = x * Math.cos(rotY) + z1 * Math.sin(rotY);
      const z2 = -x * Math.sin(rotY) + z1 * Math.cos(rotY);

      const fov = 3.2;
      const persp = fov / (fov + z2);
      return {
        px: cx + x2 * scale * persp,
        py: cy + y1 * scale * persp,
        z: z2,
        persp,
      };
    };

    let t = 0;
    const render = () => {
      if (!prefersReduced) t += 0.014;
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;

      ctx.clearRect(0, 0, w, h);

      const isProf = modeRef.current === 'professional';
      const cx = w > 768 ? w * 0.26 : w * 0.32;
      const cy = h * 0.5;
      const scale = Math.min(w, h) * (w > 768 ? 0.36 : 0.27);

      const rotX = 0.25 + Math.sin(t * 0.4) * 0.12 + mouse.y * 0.42;
      const rotY = t * 0.55 + mouse.x * 0.65;

      // Volumetric Spotlight
      const halo = ctx.createRadialGradient(cx, cy, 10, cx, cy, scale * 1.7);
      if (isProf) {
        halo.addColorStop(0, 'rgba(255, 107, 74, 0.24)');
        halo.addColorStop(0.55, 'rgba(45, 212, 191, 0.10)');
        halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        halo.addColorStop(0, 'rgba(56, 189, 248, 0.26)');
        halo.addColorStop(0.55, 'rgba(234, 88, 12, 0.10)');
        halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
      }
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      if (!isProf) {
        // STUDENT MODE: 3D Geodesic Engineering Lattice + Travelling Signal Pulses
        const projPts = spherePts.map(([x, y, z]) => project(x, y, z, rotX, rotY, cx, cy, scale));

        for (let eIdx = 0; eIdx < sphereEdges.length; eIdx++) {
          const [a, b] = sphereEdges[eIdx];
          const p1 = projPts[a];
          const p2 = projPts[b];
          const avgZ = (p1.z + p2.z) * 0.5;
          const alpha = Math.max(0.08, Math.min(0.62, (1 - avgZ) * 0.34));

          ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(2)})`;
          ctx.lineWidth = avgZ < 0 ? 1.45 : 0.75;
          ctx.beginPath();
          ctx.moveTo(p1.px, p1.py);
          ctx.lineTo(p2.px, p2.py);
          ctx.stroke();

          // Travelling glowing signal pulse along selected edges
          if (eIdx % 5 === 0) {
            const pulsePos = (t * 1.4 + eIdx * 0.37) % 1;
            const sx = p1.px + (p2.px - p1.px) * pulsePos;
            const sy = p1.py + (p2.py - p1.py) * pulsePos;
            ctx.fillStyle = '#FF7A1A';
            ctx.beginPath();
            ctx.arc(sx, sy, avgZ < 0 ? 2.6 : 1.4, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Depth-sorted nodes
        const sortedIndices = projPts
          .map((_, idx) => idx)
          .sort((a, b) => projPts[b].z - projPts[a].z);

        for (const idx of sortedIndices) {
          const p = projPts[idx];
          const front = p.z < 0;
          ctx.fillStyle = front ? (idx % 4 === 0 ? '#FF7A1A' : '#38BDF8') : 'rgba(148, 163, 184, 0.35)';
          ctx.beginPath();
          ctx.arc(p.px, p.py, front ? 3.4 * p.persp : 1.9 * p.persp, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // PROFESSIONAL MODE: 3D Rising Career Double-Helix with Milestone Rungs
        const rungs = 22;
        const strandA: { px: number; py: number; z: number; persp: number }[] = [];
        const strandB: { px: number; py: number; z: number; persp: number }[] = [];

        for (let i = 0; i < rungs; i++) {
          const norm = i / (rungs - 1); // 0..1
          const y = (norm - 0.5) * 2.15;
          const angle = norm * Math.PI * 3.2 + t * 1.1;
          const rad = 0.78;

          strandA.push(project(Math.cos(angle) * rad, y, Math.sin(angle) * rad, rotX * 0.45, rotY * 0.5, cx, cy, scale));
          strandB.push(
            project(
              Math.cos(angle + Math.PI) * rad,
              y,
              Math.sin(angle + Math.PI) * rad,
              rotX * 0.45,
              rotY * 0.5,
              cx,
              cy,
              scale
            )
          );
        }

        // Draw cross-linking career milestone rungs
        for (let i = 0; i < rungs; i++) {
          const a = strandA[i];
          const b = strandB[i];
          const front = (a.z + b.z) * 0.5 < 0;
          ctx.strokeStyle = front ? 'rgba(251, 191, 36, 0.52)' : 'rgba(129, 140, 248, 0.22)';
          ctx.lineWidth = front ? 1.6 : 0.9;
          ctx.beginPath();
          ctx.moveTo(a.px, a.py);
          ctx.lineTo(b.px, b.py);
          ctx.stroke();
        }

        // Draw Strand A (Coral-Orange) & Strand B (Mint-Cyan)
        const drawStrand = (pts: typeof strandA, color: string) => {
          ctx.strokeStyle = color;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          pts.forEach((p, idx) => {
            if (idx === 0) ctx.moveTo(p.px, p.py);
            else ctx.lineTo(p.px, p.py);
          });
          ctx.stroke();

          pts.forEach((p) => {
            ctx.fillStyle = p.z < 0 ? '#FFFFFF' : color;
            ctx.beginPath();
            ctx.arc(p.px, p.py, p.z < 0 ? 3.5 : 2.1, 0, Math.PI * 2);
            ctx.fill();
          });
        };

        drawStrand(strandA, '#FF6B4A');
        drawStrand(strandB, '#2DD4BF');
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
      className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-55"
    />
  );
}

/**
 * 3D Z-Depth Emergence Grid Container:
 * Gives the grid real 1,400px perspective depth so cards rise out of Z-space smoothly on scroll.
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
  return (
    <div
      key={triggerKey}
      style={{ perspective: '1400px', transformStyle: 'preserve-3d' }}
      className={className}
    >
      {children}
    </div>
  );
}

/**
 * Z-Depth Emergence + Magnetic 3D Tilt & Specular Glare Card:
 * - Emerges forward from deep Z-space (-140px) with a crisp vertical pitch settle (-16deg -> 0deg)
 * - Hovering tilts the card in 3D and sweeps a cursor-tracked dual-tone specular light across the surface
 */
export function DeckCardItem({
  index,
  children,
  className = '',
}: {
  index: number;
  total?: number;
  children: React.ReactNode;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    let timerId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          const stagger = Math.min((index % 6) * 55, 320);
          timerId = window.setTimeout(() => setVisible(true), stagger);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );

    observer.observe(el);
    // Safety fallback so cards never stay hidden
    const fallback = window.setTimeout(() => setVisible(true), 650 + Math.min(index * 30, 300));

    return () => {
      observer.disconnect();
      window.clearTimeout(timerId);
      window.clearTimeout(fallback);
    };
  }, [index]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const py = (e.clientY - rect.top) / Math.max(rect.height, 1);
    setTilt({
      rx: (0.5 - py) * 3.2,
      ry: (px - 0.5) * 3.2,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, hovered: false }));
  };

  const transformValue = !visible
    ? 'translate3d(0, 14px, -36px) rotateX(-4deg) scale(0.98)'
    : tilt.hovered
    ? `translate3d(0, -2px, 6px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(
        2
      )}deg) scale(1.005)`
    : 'translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg) scale(1)';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        opacity: visible ? 1 : 0,
        transform: transformValue,
        transition: tilt.hovered
          ? 'transform 130ms cubic-bezier(0.22, 1, 0.36, 1), opacity 450ms ease-out'
          : 'transform 580ms cubic-bezier(0.16, 1, 0.3, 1), opacity 480ms ease-out',
      }}
      className={`relative h-full will-change-transform ${className}`}
    >
      {children}
      {/* Cursor-Tracked Specular Glare */}
      <div
        aria-hidden="true"
        style={{
          opacity: tilt.hovered ? 1 : 0,
          background: `radial-gradient(380px circle at ${tilt.gx}% ${tilt.gy}%, rgba(56, 189, 248, 0.16), rgba(255, 107, 74, 0.08) 42%, transparent 74%)`,
        }}
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-200"
      />
    </div>
  );
}


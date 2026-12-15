'use client';

import React, { useRef, useState, useEffect } from 'react';

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glowColor?: string;
}

export function Tilt3DCard({
  children,
  className = '',
  maxTilt = 7,
  glowColor = 'rgba(56, 189, 248, 0.22)',
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
  );
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;

    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`
    );
    setGlare({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transformStyle: 'preserve-3d',
        transition: glare.opacity ? 'transform 90ms ease-out' : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`relative will-change-transform ${className}`}
    >
      {/* Dynamic Specular 3D Light Glare */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-10"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(circle 260px at ${glare.x}% ${glare.y}%, ${glowColor}, transparent 75%)`,
        }}
      />
      {children}
    </div>
  );
}

interface Ambient3DOrbitalCanvasProps {
  variant?: 'career' | 'blueprint';
  className?: string;
}

export function Ambient3DOrbitalCanvas({
  variant = 'career',
  className = '',
}: Ambient3DOrbitalCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let angle = 0;

    const primaryColor = variant === 'career' ? '#38bdf8' : '#f97316';
    const secondaryColor = variant === 'career' ? '#818cf8' : '#22d3ee';

    // 3D Icosahedron-inspired vertices & edges
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts: [number, number, number][] = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
    ];
    const edges: [number, number][] = [
      [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
      [1, 5], [5, 11], [11, 10], [10, 7], [7, 1],
      [3, 9], [3, 4], [3, 2], [3, 6], [3, 8],
      [4, 9], [2, 4], [6, 2], [8, 6], [9, 8],
      [1, 9], [5, 4], [11, 2], [10, 6], [7, 8],
    ];

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const scale = Math.min(width, height) * 0.24;

      angle += 0.008;
      const cosY = Math.cos(angle);
      const sinY = Math.sin(angle);
      const cosX = Math.cos(angle * 0.6);
      const sinX = Math.sin(angle * 0.6);

      const projected = rawVerts.map(([x, y, z]) => {
        // Rotate Y
        const x1 = x * cosY - z * sinY;
        const z1 = z * cosY + x * sinY;
        // Rotate X
        const y2 = y * cosX - z1 * sinX;
        const z2 = z1 * cosX + y * sinX;

        const fov = 4.5 / (4.5 + z2);
        return {
          px: cx + x1 * scale * fov,
          py: cy + y2 * scale * fov,
          z: z2,
          fov,
        };
      });

      // Outer glowing orbital ring
      ctx.beginPath();
      ctx.ellipse(cx, cy, scale * 1.95, scale * 0.72, angle * 0.35, 0, Math.PI * 2);
      ctx.strokeStyle = secondaryColor + '44';
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Wireframe edges
      for (const [i, j] of edges) {
        const a = projected[i];
        const b = projected[j];
        ctx.beginPath();
        ctx.moveTo(a.px, a.py);
        ctx.lineTo(b.px, b.py);
        ctx.strokeStyle = primaryColor + '55';
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      // Glowing 3D vertices
      for (const p of projected) {
        ctx.beginPath();
        ctx.arc(p.px, p.py, Math.max(1.8, 3.2 * p.fov), 0, Math.PI * 2);
        ctx.fillStyle = p.z < 0 ? primaryColor : secondaryColor;
        ctx.fill();
      }

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}

export type Icon3DType =
  | 'neural-core'
  | 'rocket-stage'
  | 'trophy-badge'
  | 'blueprint-cube'
  | 'shield-verify'
  | 'spark-ai';

export function Icon3D({
  type,
  size = 38,
  className = '',
}: {
  type: Icon3DType;
  size?: number;
  className?: string;
}) {
  const uid = React.useId().replace(/:/g, '');

  const palettes: Record<Icon3DType, { top: string; left: string; right: string; accent: string }> = {
    'neural-core': { top: '#38bdf8', left: '#0284c7', right: '#1e3a8a', accent: '#bae6fd' },
    'rocket-stage': { top: '#fb923c', left: '#ea580c', right: '#9a3412', accent: '#fed7aa' },
    'trophy-badge': { top: '#facc15', left: '#ca8a04', right: '#854d0e', accent: '#fef08a' },
    'blueprint-cube': { top: '#22d3ee', left: '#0891b2', right: '#164e63', accent: '#cffafe' },
    'shield-verify': { top: '#34d399', left: '#059669', right: '#064e3b', accent: '#a7f3d0' },
    'spark-ai': { top: '#c084fc', left: '#9333ea', right: '#4c1d95', accent: '#f3e8ff' },
  };

  const p = palettes[type];

  return (
    <span
      className={`inline-flex items-center justify-center animate-float-3d drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)] ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 64 64" width={size} height={size} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={`top-${uid}`} x1="12" y1="8" x2="52" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={p.accent} />
            <stop offset="100%" stopColor={p.top} />
          </linearGradient>
          <linearGradient id={`left-${uid}`} x1="10" y1="22" x2="32" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={p.top} />
            <stop offset="100%" stopColor={p.left} />
          </linearGradient>
          <linearGradient id={`right-${uid}`} x1="32" y1="22" x2="54" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={p.left} />
            <stop offset="100%" stopColor={p.right} />
          </linearGradient>
        </defs>

        {/* Isometric Extruded 3D Prism Base */}
        <polygon points="32,7 54,19.5 32,32 10,19.5" fill={`url(#top-${uid})`} />
        <polygon points="10,19.5 32,32 32,57 10,44.5" fill={`url(#left-${uid})`} />
        <polygon points="54,19.5 32,32 32,57 54,44.5" fill={`url(#right-${uid})`} />

        {/* Crisp 3D Rim Highlight */}
        <polyline
          points="10,19.5 32,32 54,19.5"
          stroke="#ffffff"
          strokeOpacity="0.65"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <line x1="32" y1="32" x2="32" y2="57" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.2" />

        {/* Floating Inner Core Emblem */}
        <circle cx="32" cy="19.5" r="5.5" fill="#0f172a" fillOpacity="0.35" />
        <circle cx="32" cy="19.5" r="3" fill="#ffffff" />
      </svg>
    </span>
  );
}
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
  maxTilt = 2.2,
  glowColor = 'rgba(234, 179, 8, 0.16)',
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
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.005, 1.005, 1.005)`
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
        transition: glare.opacity
          ? 'transform 100ms ease-out'
          : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`relative will-change-transform ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-10"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(circle 240px at ${glare.x}% ${glare.y}%, ${glowColor}, transparent 75%)`,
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

    // Super Mario Coin Gold (#EAB308) & Warp-Pipe Emerald (#16A34A) / Sky Blue (#0284C7)
    const primaryColor = variant === 'career' ? '#16A34A' : '#EAB308';
    const secondaryColor = variant === 'career' ? '#0284C7' : '#DC2626';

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

      angle += 0.007;
      const cosY = Math.cos(angle);
      const sinY = Math.sin(angle);
      const cosX = Math.cos(angle * 0.6);
      const sinX = Math.sin(angle * 0.6);

      const projected = rawVerts.map(([x, y, z]) => {
        const x1 = x * cosY - z * sinY;
        const z1 = z * cosY + x * sinY;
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

      ctx.beginPath();
      ctx.ellipse(cx, cy, scale * 1.9, scale * 0.7, angle * 0.35, 0, Math.PI * 2);
      ctx.strokeStyle = secondaryColor + '44';
      ctx.lineWidth = 1.3;
      ctx.stroke();

      for (const [i, j] of edges) {
        const a = projected[i];
        const b = projected[j];
        ctx.beginPath();
        ctx.moveTo(a.px, a.py);
        ctx.lineTo(b.px, b.py);
        ctx.strokeStyle = primaryColor + '55';
        ctx.lineWidth = 1.15;
        ctx.stroke();
      }

      for (const p of projected) {
        ctx.beginPath();
        ctx.arc(p.px, p.py, Math.max(2.0, 3.2 * p.fov), 0, Math.PI * 2);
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

/**
 * Super Mario 3D Voxel Icons:
 * - neural-core    -> 3D Golden "?" Mystery Block
 * - blueprint-cube -> 3D Glossy Emerald Warp Pipe
 * - rocket-stage   -> 3D Super Power Mushroom / Fire Core
 * - spark-ai       -> 3D Beveled Super Star
 * - shield-verify  -> 3D Emerald Goal Flag / Verified Coin
 * - trophy-badge   -> 3D Mario Brick & Coin Trophy Block
 */
export function Icon3D({
  type,
  size = 38,
  className = '',
  bob = false,
}: {
  type: Icon3DType;
  size?: number;
  className?: string;
  bob?: boolean;
}) {
  const uid = React.useId().replace(/:/g, '');

  const palettes: Record<Icon3DType, { top: string; left: string; right: string; rim: string }> = {
    // ? Mystery Block (Coin Gold & Amber)
    'neural-core': { top: '#FDE047', left: '#F59E0B', right: '#B45309', rim: '#FEF9C3' },
    // Warp Pipe (Super Mario Pipe Emerald Green)
    'blueprint-cube': { top: '#4ADE80', left: '#16A34A', right: '#14532D', rim: '#DCFCE7' },
    // Power-Up Mushroom / Fire Brick (Mario Red & Terracotta)
    'rocket-stage': { top: '#F87171', left: '#DC2626', right: '#7F1D1D', rim: '#FEE2E2' },
    // Super Star (Radiant Gold & Sky Highlight)
    'spark-ai': { top: '#FEF08A', left: '#EAB308', right: '#A16207', rim: '#FFFFFF' },
    // Goal Flagpole / Verified Clear (Emerald & Sky Cyan)
    'shield-verify': { top: '#34D399', left: '#059669', right: '#064E3B', rim: '#D1FAE5' },
    // Overworld Sky & Castle Trophy (Royal Mario Blue)
    'trophy-badge': { top: '#60A5FA', left: '#2563EB', right: '#1E3A8A', rim: '#DBEAFE' },
  };

  const p = palettes[type];

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center drop-shadow-[0_6px_12px_rgba(15,23,42,0.24)] ${
        bob ? 'animate-bounce' : ''
      } ${className}`}
      style={{ width: size, height: size, animationDuration: bob ? '2.6s' : undefined }}
    >
      <svg viewBox="0 0 64 64" width={size} height={size} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={`top-${uid}`} x1="12" y1="8" x2="52" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={p.rim} />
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

        {type === 'blueprint-cube' ? (
          /* 3D Isometric Mario Warp Pipe */
          <>
            {/* Pipe Shaft */}
            <path d="M18 24H46V52C46 55.3 39.7 58 32 58C24.3 58 18 55.3 18 52V24Z" fill={`url(#left-${uid})`} />
            <path d="M32 24H46V52C46 55.3 39.7 58 32 58V24Z" fill={`url(#right-${uid})`} />
            {/* Pipe Lip Collar */}
            <rect x="13" y="13" width="38" height="14" rx="5" fill={`url(#left-${uid})`} />
            <ellipse cx="32" cy="14" rx="19" ry="6" fill={`url(#top-${uid})`} />
            <ellipse cx="32" cy="14" rx="13" ry="3.8" fill="#052E16" />
          </>
        ) : type === 'spark-ai' ? (
          /* 3D Beveled Super Star */
          <>
            <polygon
              points="32,6 39.8,21.8 57.2,24.3 44.6,36.6 47.6,54 32,45.8 16.4,54 19.4,36.6 6.8,24.3 24.2,21.8"
              fill={`url(#left-${uid})`}
              stroke={p.right}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <polygon
              points="32,6 39.8,21.8 57.2,24.3 44.6,36.6 47.6,54 32,45.8"
              fill={`url(#right-${uid})`}
              fillOpacity="0.45"
            />
            {/* Mario Star Eyes */}
            <rect x="27.5" y="26" width="2.6" height="7" rx="1.3" fill="#1E293B" />
            <rect x="33.9" y="26" width="2.6" height="7" rx="1.3" fill="#1E293B" />
          </>
        ) : type === 'rocket-stage' ? (
          /* 3D Power-Up Mushroom */
          <>
            {/* Mushroom Stem */}
            <path d="M22 36H42V50C42 53.5 37.5 56 32 56C26.5 56 22 53.5 22 50V36Z" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.4" />
            <rect x="27.5" y="40" width="2.2" height="5.5" rx="1.1" fill="#1E293B" />
            <rect x="34.3" y="40" width="2.2" height="5.5" rx="1.1" fill="#1E293B" />
            {/* Mushroom Cap */}
            <path d="M10 34C10 18.5 19.8 9 32 9C44.2 9 54 18.5 54 34C54 37.5 44.2 39 32 39C19.8 39 10 37.5 10 34Z" fill={`url(#left-${uid})`} />
            <circle cx="32" cy="21" r="6.5" fill="#FFFFFF" />
            <circle cx="17" cy="28" r="4.2" fill="#FFFFFF" />
            <circle cx="47" cy="28" r="4.2" fill="#FFFFFF" />
          </>
        ) : (
          /* 3D Isometric Mario Block (? Mystery Block / Goal Block / Trophy Block) */
          <>
            <polygon points="32,7 54,19.5 32,32 10,19.5" fill={`url(#top-${uid})`} />
            <polygon points="10,19.5 32,32 32,57 10,44.5" fill={`url(#left-${uid})`} />
            <polygon points="54,19.5 32,32 32,57 54,44.5" fill={`url(#right-${uid})`} />
            <polyline
              points="10,19.5 32,32 54,19.5"
              stroke="#FFFFFF"
              strokeOpacity="0.75"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <line x1="32" y1="32" x2="32" y2="57" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.2" />

            {/* Corner Rivets like a Mario ? Block */}
            <circle cx="15" cy="25" r="1.4" fill="#78350F" fillOpacity="0.55" />
            <circle cx="28" cy="33" r="1.4" fill="#78350F" fillOpacity="0.55" />
            <circle cx="15" cy="42" r="1.4" fill="#78350F" fillOpacity="0.55" />
            <circle cx="28" cy="50" r="1.4" fill="#78350F" fillOpacity="0.55" />

            {type === 'neural-core' && (
              <text
                x="21"
                y="43"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="16"
                fontWeight="900"
                fontFamily="monospace"
              >
                ?
              </text>
            )}
            {type === 'shield-verify' && (
              <polyline
                points="16,37 20,42 27,33"
                stroke="#FFFFFF"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            {type === 'trophy-badge' && (
              <ellipse cx="21" cy="38" rx="4" ry="6" fill="#FDE047" stroke="#FFFFFF" strokeWidth="1.2" />
            )}
          </>
        )}
      </svg>
    </span>
  );
}

/**
 * Super Mario Overworld (Light Mode) & Underground Castle (Dark Mode) World Stage Track
 */
export function MarioWorldStageMap({
  worldTitle,
  stages,
}: {
  worldTitle: string;
  stages: {
    code: string;
    label: string;
    icon: Icon3DType;
    completed: boolean;
    active?: boolean;
  }[];
}) {
  return (
    <div className="rounded-2xl border-2 border-sky-300/80 dark:border-emerald-500/35 bg-gradient-to-r from-sky-100/90 via-emerald-50/85 to-amber-100/85 dark:from-[#0B192C] dark:via-[#0F2439] dark:to-[#132A1E] p-4 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#C84C0C] dark:bg-amber-500/20 dark:border dark:border-amber-400/40 px-2.5 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider text-white dark:text-amber-300">
          ★ {worldTitle}
        </span>
        <span className="font-mono text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
          {stages.filter((s) => s.completed).length} / {stages.length} World Levels Cleared
        </span>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((st) => (
          <div
            key={st.code}
            className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 transition-colors ${
              st.completed
                ? 'border-emerald-400 bg-emerald-100/80 dark:border-emerald-500/50 dark:bg-emerald-950/60'
                : st.active
                ? 'border-amber-400 bg-amber-100/80 dark:border-amber-400/50 dark:bg-amber-950/45'
                : 'border-sky-200/90 bg-white/85 dark:border-slate-700/80 dark:bg-slate-900/75'
            }`}
          >
            <Icon3D type={st.completed ? 'shield-verify' : st.icon} size={30} bob={st.active && !st.completed} />
            <div className="min-w-0">
              <div className="font-mono text-[10px] font-extrabold uppercase text-[#C84C0C] dark:text-amber-300">
                {st.code} {st.completed ? '· CLEAR!' : ''}
              </div>
              <div className="text-xs font-bold text-stone-900 dark:text-slate-100 truncate">
                {st.label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
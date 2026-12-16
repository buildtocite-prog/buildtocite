'use client';

import { useEffect, useRef } from 'react';

type SpriteKind = 'tetris-t' | 'tetris-l' | 'tetris-z' | 'sonic-ring' | 'mario-block' | 'pacman' | 'invader';

interface RetroEntity {
  kind: SpriteKind;
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftX: number;
  phase: number;
  rot: number;
  rotSpeed: number;
}

export function RetroArcadeBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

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

    const kinds: SpriteKind[] = [
      'mario-block',
      'sonic-ring',
      'tetris-t',
      'pacman',
      'tetris-l',
      'invader',
      'tetris-z',
      'sonic-ring',
    ];

    const entities: RetroEntity[] = Array.from({ length: 22 }, (_, i) => ({
      kind: kinds[i % kinds.length],
      x: ((i * 173 + 29) % 100) / 100,
      y: ((i * 241 + 17) % 100) / 100,
      size: 16 + (i % 3) * 6,
      speedY: 0.14 + (i % 4) * 0.05,
      driftX: ((i % 2 === 0 ? 1 : -1) * (8 + (i % 4) * 4)),
      phase: i * 0.9,
      rot: (i % 4) * (Math.PI / 2),
      rotSpeed: (i % 2 === 0 ? 1 : -1) * 0.004,
    }));

    const drawTetromino = (
      cells: [number, number][],
      unit: number,
      fill: string,
      stroke: string
    ) => {
      ctx.fillStyle = fill;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.3;
      for (const [cx, cy] of cells) {
        const bx = (cx - 1) * unit;
        const by = (cy - 1) * unit;
        ctx.fillRect(bx, by, unit - 1.5, unit - 1.5);
        ctx.strokeRect(bx, by, unit - 1.5, unit - 1.5);
      }
    };

    let t = 0;
    const render = () => {
      if (!prefersReduced) t += 0.015;
      const isDark = document.documentElement.classList.contains('dark');
      ctx.clearRect(0, 0, w, h);

      // Subtle Retro World Ambient Sky / Cavern Glows
      const g1 = ctx.createRadialGradient(w * 0.15, h * 0.2, 10, w * 0.15, h * 0.2, 420);
      g1.addColorStop(0, isDark ? 'rgba(56, 189, 248, 0.10)' : 'rgba(14, 165, 233, 0.11)');
      g1.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      const g2 = ctx.createRadialGradient(w * 0.85, h * 0.45, 10, w * 0.85, h * 0.45, 420);
      g2.addColorStop(0, isDark ? 'rgba(250, 204, 21, 0.09)' : 'rgba(234, 179, 8, 0.11)');
      g2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);

      const g3 = ctx.createRadialGradient(w * 0.5, h * 0.85, 10, w * 0.5, h * 0.85, 400);
      g3.addColorStop(0, isDark ? 'rgba(16, 185, 129, 0.09)' : 'rgba(22, 163, 74, 0.10)');
      g3.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g3;
      ctx.fillRect(0, 0, w, h);

      for (const item of entities) {
        if (!prefersReduced) item.rot += item.rotSpeed;
        const px = item.x * w + Math.sin(t * 0.7 + item.phase) * item.driftX;
        const rawY = item.y * h + t * 18 * item.speedY - scrollY * 0.12;
        const py = ((rawY % h) + h) % h;
        const s = item.size;

        ctx.save();
        ctx.translate(px, py);

        if (item.kind === 'sonic-ring') {
          // Spinning Sonic Gold Ring (elliptical horizontal squeeze)
          const spinScale = Math.max(0.25, Math.abs(Math.cos(t * 1.8 + item.phase)));
          ctx.scale(spinScale, 1);
          ctx.beginPath();
          ctx.arc(0, 0, s * 0.55, 0, Math.PI * 2);
          ctx.strokeStyle = isDark ? 'rgba(250, 204, 21, 0.34)' : 'rgba(202, 138, 4, 0.32)';
          ctx.lineWidth = 3.2;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(0, 0, s * 0.34, 0, Math.PI * 2);
          ctx.strokeStyle = isDark ? 'rgba(254, 240, 138, 0.24)' : 'rgba(234, 179, 8, 0.22)';
          ctx.lineWidth = 1.2;
          ctx.stroke();
        } else if (item.kind === 'mario-block') {
          // Mario "?" Mystery Block
          const box = s * 1.05;
          ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.16)' : 'rgba(234, 179, 8, 0.18)';
          ctx.strokeStyle = isDark ? 'rgba(251, 191, 36, 0.34)' : 'rgba(180, 83, 9, 0.30)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.roundRect(-box / 2, -box / 2, box, box, 4);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = isDark ? 'rgba(254, 240, 138, 0.42)' : 'rgba(146, 64, 14, 0.36)';
          ctx.font = `bold ${Math.round(box * 0.62)}px monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('?', 0, 1);
        } else if (item.kind === 'tetris-t') {
          ctx.rotate(Math.round(item.rot / (Math.PI / 2)) * (Math.PI / 2));
          drawTetromino(
            [[0, 0], [1, 0], [2, 0], [1, 1]],
            s * 0.42,
            isDark ? 'rgba(168, 85, 247, 0.18)' : 'rgba(126, 34, 206, 0.15)',
            isDark ? 'rgba(192, 132, 252, 0.34)' : 'rgba(126, 34, 206, 0.28)'
          );
        } else if (item.kind === 'tetris-l') {
          ctx.rotate(Math.round(item.rot / (Math.PI / 2)) * (Math.PI / 2));
          drawTetromino(
            [[0, 0], [0, 1], [0, 2], [1, 2]],
            s * 0.42,
            isDark ? 'rgba(249, 115, 22, 0.18)' : 'rgba(194, 65, 12, 0.15)',
            isDark ? 'rgba(251, 146, 60, 0.34)' : 'rgba(194, 65, 12, 0.28)'
          );
        } else if (item.kind === 'tetris-z') {
          ctx.rotate(Math.round(item.rot / (Math.PI / 2)) * (Math.PI / 2));
          drawTetromino(
            [[0, 0], [1, 0], [1, 1], [2, 1]],
            s * 0.42,
            isDark ? 'rgba(16, 185, 129, 0.18)' : 'rgba(21, 128, 61, 0.15)',
            isDark ? 'rgba(52, 211, 153, 0.34)' : 'rgba(21, 128, 61, 0.28)'
          );
        } else if (item.kind === 'pacman') {
          // Retro Pac-Man + Power Dot
          const mouth = 0.22 + Math.abs(Math.sin(t * 3.2 + item.phase)) * 0.32;
          ctx.fillStyle = isDark ? 'rgba(250, 204, 21, 0.20)' : 'rgba(217, 119, 6, 0.17)';
          ctx.strokeStyle = isDark ? 'rgba(250, 204, 21, 0.34)' : 'rgba(180, 83, 9, 0.28)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.arc(0, 0, s * 0.52, mouth, Math.PI * 2 - mouth);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Power pellet ahead
          ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.36)' : 'rgba(15, 41, 74, 0.26)';
          ctx.beginPath();
          ctx.arc(s * 0.85, 0, 2.2, 0, Math.PI * 2);
          ctx.fill();
        } else if (item.kind === 'invader') {
          // Classic 8-bit Space Invader pixel grid
          const pxUnit = s * 0.13;
          const pattern = [
            [0,0,1,0,0,0,0,0,1,0,0],
            [0,0,0,1,0,0,0,1,0,0,0],
            [0,0,1,1,1,1,1,1,1,0,0],
            [0,1,1,0,1,1,1,0,1,1,0],
            [1,1,1,1,1,1,1,1,1,1,1],
            [1,0,1,1,1,1,1,1,1,0,1],
            [1,0,1,0,0,0,0,0,1,0,1],
          ];
          ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.22)' : 'rgba(3, 105, 161, 0.18)';
          for (let r = 0; r < pattern.length; r++) {
            for (let c = 0; c < pattern[r].length; c++) {
              if (pattern[r][c]) {
                ctx.fillRect((c - 5.5) * pxUnit, (r - 3.5) * pxUnit, pxUnit, pxUnit);
              }
            }
          }
        }

        ctx.restore();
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
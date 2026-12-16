'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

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
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const disableCanvas = pathname?.startsWith('/resume');

  useEffect(() => {
    if (disableCanvas) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let w = 0;
    let h = 0;
    let lastFrame = 0;
    let aborted = false;

    const resize = () => {
      if (!canvas) return;
      try {
        const dpr = 1;
        w = Math.min(window.innerWidth || 0, 2560);
        h = Math.min(window.innerHeight || 0, 1440);
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      } catch {
        aborted = true;
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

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

    const entities: RetroEntity[] = Array.from({ length: 14 }, (_, i) => ({
      kind: kinds[i % kinds.length],
      x: ((i * 173 + 29) % 100) / 100,
      y: ((i * 241 + 17) % 100) / 100,
      size: 16 + (i % 3) * 4,
      speedY: 0.14 + (i % 4) * 0.05,
      driftX: (i % 2 === 0 ? 1 : -1) * (8 + (i % 4) * 4),
      phase: i * 0.9,
      rot: (i % 4) * (Math.PI / 2),
      rotSpeed: (i % 2 === 0 ? 1 : -1) * 0.006,
    }));

    const drawTetromino = (
      cells: [number, number][],
      unit: number,
      fill: string,
      stroke: string
    ) => {
      ctx.fillStyle = fill;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.2;
      for (const [cx, cy] of cells) {
        const bx = (cx - 1) * unit;
        const by = (cy - 1) * unit;
        ctx.fillRect(bx, by, unit - 1.5, unit - 1.5);
        ctx.strokeRect(bx, by, unit - 1.5, unit - 1.5);
      }
    };

    let t = 0;
    const render = (now: number) => {
      if (aborted) return;
      animId = requestAnimationFrame(render);
      if (document.hidden || w <= 0 || h <= 0) return;
      if (now - lastFrame < 40) return;
      lastFrame = now;

      try {
        if (!prefersReduced) t += 0.025;
        const isDark = document.documentElement.classList.contains('dark');
        ctx.clearRect(0, 0, w, h);

        for (const item of entities) {
          if (!prefersReduced) item.rot += item.rotSpeed;
          const px = item.x * w + Math.sin(t * 0.7 + item.phase) * item.driftX;
          const rawY = item.y * h + t * 14 * item.speedY;
          const py = ((rawY % h) + h) % h;
          const s = item.size;

          ctx.save();
          ctx.translate(px, py);

          if (item.kind === 'sonic-ring') {
            const spinScale = Math.max(0.25, Math.abs(Math.cos(t * 1.6 + item.phase)));
            ctx.scale(spinScale, 1);
            ctx.beginPath();
            ctx.arc(0, 0, s * 0.55, 0, Math.PI * 2);
            ctx.strokeStyle = isDark ? 'rgba(250, 204, 21, 0.28)' : 'rgba(202, 138, 4, 0.26)';
            ctx.lineWidth = 3;
            ctx.stroke();
          } else if (item.kind === 'mario-block') {
            const box = s * 1.05;
            ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.14)' : 'rgba(234, 179, 8, 0.16)';
            ctx.strokeStyle = isDark ? 'rgba(251, 191, 36, 0.28)' : 'rgba(180, 83, 9, 0.26)';
            ctx.lineWidth = 1.4;
            ctx.fillRect(-box / 2, -box / 2, box, box);
            ctx.strokeRect(-box / 2, -box / 2, box, box);

            ctx.fillStyle = isDark ? 'rgba(254, 240, 138, 0.36)' : 'rgba(146, 64, 14, 0.32)';
            ctx.font = `bold ${Math.round(box * 0.62)}px monospace`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('?', 0, 1);
          } else if (item.kind === 'tetris-t') {
            ctx.rotate(Math.round(item.rot / (Math.PI / 2)) * (Math.PI / 2));
            drawTetromino(
              [[0, 0], [1, 0], [2, 0], [1, 1]],
              s * 0.42,
              isDark ? 'rgba(168, 85, 247, 0.15)' : 'rgba(126, 34, 206, 0.13)',
              isDark ? 'rgba(192, 132, 252, 0.28)' : 'rgba(126, 34, 206, 0.22)'
            );
          } else if (item.kind === 'tetris-l') {
            ctx.rotate(Math.round(item.rot / (Math.PI / 2)) * (Math.PI / 2));
            drawTetromino(
              [[0, 0], [0, 1], [0, 2], [1, 2]],
              s * 0.42,
              isDark ? 'rgba(249, 115, 22, 0.15)' : 'rgba(194, 65, 12, 0.13)',
              isDark ? 'rgba(251, 146, 60, 0.28)' : 'rgba(194, 65, 12, 0.22)'
            );
          } else if (item.kind === 'tetris-z') {
            ctx.rotate(Math.round(item.rot / (Math.PI / 2)) * (Math.PI / 2));
            drawTetromino(
              [[0, 0], [1, 0], [1, 1], [2, 1]],
              s * 0.42,
              isDark ? 'rgba(16, 185, 129, 0.15)' : 'rgba(21, 128, 61, 0.13)',
              isDark ? 'rgba(52, 211, 153, 0.28)' : 'rgba(21, 128, 61, 0.22)'
            );
          } else if (item.kind === 'pacman') {
            const mouth = 0.22 + Math.abs(Math.sin(t * 2.8 + item.phase)) * 0.3;
            ctx.fillStyle = isDark ? 'rgba(250, 204, 21, 0.16)' : 'rgba(217, 119, 6, 0.14)';
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.arc(0, 0, s * 0.5, mouth, Math.PI * 2 - mouth);
            ctx.closePath();
            ctx.fill();
          } else if (item.kind === 'invader') {
            const pxUnit = s * 0.13;
            const pattern = [
              [0,0,1,0,0,0,0,0,1,0,0],
              [0,0,0,1,0,0,0,1,0,0,0],
              [0,0,1,1,1,1,1,1,1,0,0],
              [0,1,1,0,1,1,1,0,1,1,0],
              [1,1,1,1,1,1,1,1,1,1,1],
            ];
            ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.18)' : 'rgba(3, 105, 161, 0.14)';
            for (let r = 0; r < pattern.length; r++) {
              for (let c = 0; c < pattern[r].length; c++) {
                if (pattern[r][c]) {
                  ctx.fillRect((c - 5.5) * pxUnit, (r - 2.5) * pxUnit, pxUnit, pxUnit);
                }
              }
            }
          }

          ctx.restore();
        }
      } catch {
        aborted = true;
      }
    };

    animId = requestAnimationFrame(render);
    return () => {
      aborted = true;
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [disableCanvas]);

  if (disableCanvas) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_15%_20%,rgba(234,179,8,0.10),transparent_40%),radial-gradient(circle_at_85%_75%,rgba(16,185,129,0.10),transparent_40%)]"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
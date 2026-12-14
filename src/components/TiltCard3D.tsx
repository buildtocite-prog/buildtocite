'use client';

import { useEffect, useRef, useState } from 'react';

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  delayMs?: number;
}

export function TiltCard3D({
  children,
  className = '',
  glowColor = 'rgba(99, 102, 241, 0.16)',
  delayMs = 0,
}: TiltCard3DProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const py = (e.clientY - rect.top) / Math.max(rect.height, 1);

    const rotateY = (px - 0.5) * 11; // -5.5deg to +5.5deg
    const rotateX = (0.5 - py) * 11; // -5.5deg to +5.5deg

    el.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
    el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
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
    <div
      style={{ perspective: '1100px' }}
      className="h-full"
    >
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
            '--glare-opacity': '0',
            transformStyle: 'preserve-3d',
            transitionDelay: visible ? '0ms' : `${delayMs}ms`,
            transform: visible
              ? 'rotateX(var(--rx)) rotateY(var(--ry)) translateY(0px) scale(1)'
              : 'rotateX(12deg) rotateY(0deg) translateY(28px) scale(0.97)',
            opacity: visible ? 1 : 0,
          } as React.CSSProperties
        }
        className={`relative h-full transition-[transform,opacity,box-shadow,border-color] duration-300 ease-out will-change-transform ${className}`}
      >
        {/* Cursor-tracked 3D Specular Glare Overlay */}
        <div
          aria-hidden="true"
          style={{
            opacity: 'var(--glare-opacity)',
            background: `radial-gradient(420px circle at var(--gx) var(--gy), ${glowColor}, transparent 68%)`,
          }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        />
        <div style={{ transform: 'translateZ(18px)' }} className="relative z-10 h-full">
          {children}
        </div>
      </div>
    </div>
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
      t += 0.02;
      ctx.clearRect(0, 0, w, h);

      // 3D Perspective Undulating Ribbon Lattice (Indigo + Cyan + Warm Amber)
      const cols = 28;
      const rows = 10;
      for (let r = 0; r < rows; r++) {
        const depth = r / rows;
        ctx.beginPath();
        for (let c = 0; c <= cols; c++) {
          const u = c / cols;
          const wave =
            Math.sin(u * 6 + t + r * 0.45) * 14 * (1 - depth * 0.4) +
            Math.cos(u * 3.5 - t * 0.8) * 8;
          const x = u * (w + 80) - 40 + (depth - 0.5) * 45;
          const y = h * (0.28 + depth * 0.68) + wave;
          if (c === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        if (r % 3 === 0) {
          ctx.strokeStyle = `rgba(129, 140, 248, ${(0.24 - depth * 0.14).toFixed(3)})`; // Indigo
        } else if (r % 3 === 1) {
          ctx.strokeStyle = `rgba(34, 211, 238, ${(0.2 - depth * 0.12).toFixed(3)})`; // Cyan
        } else {
          ctx.strokeStyle = `rgba(255, 122, 26, ${(0.22 - depth * 0.13).toFixed(3)})`; // Amber
        }
        ctx.lineWidth = 1.3;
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

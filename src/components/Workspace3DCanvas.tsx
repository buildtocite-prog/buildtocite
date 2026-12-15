'use client';

import React, { useEffect, useRef, useState } from 'react';

interface WorkspaceHero3DProps {
  mode: 'student' | 'professional';
}

/**
 * CAD-Inspired Exploded-View Isometric Assembly for /workspace Hero:
 * - Student Mode: 3-Layer Exploded Hardware / PCB + Firmware + IEEE Blueprint Stack
 * - Professional Mode: 3-Tier Exploded Career Architecture (Core Stack -> Capstone Proof -> ATS Delivery)
 * - Reacts smoothly to cursor tilt & respects prefers-reduced-motion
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

    // Isometric 3D projection with subtle cursor pitch/yaw
    const isoProject = (
      x: number,
      y: number,
      z: number,
      yaw: number,
      pitch: number,
      cx: number,
      cy: number,
      scale: number
    ) => {
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const rx = x * cosY - z * sinY;
      const rz = x * sinY + z * cosY;

      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);
      const ry = y * cosP - rz * sinP;
      const rz2 = y * sinP + rz * cosP;

      const fov = 4.2;
      const p = fov / (fov + rz2 * 0.45);
      return {
        px: cx + rx * scale * p,
        py: cy + ry * scale * p,
      };
    };

    const drawIsoPlate = (
      yLevel: number,
      halfW: number,
      halfD: number,
      thickness: number,
      yaw: number,
      pitch: number,
      cx: number,
      cy: number,
      scale: number,
      strokeCol: string,
      fillTop: string,
      fillSide: string
    ) => {
      const topCorners: [number, number, number][] = [
        [-halfW, yLevel, -halfD],
        [halfW, yLevel, -halfD],
        [halfW, yLevel, halfD],
        [-halfW, yLevel, halfD],
      ];
      const botCorners: [number, number, number][] = topCorners.map(([x, y, z]) => [
        x,
        y + thickness,
        z,
      ]);

      const tProj = topCorners.map(([x, y, z]) => isoProject(x, y, z, yaw, pitch, cx, cy, scale));
      const bProj = botCorners.map(([x, y, z]) => isoProject(x, y, z, yaw, pitch, cx, cy, scale));

      // Extruded thickness sides
      ctx.fillStyle = fillSide;
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = 1.2;

      for (let i = 0; i < 4; i++) {
        const next = (i + 1) % 4;
        ctx.beginPath();
        ctx.moveTo(tProj[i].px, tProj[i].py);
        ctx.lineTo(tProj[next].px, tProj[next].py);
        ctx.lineTo(bProj[next].px, bProj[next].py);
        ctx.lineTo(bProj[i].px, bProj[i].py);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // Top CAD plate face
      ctx.fillStyle = fillTop;
      ctx.beginPath();
      tProj.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.px, pt.py);
        else ctx.lineTo(pt.px, pt.py);
      });
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Internal blueprint trace lines on top plate
      const midA1 = isoProject(-halfW * 0.65, yLevel, 0, yaw, pitch, cx, cy, scale);
      const midA2 = isoProject(halfW * 0.65, yLevel, 0, yaw, pitch, cx, cy, scale);
      const midB1 = isoProject(0, yLevel, -halfD * 0.65, yaw, pitch, cx, cy, scale);
      const midB2 = isoProject(0, yLevel, halfD * 0.65, yaw, pitch, cx, cy, scale);

      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(midA1.px, midA1.py);
      ctx.lineTo(midA2.px, midA2.py);
      ctx.moveTo(midB1.px, midB1.py);
      ctx.lineTo(midB2.px, midB2.py);
      ctx.stroke();

      return tProj;
    };

    let t = 0;
    const render = () => {
      if (!prefersReduced) t += 0.015;
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;

      ctx.clearRect(0, 0, w, h);

      const isProf = modeRef.current === 'professional';
      const cx = w > 768 ? w * 0.78 : w * 0.5;
      const cy = h * 0.5;
      const scale = Math.min(w, h) * (w > 768 ? 0.34 : 0.25);

      const yaw = 0.68 + Math.sin(t * 0.45) * 0.14 + mouse.x * 0.28;
      const pitch = 0.54 + Math.cos(t * 0.35) * 0.06 + mouse.y * 0.18;

      // Exploded separation breathes gently & expands slightly with cursor hover
      const hoverBoost = Math.min(0.22, (Math.abs(mouse.x) + Math.abs(mouse.y)) * 0.12);
      const explodeGap = 0.56 + Math.sin(t * 1.1) * 0.07 + hoverBoost;

      // Subtle CAD studio backlight
      const glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, scale * 1.75);
      if (isProf) {
        glow.addColorStop(0, 'rgba(255, 107, 74, 0.20)');
        glow.addColorStop(0.6, 'rgba(56, 189, 248, 0.08)');
        glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        glow.addColorStop(0, 'rgba(56, 189, 248, 0.22)');
        glow.addColorStop(0.6, 'rgba(234, 88, 12, 0.08)');
        glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      }
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Vertical alignment guide axes (CAD exploded-view registration dashed lines)
      const guideCorners: [number, number][] = [
        [-0.78, -0.78],
        [0.78, -0.78],
        [0.78, 0.78],
        [-0.78, 0.78],
      ];
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = isProf ? 'rgba(255, 122, 89, 0.32)' : 'rgba(56, 189, 248, 0.34)';
      ctx.lineWidth = 1;
      for (const [gx, gz] of guideCorners) {
        const pTop = isoProject(gx, -explodeGap * 1.15, gz, yaw, pitch, cx, cy, scale);
        const pBot = isoProject(gx, explodeGap * 1.15, gz, yaw, pitch, cx, cy, scale);
        ctx.beginPath();
        ctx.moveTo(pTop.px, pTop.py);
        ctx.lineTo(pBot.px, pBot.py);
        ctx.stroke();
      }
      ctx.restore();

      // Layer 1 (Bottom): Hardware Baseboard / Core Domain Foundation
      drawIsoPlate(
        explodeGap,
        0.92,
        0.92,
        0.1,
        yaw,
        pitch,
        cx,
        cy,
        scale,
        isProf ? 'rgba(129, 140, 248, 0.65)' : 'rgba(56, 189, 248, 0.65)',
        isProf ? 'rgba(30, 41, 82, 0.72)' : 'rgba(15, 41, 74, 0.75)',
        isProf ? 'rgba(67, 56, 202, 0.35)' : 'rgba(2, 132, 199, 0.32)'
      );

      // Layer 2 (Middle): Embedded Firmware / Verified Project Deliverables
      drawIsoPlate(
        0,
        0.74,
        0.74,
        0.09,
        yaw,
        pitch,
        cx,
        cy,
        scale,
        isProf ? 'rgba(45, 212, 191, 0.75)' : 'rgba(147, 197, 253, 0.78)',
        isProf ? 'rgba(17, 64, 68, 0.72)' : 'rgba(23, 55, 94, 0.74)',
        isProf ? 'rgba(20, 184, 166, 0.34)' : 'rgba(56, 189, 248, 0.32)'
      );

      // Layer 3 (Top): IEEE Documentation & Simulation / ATS Career Execution Module
      const topPts = drawIsoPlate(
        -explodeGap,
        0.54,
        0.54,
        0.08,
        yaw,
        pitch,
        cx,
        cy,
        scale,
        isProf ? 'rgba(255, 138, 101, 0.9)' : 'rgba(251, 146, 60, 0.9)',
        isProf ? 'rgba(154, 52, 18, 0.68)' : 'rgba(124, 45, 18, 0.65)',
        isProf ? 'rgba(234, 88, 12, 0.42)' : 'rgba(234, 88, 12, 0.40)'
      );

      // Crisp CAD corner registration nodes on top assembly
      for (const pt of topPts) {
        ctx.fillStyle = isProf ? '#FBBF24' : '#38BDF8';
        ctx.beginPath();
        ctx.arc(pt.px, pt.py, 2.8, 0, Math.PI * 2);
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
 * Scroll-Linked Assembly Grid Container:
 * Smoothly snaps exploded cards into alignment as the section enters the viewport,
 * without sideways collisions or overlapping layouts.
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
  const [assembled, setAssembled] = useState(false);

  useEffect(() => {
    setAssembled(false);
    const timer = window.setTimeout(() => setAssembled(true), 90);
    return () => window.clearTimeout(timer);
  }, [triggerKey]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setAssembled(true);
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [triggerKey]);

  return (
    <div
      ref={containerRef}
      data-assembled={assembled ? 'true' : 'false'}
      style={{ perspective: '1200px' }}
      className={className}
    >
      {children}
    </div>
  );
}

/**
 * Magnetic 3D Tilt + Dynamic Specular Glare Card:
 * - Enters with a crisp vertical assembly snap (translateY + subtle rotateX settle)
 * - Tilts toward the cursor in 3D with a smooth light sheen across the glass/matte surface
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
  const [mounted, setMounted] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  useEffect(() => {
    const delay = Math.min(index * 45, 420);
    const id = window.setTimeout(() => setMounted(true), 40 + delay);
    return () => window.clearTimeout(id);
  }, [index]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const py = (e.clientY - rect.top) / Math.max(rect.height, 1);
    setTilt({
      rx: (0.5 - py) * 7.5,
      ry: (px - 0.5) * 7.5,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, hovered: false }));
  };

  const transformStyle = !mounted
    ? 'translate3d(0, 22px, 0) rotateX(6deg) scale(0.975)'
    : tilt.hovered
    ? `translate3d(0, -4px, 0) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(
        2
      )}deg) scale(1.012)`
    : 'translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg) scale(1)';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        opacity: mounted ? 1 : 0,
        transform: transformStyle,
        transition: tilt.hovered
          ? 'transform 140ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease-out'
          : 'transform 480ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease-out',
      }}
      className={`relative h-full will-change-transform ${className}`}
    >
      {children}
      {/* Dynamic Cursor-Tracked Specular Glare */}
      <div
        aria-hidden="true"
        style={{
          opacity: tilt.hovered ? 1 : 0,
          background: `radial-gradient(360px circle at ${tilt.gx}% ${tilt.gy}%, rgba(56, 189, 248, 0.14), rgba(255, 122, 26, 0.06) 40%, transparent 72%)`,
        }}
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-200"
      />
    </div>
  );
}

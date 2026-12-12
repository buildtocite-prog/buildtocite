'use client';

import { useEffect, useRef } from 'react';

interface PulseParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  isAccent: boolean;
  alpha: number;
}

export default function LiveBlueprintBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: -1000, y: -1000 };
    const gridSize = 48;
    const particleCount = Math.min(46, Math.max(22, Math.floor((width * height) / 36000)));

    const particles: PulseParticle[] = Array.from({ length: particleCount }, (_, i) => {
      const horizontal = i % 2 === 0;
      const speed = (0.28 + Math.random() * 0.42) * (Math.random() > 0.5 ? 1 : -1);
      return {
        x: Math.floor(Math.random() * (width / gridSize)) * gridSize,
        y: Math.floor(Math.random() * (height / gridSize)) * gridSize,
        vx: horizontal ? speed : 0,
        vy: horizontal ? 0 : speed,
        radius: 2 + Math.random() * 1.4,
        isAccent: i % 4 === 0,
        alpha: 0.38 + Math.random() * 0.45,
      };
    });

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let tick = 0;

    const render = () => {
      tick += 0.015;
      const isDark = document.documentElement.classList.contains('dark');
      ctx.clearRect(0, 0, width, height);

      const orb1X = width * 0.16 + Math.sin(tick * 0.6) * 60;
      const orb1Y = height * 0.22 + Math.cos(tick * 0.5) * 45;
      const grad1 = ctx.createRadialGradient(orb1X, orb1Y, 20, orb1X, orb1Y, 360);
      grad1.addColorStop(0, isDark ? 'rgba(56, 189, 248, 0.12)' : 'rgba(15, 41, 74, 0.065)');
      grad1.addColorStop(1, 'rgba(15, 41, 74, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const orb2X = width * 0.84 + Math.cos(tick * 0.55) * 70;
      const orb2Y = height * 0.68 + Math.sin(tick * 0.45) * 55;
      const grad2 = ctx.createRadialGradient(orb2X, orb2Y, 20, orb2X, orb2Y, 380);
      grad2.addColorStop(0, isDark ? 'rgba(251, 146, 60, 0.11)' : 'rgba(234, 88, 12, 0.06)');
      grad2.addColorStop(1, 'rgba(234, 88, 12, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = isDark ? 'rgba(125, 211, 252, 0.07)' : 'rgba(15, 41, 74, 0.045)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y <= height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      ctx.fillStyle = isDark ? 'rgba(125, 211, 252, 0.18)' : 'rgba(15, 41, 74, 0.11)';
      for (let x = 0; x <= width; x += gridSize * 3) {
        for (let y = 0; y <= height; y += gridSize * 3) {
          ctx.fillRect(x - 1, y - 1, 2, 2);
        }
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (
          Math.abs(p.x % gridSize) < 0.6 &&
          Math.abs(p.y % gridSize) < 0.6 &&
          Math.random() < 0.018
        ) {
          const speed = Math.hypot(p.vx, p.vy);
          if (p.vx !== 0) {
            p.vx = 0;
            p.vy = Math.random() > 0.5 ? speed : -speed;
          } else {
            p.vy = 0;
            p.vx = Math.random() > 0.5 ? speed : -speed;
          }
        }

        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        const trailLen = 28;
        const tx = p.x - Math.sign(p.vx) * trailLen;
        const ty = p.y - Math.sign(p.vy) * trailLen;
        const trailGrad = ctx.createLinearGradient(tx, ty, p.x, p.y);
        if (p.isAccent) {
          trailGrad.addColorStop(0, 'rgba(251, 146, 60, 0)');
          trailGrad.addColorStop(1, isDark ? `rgba(251, 146, 60, ${p.alpha + 0.15})` : `rgba(234, 88, 12, ${p.alpha})`);
        } else {
          trailGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
          trailGrad.addColorStop(1, isDark ? `rgba(56, 189, 248, ${p.alpha + 0.12})` : `rgba(15, 41, 74, ${p.alpha * 0.85})`);
        }

        ctx.strokeStyle = trailGrad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.isAccent
          ? isDark
            ? `rgba(251, 146, 60, ${p.alpha + 0.2})`
            : `rgba(234, 88, 12, ${p.alpha + 0.15})`
          : isDark
          ? `rgba(56, 189, 248, ${p.alpha + 0.2})`
          : `rgba(15, 41, 74, ${p.alpha + 0.1})`;
        ctx.fill();

        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 140) {
          ctx.strokeStyle = `rgba(251, 146, 60, ${(1 - dist / 140) * 0.4})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}

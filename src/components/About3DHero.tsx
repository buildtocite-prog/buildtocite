'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Sparkles, LogIn, UserPlus, Cpu, Layers, ShieldCheck } from 'lucide-react';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

function rotateX(p: Vec3, a: number): Vec3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return { x: p.x, y: p.y * c - p.z * s, z: p.y * s + p.z * c };
}

function rotateY(p: Vec3, a: number): Vec3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return { x: p.x * c + p.z * s, y: p.y, z: -p.x * s + p.z * c };
}

function rotateZ(p: Vec3, a: number): Vec3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return { x: p.x * c - p.y * s, y: p.x * s + p.y * c, z: p.z };
}

export default function About3DHero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Smooth interpolated pointer & scroll state
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };
    let scrollProgress = 0;

    const resize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e: MouseEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      targetMouse.x = Math.max(-1.2, Math.min(1.2, nx));
      targetMouse.y = Math.max(-1.2, Math.min(1.2, ny));
    };

    const onScroll = () => {
      scrollProgress = Math.min(window.scrollY / 600, 1.5);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    // Golden-ratio icosahedron vertices for central 3D engineering core
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts: Vec3[] = [
      { x: -1, y: phi, z: 0 },
      { x: 1, y: phi, z: 0 },
      { x: -1, y: -phi, z: 0 },
      { x: 1, y: -phi, z: 0 },
      { x: 0, y: -1, z: phi },
      { x: 0, y: 1, z: phi },
      { x: 0, y: -1, z: -phi },
      { x: 0, y: 1, z: -phi },
      { x: phi, y: 0, z: -1 },
      { x: phi, y: 0, z: 1 },
      { x: -phi, y: 0, z: -1 },
      { x: -phi, y: 0, z: 1 },
    ];
    const normFactor = Math.hypot(1, phi);
    const icoVerts = rawVerts.map((v) => ({
      x: v.x / normFactor,
      y: v.y / normFactor,
      z: v.z / normFactor,
    }));

    const icoEdges: [number, number][] = [];
    for (let i = 0; i < icoVerts.length; i++) {
      for (let j = i + 1; j < icoVerts.length; j++) {
        const d = Math.hypot(
          icoVerts[i].x - icoVerts[j].x,
          icoVerts[i].y - icoVerts[j].y,
          icoVerts[i].z - icoVerts[j].z
        );
        if (d < 1.15) icoEdges.push([i, j]);
      }
    }

    // Orbiting telemetry nodes
    const satellites = [
      { r: 1.55, speed: 0.9, phase: 0.2, tiltX: 0.55, tiltZ: 0.3, color: '#FF7A1A', label: '250+ BOMs' },
      { r: 1.75, speed: -0.7, phase: 2.1, tiltX: -0.45, tiltZ: 0.65, color: '#38BDF8', label: '20 ROLES' },
      { r: 1.65, speed: 0.6, phase: 4.0, tiltX: 0.85, tiltZ: -0.4, color: '#34D399', label: '1,500 Qs' },
    ];

    let t = 0;
    const render = () => {
      t += 0.012;
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.06;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      // Perspective schematic floor grid
      ctx.save();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
      ctx.lineWidth = 1;
      const step = 44;
      const offsetX = (currentMouse.x * -18) % step;
      const offsetY = ((currentMouse.y * -14) - scrollProgress * 28) % step;
      for (let x = offsetX; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = offsetY; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      ctx.restore();

      // Position 3D assembly on the right side for desktop, centered-bottom for mobile
      const isDesktop = width >= 900;
      const cx = isDesktop ? width * 0.74 : width * 0.5;
      const cy = isDesktop ? height * 0.48 : height * 0.74;
      const baseScale = Math.min(width, height) * (isDesktop ? 0.26 : 0.21);
      const fov = 4.2;

      // Ambient radial glow behind 3D assembly
      const radGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, baseScale * 2.3);
      radGrad.addColorStop(0, 'rgba(255, 122, 26, 0.22)');
      radGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.11)');
      radGrad.addColorStop(1, 'rgba(8, 23, 46, 0)');
      ctx.fillStyle = radGrad;
      ctx.fillRect(0, 0, width, height);

      const rotX = t * 0.45 + currentMouse.y * 0.55 + scrollProgress * 0.8;
      const rotY = t * 0.65 + currentMouse.x * 0.75 + scrollProgress * 1.1;
      const rotZ = t * 0.22;

      const project = (p: Vec3) => {
        const zOffset = p.z + fov;
        const scale = (fov / Math.max(zOffset, 0.5)) * baseScale;
        return {
          x: cx + p.x * scale,
          y: cy + p.y * scale,
          z: p.z,
          scale,
        };
      };

      // Draw 3D Gimbal Rings
      const drawRing = (radius: number, rx: number, ry: number, rz: number, stroke: string, dash: number[] = []) => {
        ctx.save();
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1.4;
        ctx.setLineDash(dash);
        ctx.beginPath();
        const segs = 72;
        for (let i = 0; i <= segs; i++) {
          const theta = (i / segs) * Math.PI * 2;
          let pt: Vec3 = { x: Math.cos(theta) * radius, y: Math.sin(theta) * radius, z: 0 };
          pt = rotateX(pt, rx);
          pt = rotateY(pt, ry);
          pt = rotateZ(pt, rz);
          const pr = project(pt);
          if (i === 0) ctx.moveTo(pr.x, pr.y);
          else ctx.lineTo(pr.x, pr.y);
        }
        ctx.stroke();
        ctx.restore();
      };

      drawRing(1.55, rotX * 0.6 + 0.55, rotY * 0.7, 0.3, 'rgba(255, 122, 26, 0.42)');
      drawRing(1.75, -rotX * 0.5 - 0.45, rotY * 0.8, 0.65, 'rgba(56, 189, 248, 0.36)', [5, 5]);
      drawRing(1.28, rotX * 0.9, -rotY * 0.6, rotZ, 'rgba(255, 255, 255, 0.22)');

      // Transform & project central icosahedron core
      const projectedVerts = icoVerts.map((v) => {
        let p = rotateX(v, rotX);
        p = rotateY(p, rotY);
        p = rotateZ(p, rotZ);
        return project(p);
      });

      // Draw core wireframe edges with depth shading
      for (const [i, j] of icoEdges) {
        const a = projectedVerts[i];
        const b = projectedVerts[j];
        const avgZ = (a.z + b.z) * 0.5;
        const alpha = avgZ < 0 ? 0.75 : 0.25;
        ctx.strokeStyle = avgZ < 0 ? `rgba(56, 189, 248, ${alpha})` : `rgba(148, 163, 184, ${alpha})`;
        ctx.lineWidth = avgZ < 0 ? 1.8 : 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Draw core glowing vertices
      for (const v of projectedVerts) {
        const front = v.z < 0;
        ctx.fillStyle = front ? '#FF7A1A' : 'rgba(56, 189, 248, 0.45)';
        ctx.beginPath();
        ctx.arc(v.x, v.y, front ? 3.6 : 2.1, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw orbiting telemetry satellites & HUD tags
      for (const sat of satellites) {
        const ang = t * sat.speed + sat.phase + scrollProgress * 1.4;
        let pt: Vec3 = { x: Math.cos(ang) * sat.r, y: Math.sin(ang) * sat.r, z: 0 };
        pt = rotateX(pt, rotX * 0.6 + sat.tiltX);
        pt = rotateY(pt, rotY * 0.7);
        pt = rotateZ(pt, sat.tiltZ);
        const pr = project(pt);

        ctx.fillStyle = sat.color;
        ctx.beginPath();
        ctx.arc(pr.x, pr.y, 5.2, 0, Math.PI * 2);
        ctx.fill();

        if (isDesktop && pr.z < 0.4) {
          ctx.font = '700 10px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillStyle = 'rgba(241, 245, 249, 0.92)';
          ctx.fillText(sat.label, pr.x + 10, pr.y + 3);
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-[#08172E] shadow-2xl">
      {/* Interactive 3D WebGL-style Canvas Stage */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full pointer-events-none"
      />

      {/* Subtle Vignette for Crisp Foreground Contrast */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08172E]/95 via-[#08172E]/78 to-transparent" />

      <div className="relative z-10 px-6 py-10 sm:px-10 sm:py-14 lg:px-12 lg:py-16">
        <div className="max-w-2xl space-y-6 text-white">
          <div className="flex flex-wrap items-center gap-3">
            <img
              src="/icon.png"
              alt="BuildToCite Logo"
              className="h-11 w-11 rounded-2xl bg-white p-1 shadow-md object-contain"
            />
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/35 bg-orange-500/15 px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-wide text-orange-300 backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5" />
              <span>BUILDTOCITE // INTERACTIVE ENGINEERING &amp; CAREER STUDIO</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1]">
            Build Real Systems.{' '}
            <span className="text-[#FF7A1A]">Verify Industry Readiness.</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            Move beyond passive tutorials. BuildToCite guides{' '}
            <strong className="text-white">Engineering Students</strong> and{' '}
            <strong className="text-white">Working Professionals</strong> from first-principles
            blueprints and Indian Bills of Materials (BOM) to 80%-pass technical assessments,
            IEEE-grade documentation, and ATS-scored resumes.
          </p>

          {/* Direct Hero CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/login?mode=signup"
              className="inline-flex items-center gap-2 rounded-2xl bg-[#EA580C] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#C2410C] transition shadow-lg shadow-orange-950/40"
            >
              <UserPlus className="h-4 w-4" />
              <span>New User · Sign Up Free</span>
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-bold text-white hover:bg-white/20 backdrop-blur-xs transition"
            >
              <LogIn className="h-4 w-4" />
              <span>Existing User · Login</span>
            </Link>
          </div>

          {/* Compact Telemetry Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-3">
            {[
              { value: '250+', label: 'Capstone Blueprints', icon: Cpu },
              { value: '20 Roles', label: 'Career Roadmaps', icon: Layers },
              { value: '1,500', label: 'Verified Questions', icon: ShieldCheck },
              { value: '60 Prompts', label: 'AI Tutor Stages', icon: Sparkles },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/12 bg-white/7 px-3.5 py-3 backdrop-blur-xs"
              >
                <div className="font-mono text-lg sm:text-xl font-extrabold text-[#FF7A1A]">
                  {item.value}
                </div>
                <div className="text-[11px] text-slate-300 mt-0.5">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

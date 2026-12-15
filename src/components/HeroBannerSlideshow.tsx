'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface SlideItem {
  src: string;
  label: string;
  tag: string;
  panOrigin: string;
}

const HERO_SLIDES: SlideItem[] = [
  {
    src: '/images/hero/buildtocite-banner.png',
    label: 'BuildToCite Engineering Studio',
    tag: '250+ Blueprints & 20 Career Tracks',
    panOrigin: 'center center',
  },
  {
    src: '/images/hero/cs-it.png',
    label: 'Computer Science & IT',
    tag: 'AI, Cloud, Full-Stack & Cybersecurity',
    panOrigin: '65% 40%',
  },
  {
    src: '/images/hero/ece.png',
    label: 'Electronics & Communication (ECE)',
    tag: 'Embedded Systems, VLSI, IoT & 5G NR',
    panOrigin: '70% 50%',
  },
  {
    src: '/images/hero/mech.png',
    label: 'Mechanical & Robotics',
    tag: 'CAD, Mechatronics, EV & Automation',
    panOrigin: '60% 45%',
  },
  {
    src: '/images/hero/chem.png',
    label: 'Chemical & Process Engineering',
    tag: 'Process Simulation, Energy & Materials',
    panOrigin: '65% 55%',
  },
  {
    src: '/images/hero/civil.png',
    label: 'Civil & Infrastructure',
    tag: 'Smart Cities, Structural BIM & GIS',
    panOrigin: '60% 50%',
  },
];

export function HeroBannerSlideshow() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const goPrev = () => {
    setActiveIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setActiveIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const current = HERO_SLIDES[activeIdx];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-3xl"
    >
      {/* 3D Perspective Ken Burns + Cross-Dissolve Layers */}
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === activeIdx;
        const isPrev = idx === (activeIdx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;

        return (
          <div
            key={slide.src}
            style={{
              opacity: isActive ? 1 : 0,
              transform: isActive
                ? 'perspective(1200px) scale(1.06) rotateY(0deg) translate3d(0, 0, 0)'
                : isPrev
                ? 'perspective(1200px) scale(1.12) rotateY(-3deg) translate3d(-18px, 0, -30px)'
                : 'perspective(1200px) scale(1.0) rotateY(3deg) translate3d(18px, 0, -30px)',
              transition:
                'opacity 1100ms cubic-bezier(0.22, 1, 0.36, 1), transform 4600ms cubic-bezier(0.16, 1, 0.3, 1)',
              zIndex: isActive ? 2 : 1,
            }}
            className="absolute inset-0 will-change-transform"
          >
            <img
              src={slide.src}
              alt={slide.label}
              style={{ objectPosition: slide.panOrigin }}
              className="h-full w-full object-cover"
            />
          </div>
        );
      })}

      {/* High-Contrast Studio Gradient Scrim so Headline, Search Input & CTA stay razor-sharp */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-r from-[#08172E]/95 via-[#08172E]/80 to-[#08172E]/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-t from-[#08172E]/85 via-transparent to-[#08172E]/45"
      />

      {/* Interactive Bottom-Right Slide Badge & Controls */}
      <div className="pointer-events-auto absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-20 flex items-center gap-2 rounded-2xl border border-white/15 bg-[#08172E]/80 px-3 py-1.5 backdrop-blur-md shadow-lg">
        <div className="hidden sm:block text-right pr-1">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-orange-300">
            {current.label}
          </p>
          <p className="text-[10px] text-slate-300">{current.tag}</p>
        </div>

        {/* Dot Indicators */}
        <div className="flex items-center gap-1">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-label={`Show ${s.label}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIdx
                  ? 'w-5 bg-[#FF6B4A]'
                  : 'w-1.5 bg-white/35 hover:bg-white/65'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-1 pl-1 border-l border-white/15">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous domain slide"
            className="rounded-lg p-1 text-slate-200 hover:bg-white/10 hover:text-white transition cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next domain slide"
            className="rounded-lg p-1 text-slate-200 hover:bg-white/10 hover:text-white transition cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

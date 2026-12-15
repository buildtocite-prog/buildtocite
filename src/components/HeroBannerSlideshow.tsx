'use client';

import { useEffect, useState } from 'react';

interface SlideItem {
  src: string;
  label: string;
  panOrigin: string;
}

const HERO_SLIDES: SlideItem[] = [
  {
    src: '/images/hero/buildtocite-banner.png',
    label: 'BuildToCite Engineering Studio',
    panOrigin: 'center center',
  },
  {
    src: '/images/hero/cs-it.png',
    label: 'Computer Science & IT',
    panOrigin: '65% 40%',
  },
  {
    src: '/images/hero/ece.png',
    label: 'Electronics & Communication (ECE)',
    panOrigin: '70% 50%',
  },
  {
    src: '/images/hero/mech.png',
    label: 'Mechanical & Robotics',
    panOrigin: '60% 45%',
  },
  {
    src: '/images/hero/chem.png',
    label: 'Chemical & Process Engineering',
    panOrigin: '65% 55%',
  },
  {
    src: '/images/hero/civil.png',
    label: 'Civil & Infrastructure',
    panOrigin: '60% 50%',
  },
];

export function HeroBannerSlideshow() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 2500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-3xl">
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
                'opacity 750ms cubic-bezier(0.22, 1, 0.36, 1), transform 2600ms cubic-bezier(0.16, 1, 0.3, 1)',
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

      {/* Clean Studio Gradient Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-r from-[#08172E]/92 via-[#08172E]/74 to-[#08172E]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-t from-[#08172E]/80 via-transparent to-[#08172E]/40"
      />
    </div>
  );
}

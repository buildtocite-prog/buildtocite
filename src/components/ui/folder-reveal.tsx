'use client';

import { cn } from '@/lib/utils';
import type { KeyboardEvent, ReactNode } from 'react';
import { useCallback, useEffect, useId, useRef, useState } from 'react';

export type FolderRevealTrigger = 'hover' | 'click';
export type FolderRevealColor = 'manila' | 'brand' | 'blue' | 'green' | 'slate';

export interface FolderRevealItem {
  color?: string;
  content: ReactNode;
  id: string;
}

export interface FolderRevealProps {
  className?: string;
  color?: FolderRevealColor;
  items: FolderRevealItem[];
  label?: string;
  onOpenChange?: (open: boolean) => void;
  open?: boolean;
  rotation?: number;
  size?: number;
  spread?: number;
  trigger?: FolderRevealTrigger;
  footer?: ReactNode;
}

const DEFAULT_SPREAD = 58;
const DEFAULT_ROTATION = 7;
const DEFAULT_SIZE = 280;

const ASPECT = 0.78;
const FLAP_TOP_RATIO = 0.44;
const CARD_WIDTH_RATIO = 0.62;
const CARD_HEIGHT_RATIO = 0.52;
const CARD_BOTTOM_RATIO = 0.16;
const FAN_LIFT_RATIO = 0.36;
const CLOSED_SCALE = 0.97;
const FLAP_OPEN_ROTATE_X = -32;
const STAGGER_STEP_MS = 35;
const CLOSE_STAGGER_STEP_MS = 18;
const PERSPECTIVE = 1000;
const SHADOW_CLOSED_OPACITY = 0.28;
const SHADOW_OPEN_OPACITY = 0.55;
const SHADOW_CLOSED_SCALE = 0.88;
const SHADOW_OPEN_SCALE = 1.06;

const BACK_PANEL_PATH =
  'M 0 14 Q 0 0 14 0 L 108 0 Q 118 0 124 8 L 137 25 Q 143 33 153 33 L 306 33 Q 320 33 320 47 L 320 236 Q 320 250 306 250 L 14 250 Q 0 250 0 236 Z';

interface FolderSkin {
  back: string;
  backDeep: string;
  edge: string;
  flap: string;
  flapDeep: string;
  label: string;
}

const FOLDER_SKINS: Record<FolderRevealColor, FolderSkin> = {
  blue: {
    back: 'oklch(0.56 0.13 250)',
    backDeep: 'oklch(0.49 0.14 250)',
    edge: 'oklch(0.84 0.07 252)',
    flap: 'oklch(0.64 0.14 251)',
    flapDeep: 'oklch(0.57 0.15 251)',
    label: 'oklch(0.98 0.01 250)',
  },
  brand: {
    back: 'oklch(0.63 0.17 352)',
    backDeep: 'oklch(0.56 0.18 352)',
    edge: 'oklch(0.87 0.08 352)',
    flap: 'oklch(0.72 0.17 352)',
    flapDeep: 'oklch(0.65 0.18 352)',
    label: 'oklch(0.99 0.01 352)',
  },
  green: {
    back: 'oklch(0.6 0.11 155)',
    backDeep: 'oklch(0.53 0.12 155)',
    edge: 'oklch(0.86 0.06 157)',
    flap: 'oklch(0.68 0.12 156)',
    flapDeep: 'oklch(0.61 0.13 156)',
    label: 'oklch(0.99 0.01 155)',
  },
  manila: {
    back: 'oklch(0.8 0.075 82)',
    backDeep: 'oklch(0.73 0.08 79)',
    edge: 'oklch(0.96 0.035 88)',
    flap: 'oklch(0.87 0.068 85)',
    flapDeep: 'oklch(0.8 0.074 83)',
    label: 'oklch(0.4 0.05 68)',
  },
  slate: {
    back: 'oklch(0.6 0.018 262)',
    backDeep: 'oklch(0.53 0.02 262)',
    edge: 'oklch(0.87 0.01 262)',
    flap: 'oklch(0.68 0.016 262)',
    flapDeep: 'oklch(0.61 0.018 262)',
    label: 'oklch(0.99 0 0)',
  },
};

const SPRING_EASING = 'cubic-bezier(0.22, 1.18, 0.36, 1)';

const FolderReveal = ({
  className,
  color = 'blue',
  items,
  label = 'Folder',
  onOpenChange,
  open: openProp,
  rotation = DEFAULT_ROTATION,
  size = DEFAULT_SIZE,
  spread = DEFAULT_SPREAD,
  trigger = 'hover',
  footer,
}: FolderRevealProps) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : internalOpen;
  const isHoverCapableRef = useRef(false);
  const gradientId = useId();

  useEffect(() => {
    const hoverMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    isHoverCapableRef.current = hoverMq.matches;
    setReducedMotion(motionMq.matches);

    const onHoverChange = (e: MediaQueryListEvent) => {
      isHoverCapableRef.current = e.matches;
    };
    const onMotionChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };

    hoverMq.addEventListener('change', onHoverChange);
    motionMq.addEventListener('change', onMotionChange);
    return () => {
      hoverMq.removeEventListener('change', onHoverChange);
      motionMq.removeEventListener('change', onMotionChange);
    };
  }, []);

  const setOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setInternalOpen(next);
      }
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange]
  );

  const handleMouseEnter = () => {
    if (trigger === 'hover' && isHoverCapableRef.current) {
      setOpen(true);
    }
  };

  const handleMouseLeave = () => {
    if (trigger === 'hover' && isHoverCapableRef.current) {
      setOpen(false);
    }
  };

  const handleFocus = () => {
    if (trigger === 'hover') {
      setOpen(true);
    }
  };

  const handleBlur = () => {
    if (trigger === 'hover') {
      setOpen(false);
    }
  };

  const handleClick = () => {
    if (trigger === 'click') {
      setOpen(!open);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (trigger === 'hover' && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      setOpen(!open);
    }
  };

  const height = size * ASPECT;
  const flapHeight = height * (1 - FLAP_TOP_RATIO);
  const cardWidth = size * CARD_WIDTH_RATIO;
  const cardHeight = height * CARD_HEIGHT_RATIO;
  const skin = FOLDER_SKINS[color];

  const itemCount = items.length;
  const center = (itemCount - 1) / 2;
  const topCardId = items.at(-1)?.id;

  return (
    <div
      className={cn('relative select-none mx-auto', className)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      style={{
        height,
        perspective: reducedMotion ? undefined : PERSPECTIVE,
        width: size,
      }}
    >
      {/* Contact shadow */}
      <div
        aria-hidden="true"
        className="absolute -bottom-3 left-1/2 h-5 w-[88%] -translate-x-1/2 rounded-[50%] bg-black/45 blur-md pointer-events-none"
        style={{
          opacity: open ? SHADOW_OPEN_OPACITY : SHADOW_CLOSED_OPACITY,
          transform: `scaleX(${open ? SHADOW_OPEN_SCALE : SHADOW_CLOSED_SCALE})`,
          transition: reducedMotion ? 'none' : `all 260ms ${SPRING_EASING}`,
        }}
      />

      {/* Back panel + raised folder tab */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.18)]"
        fill="none"
        viewBox="0 0 320 250"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title>{label}</title>
        <defs>
          <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={skin.back} />
            <stop offset="100%" stopColor={skin.backDeep} />
          </linearGradient>
        </defs>
        <path d={BACK_PANEL_PATH} fill={`url(#${gradientId})`} />
      </svg>

      {/* Tab label */}
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 flex items-center truncate px-3 font-mono font-bold text-[11px] tracking-[0.02em]"
        style={{
          color: skin.label,
          height: height * 0.132,
          maxWidth: size * 0.36,
        }}
      >
        {label}
      </span>

      {/* Inner well shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 rounded-b-[14px]"
        style={{
          boxShadow: 'inset 0 14px 16px -14px rgba(0,0,0,0.45)',
          top: height * 0.132,
        }}
      />

      {/* Fanned inner preview cards */}
      <div
        aria-hidden={!open}
        className="pointer-events-none absolute inset-x-0 flex justify-center"
        style={{ bottom: height * CARD_BOTTOM_RATIO, zIndex: 10 }}
      >
        {items.map((item, index) => {
          const offset = index - center;
          const isTopCard = item.id === topCardId;
          const delayMs = open
            ? index * STAGGER_STEP_MS
            : (itemCount - 1 - index) * CLOSE_STAGGER_STEP_MS;

          const transformValue = open
            ? `translate3d(${reducedMotion ? 0 : offset * spread}px, ${
                reducedMotion ? 0 : -height * FAN_LIFT_RATIO
              }px, 0) rotate(${reducedMotion ? 0 : offset * rotation}deg) scale(1)`
            : `translate3d(0px, 0px, 0) rotate(0deg) scale(${CLOSED_SCALE})`;

          return (
            <div
              key={item.id}
              className="absolute bottom-0 origin-bottom overflow-hidden rounded-[10px] bg-white shadow-[0_2px_6px_rgba(0,0,0,0.14),0_10px_20px_-8px_rgba(0,0,0,0.35)] ring-1 ring-black/10"
              style={{
                backgroundColor: item.color || '#ffffff',
                height: cardHeight,
                width: cardWidth,
                zIndex: index,
                opacity: open || isTopCard || reducedMotion ? 1 : 0,
                transform: transformValue,
                transition: reducedMotion
                  ? 'none'
                  : `transform 280ms ${SPRING_EASING} ${delayMs}ms, opacity 200ms ease ${delayMs}ms`,
              }}
            >
              {item.content}
            </div>
          );
        })}
      </div>

      {/* 3D Hinged Front Flap */}
      <div
        aria-expanded={open}
        className="absolute inset-x-0 bottom-0 flex flex-col justify-between rounded-t-[8px] rounded-b-[14px] p-3.5 text-left"
        style={{
          backgroundImage: `linear-gradient(to bottom, ${skin.flap}, ${skin.flapDeep})`,
          boxShadow: `inset 0 1px 0 ${skin.edge}, 0 -2px 6px -2px rgba(0,0,0,0.2), 0 10px 22px -12px rgba(0,0,0,0.45)`,
          height: flapHeight,
          transformOrigin: 'bottom',
          transformStyle: 'preserve-3d',
          transform: reducedMotion
            ? 'rotateX(0deg)'
            : `rotateX(${open ? FLAP_OPEN_ROTATE_X : 0}deg)`,
          transition: reducedMotion ? 'none' : `transform 280ms ${SPRING_EASING}`,
          zIndex: 20,
        }}
      >
        {footer}
      </div>
    </div>
  );
};

export default FolderReveal;
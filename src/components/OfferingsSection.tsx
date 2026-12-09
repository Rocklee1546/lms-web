import React, { useState } from 'react';
import { useAnimationFrame, useReducedMotion } from 'framer-motion';
import {
  Globe,
  Layers,
  Megaphone,
  Search,
  Share2,
  Sparkles,
} from 'lucide-react';
import { OFFERINGS } from '../data/academyData';
import { Reveal, SectionBadge, TiltCard } from './MotionPrimitives';

const OFFERING_ICONS = {
  seo: Search,
  'google-ads': Megaphone,
  'meta-ads': Share2,
  wordpress: Globe,
  combo: Layers,
} as const;

const ARC_CARD_STYLES: Record<
  string,
  { iconGradient: string; surfaceTint: string; glowShadow: string; borderColor: string }
> = {
  seo: {
    iconGradient: 'from-blue-600 to-cyan-400',
    surfaceTint: 'from-white via-white to-cyan-50/70',
    glowShadow: 'shadow-[0_12px_28px_rgba(6,182,212,0.22)]',
    borderColor: 'border-cyan-200/80 hover:border-cyan-400',
  },
  'google-ads': {
    iconGradient: 'from-violet-600 to-blue-500',
    surfaceTint: 'from-white via-white to-violet-50/70',
    glowShadow: 'shadow-[0_12px_28px_rgba(124,58,237,0.2)]',
    borderColor: 'border-violet-200/80 hover:border-violet-400',
  },
  'meta-ads': {
    iconGradient: 'from-cyan-500 to-teal-400',
    surfaceTint: 'from-white via-white to-teal-50/70',
    glowShadow: 'shadow-[0_12px_28px_rgba(20,184,166,0.22)]',
    borderColor: 'border-teal-200/80 hover:border-teal-400',
  },
  wordpress: {
    iconGradient: 'from-purple-600 to-pink-500',
    surfaceTint: 'from-white via-white to-pink-50/70',
    glowShadow: 'shadow-[0_12px_28px_rgba(219,39,119,0.2)]',
    borderColor: 'border-pink-200/80 hover:border-pink-400',
  },
  combo: {
    iconGradient: 'from-blue-700 to-indigo-600',
    surfaceTint: 'from-white via-white to-indigo-50/75',
    glowShadow: 'shadow-[0_12px_28px_rgba(79,70,229,0.22)]',
    borderColor: 'border-indigo-200/80 hover:border-indigo-400',
  },
};

const ARC_RADIUS = 620;
const ARC_MAX_ANGLE_DEG = 28;
const ORBIT_CYCLE_SECONDS = 26;

function getArcPoint(progress: number, timeSec: number, idx: number, reducedMotion: boolean) {
  const angleDeg = -ARC_MAX_ANGLE_DEG + progress * (ARC_MAX_ANGLE_DEG * 2);
  const angleRad = (angleDeg * Math.PI) / 180;

  const x = ARC_RADIUS * Math.sin(angleRad);
  const baseY = ARC_RADIUS * (1 - Math.cos(angleRad));
  // Subtle floating breath while staying tightly aligned to the circular track
  const floatY = reducedMotion ? 0 : Math.sin(timeSec * 1.9 + idx * 1.25) * 3.5;
  const rotTilt = angleDeg * 0.45 + (reducedMotion ? 0 : Math.cos(timeSec * 1.4 + idx) * 1.2);

  // Smooth edge fade for seamless looping across the arc endpoints
  let opacity = 1;
  if (progress < 0.08) {
    opacity = progress / 0.08;
  } else if (progress > 0.92) {
    opacity = (1 - progress) / 0.08;
  }

  return {
    x,
    y: baseY + floatY,
    rotate: rotTilt,
    opacity: Math.max(0, Math.min(1, opacity)),
  };
}

const CurvedFloatingArc: React.FC = () => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [elapsedSec, setElapsedSec] = useState(0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useAnimationFrame((_, deltaMs) => {
    if (prefersReducedMotion || hoveredId !== null) return;
    setElapsedSec((prev) => prev + deltaMs / 1000);
  });

  const baseShift = prefersReducedMotion ? 0 : (elapsedSec / ORBIT_CYCLE_SECONDS) % 1;
  // Light particle travels smoothly along the exact circular arc
  const particleProgress = prefersReducedMotion ? 0.5 : (elapsedSec / 6.5) % 1;
  const particlePt = getArcPoint(particleProgress, elapsedSec, 0, true);

  return (
    <Reveal>
      <div className="relative flex justify-center mb-6 sm:mb-8 pt-2 overflow-visible">
        {/* Responsive scaling container preserving exact arc geometry on desktop, tablet & mobile */}
        <div className="relative w-[680px] h-[176px] shrink-0 origin-top scale-[0.52] sm:scale-[0.82] md:scale-100 -mb-[84px] sm:-mb-[30px] md:mb-0">
          {/* Glowing Curved Trail + Travelling Light Particle */}
          <svg
            viewBox="0 0 680 180"
            fill="none"
            className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="arc-trail-grad" x1="40" y1="120" x2="640" y2="120" gradientUnits="userSpaceOnUse">
                <stop stopColor="#38BDF8" stopOpacity="0.1" />
                <stop offset="0.25" stopColor="#3B82F6" stopOpacity="0.55" />
                <stop offset="0.5" stopColor="#8B5CF6" stopOpacity="0.65" />
                <stop offset="0.75" stopColor="#EC4899" stopOpacity="0.55" />
                <stop offset="1" stopColor="#06B6D4" stopOpacity="0.1" />
              </linearGradient>
              <filter id="arc-particle-glow" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Curved arc path matching R = 620 centered at (340, 620 + 68) */}
            <path
              d="M 48 140 A 620 620 0 0 1 632 140"
              stroke="url(#arc-trail-grad)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M 48 140 A 620 620 0 0 1 632 140"
              stroke="#93C5FD"
              strokeOpacity="0.3"
              strokeWidth="8"
              strokeLinecap="round"
              style={{ filter: 'blur(6px)' }}
            />

            {/* Travelling glowing light particle */}
            {!prefersReducedMotion && (
              <g
                transform={`translate(${340 + particlePt.x}, ${68 + particlePt.y})`}
                opacity={particlePt.opacity}
              >
                <circle r="9" fill="#38BDF8" fillOpacity="0.35" filter="url(#arc-particle-glow)" />
                <circle r="4" fill="#FFFFFF" filter="url(#arc-particle-glow)" />
              </g>
            )}
          </svg>

          {/* 5 Continuously Moving Curved Floating Cards */}
          {OFFERINGS.map((item, idx) => {
            const Icon = OFFERING_ICONS[item.id];
            const cardStyle = ARC_CARD_STYLES[item.id];
            // Offset 0.1 so at t=0 all 5 cards sit symmetrically from 0.1 to 0.9
            const progress = (0.1 + idx * 0.2 + baseShift) % 1;
            const pt = getArcPoint(progress, elapsedSec, idx, prefersReducedMotion);
            const isHovered = hoveredId === item.id;

            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  transform: `translate3d(${pt.x}px, ${pt.y}px, 0) rotate(${isHovered ? 0 : pt.rotate}deg) scale(${isHovered ? 1.1 : 1})`,
                  opacity: pt.opacity,
                  zIndex: isHovered ? 30 : 10 + idx,
                }}
                className="absolute left-1/2 top-[22px] -ml-14 will-change-transform transition-[box-shadow,filter] duration-300"
              >
                <div
                  className={`w-28 h-24 rounded-2xl bg-gradient-to-br ${cardStyle.surfaceTint} border ${cardStyle.borderColor} ${cardStyle.glowShadow} ${
                    isHovered ? 'brightness-105 shadow-2xl' : ''
                  } flex flex-col items-center justify-center p-2.5 cursor-pointer transition-all duration-300`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl bg-gradient-to-br ${cardStyle.iconGradient} text-white flex items-center justify-center shadow-md mb-1.5 transition-transform duration-300 ${
                      isHovered ? 'scale-110' : ''
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold text-slate-800 text-center leading-tight">
                    {item.badge}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Reveal>
  );
};

export const OfferingsSection: React.FC = () => {
  return (
    <section
      id="offerings"
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      {/* Signature Curved Tick-Mark Dial Backdrop inspired by Reference Screenshot 11 */}
      <div className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 w-[960px] h-[480px] opacity-40">
        <svg viewBox="0 0 960 480" fill="none" className="w-full h-full">
          <path
            d="M 80 460 A 400 400 0 0 1 880 460"
            stroke="#BFDBFE"
            strokeWidth="1.5"
            strokeDasharray="4 10"
          />
          <path
            d="M 140 460 A 340 340 0 0 1 820 460"
            stroke="#93C5FD"
            strokeWidth="1"
            strokeDasharray="2 8"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Continuous Animated Curved Arc Cards above WHAT WE OFFER */}
        <CurvedFloatingArc />

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <Reveal>
            <SectionBadge className="mb-4">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              What We Offer
            </SectionBadge>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-950 tracking-tight leading-[1.12]">
              Building Skills for the{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500">
                Digital World.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
              THYNK Digital Academy focuses on five core digital marketing pillars—giving learners
              practical clarity across organic search, paid advertising, and web creation.
            </p>
          </Reveal>
        </div>

        {/* 5 Promotional Category Cards (No prices, no syllabus, no enrollment cards) */}
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {OFFERINGS.map((item, idx) => {
            const Icon = OFFERING_ICONS[item.id];
            const isCombo = item.id === 'combo';
            return (
              <Reveal
                key={item.id}
                delay={0.08 * idx}
                className={isCombo ? 'md:col-span-2 lg:col-span-1' : ''}
              >
                <TiltCard
                  intensity={9}
                  className={`group h-full rounded-3xl p-[1px] bg-gradient-to-br from-blue-200/80 via-sky-100 to-indigo-100 shadow-lg shadow-blue-950/5 ${item.glow} hover:shadow-2xl transition-all duration-300`}
                >
                  <div className="relative h-full rounded-[calc(1.5rem-1px)] bg-white p-7 sm:p-8 flex flex-col justify-between overflow-hidden">
                    {/* Subtle corner gradient glow */}
                    <div
                      className={`pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-gradient-to-br ${item.accent} opacity-10 group-hover:opacity-20 blur-2xl transition-opacity duration-500`}
                    />

                    <div>
                      <div className="flex items-center justify-between gap-3 mb-6">
                        <div
                          className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.accent} text-white flex items-center justify-center shadow-lg shadow-blue-600/20 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}
                        >
                          <Icon className="w-7 h-7" />
                        </div>
                        <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100 text-xs font-semibold">
                          {item.badge}
                        </span>
                      </div>

                      <h3 className="font-display font-extrabold text-xl text-slate-950 group-hover:text-blue-700 transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-cyan-600">
                        {item.tagline}
                      </p>
                      <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Decorative bottom bar */}
                    <div className="mt-7 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        Core Focus Area
                      </span>
                      <span
                        className={`h-1.5 w-12 rounded-full bg-gradient-to-r ${item.accent} group-hover:w-20 transition-all duration-300`}
                      />
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

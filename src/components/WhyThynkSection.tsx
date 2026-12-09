import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  BarChart2,
  BookOpen,
  Clock,
  Compass,
  Globe,
  GraduationCap,
  Laptop,
  Lightbulb,
  PlayCircle,
  Smartphone,
  Target,
  TrendingUp,
  Wallet,
  Wrench,
} from 'lucide-react';
import { WHY_THYNK_ITEMS } from '../data/academyData';
import { Reveal, SectionBadge, TiltCard } from './MotionPrimitives';

const WHY_ICONS = [Wrench, Wallet, PlayCircle, Clock, Award];

const BG_ICON_COMPONENTS = [
  BookOpen,
  Smartphone,
  Laptop,
  TrendingUp,
  GraduationCap,
  Lightbulb,
  PlayCircle,
  BarChart2,
  Globe,
  Target,
] as const;

interface ScatterIconItem {
  left: string;
  top: string;
  size: number;
  rotate: number;
  iconIdx: number;
}

function hash01(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/**
 * Stratified jittered scatter across 14 columns x 9 rows (126 icons)
 * ensuring complete, even coverage across the entire section without lines or clusters.
 */
const COLS = 14;
const ROWS = 9;
const SCATTERED_ICONS: readonly ScatterIconItem[] = Array.from({ length: COLS * ROWS }, (_, i) => {
  const col = i % COLS;
  const row = Math.floor(i / COLS);
  const jx = 0.15 + hash01(i * 3 + 1) * 0.7;
  const jy = 0.15 + hash01(i * 3 + 2) * 0.7;

  const leftPct = (1.5 + ((col + jx) / COLS) * 97).toFixed(2);
  const topPct = (2.0 + ((row + jy) / ROWS) * 96).toFixed(2);
  const size = 13 + Math.floor(hash01(i * 5 + 3) * 6); // 13px to 18px
  const rotate = Math.round(-28 + hash01(i * 7 + 4) * 56);
  const iconIdx = Math.floor(hash01(i * 11 + 5) * BG_ICON_COMPONENTS.length);

  return {
    left: `${leftPct}%`,
    top: `${topPct}%`,
    size,
    rotate,
    iconIdx,
  };
});

const ScatteredIconsLayer: React.FC = () => (
  <>
    {SCATTERED_ICONS.map((item, idx) => {
      const Icon = BG_ICON_COMPONENTS[item.iconIdx];
      return (
        <span
          key={idx}
          style={{
            left: item.left,
            top: item.top,
            transform: `translate(-50%, -50%) rotate(${item.rotate}deg)`,
          }}
          className="absolute text-white"
        >
          <Icon
            size={item.size}
            strokeWidth={1.35}
            aria-hidden="true"
          />
        </span>
      );
    })}
  </>
);

export const WhyThynkSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [spotlightVisible, setSpotlightVisible] = useState(false);

  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const hasEntered = useRef(false);

  useEffect(() => {
    let rafId = 0;

    const animate = () => {
      const el = spotlightRef.current;
      if (el && hasEntered.current) {
        currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.16;
        currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.16;
        const { x, y } = currentPos.current;
        const mask = `radial-gradient(190px circle at ${x.toFixed(1)}px ${y.toFixed(1)}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 45%, rgba(0,0,0,0) 100%)`;
        el.style.maskImage = mask;
        el.style.webkitMaskImage = mask;
      }
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (!hasEntered.current) {
      currentPos.current = { x, y };
      hasEntered.current = true;
    }
    targetPos.current = { x, y };
    if (!spotlightVisible) setSpotlightVisible(true);
  };

  const handlePointerLeave = () => {
    setSpotlightVisible(false);
    hasEntered.current = false;
  };

  return (
    <section
      id="why-thynk"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative py-24 lg:py-32 bg-gradient-to-br from-[#06102A] via-[#0B1E4F] to-[#11317A] text-white overflow-hidden"
    >
      {/* Background texture and glow */}
      <div className="pointer-events-none absolute inset-0 bg-dot-grid-dark opacity-35" />
      <div className="pointer-events-none absolute -top-32 right-0 w-[480px] h-[480px] rounded-full bg-cyan-500/15 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-32 left-0 w-[480px] h-[480px] rounded-full bg-blue-500/20 blur-[130px]" />

      {/* Decorative Scattered White Outline Icons Across Entire Section (Base 10% Opacity) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.10] select-none"
      >
        <ScatteredIconsLayer />
      </div>

      {/* Smooth Lerped Cursor Spotlight Layer (Reveals nearby icons up to 100% opacity) */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-[1] select-none transition-opacity duration-500 ease-out ${
          spotlightVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <ScatteredIconsLayer />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-end mb-14">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionBadge dark className="mb-4">
                <Compass className="w-3.5 h-3.5 text-cyan-300" />
                Why Choose THYNK Digital Academy
              </SectionBadge>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-[1.12] tracking-tight">
                Practical Clarity Over{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-cyan-300 to-blue-300">
                  Generic Theory.
                </span>
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.18}>
              <p className="text-base sm:text-lg text-blue-100/80 leading-relaxed">
                Every part of THYNK Digital Academy is engineered to deliver structured,
                approachable, and real-world digital marketing education online.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Staggered Cards + Feature 3D Visual Card */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_THYNK_ITEMS.map((item, idx) => {
            const Icon = WHY_ICONS[idx];
            return (
              <Reveal key={item.id} delay={0.08 * idx}>
                <TiltCard
                  intensity={8}
                  className="group h-full rounded-3xl glass-panel-dark p-7 hover:bg-white/[0.1] hover:border-sky-300/35 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/30 to-cyan-400/25 border border-sky-300/25 flex items-center justify-center text-cyan-300 mb-6 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-blue-500 group-hover:to-cyan-400 group-hover:text-white transition-all duration-300 shadow-lg shadow-blue-950/40">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-blue-100/75 leading-relaxed">
                    {item.description}
                  </p>
                </TiltCard>
              </Reveal>
            );
          })}

          {/* 6th Grid Slot: Bespoke 3D Abstract Visual Accent Card */}
          <Reveal delay={0.42}>
            <div className="relative h-full min-h-[250px] rounded-3xl overflow-hidden border border-sky-400/25 shadow-2xl group">
              <img
                src="/images/thynk-abstract-3d.jpg"
                alt="Abstract 3D upward digital growth trajectory"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06102A]/95 via-[#06102A]/45 to-transparent p-7 flex flex-col justify-end">
                <span className="text-xs font-bold uppercase tracking-widest text-cyan-300">
                  Built For Momentum
                </span>
                <p className="mt-1.5 font-display font-bold text-xl text-white leading-snug">
                  Designed to take you from curiosity to confident execution.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

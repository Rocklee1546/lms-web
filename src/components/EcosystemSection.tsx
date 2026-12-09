import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BarChart3,
  Globe,
  Layers,
  Megaphone,
  Search,
  Share2,
  Sparkles,
} from 'lucide-react';
import { ECOSYSTEM_TOOLS_ROW_1, ECOSYSTEM_TOOLS_ROW_2 } from '../data/academyData';
import { BrandLogo } from './BrandLogos';
import { Reveal, SectionBadge } from './MotionPrimitives';

// Exact activation sequence: Google Ads -> Meta Ads -> WordPress -> SEO Tools -> Google Analytics
const ORBITAL_NODES = [
  { label: 'Google Ads', icon: Megaphone, angle: -140, color: 'from-blue-600 to-indigo-600' },
  { label: 'Meta Ads', icon: Share2, angle: -40, color: 'from-sky-500 to-blue-700' },
  { label: 'WordPress', icon: Globe, angle: 145, color: 'from-indigo-600 to-blue-500' },
  { label: 'SEO Tools', icon: Search, angle: 35, color: 'from-cyan-500 to-blue-600' },
  { label: 'Google Analytics', icon: BarChart3, angle: 90, color: 'from-blue-500 to-cyan-500' },
] as const;

const STEP_INTERVAL_MS = 3000;
const PULSE_TRAVEL_MS = 850;

export const EcosystemSection: React.FC = () => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeNodeIdx, setActiveNodeIdx] = useState<number>(0);
  const [phase, setPhase] = useState<'traveling' | 'active'>(
    prefersReducedMotion ? 'active' : 'traveling'
  );

  const row1 = [...ECOSYSTEM_TOOLS_ROW_1, ...ECOSYSTEM_TOOLS_ROW_1];
  const row2 = [...ECOSYSTEM_TOOLS_ROW_2, ...ECOSYSTEM_TOOLS_ROW_2];

  // Sequential 3-second cycle: line illuminates & travels from center -> activates card -> next node
  useEffect(() => {
    if (prefersReducedMotion) return;

    let activateTimer: number | undefined;

    const triggerStep = () => {
      setPhase('traveling');
      activateTimer = window.setTimeout(() => {
        setPhase('active');
      }, PULSE_TRAVEL_MS);
    };

    triggerStep();

    const loop = window.setInterval(() => {
      setActiveNodeIdx((prev) => (prev + 1) % ORBITAL_NODES.length);
      triggerStep();
    }, STEP_INTERVAL_MS);

    return () => {
      window.clearInterval(loop);
      if (activateTimer !== undefined) window.clearTimeout(activateTimer);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="ecosystem"
      className="relative py-24 lg:py-32 bg-[#F8FBFF] overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-55" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <Reveal>
              <SectionBadge className="mb-4">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                Digital Marketing Ecosystem
              </SectionBadge>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] text-slate-950 tracking-tight leading-[1.14]">
                Explore the Tools Shaping the{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500">
                  Digital World.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
                Great digital marketers do not just memorise definitions—they know how to operate
                the platforms businesses rely on every day. Inside THYNK Digital Academy, learners
                explore industry-standard advertising, analytics, search, and web tools.
              </p>
            </Reveal>
            <Reveal delay={0.26}>
              <div className="mt-7 flex flex-wrap gap-2.5">
                {['Google Ads', 'Meta Business Suite', 'Google Analytics', 'WordPress', 'SEO Audits'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 rounded-full bg-white border border-blue-100 text-xs sm:text-sm font-semibold text-blue-900 shadow-sm"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </Reveal>
          </div>

          {/* Right Animated Orbital Constellation with Sequential Line Pulse & Card Activation */}
          <div className="lg:col-span-6">
            <Reveal delay={0.2}>
              <div className="relative mx-auto w-full max-w-[440px] aspect-square flex items-center justify-center">
                {/* Animated SVG Connecting Lines & Concentric Orbits */}
                <svg
                  viewBox="0 0 400 400"
                  fill="none"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="eco-line-grad" x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#2563EB" />
                      <stop offset="1" stopColor="#06B6D4" />
                    </linearGradient>
                    <filter id="eco-pulse-glow" x="-60%" y="-60%" width="220%" height="220%">
                      <feGaussianBlur stdDeviation="4" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  <circle
                    cx="200"
                    cy="200"
                    r="150"
                    stroke="#BFDBFE"
                    strokeWidth="1.5"
                    strokeDasharray="6 8"
                  />
                  <circle
                    cx="200"
                    cy="200"
                    r="102"
                    stroke="#93C5FD"
                    strokeWidth="1.2"
                    strokeDasharray="4 6"
                  />

                  {/* Base Connecting Lines + Sequential Glowing Beam & Traveling Data Pulse */}
                  {ORBITAL_NODES.map((node, i) => {
                    const rad = (node.angle * Math.PI) / 180;
                    const x2 = 200 + Math.cos(rad) * 145;
                    const y2 = 200 + Math.sin(rad) * 145;
                    const isCurrentLine = i === activeNodeIdx;

                    return (
                      <g key={node.label}>
                        {/* Subtle base dashed connection */}
                        <line
                          x1="200"
                          y1="200"
                          x2={x2}
                          y2={y2}
                          stroke="#93C5FD"
                          strokeWidth="1.75"
                          strokeDasharray="5 5"
                          strokeOpacity="0.6"
                        />

                        {/* Active illuminated beam from center towards target card */}
                        {isCurrentLine && (
                          <>
                            <motion.line
                              key={`beam-${activeNodeIdx}`}
                              x1="200"
                              y1="200"
                              x2={x2}
                              y2={y2}
                              stroke="#06B6D4"
                              strokeWidth="3.2"
                              strokeLinecap="round"
                              filter="url(#eco-pulse-glow)"
                              initial={{ pathLength: 0, opacity: 0.4 }}
                              animate={{ pathLength: 1, opacity: 1 }}
                              transition={{
                                duration: PULSE_TRAVEL_MS / 1000,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                            />

                            {/* Glowing data packet traveling from center to card */}
                            {!prefersReducedMotion && phase === 'traveling' && (
                              <motion.circle
                                key={`orb-${activeNodeIdx}`}
                                r="5.5"
                                fill="#38BDF8"
                                stroke="#FFFFFF"
                                strokeWidth="1.5"
                                filter="url(#eco-pulse-glow)"
                                initial={{ cx: 200, cy: 200, opacity: 1 }}
                                animate={{ cx: x2, cy: y2, opacity: [1, 1, 0.9] }}
                                transition={{
                                  duration: PULSE_TRAVEL_MS / 1000,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                              />
                            )}
                          </>
                        )}
                      </g>
                    );
                  })}
                </svg>

                {/* Central Hub (Preserved) */}
                <motion.div
                  animate={{ scale: [1, 1.04, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-10 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-[#0B193D] via-blue-800 to-cyan-600 text-white shadow-2xl shadow-blue-900/30 border-4 border-white flex flex-col items-center justify-center text-center p-3"
                >
                  <Layers className="w-6 h-6 text-cyan-300 mb-1" />
                  <span className="font-display font-extrabold text-xs tracking-wide uppercase">
                    THYNK
                  </span>
                  <span className="text-[10px] text-blue-100/85">Tool Stack</span>
                </motion.div>

                {/* Five Connected Platform Cards (Activate Sequentially After Line Pulse Reaches Them) */}
                {ORBITAL_NODES.map((node, idx) => {
                  const Icon = node.icon;
                  const rad = (node.angle * Math.PI) / 180;
                  const leftPct = 50 + Math.cos(rad) * 37;
                  const topPct = 50 + Math.sin(rad) * 37;
                  const isCardActive = idx === activeNodeIdx && phase === 'active';

                  return (
                    <motion.div
                      key={node.label}
                      style={{
                        left: `${leftPct}%`,
                        top: `${topPct}%`,
                      }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                    >
                      <motion.div
                        animate={{
                          y: [idx % 2 === 0 ? -4 : 4, idx % 2 === 0 ? 4 : -4, idx % 2 === 0 ? -4 : 4],
                          scale: isCardActive ? 1.06 : 1,
                        }}
                        transition={{
                          y: {
                            duration: 4 + idx * 0.5,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          },
                          scale: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                        }}
                        className={`cursor-default rounded-2xl px-3.5 py-2.5 border flex items-center gap-2.5 transition-all duration-500 ${
                          isCardActive
                            ? 'bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#0EA5E9] border-cyan-300/60 shadow-[0_14px_34px_rgba(37,99,235,0.42)]'
                            : 'bg-white border-blue-100 shadow-xl shadow-blue-950/10'
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center shadow-sm transition-all duration-500 ${
                            isCardActive
                              ? 'bg-white/20 text-white'
                              : `bg-gradient-to-br ${node.color} text-white`
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <span
                          className={`text-xs font-bold whitespace-nowrap transition-colors duration-500 ${
                            isCardActive ? 'text-white' : 'text-slate-900'
                          }`}
                        >
                          {node.label}
                        </span>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Dual Continuous Horizontal Marquee (Preserved Speed & Direction, Authentic Brand Logos Without Cards) */}
      <div className="mt-16 marquee-container relative overflow-hidden py-5">
        {/* Edge fade masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#F8FBFF] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#F8FBFF] to-transparent z-10" />

        {/* Row 1 */}
        <div className="marquee-track-left items-center gap-12 sm:gap-16 mb-7">
          {row1.map((tool, i) => (
            <div
              key={`${tool.name}-1-${i}`}
              className="shrink-0 inline-flex items-center gap-3 px-2 py-1 opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-300"
            >
              <BrandLogo name={tool.name} className="w-8 h-8 shrink-0" />
              <span className="font-display font-bold text-sm sm:text-base text-slate-800 whitespace-nowrap">
                {tool.name}
              </span>
            </div>
          ))}
        </div>

        {/* Row 2 */}
        <div className="marquee-track-right items-center gap-12 sm:gap-16">
          {row2.map((tool, i) => (
            <div
              key={`${tool.name}-2-${i}`}
              className="shrink-0 inline-flex items-center gap-3 px-2 py-1 opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-300"
            >
              <BrandLogo name={tool.name} className="w-8 h-8 shrink-0" />
              <span className="font-display font-bold text-sm sm:text-base text-slate-800 whitespace-nowrap">
                {tool.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

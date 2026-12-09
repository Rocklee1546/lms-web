import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  ChevronRight,
  LayoutGrid,
  Lock,
  MonitorPlay,
  Play,
  TrendingUp,
  Trophy,
} from 'lucide-react';

/**
 * Replaceable 3-stage transformation image assets (same person across all 3 stages).
 */
const TRANSFORMATION_STAGES = [
  {
    id: 'learn',
    label: 'Learn',
    sublabel: 'Anytime',
    icon: Play,
    iconBg: 'bg-[#2563EB]',
    imageSrc: '/images/journey-learn.jpg',
    imageAlt: 'Student wearing dark THYNK hoodie learning digital marketing on a laptop with SEO and Meta Ads books',
  },
  {
    id: 'grow',
    label: 'Gain Practical',
    sublabel: 'Exposure',
    icon: Briefcase,
    iconBg: 'bg-[#1D4ED8]',
    imageSrc: '/images/journey-grow.jpg',
    imageAlt: 'Same student working on a laptop in a modern office gaining practical exposure',
  },
  {
    id: 'achieve',
    label: 'Achieve',
    sublabel: 'More',
    icon: Trophy,
    iconBg: 'bg-[#F59E0B]',
    imageSrc: '/images/journey-achieve.jpg',
    imageAlt: 'Same person in formal navy business suit holding a laptop and smiling confidently',
  },
] as const;

const FEATURE_CARDS = [
  {
    id: 'practical-pathway',
    title: 'Practical Exposure Pathway',
    description: 'Get hands-on experience with real-world projects and industry-relevant tools.',
    icon: LayoutGrid,
    highlightStage: 1,
  },
  {
    id: 'video-lessons',
    title: 'Structured Video Lessons',
    description: 'Follow clear, step-by-step video modules organized for focused learning.',
    icon: MonitorPlay,
    highlightStage: 0,
  },
  {
    id: 'purchased-content',
    title: 'Access to Purchased Learning Content',
    description: 'Unlock premium courses and exclusive resources anytime, anywhere.',
    icon: Lock,
    highlightStage: 0,
  },
  {
    id: 'learning-progress',
    title: 'Individual Learning Progress',
    description: 'Track your progress and see your growth with detailed insights.',
    icon: TrendingUp,
    highlightStage: 2,
  },
] as const;

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const PlatformSection: React.FC = () => {
  const [activeCardIndex, setActiveCardIndex] = useState<number>(0);
  const highlightedStage = FEATURE_CARDS[activeCardIndex].highlightStage;

  return (
    <section
      id="our-platform"
      className="relative py-20 lg:py-28 bg-gradient-to-br from-[#F4F8FF] via-[#ECF3FF] to-[#DFECFF] overflow-hidden"
    >
      {/* Subtle architectural diagonal light-blue shapes matching reference */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 right-[-6%] w-[520px] h-[520px] rounded-full bg-blue-200/40 blur-[110px]" />
        <div className="absolute -bottom-24 left-[-6%] w-[460px] h-[460px] rounded-full bg-sky-100/70 blur-[90px]" />
        <svg
          viewBox="0 0 1440 760"
          fill="none"
          className="absolute inset-0 w-full h-full opacity-70"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M 1020 0 C 900 260, 740 520, 440 760 L 1440 760 L 1440 0 Z"
            fill="url(#platform-bg-swoosh)"
          />
          <defs>
            <linearGradient id="platform-bg-swoosh" x1="820" y1="0" x2="1440" y2="760" gradientUnits="userSpaceOnUse">
              <stop stopColor="#DBEAFE" stopOpacity="0.45" />
              <stop offset="1" stopColor="#EFF6FF" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Centered Heading Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: SMOOTH_EASE }}
          className="text-center max-w-3xl mx-auto"
        >
          {/* Small Badge */}
          <div className="mb-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-blue-200/90 shadow-sm text-[11px] sm:text-xs font-extrabold tracking-[0.08em] uppercase text-[#0B193D]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
              <TrendingUp className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>OUR LEARNING JOURNEY</span>
            </span>
          </div>

          {/* Main Heading */}
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.95rem] leading-[1.12] tracking-tight text-[#0B193D]">
            <span className="block">
              Everything You Need to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#0EA5E9]">
                Grow
              </span>
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] via-[#0EA5E9] to-[#38BDF8]">
              in Your Career
            </span>
          </h2>

          {/* Subtitle */}
          <p className="mt-3.5 text-sm sm:text-base lg:text-[1.05rem] text-slate-600 leading-relaxed">
            Learn, get hands-on experience, and achieve your career goals with THYNK Digital
            Academy.
          </p>
        </motion.div>

        {/* Two-Column Main Content: Left 3-Stage Panoramic Composition + Right 4 Stacked Cards */}
        <div className="mt-10 lg:mt-12 grid lg:grid-cols-12 gap-8 lg:gap-7 items-center">
          {/* LEFT COLUMN: Continuous 3-Stage Stepped Career Transformation Visual */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: SMOOTH_EASE }}
            className="lg:col-span-7 relative pt-6 sm:pt-8"
          >
            <div className="relative mx-auto w-full max-w-[740px]">
              {/* Three Stepped Overlapping Stage Panels forming ONE continuous composition */}
              <div className="relative grid grid-cols-3 items-end gap-1.5 sm:gap-2.5 h-[300px] sm:h-[395px] lg:h-[430px] pb-4">
                {/* STAGE 1 — LEARN */}
                <div
                  className={`relative h-[74%] flex flex-col justify-end transition-transform duration-500 ${
                    highlightedStage === 0 ? '-translate-y-1' : ''
                  }`}
                >
                  {/* Floating Pill: Learn Anytime */}
                  <motion.div
                    animate={{ y: [-3, 3, -3] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative z-30 mx-auto mb-2 sm:mb-3 w-fit rounded-xl sm:rounded-2xl bg-white/95 backdrop-blur-md px-2.5 py-1.5 sm:px-4 sm:py-2.5 shadow-[0_12px_28px_rgba(30,64,175,0.12)] border border-white flex items-center gap-2 sm:gap-2.5"
                  >
                    <span className="shrink-0 w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-[#2563EB] text-white flex items-center justify-center shadow-sm">
                      <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current" />
                    </span>
                    <div className="leading-tight text-left">
                      <div className="text-[10px] sm:text-xs font-bold text-[#0B193D]">Learn</div>
                      <div className="text-[10px] sm:text-xs font-bold text-[#0B193D]">Anytime</div>
                    </div>
                  </motion.div>

                  {/* Panel 1 Image */}
                  <div
                    className={`relative w-full h-[82%] rounded-t-2xl sm:rounded-t-3xl rounded-bl-2xl overflow-hidden shadow-xl transition-all duration-500 border ${
                      highlightedStage === 0
                        ? 'border-cyan-400/80 shadow-blue-600/25'
                        : 'border-white/70 shadow-blue-950/15'
                    }`}
                  >
                    <img
                      src={TRANSFORMATION_STAGES[0].imageSrc}
                      alt={TRANSFORMATION_STAGES[0].imageAlt}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081C54]/60 via-transparent to-transparent" />
                  </div>
                </div>

                {/* STAGE 2 — GAIN PRACTICAL EXPOSURE */}
                <div
                  className={`relative h-[88%] flex flex-col justify-end transition-transform duration-500 ${
                    highlightedStage === 1 ? '-translate-y-1' : ''
                  }`}
                >
                  {/* Floating Pill: Gain Practical Exposure */}
                  <motion.div
                    animate={{ y: [3, -3, 3] }}
                    transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative z-30 mx-auto mb-2 sm:mb-3 w-fit rounded-xl sm:rounded-2xl bg-white/95 backdrop-blur-md px-2.5 py-1.5 sm:px-4 sm:py-2.5 shadow-[0_12px_28px_rgba(30,64,175,0.12)] border border-white flex items-center gap-2 sm:gap-2.5"
                  >
                    <span className="shrink-0 w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-[#1D4ED8] text-white flex items-center justify-center shadow-sm">
                      <Briefcase className="w-3 h-3 sm:w-4 sm:h-4" />
                    </span>
                    <div className="leading-tight text-left">
                      <div className="text-[9.5px] sm:text-xs font-bold text-[#0B193D]">Gain</div>
                      <div className="text-[9.5px] sm:text-xs font-bold text-[#0B193D]">Practical</div>
                      <div className="text-[9.5px] sm:text-xs font-bold text-[#0B193D]">Exposure</div>
                    </div>
                  </motion.div>

                  {/* Panel 2 Image */}
                  <div
                    className={`relative w-full h-[82%] rounded-t-2xl sm:rounded-t-3xl overflow-hidden shadow-xl transition-all duration-500 border ${
                      highlightedStage === 1
                        ? 'border-cyan-400/80 shadow-blue-600/25'
                        : 'border-white/70 shadow-blue-950/15'
                    }`}
                  >
                    <img
                      src={TRANSFORMATION_STAGES[1].imageSrc}
                      alt={TRANSFORMATION_STAGES[1].imageAlt}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081C54]/55 via-transparent to-transparent" />
                  </div>
                </div>

                {/* STAGE 3 — ACHIEVE MORE */}
                <div
                  className={`relative h-full flex flex-col justify-end transition-transform duration-500 ${
                    highlightedStage === 2 ? '-translate-y-1' : ''
                  }`}
                >
                  {/* Floating Pill: Achieve More */}
                  <motion.div
                    animate={{ y: [-4, 3, -4] }}
                    transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative z-30 mx-auto mb-2 sm:mb-3 w-fit rounded-xl sm:rounded-2xl bg-white/95 backdrop-blur-md px-2.5 py-1.5 sm:px-4 sm:py-2.5 shadow-[0_12px_28px_rgba(30,64,175,0.12)] border border-white flex items-center gap-2 sm:gap-2.5"
                  >
                    <span className="shrink-0 w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-amber-50 text-amber-500 flex items-center justify-center shadow-sm border border-amber-200/60">
                      <Trophy className="w-3 h-3 sm:w-4 sm:h-4" />
                    </span>
                    <div className="leading-tight text-left">
                      <div className="text-[10px] sm:text-xs font-bold text-[#0B193D]">Achieve</div>
                      <div className="text-[10px] sm:text-xs font-bold text-[#0B193D]">More</div>
                    </div>
                  </motion.div>

                  {/* Panel 3 Image */}
                  <div
                    className={`relative w-full h-[84%] rounded-t-2xl sm:rounded-t-3xl rounded-br-2xl overflow-hidden shadow-2xl transition-all duration-500 border ${
                      highlightedStage === 2
                        ? 'border-cyan-400/80 shadow-blue-600/25'
                        : 'border-white/75 shadow-blue-950/20'
                    }`}
                  >
                    <img
                      src={TRANSFORMATION_STAGES[2].imageSrc}
                      alt={TRANSFORMATION_STAGES[2].imageAlt}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081C54]/50 via-transparent to-transparent" />
                  </div>
                </div>

                {/* Glowing Blue Upward-Curving Growth Arrow Connecting All Three Stages */}
                <svg
                  viewBox="0 0 740 360"
                  fill="none"
                  className="pointer-events-none absolute inset-x-0 bottom-2 w-full h-[85%] z-20"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="journey-curve-arrow" x1="20" y1="330" x2="680" y2="95" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#38BDF8" stopOpacity="0.85" />
                      <stop offset="0.55" stopColor="#2563EB" />
                      <stop offset="1" stopColor="#7DD3FC" />
                    </linearGradient>
                    <filter id="arrow-neon-glow" x="-15%" y="-15%" width="130%" height="130%">
                      <feGaussianBlur stdDeviation="5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Soft aura line */}
                  <path
                    d="M 18 326 C 240 315, 455 245, 678 96"
                    stroke="#38BDF8"
                    strokeOpacity="0.45"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />

                  {/* Main animated glowing growth curve */}
                  <motion.path
                    d="M 18 326 C 240 315, 455 245, 678 96"
                    stroke="url(#journey-curve-arrow)"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                    filter="url(#arrow-neon-glow)"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 1.15, delay: 0.25, ease: SMOOTH_EASE }}
                  />

                  {/* Crisp Glowing Arrowhead */}
                  <motion.path
                    d="M 642 96 L 683 92 L 672 132"
                    stroke="#BAE6FD"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    filter="url(#arrow-neon-glow)"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45, delay: 1.15 }}
                  />
                </svg>
              </div>

              {/* Soft icy-blue bottom gradient mist blending panels seamlessly into background */}
              <div className="pointer-events-none absolute -bottom-2 inset-x-0 h-14 sm:h-16 bg-gradient-to-t from-[#EBF3FF] via-[#EBF3FF]/80 to-transparent z-30" />
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Four Vertically Stacked Interactive Feature Cards */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: SMOOTH_EASE }}
            className="lg:col-span-5 flex flex-col gap-3.5"
          >
            {FEATURE_CARDS.map((card, idx) => {
              const Icon = card.icon;
              const isActive = idx === activeCardIndex;

              return (
                <motion.button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveCardIndex(idx)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  aria-pressed={isActive}
                  className={`group w-full text-left rounded-2xl px-5 py-4 sm:px-6 sm:py-5 transition-all duration-300 cursor-pointer flex items-center justify-between gap-4 border ${
                    isActive
                      ? 'bg-gradient-to-r from-[#0284C7] via-[#1D4ED8] to-[#0EA5E9] text-white border-sky-300/40 shadow-[0_18px_38px_rgba(37,99,235,0.3)]'
                      : 'bg-white/95 text-[#0B193D] border-blue-100/90 shadow-[0_8px_24px_rgba(15,23,42,0.05)] hover:border-blue-300 hover:shadow-[0_12px_28px_rgba(37,99,235,0.12)]'
                  }`}
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <div
                      className={`shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-[#EFF6FF] text-[#2563EB] group-hover:bg-blue-100'
                      }`}
                    >
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>

                    <div>
                      <h3
                        className={`font-display font-bold text-sm sm:text-base leading-snug transition-colors duration-300 ${
                          isActive ? 'text-white' : 'text-[#0B193D]'
                        }`}
                      >
                        {card.title}
                      </h3>
                      <p
                        className={`mt-1 text-xs sm:text-[13px] leading-relaxed transition-colors duration-300 ${
                          isActive ? 'text-blue-50/95' : 'text-slate-600'
                        }`}
                      >
                        {card.description}
                      </p>
                    </div>
                  </div>

                  {/* Circular Arrow Indicator on the Right Side */}
                  <span
                    className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 border ${
                      isActive
                        ? 'bg-white/15 border-white/60 text-white'
                        : 'bg-white border-blue-200 text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white group-hover:border-[#2563EB]'
                    }`}
                  >
                    <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

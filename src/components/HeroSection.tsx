import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  BadgeCheck,
  GraduationCap,
  PlayCircle,
  Search,
  TrendingUp,
} from 'lucide-react';
import { LMS_URL } from '../data/academyData';

/**
 * Replaceable LMS screen preview asset displayed inside the hero laptop.
 */
const HERO_LAPTOP_SCREEN_SRC = '/images/lms-home.jpg';

const HERO_FEATURE_HIGHLIGHTS = [
  { icon: PlayCircle, label: 'Video Lessons' },
  { icon: TrendingUp, label: 'Expert-Led Learning' },
  { icon: BadgeCheck, label: 'Flexible Access' },
] as const;

const LIGHT_PARTICLES = [
  { left: '54%', top: '18%', size: 8, delay: 0, duration: 5.5 },
  { left: '88%', top: '24%', size: 10, delay: 1.1, duration: 6.2 },
  { left: '48%', top: '62%', size: 6, delay: 0.7, duration: 4.8 },
  { left: '92%', top: '55%', size: 7, delay: 1.8, duration: 5.8 },
  { left: '72%', top: '12%', size: 6, delay: 2.2, duration: 6.5 },
  { left: '61%', top: '78%', size: 5, delay: 0.4, duration: 5.2 },
] as const;

export const HeroSection: React.FC = () => {
  // Subtle mouse-following parallax coordinates
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 80, damping: 24 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 24 });

  const laptopRotateY = useTransform(springX, [-0.5, 0.5], [-4, 4]);
  const laptopRotateX = useTransform(springY, [-0.5, 0.5], [3, -3]);

  const cardSeoX = useTransform(springX, [-0.5, 0.5], [-14, 14]);
  const cardSeoY = useTransform(springY, [-0.5, 0.5], [-10, 10]);

  const cardMetaX = useTransform(springX, [-0.5, 0.5], [-10, 10]);
  const cardMetaY = useTransform(springY, [-0.5, 0.5], [12, -12]);

  const cardAdsX = useTransform(springX, [-0.5, 0.5], [16, -16]);
  const cardAdsY = useTransform(springY, [-0.5, 0.5], [-12, 12]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center overflow-hidden bg-[linear-gradient(115deg,#02081A_0%,#071645_44%,#0E3AA2_78%,#1A69F2_100%)] pt-28 pb-28 lg:pt-32 lg:pb-32"
    >
      {/* Background atmospheric lighting & floating light particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Vibrant electric blue glow behind right-side 3D stage */}
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.78, 0.55] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[12%] right-[6%] w-[560px] h-[560px] rounded-full bg-sky-400/30 blur-[130px]"
        />
        <div className="absolute -top-28 -left-24 w-[440px] h-[440px] rounded-full bg-blue-900/40 blur-[120px]" />

        {/* Subtle glowing curved orbital sweep */}
        <svg
          viewBox="0 0 1440 820"
          fill="none"
          className="absolute inset-0 w-full h-full opacity-35"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M 650 620 C 780 420, 1140 280, 1460 110"
            stroke="url(#hero-arc-glow)"
            strokeWidth="2"
          />
          <defs>
            <linearGradient id="hero-arc-glow" x1="650" y1="620" x2="1460" y2="110" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38BDF8" stopOpacity="0" />
              <stop offset="0.5" stopColor="#7DD3FC" stopOpacity="0.8" />
              <stop offset="1" stopColor="#38BDF8" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>

        {/* Slowly drifting light particles */}
        {LIGHT_PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            animate={{
              y: [-10, 12, -10],
              opacity: [0.35, 0.85, 0.35],
              scale: [1, 1.25, 1],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full bg-sky-200/80 shadow-[0_0_12px_rgba(125,211,252,0.85)]"
          />
        ))}
      </div>

      {/* Main Two-Column Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-6 items-center">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-6 text-left">
            {/* Small Outlined Pill */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-sky-300/35 bg-blue-950/35 backdrop-blur-md text-xs sm:text-sm font-medium text-blue-100 shadow-sm">
                <GraduationCap className="w-4 h-4 text-sky-300" />
                <span>Learn · Practise · Grow</span>
              </span>
            </motion.div>

            {/* Main Headline */}
            <h1 className="font-display font-extrabold tracking-tight text-4xl sm:text-5xl xl:text-[3.75rem] leading-[1.09]">
              <span className="block overflow-hidden">
                <motion.span
                  className="block text-white"
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  Shape Your Skills.
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block text-transparent bg-clip-text bg-gradient-to-r from-[#22D3EE] via-[#38BDF8] to-[#60A5FA] animate-gradient-text"
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  Grow Your Career.
                </motion.span>
              </span>
            </h1>

            {/* Supporting Text */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-base sm:text-lg text-blue-100/85 leading-relaxed max-w-lg"
            >
              Unlock the power of digital marketing with THYNK Digital Academy. Learn, grow and
              stay ahead.
            </motion.p>

            {/* Two CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#our-platform"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#0EA5E9] to-[#2563EB] text-white font-semibold text-sm sm:text-base shadow-[0_10px_30px_rgba(14,165,233,0.45)] hover:shadow-[0_14px_36px_rgba(34,211,238,0.6)] hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>Explore Our Platform</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={LMS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-transparent border border-white/45 text-white font-semibold text-sm sm:text-base hover:bg-white/10 hover:border-white/80 hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>View Site</span>
                <ArrowUpRight className="w-4 h-4 text-sky-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>

            {/* Bottom Feature Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap items-center gap-y-4"
            >
              {HERO_FEATURE_HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className={`flex items-center gap-2.5 ${
                      idx > 0 ? 'sm:pl-5 sm:ml-5 sm:border-l sm:border-blue-300/20' : ''
                    } pr-4 sm:pr-0`}
                  >
                    <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-sky-300/30 flex items-center justify-center text-sky-300">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-blue-100/90 whitespace-nowrap">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* RIGHT COLUMN: 3D Laptop Stage on Glowing Circular Blue Platform */}
          <div className="lg:col-span-6 relative flex items-center justify-center pt-6 pb-8 lg:py-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              style={{ perspective: 1300 }}
              className="relative w-full max-w-[600px] mx-auto"
            >
              {/* Glowing Circular Blue Platform / Pedestal */}
              <div className="relative mx-auto pt-14 pb-10 px-2 sm:px-6">
                {/* 3D Pedestal Disc positioned under laptop */}
                <div className="relative mx-auto w-[94%] max-w-[540px]">
                  {/* Ambient cyan glow beneath pedestal */}
                  <motion.div
                    animate={{ opacity: [0.55, 0.85, 0.55], scale: [0.98, 1.03, 0.98] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 w-[90%] h-20 rounded-full bg-cyan-400/35 blur-2xl"
                  />

                  {/* Glowing orbital ring around pedestal */}
                  <div className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 w-[108%] h-28 rounded-[100%] border border-sky-300/35" />

                  {/* Top glowing disc + lower 3D cylinder lip */}
                  <div className="relative">
                    {/* Laptop & 3D Growth Chart Stage */}
                    <motion.div
                      style={{
                        rotateX: laptopRotateX,
                        rotateY: laptopRotateY,
                        transformStyle: 'preserve-3d',
                      }}
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.35 }}
                      className="relative z-20 mx-auto w-[84%] sm:w-[80%] -mb-10 sm:-mb-12"
                    >
                      {/* Laptop Lid */}
                      <div className="relative rounded-t-2xl bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 p-2 sm:p-3 border border-slate-500/40 shadow-[0_24px_60px_rgba(2,8,26,0.75)]">
                        {/* Camera Dot */}
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-600 mx-auto mb-1.5" />

                        {/* Real LMS Website Asset */}
                        <div className="relative overflow-hidden rounded-lg bg-white aspect-[16/10] border border-slate-700/60">
                          <img
                            src={HERO_LAPTOP_SCREEN_SRC}
                            alt="THYNK Digital Academy LMS Website Preview"
                            className="w-full h-full object-cover object-top"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/15" />
                        </div>
                      </div>

                      {/* Sleek Aluminum Laptop Base Deck */}
                      <div className="relative mx-auto w-[108%] -ml-[4%] h-3.5 sm:h-4 rounded-b-xl bg-gradient-to-b from-slate-300 via-slate-400 to-slate-500 shadow-lg flex items-center justify-center">
                        <div className="w-16 h-1 rounded-full bg-slate-600/70" />
                      </div>
                      <div className="mx-auto w-[92%] h-3 bg-blue-950/75 blur-md rounded-full" />
                    </motion.div>

                    {/* Pedestal 3D Cylinder Surface */}
                    <div className="relative z-10 mx-auto w-full h-24 sm:h-28">
                      {/* Upper Disc Surface */}
                      <div className="absolute inset-x-0 top-0 h-16 sm:h-20 rounded-[100%] bg-gradient-to-b from-[#1E4FD0] via-[#12379E] to-[#0B246D] border-2 border-cyan-300/80 shadow-[0_0_32px_rgba(56,189,248,0.65),inset_0_4px_18px_rgba(125,211,252,0.45)]" />
                      {/* Cylinder Side Depth */}
                      <div className="absolute inset-x-[2%] top-8 sm:top-10 h-12 sm:h-14 rounded-b-[100%] bg-gradient-to-b from-[#0E318F] via-[#081F5C] to-[#051238] border-b border-blue-400/35 shadow-2xl -z-10" />
                    </div>
                  </div>
                </div>

                {/* Floating 3D Graduation Cap (above laptop) */}
                <motion.div
                  animate={{ y: [-6, 6, -6], rotate: [-2, 3, -2] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-0 right-[18%] sm:right-[20%] z-30 pointer-events-none drop-shadow-[0_18px_28px_rgba(3,10,36,0.65)]"
                >
                  <svg viewBox="0 0 120 90" fill="none" className="w-24 sm:w-28 h-auto" aria-hidden="true">
                    <defs>
                      <linearGradient id="cap-top" x1="12" y1="20" x2="108" y2="48" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#2563EB" />
                        <stop offset="1" stopColor="#0F2C7A" />
                      </linearGradient>
                      <linearGradient id="cap-base" x1="34" y1="38" x2="86" y2="70" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#1D4ED8" />
                        <stop offset="1" stopColor="#081A4B" />
                      </linearGradient>
                    </defs>
                    {/* Cap cylinder */}
                    <path d="M35 38V58C35 65 46 70 60 70C74 70 85 65 85 58V38H35Z" fill="url(#cap-base)" />
                    {/* Cap diamond board */}
                    <path d="M60 10L108 29L60 48L12 29L60 10Z" fill="url(#cap-top)" stroke="#60A5FA" strokeWidth="1.5" />
                    {/* Tassel cord & golden tassel */}
                    <path d="M60 29L89 41V64" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" />
                    <circle cx="60" cy="29" r="3" fill="#93C5FD" />
                    <path d="M85 64H93L95 79H83L85 64Z" fill="#F59E0B" />
                  </svg>
                </motion.div>

                {/* Floating 3D Tile 1: SEO (upper-left) */}
                <motion.div
                  style={{ x: cardSeoX, y: cardSeoY }}
                  className="absolute top-12 sm:top-14 left-1 sm:left-4 z-30"
                >
                  <motion.div
                    animate={{ y: [-5, 7, -5] }}
                    transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
                    whileHover={{ scale: 1.07 }}
                    className="w-20 h-20 sm:w-24 sm:h-24 -rotate-12 rounded-2xl bg-gradient-to-br from-white via-blue-50 to-sky-100 border border-white shadow-[0_18px_36px_rgba(3,12,42,0.45)] flex flex-col items-center justify-center gap-1.5 p-2"
                  >
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white shadow-md">
                      <Search className="w-5 h-5" />
                    </div>
                    <span className="font-display font-extrabold text-xs sm:text-sm text-[#0B193D]">
                      SEO
                    </span>
                  </motion.div>
                </motion.div>

                {/* Floating 3D Tile 2: Meta Ads (lower-left) */}
                <motion.div
                  style={{ x: cardMetaX, y: cardMetaY }}
                  className="absolute bottom-24 sm:bottom-28 left-2 sm:left-6 z-30"
                >
                  <motion.div
                    animate={{ y: [6, -6, 6] }}
                    transition={{ duration: 5.1, repeat: Infinity, ease: 'easeInOut' }}
                    whileHover={{ scale: 1.07 }}
                    className="w-20 h-20 sm:w-24 sm:h-24 -rotate-6 rounded-2xl bg-gradient-to-br from-white via-blue-50 to-sky-100 border border-white shadow-[0_18px_36px_rgba(3,12,42,0.45)] flex flex-col items-center justify-center gap-1.5 p-2"
                  >
                    <svg viewBox="0 0 48 32" fill="none" className="w-9 h-6 sm:w-10 sm:h-7" aria-hidden="true">
                      <path
                        d="M14.5 24C9.5 24 6 20.2 6 15.5C6 10.8 9.6 7 14.3 7C18.6 7 21.8 10.7 24 14.3C26.2 10.7 29.4 7 33.7 7C38.4 7 42 10.8 42 15.5C42 20.2 38.5 24 33.5 24C29.4 24 26.6 20.9 24 16.9C21.4 20.9 18.6 24 14.5 24Z"
                        stroke="#1D63ED"
                        strokeWidth="4.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="font-display font-bold text-[11px] sm:text-xs text-[#0B193D]">
                      Meta Ads
                    </span>
                  </motion.div>
                </motion.div>

                {/* Floating 3D Tile 3: Google Ads (upper-right) */}
                <motion.div
                  style={{ x: cardAdsX, y: cardAdsY }}
                  className="absolute top-14 sm:top-16 right-0 sm:right-2 z-30"
                >
                  <motion.div
                    animate={{ y: [-6, 6, -6] }}
                    transition={{ duration: 4.9, repeat: Infinity, ease: 'easeInOut' }}
                    whileHover={{ scale: 1.07 }}
                    className="w-20 h-20 sm:w-24 sm:h-24 rotate-12 rounded-2xl bg-gradient-to-br from-white via-blue-50 to-sky-100 border border-white shadow-[0_18px_36px_rgba(3,12,42,0.45)] flex flex-col items-center justify-center gap-1.5 p-2"
                  >
                    <svg viewBox="0 0 40 36" fill="none" className="w-8 h-8 sm:w-9 sm:h-9" aria-hidden="true">
                      <path d="M19 6L7 28" stroke="#FBBC05" strokeWidth="7.5" strokeLinecap="round" />
                      <path d="M21 6L33 28" stroke="#4285F4" strokeWidth="7.5" strokeLinecap="round" />
                      <circle cx="8.5" cy="27.5" r="4.5" fill="#34A853" />
                    </svg>
                    <span className="font-display font-bold text-[10px] sm:text-[11px] text-[#0B193D]">
                      Google Ads
                    </span>
                  </motion.div>
                </motion.div>

                {/* Blue Upward Growth Chart with Arrow (bottom-right) */}
                <motion.div
                  animate={{ y: [3, -4, 3] }}
                  transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute bottom-8 sm:bottom-10 right-1 sm:right-3 z-30 pointer-events-none"
                >
                  <svg viewBox="0 0 130 110" fill="none" className="w-24 sm:w-28 h-auto drop-shadow-[0_12px_20px_rgba(3,12,42,0.5)]" aria-hidden="true">
                    <defs>
                      <linearGradient id="bar-grad" x1="0" y1="0" x2="0" y2="100" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#38BDF8" />
                        <stop offset="1" stopColor="#1D4ED8" />
                      </linearGradient>
                      <linearGradient id="arrow-grad" x1="14" y1="76" x2="114" y2="14" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#22D3EE" />
                        <stop offset="1" stopColor="#7DD3FC" />
                      </linearGradient>
                    </defs>
                    <rect x="16" y="72" width="16" height="28" rx="4" fill="url(#bar-grad)" opacity="0.88" />
                    <rect x="40" y="58" width="16" height="42" rx="4" fill="url(#bar-grad)" opacity="0.92" />
                    <rect x="64" y="42" width="16" height="58" rx="4" fill="url(#bar-grad)" opacity="0.96" />
                    <rect x="88" y="26" width="16" height="74" rx="4" fill="url(#bar-grad)" />
                    <path
                      d="M14 70C46 66 78 46 108 16M108 16H88M108 16V36"
                      stroke="url(#arrow-grad)"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Animated Smooth Blue Gradient Waves Along Bottom */}
      <div className="pointer-events-none absolute bottom-0 inset-x-0 overflow-hidden leading-none">
        <motion.svg
          viewBox="0 0 1440 120"
          fill="none"
          preserveAspectRatio="none"
          animate={{ x: [0, -24, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[104%] -ml-[2%] h-20 sm:h-28"
          aria-hidden="true"
        >
          <path
            d="M0,45 C320,105 620,-10 980,55 C1210,95 1350,55 1440,38 L1440,120 L0,120 Z"
            fill="url(#wave-blue-back)"
          />
          <path
            d="M0,74 C360,20 740,118 1120,64 C1280,42 1380,68 1440,78 L1440,120 L0,120 Z"
            fill="url(#wave-blue-front)"
          />
          <defs>
            <linearGradient id="wave-blue-back" x1="0" y1="0" x2="1440" y2="120" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0F338B" stopOpacity="0.65" />
              <stop offset="0.5" stopColor="#2563EB" stopOpacity="0.45" />
              <stop offset="1" stopColor="#38BDF8" stopOpacity="0.55" />
            </linearGradient>
            <linearGradient id="wave-blue-front" x1="0" y1="40" x2="1440" y2="120" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0B246C" stopOpacity="0.7" />
              <stop offset="0.5" stopColor="#1D4ED8" stopOpacity="0.5" />
              <stop offset="1" stopColor="#F8FBFF" stopOpacity="0.95" />
            </linearGradient>
          </defs>
        </motion.svg>
        <div className="h-3 bg-gradient-to-b from-transparent to-[#F8FBFF]" />
      </div>
    </section>
  );
};

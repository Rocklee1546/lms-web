import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, GraduationCap, Target, Users } from 'lucide-react';

const ABOUT_CARDS = [
  {
    id: 'curriculum',
    title: 'Structured Curriculum Flow',
    description: 'Clear video modules organised so foundational skills build naturally.',
    icon: GraduationCap,
  },
  {
    id: 'platform',
    title: 'Practical Platform Mindset',
    description: 'Learn using the actual tools shaping modern digital marketing.',
    icon: Target,
  },
] as const;

/**
 * Replaceable image asset paths for the 2-slide About Us carousel.
 * Each slide stays synchronised with its corresponding feature card (`featureIndex`).
 * Swap `imageSrc` values with your final PNG/JPG/WebP files anytime.
 */
const ABOUT_SLIDES = [
  {
    id: 'slide-1',
    featureIndex: 0 as const,
    imageSrc: '/images/about-curriculum-1.svg',
    imageAlt: 'Structured Curriculum Flow — textbooks, graduation cap, video player with checklist, and growth chart',
  },
  {
    id: 'slide-2',
    featureIndex: 1 as const,
    imageSrc: '/images/about-platform-1.svg',
    imageAlt: 'Practical Platform Mindset — rising digital marketing growth chart, target bullseye, and platform tools',
  },
] as const;

const AUTO_ADVANCE_MS = 4000;
const MANUAL_RESUME_DELAY_MS = 6500;
const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const AboutSection: React.FC = () => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isHovered, setIsHovered] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const resumeTimerRef = useRef<number | null>(null);

  const activeSlide = ABOUT_SLIDES[activeSlideIndex];
  const activeCardIndex = activeSlide.featureIndex;

  const pauseTemporarily = useCallback(() => {
    setIsManuallyPaused(true);
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      setIsManuallyPaused(false);
    }, MANUAL_RESUME_DELAY_MS);
  }, []);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  // Automatic 4-second carousel switching when not hovered or manually paused
  useEffect(() => {
    if (isHovered || isManuallyPaused) return;

    const interval = window.setInterval(() => {
      setDirection(1);
      setActiveSlideIndex((prev) => (prev + 1) % ABOUT_SLIDES.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(interval);
  }, [isHovered, isManuallyPaused]);

  const handleCardSelect = (cardIndex: number) => {
    const targetSlide = ABOUT_SLIDES.findIndex((slide) => slide.featureIndex === cardIndex);
    if (targetSlide === -1) return;

    if (activeCardIndex === cardIndex) {
      pauseTemporarily();
      return;
    }

    setDirection(targetSlide > activeSlideIndex ? 1 : -1);
    setActiveSlideIndex(targetSlide);
    pauseTemporarily();
  };

  const handleSlideSelect = (slideIndex: number) => {
    if (slideIndex === activeSlideIndex) {
      pauseTemporarily();
      return;
    }
    setDirection(slideIndex > activeSlideIndex ? 1 : -1);
    setActiveSlideIndex(slideIndex);
    pauseTemporarily();
  };

  return (
    <section
      id="about-us"
      className="relative py-20 lg:py-28 bg-gradient-to-br from-[#F4F8FF] via-[#FAFCFF] to-[#E6F0FF] overflow-hidden"
    >
      {/* Subtle architectural diagonal light-blue swoosh framing the left illustration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 left-[-6%] w-[560px] h-[560px] rounded-full bg-blue-200/35 blur-[110px]" />
        <div className="absolute -bottom-24 right-[-5%] w-[420px] h-[420px] rounded-full bg-sky-100/60 blur-[90px]" />
        <svg
          viewBox="0 0 1440 720"
          fill="none"
          className="absolute inset-0 w-full h-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M 280 0 C 420 260, 620 510, 1020 720 L 0 720 L 0 0 Z"
            fill="url(#about-diagonal-wave)"
          />
          <path
            d="M 220 0 C 370 280, 580 525, 960 720"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeOpacity="0.85"
          />
          <defs>
            <linearGradient id="about-diagonal-wave" x1="560" y1="60" x2="0" y2="720" gradientUnits="userSpaceOnUse">
              <stop stopColor="#DBEAFE" stopOpacity="0.45" />
              <stop offset="1" stopColor="#EFF6FF" stopOpacity="0.15" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* LEFT COLUMN (Desktop): Replaceable Educational Illustration Area + 4-Dot Carousel */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: SMOOTH_EASE }}
            className="lg:col-span-6 order-2 lg:order-1 relative"
          >
            {/* Open Floating Image Container */}
            <div className="relative w-full aspect-[4/3] flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeSlide.id}
                  custom={direction}
                  initial={{ opacity: 0, x: direction > 0 ? 32 : -32 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction > 0 ? -32 : 32 }}
                  transition={{ duration: 0.42, ease: SMOOTH_EASE }}
                  className="w-full h-full flex items-center justify-center"
                >
                  <img
                    src={activeSlide.imageSrc}
                    alt={activeSlide.imageAlt}
                    className="w-full h-full object-contain select-none"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Carousel Controls: Two Pagination Dots */}
            <div className="mt-4 flex items-center justify-center px-2 sm:px-6">
              <div
                className="flex items-center gap-2.5"
                role="tablist"
                aria-label="About Us feature slides"
              >
                {ABOUT_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeSlideIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Slide ${idx + 1}: ${ABOUT_CARDS[slide.featureIndex].title}`}
                      onClick={() => handleSlideSelect(idx)}
                      className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                        isActive
                          ? 'w-2.5 bg-[#2563EB] scale-110 shadow-sm shadow-blue-500/40'
                          : 'w-2.5 bg-[#CBD5E1] hover:bg-blue-300'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN (Desktop): ABOUT US Label, Heading, Description, Two Feature Cards */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: SMOOTH_EASE }}
            className="lg:col-span-6 order-1 lg:order-2 text-left"
          >
            {/* Rounded Pill-Shaped ABOUT US Label */}
            <div className="mb-5">
              <span className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] shadow-sm text-xs font-extrabold tracking-[0.08em] uppercase text-[#1D4ED8]">
                <span className="w-5 h-5 rounded-full bg-[#DBEAFE] text-[#2563EB] flex items-center justify-center">
                  <Users className="w-3.5 h-3.5" />
                </span>
                <span>ABOUT US</span>
              </span>
            </div>

            {/* Main Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08, ease: SMOOTH_EASE }}
              className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.13] tracking-tight text-[#0B193D]"
            >
              <span className="block">Empowering Digital</span>
              <span className="block">Learning Through</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0EA5E9]">
                Practical Education.
              </span>
            </motion.h2>

            {/* Descriptive Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.16, ease: SMOOTH_EASE }}
              className="mt-5 text-base sm:text-[1.03rem] text-slate-600 leading-relaxed max-w-xl"
            >
              THYNK Digital Academy is a modern online learning platform built to help students
              and aspiring marketers build real digital marketing capabilities through structured,
              video-based education.
            </motion.p>

            {/* Two Interactive Feature Cards Side by Side */}
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {ABOUT_CARDS.map((card, idx) => {
                const Icon = card.icon;
                const isActive = idx === activeCardIndex;

                return (
                  <motion.button
                    key={card.id}
                    type="button"
                    onClick={() => handleCardSelect(idx)}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.15 + idx * 0.12,
                      ease: SMOOTH_EASE,
                    }}
                    whileHover={{ y: -3 }}
                    aria-pressed={isActive}
                    className={`group relative text-left rounded-2xl p-5 sm:p-6 transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[176px] ${
                      isActive
                        ? 'bg-gradient-to-br from-[#2563EB] via-[#1D4ED8] to-[#0EA5E9] text-white shadow-[0_18px_38px_rgba(37,99,235,0.32)] border border-blue-400/40'
                        : 'bg-white text-[#0B193D] border border-blue-100/90 shadow-[0_10px_26px_rgba(15,23,42,0.06)] hover:border-blue-300 hover:shadow-[0_14px_32px_rgba(37,99,235,0.12)]'
                    }`}
                  >
                    <div>
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 mb-4 ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-blue-50 text-[#2563EB] group-hover:bg-blue-100'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>

                      <h3
                        className={`font-display font-bold text-base leading-snug transition-colors duration-300 ${
                          isActive ? 'text-white' : 'text-[#0B193D]'
                        }`}
                      >
                        {card.title}
                      </h3>
                    </div>

                    <div className="mt-2.5 flex items-end justify-between gap-3">
                      <p
                        className={`text-xs sm:text-[13px] leading-relaxed transition-colors duration-300 ${
                          isActive ? 'text-blue-50/90' : 'text-slate-600'
                        }`}
                      >
                        {card.description}
                      </p>

                      {/* Circular Arrow Button */}
                      <span
                        className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isActive
                            ? 'bg-white text-[#1D4ED8] shadow-sm'
                            : 'bg-blue-50 text-[#2563EB] group-hover:bg-blue-600 group-hover:text-white'
                        }`}
                      >
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

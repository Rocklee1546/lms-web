import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, Sparkles } from 'lucide-react';
import { LMS_URL } from '../data/academyData';
import { DoodleSpark, Reveal, SectionBadge } from './MotionPrimitives';

interface CtaSectionProps {
  onOpenContact: () => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ onOpenContact }) => {
  return (
    <section
      id="contact"
      className="relative py-24 lg:py-28 bg-[#F8FBFF] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-[#060F26] via-[#0E2561] to-[#1D4ED8] px-6 py-16 sm:px-12 sm:py-20 lg:px-20 text-center shadow-2xl shadow-blue-950/25">
            {/* Background visual layer */}
            <img
              src="/images/thynk-abstract-3d.jpg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-screen"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060F26]/90 via-[#0B1E4F]/55 to-transparent" />

            {/* Breathing light orb */}
            <motion.div
              animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[280px] rounded-full bg-cyan-400/25 blur-[90px]"
            />

            <div className="relative z-10 max-w-3xl mx-auto">
              <SectionBadge dark className="mb-6">
                <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                Start With THYNK Digital Academy
              </SectionBadge>

              <div className="relative inline-block">
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-[1.12]">
                  Your Next Step Towards{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-cyan-300 to-white">
                    Digital Growth Starts Here.
                  </span>
                </h2>
                <DoodleSpark
                  color="#38BDF8"
                  className="w-9 h-9 absolute -top-6 -right-8 hidden sm:block"
                />
              </div>

              <p className="mt-6 text-base sm:text-lg text-blue-100/85 leading-relaxed max-w-2xl mx-auto">
                Explore THYNK Digital Academy and discover a smarter way to build your digital
                marketing skills.
              </p>

              {/* Action Buttons */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={LMS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-400 text-slate-950 font-bold text-sm sm:text-base shadow-xl shadow-cyan-500/25 hover:shadow-cyan-400/45 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span>Visit Learning Platform</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={onOpenContact}
                  className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-full glass-panel-dark text-white font-semibold text-sm sm:text-base hover:bg-white/15 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-cyan-300" />
                  <span>Contact Us</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Laptop,
  RefreshCw,
  Rocket,
  Sparkles,
} from 'lucide-react';
import { LEARNING_JOURNEY } from '../data/academyData';
import { Reveal, SectionBadge } from './MotionPrimitives';

const JOURNEY_ICONS = [Compass, BookOpen, Laptop, RefreshCw, Rocket];

export const JourneySection: React.FC = () => {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  return (
    <section
      id="learning-experience"
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <Reveal>
            <SectionBadge className="mb-4">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              Learning Experience
            </SectionBadge>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-950 tracking-tight leading-[1.12]">
              A Smarter Way to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500">
                Learn and Grow.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
              Every learner progresses through a clear, repeatable cycle designed to turn video
              understanding into practical digital marketing capability.
            </p>
          </Reveal>
        </div>

        {/* Connected Animated Visual Journey: Discover → Learn → Practise → Improve → Grow */}
        <div className="mt-16 relative">
          {/* Desktop Animated Connecting Line */}
          <div className="hidden lg:block absolute top-14 left-[10%] right-[10%] h-1 bg-blue-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left center' }}
              className="w-full h-full bg-gradient-to-r from-blue-600 via-cyan-400 to-indigo-600"
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {LEARNING_JOURNEY.map((stage, idx) => {
              const Icon = JOURNEY_ICONS[idx];
              const isHighlighted = hoveredStep === idx;

              return (
                <Reveal key={stage.step} delay={0.1 * idx}>
                  <motion.div
                    onMouseEnter={() => setHoveredStep(idx)}
                    onMouseLeave={() => setHoveredStep(null)}
                    whileHover={{ y: -8 }}
                    className="group relative flex flex-col items-center text-center h-full"
                  >
                    {/* Animated Connected Circle Node */}
                    <div className="relative mb-6">
                      <motion.div
                        animate={
                          isHighlighted
                            ? { scale: [1, 1.15, 1.08] }
                            : { scale: 1 }
                        }
                        transition={{ duration: 0.35 }}
                        className="relative w-28 h-28 rounded-full bg-white border-4 border-blue-100 shadow-xl shadow-blue-950/8 flex items-center justify-center group-hover:border-cyan-400 transition-colors duration-300"
                      >
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 text-white flex items-center justify-center shadow-lg shadow-blue-600/25 group-hover:scale-105 transition-transform duration-300">
                          <Icon className="w-8 h-8" />
                        </div>

                        {/* Step number pill */}
                        <span className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-[#0B193D] text-cyan-300 font-display font-extrabold text-xs flex items-center justify-center border-2 border-white shadow-md">
                          {stage.step}
                        </span>
                      </motion.div>

                      {/* Arrow indicator between desktop nodes */}
                      {idx < LEARNING_JOURNEY.length - 1 && (
                        <div className="hidden lg:flex absolute top-1/2 -right-6 -translate-y-1/2 text-blue-500">
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      )}
                    </div>

                    {/* Step Card Body */}
                    <div className="w-full flex-1 rounded-3xl bg-[#F8FBFF] border border-blue-100/90 p-5 group-hover:bg-white group-hover:shadow-xl group-hover:shadow-blue-950/8 group-hover:border-blue-200 transition-all duration-300">
                      <h3 className="font-display font-extrabold text-xl text-slate-950 group-hover:text-blue-700 transition-colors">
                        {stage.title}
                      </h3>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-cyan-600">
                        {stage.subtitle}
                      </p>
                      <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                        {stage.description}
                      </p>
                    </div>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

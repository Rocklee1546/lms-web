import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/* Smooth viewport reveal wrapper */
interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  className?: string;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  direction = 'up',
  className = '',
}) => {
  const offset =
    direction === 'up'
      ? { y: 28, x: 0 }
      : direction === 'down'
      ? { y: -28, x: 0 }
      : direction === 'left'
      ? { x: 32, y: 0 }
      : direction === 'right'
      ? { x: -32, y: 0 }
      : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* Interactive 3D tilt card inspired by premium EdTech & SaaS interfaces */
interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}

export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  intensity = 10,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [intensity, -intensity]), {
    stiffness: 220,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-intensity, intensity]), {
    stiffness: 220,
    damping: 24,
  });

  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
    setGlowPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className={`relative transition-shadow duration-300 ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle 220px at ${glowPos.x}% ${glowPos.y}%, rgba(56, 189, 248, 0.16), transparent 70%)`,
        }}
      />
      {children}
    </motion.div>
  );
};

/* Hand-drawn spark / doodle accent inspired by reference screenshots 6 & 10 */
export const DoodleSpark: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#2563EB',
}) => (
  <motion.svg
    viewBox="0 0 42 36"
    fill="none"
    className={`pointer-events-none ${className}`}
    initial={{ opacity: 0, scale: 0.7, rotate: -12 }}
    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, ease: 'backOut' }}
    aria-hidden="true"
  >
    <motion.path
      d="M7 22C11 16 14 11 16 5"
      stroke={color}
      strokeWidth="2.8"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.15 }}
    />
    <motion.path
      d="M18 26C24 21 29 17 36 12"
      stroke="#06B6D4"
      strokeWidth="2.8"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.25 }}
    />
    <motion.path
      d="M22 31C28 29 33 28 38 28"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.35 }}
    />
  </motion.svg>
);

/* Animated underline sweep inspired by reference screenshot 6 & LMS hero */
export const AnimatedUnderline: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 260 18" fill="none" className={className} aria-hidden="true">
    <motion.path
      d="M4 13C68 4 176 3 256 11"
      stroke="url(#thynk-underline-grad)"
      strokeWidth="4.5"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
    />
    <defs>
      <linearGradient id="thynk-underline-grad" x1="4" y1="8" x2="256" y2="8" gradientUnits="userSpaceOnUse">
        <stop stopColor="#38BDF8" />
        <stop offset="0.5" stopColor="#2563EB" />
        <stop offset="1" stopColor="#06B6D4" />
      </linearGradient>
    </defs>
  </svg>
);

/* Section Eyebrow Pill */
export const SectionBadge: React.FC<{
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
}> = ({ children, dark = false, className = '' }) => (
  <span
    className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase ${
      dark
        ? 'bg-blue-500/15 text-sky-300 border border-sky-400/25'
        : 'bg-blue-50 text-blue-700 border border-blue-200/80'
    } ${className}`}
  >
    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
    {children}
  </span>
);

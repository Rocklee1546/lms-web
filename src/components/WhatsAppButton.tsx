import React from 'react';
import { motion } from 'framer-motion';

const WHATSAPP_URL =
  'https://wa.me/918098791513?text=Hi%20Gokul%2C%20I%20have%20some%20doubts%20regarding%20the%20LMS.%20Could%20you%20please%20help%20me%3F';

export const WhatsAppButton: React.FC = () => {
  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40">
      <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.96 }}
        className="group relative flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.42)] hover:shadow-[0_14px_34px_rgba(37,211,102,0.58)] border-2 border-white/85 transition-shadow duration-300"
      >
        {/* Subtle pulsing ring */}
        <span className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/35 animate-ping opacity-40" />

        {/* Tooltip on hover */}
        <span className="pointer-events-none absolute right-full mr-3 px-3.5 py-1.5 rounded-full bg-slate-900/95 text-white text-xs font-semibold whitespace-nowrap shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 hidden sm:inline-flex items-center">
          Chat with us
        </span>

        {/* Official WhatsApp Vector Icon */}
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="relative z-10 w-7 h-7 sm:w-8 sm:h-8"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16.004 3.2C8.943 3.2 3.2 8.942 3.2 16.003c0 2.482.712 4.906 2.058 6.993L3.516 28.8l5.961-1.564a12.75 12.75 0 0 0 6.527 1.773h.005c7.058 0 12.801-5.743 12.801-12.804C28.81 8.942 23.066 3.2 16.004 3.2Zm7.46 18.083c-.315.887-1.832 1.694-2.55 1.802-.648.097-1.469.138-2.371-.149-.547-.174-1.249-.406-2.148-.794-3.78-1.632-6.248-5.437-6.437-5.689-.189-.252-1.536-2.044-1.536-3.898 0-1.855.973-2.766 1.318-3.144.346-.378.754-.472 1.005-.472.252 0 .503.002.723.013.232.012.543-.088.849.647.315.755 1.07 2.61 1.164 2.799.094.189.157.409.031.661-.126.252-.189.409-.378.629-.189.22-.397.492-.566.661-.189.189-.386.394-.166.772.22.378.977 1.613 2.099 2.613 1.443 1.287 2.659 1.686 3.037 1.875.378.189.598.157.818-.094.22-.252.944-1.102 1.196-1.48.252-.378.503-.315.849-.189.346.126 2.202 1.039 2.58 1.228.378.189.629.283.723.44.094.157.094.912-.221 1.799Z"
            fill="#FFFFFF"
          />
        </svg>
      </motion.a>
    </div>
  );
};

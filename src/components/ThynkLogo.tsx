import React from 'react';

interface ThynkLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const ThynkLogo: React.FC<ThynkLogoProps> = ({ variant = 'dark', className = '' }) => {
  const mainColor = variant === 'light' ? '#FFFFFF' : '#0B193D';
  const subColor = variant === 'light' ? '#93C5FD' : '#1D4ED8';
  const arrowAccent = variant === 'light' ? '#38BDF8' : '#2563EB';

  return (
    <div className={`inline-flex flex-col leading-none select-none ${className}`}>
      <div className="flex items-center gap-0.5">
        <span
          className="font-display font-extrabold tracking-tight text-xl sm:text-2xl"
          style={{ color: mainColor }}
        >
          THYNK
        </span>
        <svg
          viewBox="0 0 14 14"
          fill="none"
          className="w-3.5 h-3.5 -mt-2.5"
          aria-hidden="true"
        >
          <path
            d="M2.5 11.5L11.5 2.5M11.5 2.5H5M11.5 2.5V9"
            stroke={arrowAccent}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <span
        className="text-[9.5px] font-bold tracking-[0.23em] uppercase mt-1"
        style={{ color: subColor }}
      >
        Digital Academy
      </span>
    </div>
  );
};

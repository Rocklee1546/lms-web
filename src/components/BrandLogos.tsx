import React from 'react';

export const BrandLogo: React.FC<{ name: string; className?: string }> = ({
  name,
  className = 'w-8 h-8',
}) => {
  switch (name) {
    case 'Google Ads':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M18.2 6.5L6.8 26.8" stroke="#FBBC05" strokeWidth="7" strokeLinecap="round" />
          <path d="M18.2 6.5L29.2 26.8" stroke="#4285F4" strokeWidth="7" strokeLinecap="round" />
          <circle cx="7.4" cy="26.8" r="4.2" fill="#34A853" />
        </svg>
      );

    case 'Meta Ads Manager':
    case 'Meta Business Suite':
      return (
        <svg viewBox="0 0 40 28" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.6 22C7.2 22 4 18.7 4 14.3C4 9.9 7.3 6 11.5 6C15.1 6 18 9.4 20 12.8C22 9.4 24.9 6 28.5 6C32.7 6 36 9.9 36 14.3C36 18.7 32.8 22 28.4 22C24.8 22 22.3 19.1 20 15.5C17.7 19.1 15.2 22 11.6 22Z"
            stroke="#0866FF"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Meta Pixel':
      return (
        <svg viewBox="0 0 40 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.6 24C7.2 24 4 20.7 4 16.3C4 11.9 7.3 8 11.5 8C15.1 8 18 11.4 20 14.8C22 11.4 24.9 8 28.5 8C32.7 8 36 11.9 36 16.3C36 20.7 32.8 24 28.4 24C24.8 24 22.3 21.1 20 17.5C17.7 21.1 15.2 24 11.6 24Z"
            stroke="#0866FF"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="29" y="2" width="4" height="4" rx="1" fill="#00C2FF" />
          <rect x="34" y="5" width="3.5" height="3.5" rx="1" fill="#0866FF" />
        </svg>
      );

    case 'Google Analytics':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <rect x="23" y="5" width="7" height="26" rx="3.5" fill="#E37400" />
          <rect x="14" y="14" width="7" height="17" rx="3.5" fill="#F9AB00" />
          <circle cx="8.5" cy="27.5" r="3.5" fill="#F9AB00" />
        </svg>
      );

    case 'WordPress':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <circle cx="18" cy="18" r="15" stroke="#21759B" strokeWidth="2.4" />
          <circle cx="18" cy="18" r="12.2" fill="#21759B" />
          <path
            d="M8.8 13.5L13.5 26.2L16.8 17.2L20.1 26.2L24.8 13.8C24.8 13.8 26.2 12.6 25 11.4"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Google Search Console':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <rect x="5" y="7" width="26" height="22" rx="4" fill="#FFFFFF" stroke="#4285F4" strokeWidth="2.2" />
          <path d="M5 13H31" stroke="#4285F4" strokeWidth="2" />
          <rect x="10" y="21" width="3.5" height="5" rx="1" fill="#EA4335" />
          <rect x="15.5" y="18" width="3.5" height="8" rx="1" fill="#FBBC05" />
          <rect x="21" y="15.5" width="3.5" height="10.5" rx="1" fill="#34A853" />
        </svg>
      );

    case 'Google Tag Manager':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M18 5L29 16L18 27L7 16L18 5Z" fill="#8AB4F8" />
          <path d="M18 5L29 16L23.5 21.5L12.5 10.5L18 5Z" fill="#4285F4" />
          <path d="M18 27L29 16L23.5 10.5L12.5 21.5L18 27Z" fill="#246FDB" fillOpacity="0.85" />
          <circle cx="18" cy="27" r="3" fill="#4285F4" />
        </svg>
      );

    case 'Google Keyword Planner':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <circle cx="15.5" cy="15.5" r="8.5" stroke="#4285F4" strokeWidth="3.2" />
          <path d="M21.8 21.8L29.5 29.5" stroke="#34A853" strokeWidth="4" strokeLinecap="round" />
          <circle cx="15.5" cy="15.5" r="3" fill="#FBBC05" />
        </svg>
      );

    case 'Rank Math SEO':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="28" height="28" rx="8" fill="#6C5CE7" />
          <rect x="10" y="21" width="3.5" height="6" rx="1" fill="#FFFFFF" />
          <rect x="16.2" y="16" width="3.5" height="11" rx="1" fill="#FFFFFF" />
          <rect x="22.4" y="11" width="3.5" height="16" rx="1" fill="#38BDF8" />
          <path d="M9.5 14L17 9L25.5 7.5" stroke="#FDE047" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'Elementor':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <circle cx="18" cy="18" r="14.5" fill="#92003B" />
          <rect x="11.5" y="11" width="3.2" height="14" rx="0.8" fill="#FFFFFF" />
          <rect x="17" y="11" width="8" height="3" rx="0.8" fill="#FFFFFF" />
          <rect x="17" y="16.5" width="8" height="3" rx="0.8" fill="#FFFFFF" />
          <rect x="17" y="22" width="8" height="3" rx="0.8" fill="#FFFFFF" />
        </svg>
      );

    case 'Screaming Frog':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <circle cx="18" cy="19" r="12" fill="#6BBF2A" />
          <circle cx="13" cy="12" r="4.5" fill="#6BBF2A" />
          <circle cx="23" cy="12" r="4.5" fill="#6BBF2A" />
          <circle cx="13" cy="12" r="2.1" fill="#FFFFFF" />
          <circle cx="23" cy="12" r="2.1" fill="#FFFFFF" />
          <circle cx="13.2" cy="12" r="1.1" fill="#1E293B" />
          <circle cx="23.2" cy="12" r="1.1" fill="#1E293B" />
          <path d="M12.5 21.5C15 24 21 24 23.5 21.5" stroke="#1E3A1E" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'Google Trends':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M5 24L13 16L19 21L30 10" stroke="#4285F4" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M23 10H30V17" stroke="#34A853" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="13" cy="16" r="2.6" fill="#EA4335" />
          <circle cx="19" cy="21" r="2.6" fill="#FBBC05" />
        </svg>
      );

    case 'WooCommerce':
      return (
        <svg viewBox="0 0 40 32" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="4" width="36" height="21" rx="6" fill="#7F54B3" />
          <path d="M17 25L21 29V25H17Z" fill="#7F54B3" />
          <text
            x="20"
            y="18.5"
            textAnchor="middle"
            fontFamily="Arial, sans-serif"
            fontWeight="900"
            fontSize="11.5"
            fill="#FFFFFF"
          >
            Woo
          </text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <circle cx="18" cy="18" r="12" fill="#2563EB" />
        </svg>
      );
  }
};

import React from 'react';
import { ArrowUpRight, Globe, Mail } from 'lucide-react';
import { LMS_URL, NAV_LINKS, OFFERINGS } from '../data/academyData';
import { ThynkLogo } from './ThynkLogo';

interface FooterProps {
  onOpenContact: () => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC<FooterProps> = ({ onOpenContact }) => {
  return (
    <footer className="relative bg-[#050C24] text-blue-100/80 pt-16 pb-10 border-t border-blue-900/60 overflow-hidden">
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[640px] h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-blue-900/50">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label="THYNK Digital Academy Home">
              <ThynkLogo variant="light" />
            </a>
            <p className="mt-5 text-sm leading-relaxed text-blue-200/75 max-w-sm">
              THYNK Digital Academy is an online digital marketing learning platform dedicated to
              practical, structured video-based education across SEO, Google Ads, Meta Ads, and
              WordPress.
            </p>
            <div className="mt-6">
              <a
                href={LMS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600/20 border border-blue-400/30 text-sky-200 hover:bg-blue-600 hover:text-white text-xs font-semibold transition-all duration-300"
              >
                <span>Open Learning Platform</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-cyan-300 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Learning Focus Areas */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white mb-4">
              Focus Areas
            </h3>
            <ul className="space-y-2.5 text-sm">
              {OFFERINGS.map((item) => (
                <li key={item.id}>
                  <a
                    href="#offerings"
                    className="hover:text-cyan-300 transition-colors"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Official Portal */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white mb-4">
              Connect
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={LMS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 hover:text-cyan-300 transition-colors break-all"
                >
                  <Globe className="w-4 h-4 shrink-0 mt-0.5 text-cyan-400" />
                  <span>lms.thynkdigitalsolutions.com</span>
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center gap-2 hover:text-cyan-300 transition-colors cursor-pointer"
                >
                  <Mail className="w-4 h-4 shrink-0 text-cyan-400" />
                  <span>Contact Inquiry Form</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-200/60">
          <p>&copy; {CURRENT_YEAR} THYNK Digital Academy. All rights reserved.</p>
          <p>Practical Online Digital Marketing Education</p>
        </div>
      </div>
    </footer>
  );
};

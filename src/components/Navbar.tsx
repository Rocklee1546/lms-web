import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { LMS_URL, NAV_LINKS } from '../data/academyData';
import { ThynkLogo } from './ThynkLogo';

interface NavbarProps {
  onOpenContact?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileOpen(false);
    if (href === '#contact' && onOpenContact) {
      e.preventDefault();
      onOpenContact();
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/94 backdrop-blur-xl shadow-lg shadow-blue-950/8 border-b border-blue-100/80 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <a href="#home" aria-label="THYNK Digital Academy Home" className="shrink-0">
          <ThynkLogo variant={scrolled ? 'dark' : 'light'} />
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-2 xl:gap-4" aria-label="Primary Navigation">
          {NAV_LINKS.map((link, idx) => {
            const isHome = idx === 0;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative px-3 py-2 text-sm font-medium transition-all duration-200 ${
                  scrolled
                    ? isHome
                      ? 'text-blue-700 font-semibold'
                      : 'text-slate-700 hover:text-blue-700'
                    : isHome
                      ? 'text-white font-semibold'
                      : 'text-blue-100/90 hover:text-white'
                }`}
              >
                {link.label}
                {isHome && (
                  <span
                    className={`absolute left-3 right-3 bottom-0.5 h-[2px] rounded-full ${
                      scrolled ? 'bg-blue-600' : 'bg-sky-400'
                    }`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <a
            href={LMS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`group inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-lg ${
              scrolled
                ? 'bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 text-white shadow-blue-600/25 hover:shadow-blue-600/40 hover:-translate-y-0.5'
                : 'bg-white text-[#0B193D] shadow-black/20 hover:bg-sky-50 hover:-translate-y-0.5'
            }`}
          >
            <span>View Site</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden p-2.5 rounded-xl transition-colors ${
              scrolled
                ? 'text-slate-800 hover:bg-blue-50'
                : 'text-white hover:bg-white/10'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-b border-blue-100 shadow-xl"
          >
            <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="px-4 py-3 rounded-xl text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={LMS_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-700 to-cyan-500 text-white text-sm font-semibold shadow-md"
              >
                <span>View Site</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

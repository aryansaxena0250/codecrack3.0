import React, { useState } from 'react';
import { Menu, X, Calendar, MapPin, ArrowRight } from 'lucide-react';
import { FESTIVAL_METADATA } from '../data/tecnovisionData';

interface NavbarProps {
  onRegisterClick: () => void;
  onExploreClick: () => void;
  onScheduleClick: () => void;
  onClubsClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onRegisterClick,
  onExploreClick,
  onScheduleClick,
  onClubsClick,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark (single element) */}
        <a 
          href="#hero" 
          onClick={(e) => { e.preventDefault(); scrollTo('hero'); }}
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 group"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center font-black text-slate-950 text-sm shadow-md shadow-cyan-500/20 group-hover:scale-105 transition-transform">
            TV
          </div>
          <span className="font-display tracking-wider">
            TECNOVISION <span className="text-cyan-400 font-mono text-base font-semibold">2026</span>
          </span>
        </a>

        {/* Zone 2: 4-5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
          <a
            href="#events"
            onClick={(e) => { e.preventDefault(); scrollTo('events'); }}
            className="hover:text-cyan-400 transition-colors whitespace-nowrap shrink-0"
          >
            Events
          </a>
          <a
            href="#schedule"
            onClick={(e) => { e.preventDefault(); scrollTo('schedule'); }}
            className="hover:text-cyan-400 transition-colors whitespace-nowrap shrink-0"
          >
            Schedule
          </a>
          <a
            href="#clubs"
            onClick={(e) => { e.preventDefault(); scrollTo('clubs'); }}
            className="hover:text-cyan-400 transition-colors whitespace-nowrap shrink-0"
          >
            Organizing Clubs
          </a>
          <a
            href="#extracted-data"
            onClick={(e) => { e.preventDefault(); scrollTo('extracted-data'); }}
            className="hover:text-cyan-400 transition-colors whitespace-nowrap shrink-0"
          >
            Official Data Table
          </a>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); scrollTo('contact'); }}
            className="hover:text-cyan-400 transition-colors whitespace-nowrap shrink-0"
          >
            Venue & Contact
          </a>
        </nav>

        {/* Zone 3: 1 primary CTA button */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <button
            onClick={onRegisterClick}
            className="px-4.5 py-2 text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg shadow-sm shadow-cyan-500/30 transition-all hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 flex items-center gap-1.5"
          >
            Register Free
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-400 hover:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pt-2 pb-6 bg-slate-950 border-b border-slate-800 space-y-3">
          <div className="flex flex-col space-y-2 text-sm font-medium text-slate-300">
            <button
              onClick={() => scrollTo('events')}
              className="text-left py-2 hover:text-cyan-400 transition-colors"
            >
              Events
            </button>
            <button
              onClick={() => scrollTo('schedule')}
              className="text-left py-2 hover:text-cyan-400 transition-colors"
            >
              2-Day Schedule
            </button>
            <button
              onClick={() => scrollTo('clubs')}
              className="text-left py-2 hover:text-cyan-400 transition-colors"
            >
              Organizing Clubs
            </button>
            <button
              onClick={() => scrollTo('extracted-data')}
              className="text-left py-2 hover:text-cyan-400 transition-colors"
            >
              Official Extracted Data
            </button>
            <button
              onClick={() => scrollTo('contact')}
              className="text-left py-2 hover:text-cyan-400 transition-colors"
            >
              Venue & Contact
            </button>
          </div>
          <div className="pt-2">
            <button
              onClick={() => { setMobileMenuOpen(false); onRegisterClick(); }}
              className="w-full py-2.5 px-4 text-center text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg shadow-sm"
            >
              Register for Tecnovision 2026
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

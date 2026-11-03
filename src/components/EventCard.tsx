import React from 'react';
import { EventItem } from '../data/tecnovisionData';
import { Calendar, Clock, MapPin, Trophy, Users, ArrowUpRight, Cpu, Code2, BookOpen, Gamepad2, Rocket } from 'lucide-react';

interface EventCardProps {
  event: EventItem;
  onSelect: (event: EventItem) => void;
  onRegister: (event: EventItem) => void;
}

export const EventCard: React.FC<EventCardProps> = ({ event, onSelect, onRegister }) => {
  // Theme-specific styles and aesthetics
  const getThemeConfig = () => {
    switch (event.themeStyle) {
      case 'industrial':
        return {
          cardBg: 'bg-gradient-to-b from-stone-900/90 to-slate-950 border-amber-500/30 hover:border-amber-400/60',
          accentText: 'text-amber-400',
          accentBg: 'bg-amber-400/10',
          accentBorder: 'border-amber-500/40',
          glowEffect: 'hover:shadow-[0_0_25px_rgba(245,158,11,0.12)]',
          icon: <Cpu className="w-5 h-5 text-amber-400" />,
          categoryLabel: 'Robotics & Hardware',
          themeKicker: 'MECHANICAL / HARDWARE ARENA',
          pattern: (
            <svg className="absolute top-0 right-0 w-32 h-32 text-amber-500/5 pointer-events-none" viewBox="0 0 100 100" fill="currentColor">
              <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="4 4" />
              <path d="M45 10 h10 v80 h-10 Z M10 45 h80 v10 h-80 Z" />
            </svg>
          ),
        };
      case 'cyberpunk':
        return {
          cardBg: 'bg-gradient-to-b from-slate-900/90 to-slate-950 border-cyan-500/30 hover:border-cyan-400/60',
          accentText: 'text-cyan-400',
          accentBg: 'bg-cyan-400/10',
          accentBorder: 'border-cyan-500/40',
          glowEffect: 'hover:shadow-[0_0_25px_rgba(6,182,212,0.14)]',
          icon: <Code2 className="w-5 h-5 text-cyan-400" />,
          categoryLabel: 'Coding & Algorithmic Hack',
          themeKicker: 'CYBERPUNK / SOFTWARE PROTOCOL',
          pattern: (
            <svg className="absolute top-0 right-0 w-32 h-32 text-cyan-500/5 pointer-events-none" viewBox="0 0 100 100" fill="currentColor">
              <path d="M10 20 h20 v20 h-20 Z M40 20 h20 v20 h-20 Z M70 20 h20 v20 h-20 Z M25 50 h50 v2 h-50 Z M10 65 h30 v15 h-30 Z" />
            </svg>
          ),
        };
      case 'academic':
        return {
          cardBg: 'bg-gradient-to-b from-slate-900/90 to-slate-950 border-indigo-500/30 hover:border-indigo-400/60',
          accentText: 'text-indigo-400',
          accentBg: 'bg-indigo-400/10',
          accentBorder: 'border-indigo-500/40',
          glowEffect: 'hover:shadow-[0_0_25px_rgba(99,102,241,0.12)]',
          icon: <BookOpen className="w-5 h-5 text-indigo-400" />,
          categoryLabel: 'Research, CAD & Papers',
          themeKicker: 'ACADEMIC / INNOVATION EXPO',
          pattern: (
            <svg className="absolute top-0 right-0 w-32 h-32 text-indigo-500/5 pointer-events-none" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
              <polygon points="50,10 90,80 10,80" />
              <circle cx="50" cy="50" r="20" />
            </svg>
          ),
        };
      case 'gaming':
        return {
          cardBg: 'bg-gradient-to-b from-neutral-900/90 to-slate-950 border-emerald-500/30 hover:border-emerald-400/60',
          accentText: 'text-emerald-400',
          accentBg: 'bg-emerald-400/10',
          accentBorder: 'border-emerald-500/40',
          glowEffect: 'hover:shadow-[0_0_25px_rgba(16,185,129,0.14)]',
          icon: <Gamepad2 className="w-5 h-5 text-emerald-400" />,
          categoryLabel: 'eSports & LAN Clash',
          themeKicker: 'ESPORTS / LAN STADIUM',
          pattern: (
            <svg className="absolute top-0 right-0 w-32 h-32 text-emerald-500/5 pointer-events-none" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="50" cy="50" r="35" />
              <line x1="50" y1="10" x2="50" y2="90" />
              <line x1="10" y1="50" x2="90" y2="50" />
            </svg>
          ),
        };
      case 'fintech':
      default:
        return {
          cardBg: 'bg-gradient-to-b from-slate-900/90 to-slate-950 border-teal-500/30 hover:border-teal-400/60',
          accentText: 'text-teal-400',
          accentBg: 'bg-teal-400/10',
          accentBorder: 'border-teal-500/40',
          glowEffect: 'hover:shadow-[0_0_25px_rgba(20,184,166,0.12)]',
          icon: <Rocket className="w-5 h-5 text-teal-400" />,
          categoryLabel: 'Startups & Ventures',
          themeKicker: 'VENTURE & INCUBATION',
          pattern: (
            <svg className="absolute top-0 right-0 w-32 h-32 text-teal-500/5 pointer-events-none" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
              <polyline points="10,80 35,50 60,65 90,20" />
            </svg>
          ),
        };
    }
  };

  const theme = getThemeConfig();

  return (
    <div
      className={`relative rounded-xl border p-5 sm:p-6 transition-all duration-200 flex flex-col justify-between ${theme.cardBg} ${theme.glowEffect} group`}
    >
      {theme.pattern}

      <div>
        {/* Card Header: Zero-pill kicker and icon */}
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2 text-xs font-mono tracking-wider text-slate-400">
            <span className={theme.accentText}>{theme.themeKicker}</span>
            <span aria-hidden="true">·</span>
            <span>DAY {event.day}</span>
          </div>
          <div className={`p-2 rounded-lg ${theme.accentBg} border ${theme.accentBorder}`}>
            {theme.icon}
          </div>
        </div>

        {/* Event Title */}
        <h3 className="text-xl font-bold text-white font-display group-hover:text-cyan-300 transition-colors mb-2">
          {event.title}
        </h3>

        {/* Clean unboxed metadata with typographic separators (Anti-Slop rule: Zero pills) */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400 mb-4 font-mono">
          <span className="text-slate-300">{event.date}</span>
          <span aria-hidden="true" className="text-slate-600">/</span>
          <span className="text-slate-300">{event.timeSlot}</span>
          <span aria-hidden="true" className="text-slate-600">/</span>
          <span className="text-slate-400">{event.teamSize}</span>
        </div>

        {/* Short summary */}
        <p className="text-slate-400 text-sm line-clamp-2 leading-relaxed mb-5">
          {event.description}
        </p>

        {/* Venue & Organizer Info */}
        <div className="space-y-1.5 text-xs text-slate-400 mb-5 border-t border-slate-800/80 pt-3">
          <div className="flex items-center gap-2 text-slate-300">
            <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span className="truncate">{event.venue}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <Users className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span className="truncate">{event.organizingClub}</span>
          </div>
        </div>
      </div>

      {/* Card Footer: Prize & Action Buttons */}
      <div className="border-t border-slate-800/80 pt-4 flex items-center justify-between gap-3 mt-auto">
        <div>
          <div className="text-[11px] text-slate-500 uppercase tracking-wider font-mono">Team Format</div>
          <div className={`text-sm sm:text-base font-bold font-mono ${theme.accentText}`}>
            {event.teamSize}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelect(event)}
            className="px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 rounded-lg transition-colors whitespace-nowrap"
          >
            Details
          </button>

          <button
            type="button"
            onClick={() => onRegister(event)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap flex items-center gap-1 ${
              event.themeStyle === 'industrial'
                ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-sm'
                : event.themeStyle === 'cyberpunk'
                ? 'bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-sm'
                : event.themeStyle === 'gaming'
                ? 'bg-emerald-400 hover:bg-emerald-300 text-slate-950 shadow-sm'
                : 'bg-indigo-400 hover:bg-indigo-300 text-slate-950 shadow-sm'
            }`}
          >
            <span>Register</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

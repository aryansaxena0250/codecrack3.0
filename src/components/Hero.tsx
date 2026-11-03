import React, { useState, useEffect } from 'react';
import { FESTIVAL_METADATA } from '../data/tecnovisionData';
import { Calendar, MapPin, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onRegisterClick: () => void;
  onExploreClick: () => void;
  onScheduleClick: () => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
}

export const Hero: React.FC<HeroProps> = ({
  onRegisterClick,
  onExploreClick,
  onScheduleClick,
}) => {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isExpired: false,
  });

  useEffect(() => {
    const target = new Date('2026-12-02T09:00:00+05:30').getTime();

    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isExpired: false });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative overflow-hidden pt-12 pb-20 border-b border-slate-800/80">
      <div className="absolute inset-0 tech-grid-pattern opacity-60 pointer-events-none" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-cyan-600/15 via-blue-600/15 to-indigo-600/10 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Institutional Header Banner with SATI Logo */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="mb-4">
            <img src="SATI logo jpg.jpg" alt="SATI Logo" className="w-20 h-20 sm:w-24 sm:h-24 object-contain mx-auto drop-shadow-lg" />
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-900/90 border border-slate-800 text-xs text-slate-300 mb-3 shadow-inner">
            <span className="font-semibold text-cyan-400">Estd. 1960</span>
            <span aria-hidden="true">·</span>
            <span>Autonomous Grant-in-Aid Institution</span>
            <span aria-hidden="true">·</span>
            <span className="text-slate-400">Govt. of Madhya Pradesh</span>
          </div>

          <h2 className="text-sm md:text-base font-semibold tracking-wide uppercase text-slate-300">
            {FESTIVAL_METADATA.college}
          </h2>
          <div className="flex items-center gap-2 mt-1 text-xs text-slate-400">
            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
            <span>Vidisha, Madhya Pradesh, India</span>
          </div>
        </div>

        {/* Central Festival Title Lockup */}
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white font-display mb-3">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
              TECNOVISION
            </span>{' '}
            <span className="font-mono text-cyan-400 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
              2026
            </span>
          </h1>

          {/* Mandatory Tagline: directly under the festival title */}
          <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-cyan-300 tracking-wide font-display mb-6">
            &ldquo;Challenge the Vision. Change the World.&rdquo;
          </p>

          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-8 text-balance">
            Central India&apos;s flagship technological congregation uniting robotics combatants, software architects, research scholars, and cultural performers in Vidisha.
          </p>

          {/* Quick Dates & Venue Strip */}
          <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs sm:text-sm text-slate-300 mb-9">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-cyan-400" />
              <span className="font-medium text-white">{FESTIVAL_METADATA.dates}</span>
            </div>
            <span className="hidden sm:inline text-slate-600">|</span>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400" />
              <span>SATI Campus Arenas & Labs</span>
            </div>
            <span className="hidden sm:inline text-slate-600">|</span>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-300 font-mono font-medium">Official College Tech Fest</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <button
              onClick={onRegisterClick}
              className="px-6 py-3 text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-cyan-200 rounded-lg shadow-lg shadow-cyan-500/25 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
            >
              <span>Register Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onExploreClick}
              className="px-6 py-3 text-sm font-semibold text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-slate-600 rounded-lg transition-all"
            >
              Explore Events
            </button>

            <button
              onClick={onScheduleClick}
              className="px-6 py-3 text-sm font-semibold text-slate-300 hover:text-white bg-transparent hover:bg-slate-900/50 border border-transparent hover:border-slate-800 rounded-lg transition-all"
            >
              View 2-Day Timeline
            </button>
          </div>
        </div>

        {/* Live Countdown Timer targeting 2 December 2026 */}
        <div className="max-w-2xl mx-auto bg-slate-900/70 border border-slate-800 rounded-xl p-5 sm:p-6 backdrop-blur-md mb-12">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800 text-xs">
            <span className="text-slate-400 font-mono tracking-wider uppercase flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Countdown to Opening Bell (2 Dec 2026, 09:00 AM IST)
            </span>
            <span className="text-slate-500 font-mono text-[11px]">IST (UTC+05:30)</span>
          </div>

          <div className="grid grid-cols-4 gap-2 sm:gap-4 text-center">
            <div className="bg-slate-950/80 rounded-lg py-3 px-2 border border-slate-800/80">
              <span className="block text-2xl sm:text-4xl font-extrabold font-mono tabular-nums text-white">
                {String(timeLeft.days).padStart(2, '0')}
              </span>
              <span className="text-[11px] sm:text-xs font-medium text-slate-400 uppercase tracking-wider">Days</span>
            </div>
            <div className="bg-slate-950/80 rounded-lg py-3 px-2 border border-slate-800/80">
              <span className="block text-2xl sm:text-4xl font-extrabold font-mono tabular-nums text-white">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="text-[11px] sm:text-xs font-medium text-slate-400 uppercase tracking-wider">Hours</span>
            </div>
            <div className="bg-slate-950/80 rounded-lg py-3 px-2 border border-slate-800/80">
              <span className="block text-2xl sm:text-4xl font-extrabold font-mono tabular-nums text-white">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="text-[11px] sm:text-xs font-medium text-slate-400 uppercase tracking-wider">Mins</span>
            </div>
            <div className="bg-slate-950/80 rounded-lg py-3 px-2 border border-slate-800/80">
              <span className="block text-2xl sm:text-4xl font-extrabold font-mono tabular-nums text-cyan-400">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
              <span className="text-[11px] sm:text-xs font-medium text-cyan-400/80 uppercase tracking-wider">Secs</span>
            </div>
          </div>
        </div>

        {/* Proof Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto pt-4">
          <div className="bg-slate-900/50 border border-slate-800/80 rounded-lg p-4 transition-colors hover:border-slate-700">
            <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-cyan-400 mb-1">
              9 Tracks
            </div>
            <div className="text-xs font-medium text-slate-300">Curated Events</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Robotics, Coding, Papers & Arts</div>
          </div>

          <div className="bg-slate-900/50 border border-slate-800/80 rounded-lg p-4 transition-colors hover:border-slate-700">
            <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-amber-400 mb-1">
              2 Days
            </div>
            <div className="text-xs font-medium text-slate-300">Intense Action</div>
            <div className="text-[11px] text-slate-500 mt-0.5">2 &amp; 3 December 2026</div>
          </div>

          <div className="bg-slate-900/50 border border-slate-800/80 rounded-lg p-4 transition-colors hover:border-slate-700">
            <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-indigo-400 mb-1">
              5 Venues
            </div>
            <div className="text-xs font-medium text-slate-300">SATI Campus</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Arenas, Foyer, Labs & Gardens</div>
          </div>

          <div className="bg-slate-900/50 border border-slate-800/80 rounded-lg p-4 transition-colors hover:border-slate-700">
            <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-emerald-400 mb-1">
              100%
            </div>
            <div className="text-xs font-medium text-slate-300">Student Driven</div>
            <div className="text-[11px] text-slate-500 mt-0.5">FLUX, Swar, RDC, Coding Club</div>
          </div>
        </div>

      </div>
    </section>
  );
};

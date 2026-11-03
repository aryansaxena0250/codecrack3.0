import React, { useState } from 'react';
import { EventItem, TECNOVISION_EVENTS } from '../data/tecnovisionData';
import { Calendar, Clock, MapPin, Layers, ArrowUpRight } from 'lucide-react';

interface ScheduleSectionProps {
  onSelectEvent: (event: EventItem) => void;
}

export const ScheduleSection: React.FC<ScheduleSectionProps> = ({ onSelectEvent }) => {
  const [selectedDay, setSelectedDay] = useState<number>(1);

  const dayEvents = TECNOVISION_EVENTS.filter((e) => e.day === selectedDay);

  return (
    <section id="schedule" className="py-20 border-b border-slate-800/80 bg-slate-900/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-wider text-cyan-400 mb-2">
              <Calendar className="w-4 h-4" />
              <span>OFFICIAL 2-DAY CHRONOLOGY</span>
              <span aria-hidden="true">·</span>
              <span>PARALLEL TRACKS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
              Festival Program Schedule
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
              Chronological schedule for 2 &amp; 3 December 2026. Concurrent and overlapping sessions are displayed distinctly across dedicated venues.
            </p>
          </div>

          {/* Day Tabs */}
          <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
            <button
              type="button"
              onClick={() => setSelectedDay(1)}
              className={`px-5 py-2.5 rounded-lg text-xs font-semibold font-mono transition-all ${
                selectedDay === 1
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Day 1 · 2 Dec 2026
            </button>
            <button
              type="button"
              onClick={() => setSelectedDay(2)}
              className={`px-5 py-2.5 rounded-lg text-xs font-semibold font-mono transition-all ${
                selectedDay === 2
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Day 2 · 3 Dec 2026
            </button>
          </div>
        </div>

        {/* Timeline list with overlapping visual accommodation */}
        <div className="space-y-4">
          {dayEvents.map((event) => (
            <div
              key={event.id}
              className="bg-slate-900/60 border border-slate-800 hover:border-cyan-500/50 rounded-xl p-5 transition-all group"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="hidden sm:flex flex-col items-center justify-center p-3 rounded-lg bg-slate-950 border border-slate-800 text-center min-w-[100px]">
                    <Clock className="w-4 h-4 text-cyan-400 mb-1" />
                    <span className="text-xs font-mono font-bold text-white">{event.startTime}</span>
                    <span className="text-[10px] text-slate-500 font-mono">to {event.endTime}</span>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono uppercase bg-cyan-950/80 text-cyan-400 border border-cyan-800/60">
                        {event.category}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono text-slate-300 bg-slate-800">
                        {event.organizingClub}
                      </span>
                      {event.overlapsWith && event.overlapsWith.length > 0 && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono text-amber-300 bg-amber-950/50 border border-amber-800/40 flex items-center gap-1">
                          <Layers className="w-3 h-3" />
                          Concurrent Track
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                      {event.name}
                    </h3>

                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      <span>{event.venue}</span>
                    </div>

                    <p className="text-xs text-slate-300 mt-2 line-clamp-2 max-w-3xl">
                      {event.description}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 flex items-center justify-end sm:justify-start">
                  <button
                    type="button"
                    onClick={() => onSelectEvent(event)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-cyan-500 hover:text-slate-950 text-slate-200 transition-all text-xs font-medium inline-flex items-center gap-1.5"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

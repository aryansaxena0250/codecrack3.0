import React, { useEffect } from 'react';
import { EventItem } from '../data/tecnovisionData';
import { X, Calendar, Clock, MapPin, Users, CheckCircle2, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';

interface EventModalProps {
  event: EventItem | null;
  onClose: () => void;
  onRegister: (event: EventItem) => void;
}

export const EventModal: React.FC<EventModalProps> = ({ event, onClose, onRegister }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (event) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [event, onClose]);

  if (!event) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      {/* Click outside backdrop */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      {/* Modal Dialog Card */}
      <div 
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="relative z-10 w-full max-w-3xl max-h-[90vh] bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Modal Top Bar */}
        <div className="p-5 sm:p-6 border-b border-slate-800 bg-slate-950/60 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1">
              <span>DAY {event.day}</span>
              <span aria-hidden="true">·</span>
              <span className="uppercase">{event.category}</span>
              <span aria-hidden="true">·</span>
              <span>{event.track}</span>
            </div>
            <h2 id="modal-title" className="text-xl sm:text-2xl font-bold text-white font-display">
              {event.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            aria-label="Close event details modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 text-sm text-slate-300">
          
          {/* Key Facts Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
            <div>
              <div className="text-[11px] font-mono text-slate-400 uppercase">Date & Day</div>
              <div className="font-semibold text-white mt-0.5">{event.date}</div>
            </div>
            <div>
              <div className="text-[11px] font-mono text-slate-400 uppercase">Time Slot</div>
              <div className="font-semibold text-white mt-0.5">{event.timeSlot}</div>
            </div>
            <div>
              <div className="text-[11px] font-mono text-slate-400 uppercase">Team Size</div>
              <div className="font-semibold text-white mt-0.5">{event.teamSize}</div>
            </div>
            <div>
              <div className="text-[11px] font-mono text-slate-400 uppercase">Entry Fee</div>
              <div className="font-semibold text-cyan-400 mt-0.5">{event.entryFee}</div>
            </div>
          </div>

          {/* Venue & Track */}
          <div className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-800/40 border border-slate-700/60">
            <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-mono text-slate-400">VENUE ON SATI CAMPUS</div>
              <div className="font-semibold text-white">{event.venue}</div>
              <div className="text-xs text-slate-400 mt-0.5">{event.track}</div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">Event Overview</h4>
            <p className="text-slate-300 leading-relaxed bg-slate-950/40 p-3.5 rounded-lg border border-slate-800">
              {event.description}
            </p>
          </div>

          {/* Certification & Recognition */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
            <div className="flex items-center gap-2 mb-1">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold">Certification & Recognition</h4>
            </div>
            <div className="text-sm font-semibold text-white">Official SATI Institutional Citation</div>
            <div className="text-xs text-slate-400 mt-1">Official certificates of achievement and participation granted to delegates.</div>
          </div>

          {/* Rules & Eligibility */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">Rules & Regulations</h4>
            <ul className="space-y-2">
              {event.rules.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Registration Instructions & Special Notes */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300 font-semibold mb-1.5">
              <AlertCircle className="w-4 h-4 text-cyan-400" />
              Registration Instructions & Notes
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {event.registrationNotes}
            </p>
          </div>

          {/* Committee & Coordinators */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-800">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-slate-400" />
                Organizing Club / Society
              </div>
              <div className="font-medium text-white text-sm">{event.organizingClub}</div>
              <div className="text-xs text-slate-400 mt-1">
                Student Leads: {event.studentCoordinators.join(', ')}
              </div>
            </div>
          </div>

        </div>

        {/* Modal Action Footer */}
        <div className="p-4 sm:p-5 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white transition-colors"
          >
            Close
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onRegister(event);
            }}
            className="px-5 py-2.5 text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg shadow-sm shadow-cyan-500/20 transition-all flex items-center gap-2"
          >
            <span>Register for this Event</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};

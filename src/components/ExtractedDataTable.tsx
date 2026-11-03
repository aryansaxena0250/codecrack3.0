import React, { useState } from 'react';
import { TECNOVISION_EVENTS, EventItem } from '../data/tecnovisionData';
import { Search, Eye, Copy, Check } from 'lucide-react';

interface ExtractedDataTableProps {
  onSelectEvent: (event: EventItem) => void;
}

export const ExtractedDataTable: React.FC<ExtractedDataTableProps> = ({ onSelectEvent }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [copied, setCopied] = useState(false);

  const filteredEvents = TECNOVISION_EVENTS.filter((e) =>
    e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.venue.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.organizingClub.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.studentCoordinators.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleCopyJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(TECNOVISION_EVENTS, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="extracted-data" className="py-20 border-b border-slate-800/80 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-wider text-cyan-400 mb-1">
              <span>DATA EXTRACTION AUDIT</span>
              <span aria-hidden="true">·</span>
              <span>STRUCTURED VERIFICATION</span>
            </div>
            <h2 className="text-3xl font-extrabold text-white font-display">
              Official Extracted Event Data
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-2xl">
              Complete structured matrix extracted from the official schedule, incorporating event parameters, student coordinators, venues, and registration instructions.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleCopyJSON}
              className="px-3.5 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-lg transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied JSON!' : 'Copy Data as JSON'}</span>
            </button>
          </div>
        </div>

        {/* Search Bar for Table */}
        <div className="mb-4">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter by event name, venue, club, or student lead..."
              className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        {/* Structured Table Container */}
        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/40">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/80 text-[11px] font-mono uppercase text-slate-400 border-b border-slate-800 tracking-wider">
              <tr>
                <th className="py-3 px-4">Event Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Date & Time</th>
                <th className="py-3 px-4">Venue (SATI Campus)</th>
                <th className="py-3 px-4">Organizing Club</th>
                <th className="py-3 px-4">Student Coordinators</th>
                <th className="py-3 px-4">Team Size</th>
                <th className="py-3 px-4">Registration Notes</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-sans">
              {filteredEvents.map((evt) => (
                <tr key={evt.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-white whitespace-nowrap">
                    {evt.name}
                  </td>
                  <td className="py-3.5 px-4 uppercase font-mono text-[11px] text-cyan-400 whitespace-nowrap">
                    {evt.category}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[11px] text-slate-300 whitespace-nowrap">
                    <div>{evt.date}</div>
                    <div className="text-slate-500">{evt.timeSlot}</div>
                  </td>
                  <td className="py-3.5 px-4 text-slate-300 min-w-[180px]">
                    {evt.venue}
                  </td>
                  <td className="py-3.5 px-4 text-slate-300 min-w-[160px]">
                    {evt.organizingClub}
                  </td>
                  <td className="py-3.5 px-4 text-slate-300 min-w-[160px]">
                    {evt.studentCoordinators.join(', ')}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-cyan-400 font-medium whitespace-nowrap">
                    {evt.teamSize}
                  </td>
                  <td className="py-3.5 px-4 text-slate-400 max-w-[240px] truncate" title={evt.registrationInstructions}>
                    {evt.registrationInstructions}
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onSelectEvent(evt)}
                      className="px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white transition-colors text-[11px] font-medium inline-flex items-center gap-1"
                    >
                      <Eye className="w-3 h-3 text-cyan-400" />
                      <span>Details</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
};

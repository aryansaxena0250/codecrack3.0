import React from 'react';
import { FESTIVAL_METADATA } from '../data/tecnovisionData';
import { ExternalLink, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12 text-xs text-slate-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-slate-900">
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-white font-display mb-1">
              <span>TECNOVISION 2026</span>
              <span className="text-slate-600">·</span>
              <span className="text-slate-400 font-normal">SATI Vidisha</span>
            </div>
            <p className="text-slate-400 max-w-md">
              &ldquo;{FESTIVAL_METADATA.tagline}&rdquo; — Annual National Level Technical Symposium hosted by Samrat Ashok Technological Institute (Autonomous), Vidisha (M.P.).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-slate-400 font-medium">
            <a href="#events" className="hover:text-cyan-400 transition-colors">Events</a>
            <a href="#schedule" className="hover:text-cyan-400 transition-colors">2-Day Schedule</a>
            <a href="#clubs" className="hover:text-cyan-400 transition-colors">Organizing Clubs</a>
            <a href="#extracted-data" className="hover:text-cyan-400 transition-colors">Data Matrix</a>
            <a
              href="https://satiengg.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors inline-flex items-center gap-1"
            >
              <span>satiengg.in</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400">
          <div>
            &copy; 2026 Samrat Ashok Technological Institute (SATI), Vidisha. All rights reserved.
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-slate-600" />
            <span>Civil Lines, Vidisha, Madhya Pradesh - 464001</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

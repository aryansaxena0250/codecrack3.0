import React from 'react';
import { ORGANIZING_CLUBS, ClubItem } from '../data/tecnovisionData';
import { Users, Cpu, Code, Music, Sparkles, Building2 } from 'lucide-react';

export const ClubsSection: React.FC = () => {
  const getClubIcon = (id: string) => {
    switch (id) {
      case 'flux':
        return <Cpu className="w-5 h-5 text-amber-400" />;
      case 'coding-club':
        return <Code className="w-5 h-5 text-cyan-400" />;
      case 'swar':
        return <Music className="w-5 h-5 text-indigo-400" />;
      case 'rdc':
        return <Sparkles className="w-5 h-5 text-pink-400" />;
      case 'council':
      default:
        return <Building2 className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <section id="clubs" className="py-20 border-b border-slate-800/80 bg-slate-950/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 text-xs font-mono tracking-wider text-cyan-400 mb-2">
            <span>INSTITUTIONAL ECOSYSTEM</span>
            <span aria-hidden="true">·</span>
            <span>STEERING COMMITTEES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
            Organizing Clubs & Student Societies
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Tecnovision 2026 is spearheaded by SATI&apos;s premier student societies and dynamic technical guilds.
          </p>
        </div>

        {/* Organizing Clubs Grid */}
        <div>
          <h3 className="text-sm font-mono tracking-wider uppercase text-slate-400 mb-6 flex items-center gap-2">
            <Users className="w-4 h-4 text-cyan-400" />
            Core Organizing Societies & Technical Clubs
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ORGANIZING_CLUBS.map((club: ClubItem) => (
              <div
                key={club.id}
                className="bg-slate-900/70 border border-slate-800 hover:border-slate-700 rounded-xl p-6 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-slate-800 border border-slate-700">
                        {getClubIcon(club.id)}
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-white font-display">
                          {club.name}
                        </h4>
                        <div className="text-xs text-slate-400 font-mono">
                          {club.badge}
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-cyan-300/90 font-medium italic mb-3">
                    &ldquo;{club.tagline}&rdquo;
                  </p>

                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {club.description}
                  </p>

                  <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800/80 text-xs text-slate-300 mb-4">
                    <strong className="text-white">Role in Tecnovision:</strong> {club.role}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span className="text-slate-500 font-mono">Student Lead:</span>
                  <span className="text-slate-300 font-medium">{club.studentLead}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EventCard } from './components/EventCard';
import { EventModal } from './components/EventModal';
import { ScheduleSection } from './components/ScheduleSection';
import { ClubsSection } from './components/ClubsSection';
import { ExtractedDataTable } from './components/ExtractedDataTable';
import { RegistrationSection } from './components/RegistrationSection';
import { Footer } from './components/Footer';
import { TECNOVISION_EVENTS, EventItem } from './data/tecnovisionData';
import { Search, Filter, Sparkles, AlertCircle, X, ChevronRight } from 'lucide-react';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDayFilter, setSelectedDayFilter] = useState<'all' | '1' | '2'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [modalEvent, setModalEvent] = useState<EventItem | null>(null);
  const [preselectedEventId, setPreselectedEventId] = useState<string | null>(null);

  // Category filter buttons
  const categories = [
    { id: 'all', label: 'All Arenas' },
    { id: 'robotics', label: 'Robotics & Hardware' },
    { id: 'coding', label: 'Coding & Logic' },
    { id: 'presentation', label: 'Paper & Model Expo' },
    { id: 'cultural', label: 'Music & Dance' },
  ];

  // Filtered events
  const filteredEvents = TECNOVISION_EVENTS.filter((event) => {
    const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
    const matchesDay = selectedDayFilter === 'all' || String(event.day) === selectedDayFilter;
    const matchesSearch =
      searchQuery.trim() === '' ||
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.venue.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.organizingClub.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesDay && matchesSearch;
  });

  const handleRegisterFromCard = (event: EventItem) => {
    setPreselectedEventId(event.id);
    const registerSection = document.getElementById('contact');
    if (registerSection) {
      registerSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRegisterFromHero = () => {
    const registerSection = document.getElementById('contact');
    if (registerSection) {
      registerSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500/20 selection:text-cyan-200">
      
      {/* Top Bar Navigation */}
      <Navbar
        onRegisterClick={handleRegisterFromHero}
        onExploreClick={() => scrollToSection('events')}
        onScheduleClick={() => scrollToSection('schedule')}
        onClubsClick={() => scrollToSection('clubs')}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        
        {/* Hero Section with SATI Branding, Title, Tagline directly underneath, Countdown, and CTAs */}
        <Hero
          onRegisterClick={handleRegisterFromHero}
          onExploreClick={() => scrollToSection('events')}
          onScheduleClick={() => scrollToSection('schedule')}
        />

        {/* Events Showcase Section */}
        <section id="events" className="py-20 border-b border-slate-800/80 bg-slate-950 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono tracking-wider text-cyan-400 mb-1">
                  <span>COMPETITIVE DISCIPLINES</span>
                  <span aria-hidden="true">·</span>
                  <span>THEMED ARENAS</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
                  Featured Competitions
                </h2>
                <p className="text-slate-400 text-sm sm:text-base mt-1 max-w-xl">
                  Each category features tailored technical aesthetics: Industrial for Robotics, Cyberpunk for Software, Academic for Paper & CAD Presentations.
                </p>
              </div>

              {/* Day filter buttons */}
              <div className="flex items-center p-1 bg-slate-900 border border-slate-800 rounded-lg">
                <button
                  type="button"
                  onClick={() => setSelectedDayFilter('all')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap ${
                    selectedDayFilter === 'all'
                      ? 'bg-slate-800 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Both Days (2 & 3 Nov)
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDayFilter('1')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap ${
                    selectedDayFilter === '1'
                      ? 'bg-slate-800 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Day 1 Only
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDayFilter('2')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap ${
                    selectedDayFilter === '2'
                      ? 'bg-slate-800 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Day 2 Only
                </button>
              </div>
            </div>

            {/* Filter and Search Bar Row */}
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8">
              
              {/* Category Filter Tabs */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-2 lg:pb-0 scrollbar-none text-xs">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3.5 py-2 rounded-lg font-medium transition-all whitespace-nowrap shrink-0 ${
                      selectedCategory === cat.id
                        ? 'bg-cyan-400 text-slate-950 font-semibold shadow-sm'
                        : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Search input */}
              <div className="relative w-full lg:w-72 shrink-0">
                <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search events, venues, tags..."
                  className="w-full pl-10 pr-9 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Event Count & Active Filters feedback */}
            <div className="flex items-center justify-between text-xs text-slate-400 mb-6 font-mono">
              <span>
                Displaying <strong className="text-white">{filteredEvents.length}</strong> events
                {selectedCategory !== 'all' && ` in ${categories.find(c => c.id === selectedCategory)?.label}`}
                {selectedDayFilter !== 'all' && ` on Day ${selectedDayFilter}`}
              </span>
              {(selectedCategory !== 'all' || selectedDayFilter !== 'all' || searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedDayFilter('all');
                    setSearchQuery('');
                  }}
                  className="text-cyan-400 hover:text-cyan-300 underline"
                >
                  Reset Filters
                </button>
              )}
            </div>

            {/* Events Grid */}
            {filteredEvents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onSelect={(e) => setModalEvent(e)}
                    onRegister={handleRegisterFromCard}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-slate-900/40 rounded-2xl border border-slate-800 p-8">
                <AlertCircle className="w-10 h-10 text-slate-500 mx-auto mb-3" />
                <h3 className="text-base font-bold text-white mb-1">No matching events found</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto mb-4">
                  No events found matching your search criteria. Try clearing some filters or searching for another keyword.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedDayFilter('all');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors"
                >
                  Show All Events
                </button>
              </div>
            )}

          </div>
        </section>

        {/* 2-Day Chronological & Parallel Tracks Schedule Section */}
        <ScheduleSection onSelectEvent={(e) => setModalEvent(e)} />

        {/* Organizing Clubs Section */}
        <ClubsSection />

        {/* Official Extracted Data Matrix (Step 1 Data Verification Table) */}
        <ExtractedDataTable onSelectEvent={(e) => setModalEvent(e)} />

        {/* Registration Form & Campus Contact Desk */}
        <RegistrationSection
          preselectedEventId={preselectedEventId}
          onClearPreselectedEvent={() => setPreselectedEventId(null)}
        />

      </main>

      {/* Footer */}
      <Footer />

      {/* Event Details Popup Modal */}
      <EventModal
        event={modalEvent}
        onClose={() => setModalEvent(null)}
        onRegister={handleRegisterFromCard}
      />

    </div>
  );
}

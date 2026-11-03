import React, { useState, useEffect } from 'react';
import { TECNOVISION_EVENTS, FESTIVAL_METADATA, EventItem } from '../data/tecnovisionData';
import { CheckCircle2, AlertCircle, Send, QrCode, Download, RefreshCw, MapPin, Phone, Mail, Train, ShieldCheck, Printer } from 'lucide-react';

interface RegistrationSectionProps {
  preselectedEventId?: string | null;
  onClearPreselectedEvent?: () => void;
}

interface RegistrationFormData {
  fullName: string;
  email: string;
  phone: string;
  college: string;
  enrollmentNo: string;
  selectedEventId: string;
  teamName: string;
  teamMembersCount: string;
  specialNotes: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  college?: string;
  selectedEventId?: string;
  teamName?: string;
}

export const RegistrationSection: React.FC<RegistrationSectionProps> = ({
  preselectedEventId,
  onClearPreselectedEvent,
}) => {
  const [formData, setFormData] = useState<RegistrationFormData>({
    fullName: '',
    email: '',
    phone: '',
    college: 'Samrat Ashok Technological Institute (SATI), Vidisha',
    enrollmentNo: '',
    selectedEventId: preselectedEventId || 'robo-rumble',
    teamName: '',
    teamMembersCount: '2',
    specialNotes: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<{
    passId: string;
    timestamp: string;
    event: EventItem;
    data: RegistrationFormData;
  } | null>(null);

  useEffect(() => {
    if (preselectedEventId) {
      setFormData((prev) => ({ ...prev, selectedEventId: preselectedEventId }));
    }
  }, [preselectedEventId]);

  const selectedEvent = TECNOVISION_EVENTS.find((e) => e.id === formData.selectedEventId) || TECNOVISION_EVENTS[0];
  const isTeamEvent = selectedEvent?.teamSize.toLowerCase().includes('member') || selectedEvent?.teamSize.toLowerCase().includes('squad') || selectedEvent?.teamSize.toLowerCase().includes('author');

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 3) {
      newErrors.fullName = 'Full Name is required (minimum 3 characters)';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email address';
    }

    const phoneRegex = /^[0-9]{10}$/;
    const cleanPhone = formData.phone.replace(/[\s-]/g, '');
    if (!cleanPhone || !phoneRegex.test(cleanPhone)) {
      newErrors.phone = 'Valid 10-digit mobile number is required';
    }

    if (!formData.college.trim()) {
      newErrors.college = 'College/Institution name is required';
    }

    if (!formData.selectedEventId) {
      newErrors.selectedEventId = 'Please choose an event to register for';
    }

    if (isTeamEvent && !formData.teamName.trim()) {
      newErrors.teamName = 'Team name is required for team competitions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const randomCode = Math.floor(10000 + Math.random() * 90000);
      const passId = `TV26-REG-${randomCode}`;
      const now = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

      setSubmittedData({
        passId,
        timestamp: now,
        event: selectedEvent,
        data: { ...formData },
      });
    }
  };

  const handleResetForm = () => {
    setSubmittedData(null);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      college: 'Samrat Ashok Technological Institute (SATI), Vidisha',
      enrollmentNo: '',
      selectedEventId: 'robo-rumble',
      teamName: '',
      teamMembersCount: '2',
      specialNotes: '',
    });
    setErrors({});
    if (onClearPreselectedEvent) onClearPreselectedEvent();
  };

  return (
    <section id="contact" className="py-20 border-b border-slate-800/80 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 text-xs font-mono tracking-wider text-cyan-400 mb-2">
            <span>OFFICIAL PORTAL</span>
            <span aria-hidden="true">·</span>
            <span>DELEGATE ENROLLMENT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
            Delegate Registration & Campus Desk
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Enroll your team for TECNOVISION 2026. Pre-registrations close on 31 October 2026 at 11:59 PM.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Form Column (7 Cols) */}
          <div className="lg:col-span-7">
            {submittedData ? (
              /* Success Pass Card */
              <div className="bg-slate-900 border border-cyan-500/40 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
                
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white font-display">
                      Registration Confirmed!
                    </h3>
                    <p className="text-xs text-slate-400">
                      Digital delegate badge generated successfully.
                    </p>
                  </div>
                </div>

                {/* Digital Festival Badge */}
                <div className="bg-slate-950 rounded-xl p-5 border border-slate-800 mb-6 space-y-4">
                  <div className="flex items-start justify-between border-b border-slate-800 pb-4">
                    <div>
                      <div className="text-[11px] font-mono text-cyan-400">DELEGATE PASS ID</div>
                      <div className="text-xl font-mono font-extrabold text-white">{submittedData.passId}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] font-mono text-slate-500">TIMESTAMP</div>
                      <div className="text-xs font-mono text-slate-300">{submittedData.timestamp}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-slate-500 font-mono block">PARTICIPANT</span>
                      <span className="text-white font-medium">{submittedData.data.fullName}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 font-mono block">COLLEGE</span>
                      <span className="text-white font-medium truncate block">{submittedData.data.college}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 font-mono block">EVENT</span>
                      <span className="text-cyan-300 font-medium">{submittedData.event.title}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 font-mono block">VENUE & DATE</span>
                      <span className="text-white">{submittedData.event.venue.split(',')[0]} (Day {submittedData.event.day})</span>
                    </div>
                    {submittedData.data.teamName && (
                      <div className="col-span-2">
                        <span className="text-slate-500 font-mono block">TEAM NAME</span>
                        <span className="text-amber-300 font-medium">{submittedData.data.teamName} ({submittedData.data.teamMembersCount} Members)</span>
                      </div>
                    )}
                  </div>

                  <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
                    <span>Carry your college photo ID card during campus entry at SATI gate.</span>
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 ml-2" />
                  </div>
                </div>

                {/* Pass Actions */}
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="px-4 py-2 text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors flex items-center gap-1.5"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print / Save Badge</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors flex items-center gap-1.5"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Register Another Delegate</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Interactive Form */
              <form onSubmit={handleSubmit} className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 sm:p-8 backdrop-blur-md space-y-5">
                <div className="border-b border-slate-800 pb-4">
                  <h3 className="text-lg font-bold text-white font-display">
                    Participant Registration Form
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Fill out all details accurately. You will receive an instant digital confirmation pass.
                  </p>
                </div>

                {/* Full Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Full Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Aryan Sharma"
                      className={`w-full px-3.5 py-2.5 bg-slate-950 border rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none ${
                        errors.fullName ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-cyan-500'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Email Address <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. aryan@example.com"
                      className={`w-full px-3.5 py-2.5 bg-slate-950 border rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none ${
                        errors.email ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-cyan-500'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Mobile & Enrollment Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Mobile / WhatsApp (10 digits) <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 9876543210"
                      className={`w-full px-3.5 py-2.5 bg-slate-950 border rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none ${
                        errors.phone ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-cyan-500'
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Enrollment / Student Roll No.
                    </label>
                    <input
                      type="text"
                      value={formData.enrollmentNo}
                      onChange={(e) => setFormData({ ...formData, enrollmentNo: e.target.value })}
                      placeholder="e.g. 0108CS221045"
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                {/* College / Institution */}
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1.5">
                    College / Institute Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.college}
                    onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                    placeholder="College Name"
                    className={`w-full px-3.5 py-2.5 bg-slate-950 border rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none ${
                      errors.college ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-cyan-500'
                    }`}
                  />
                  {errors.college && (
                    <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.college}
                    </p>
                  )}
                </div>

                {/* Event Selection */}
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1.5">
                    Target Event <span className="text-rose-400">*</span>
                  </label>
                  <select
                    value={formData.selectedEventId}
                    onChange={(e) => setFormData({ ...formData, selectedEventId: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:border-cyan-500"
                  >
                    {TECNOVISION_EVENTS.map((evt) => (
                      <option key={evt.id} value={evt.id} className="bg-slate-950 text-white">
                        [{evt.category.toUpperCase()}] {evt.title} ({evt.date})
                      </option>
                    ))}
                  </select>
                  <div className="mt-1 text-[11px] text-slate-400 flex items-center gap-1.5">
                    <span>Venue: {selectedEvent.venue}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-cyan-400 font-mono">{selectedEvent.entryFee}</span>
                  </div>
                </div>

                {/* Conditional Team Details */}
                {isTeamEvent && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-950/60 border border-slate-800">
                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-1.5">
                        Team Name <span className="text-rose-400">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.teamName}
                        onChange={(e) => setFormData({ ...formData, teamName: e.target.value })}
                        placeholder="e.g. Apex MechBots"
                        className={`w-full px-3.5 py-2.5 bg-slate-900 border rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none ${
                          errors.teamName ? 'border-rose-500 focus:border-rose-500' : 'border-slate-800 focus:border-cyan-500'
                        }`}
                      />
                      {errors.teamName && (
                        <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.teamName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-1.5">
                        Number of Team Members
                      </label>
                      <select
                        value={formData.teamMembersCount}
                        onChange={(e) => setFormData({ ...formData, teamMembersCount: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:border-cyan-500"
                      >
                        <option value="2">2 Members</option>
                        <option value="3">3 Members</option>
                        <option value="4">4 Members</option>
                        <option value="5">5 Members (Squad)</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Special Notes or Queries */}
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1.5">
                    Special Hardware Requirements or Questions
                  </label>
                  <textarea
                    rows={2}
                    value={formData.specialNotes}
                    onChange={(e) => setFormData({ ...formData, specialNotes: e.target.value })}
                    placeholder="e.g. Need 3-phase AC socket for prototype testing / Hostel accommodation request"
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg shadow-sm shadow-cyan-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Delegate Registration</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Campus Info Column (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* SATI Campus Locator Card */}
            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 backdrop-blur-md">
              <h3 className="text-base font-bold text-white font-display mb-4 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400" />
                Festival Venue & Transit
              </h3>

              <div className="space-y-3.5 text-xs text-slate-300">
                <div>
                  <div className="text-[11px] font-mono text-slate-500">CAMPUS ADDRESS</div>
                  <div className="text-sm font-semibold text-white mt-0.5">
                    Samrat Ashok Technological Institute (SATI)
                  </div>
                  <div className="text-slate-400">Civil Lines, Vidisha, Madhya Pradesh - 464001</div>
                </div>

                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex items-start gap-2.5">
                  <Train className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">Railway Accessibility:</strong> Vidisha Railway Station is just 1.5 km away from campus. Regular autos and e-rickshaws connect from the station exit to SATI Main Gate (5 min transit).
                  </div>
                </div>

                <div className="border-t border-slate-800 pt-3 space-y-2">
                  <div className="flex items-center gap-2 text-slate-400">
                    <Phone className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>Helpline: {FESTIVAL_METADATA.helpline.phone} / {FESTIVAL_METADATA.helpline.whatsapp}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400">
                    <Mail className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>Support: {FESTIVAL_METADATA.helpline.email}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Crucial Instructions Banner */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 space-y-3">
              <div className="text-xs font-mono text-cyan-400 font-semibold uppercase tracking-wider">
                Festival Delegate Guidelines
              </div>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 font-bold">1.</span>
                  <span>Entry passes will be verified at the SATI main entrance security checkpoint along with physical college ID.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 font-bold">2.</span>
                  <span>Robotics teams must report to the Mechanical Workshop Pit by 08:30 AM for bot dimension and safety inspection.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 font-bold">3.</span>
                  <span>Outstation accommodation in SATI guest houses/hostels is available upon prior request via helpline.</span>
                </li>
              </ul>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

/**
 * TECNOVISION 2026 - Frontend Client Logic
 * Samrat Ashok Technological Institute (SATI), Vidisha
 */

// Application State
let festivalEvents = [];
let activeCategory = 'all';
let activeDay = 1;
let currentAdminToken = localStorage.getItem('sati_admin_token') || null;

document.addEventListener('DOMContentLoaded', () => {
  initCountdown();
  initMobileMenu();
  fetchEvents();
  initCategoryFilters();
  initSearch();
  initScheduleTabs();
  initDynamicRegistrationForm();
  initLoginAndDashboard();
});

/* ==========================================================================
   1. COUNTDOWN TIMER (Targeting 2 December 2026, 09:00 AM IST)
   ========================================================================== */
function initCountdown() {
  const targetDate = new Date('2026-12-02T09:00:00+05:30').getTime();

  function updateTimer() {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      document.getElementById('daysVal').textContent = '00';
      document.getElementById('hoursVal').textContent = '00';
      document.getElementById('minsVal').textContent = '00';
      document.getElementById('secsVal').textContent = '00';
      return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    document.getElementById('daysVal').textContent = String(days).padStart(2, '0');
    document.getElementById('hoursVal').textContent = String(hours).padStart(2, '0');
    document.getElementById('minsVal').textContent = String(minutes).padStart(2, '0');
    document.getElementById('secsVal').textContent = String(seconds).padStart(2, '0');
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

/* ==========================================================================
   2. MOBILE NAVIGATION DRAWER
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const drawer = document.getElementById('mobileDrawer');

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => {
      drawer.classList.toggle('open');
    });

    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
      });
    });
  }
}

/* ==========================================================================
   3. EVENT DATA FETCHING & RENDERING (GET /api/events)
   ========================================================================== */
async function fetchEvents() {
  const grid = document.getElementById('eventsGrid');
  try {
    const res = await fetch('/api/events');
    if (!res.ok) throw new Error('Failed to load event data');
    festivalEvents = await res.json();

    renderEventsGrid(festivalEvents);
    renderSchedule(activeDay);
    populateEventSelectOptions(festivalEvents);
  } catch (err) {
    console.error('Error fetching events:', err);
    if (grid) {
      grid.innerHTML = `
        <div class="loading-state">
          <p style="color: #f87171;">Unable to connect to SATI backend server. Please verify the server is running.</p>
        </div>
      `;
    }
  }
}

function renderEventsGrid(events) {
  const grid = document.getElementById('eventsGrid');
  if (!grid) return;

  const filtered = events.filter(evt => {
    const matchesCategory = (activeCategory === 'all') || (evt.category === activeCategory);
    const searchVal = (document.getElementById('eventSearchInput')?.value || '').toLowerCase().trim();
    const matchesSearch = !searchVal || 
      evt.name.toLowerCase().includes(searchVal) ||
      evt.description.toLowerCase().includes(searchVal) ||
      evt.venue.toLowerCase().includes(searchVal) ||
      evt.organizingClub.toLowerCase().includes(searchVal);

    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="loading-state">
        <p>No events found matching your search criteria.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(evt => {
    let themeClass = 'theme-engineering';
    if (evt.category === 'Robotics') themeClass = 'theme-robotics';
    else if (evt.category === 'Coding & Algorithms') themeClass = 'theme-coding';
    else if (evt.category === 'Research & Academics') themeClass = 'theme-research';
    else if (evt.category === 'Cultural & Music') themeClass = 'theme-music';
    else if (evt.category === 'Cultural & Performance') themeClass = 'theme-dance';

    return `
      <div class="event-card ${themeClass}">
        <div>
          <div class="event-card-header">
            <span class="event-card-cat">${evt.category}</span>
            <span>DAY ${evt.day}</span>
          </div>
          <h3 class="event-card-title">${escapeHtml(evt.name)}</h3>
          <div class="event-card-meta">
            <span>${evt.date}</span>
            <span>&middot;</span>
            <span>${evt.timeSlot}</span>
          </div>
          <p class="event-card-desc">${escapeHtml(evt.description)}</p>
          <div class="event-card-info">
            <div class="info-row">
              <strong>Venue:</strong>
              <span>${escapeHtml(evt.venue)}</span>
            </div>
            <div class="info-row">
              <strong>Club:</strong>
              <span>${escapeHtml(evt.organizingClub)}</span>
            </div>
            <div class="info-row">
              <strong>Team Size:</strong>
              <span>${escapeHtml(evt.teamSize)}</span>
            </div>
          </div>
        </div>
        <div class="event-card-footer">
          <button type="button" class="btn-outline btn-sm" onclick="openEventModal('${evt.id}')">
            View Details
          </button>
          <button type="button" class="btn-primary btn-sm" onclick="selectEventForRegistration('${evt.id}')">
            Register
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function initCategoryFilters() {
  const container = document.getElementById('categoryFilters');
  if (!container) return;

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    container.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    activeCategory = btn.getAttribute('data-category');
    renderEventsGrid(festivalEvents);
  });
}

function initSearch() {
  const searchInput = document.getElementById('eventSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      renderEventsGrid(festivalEvents);
    });
  }
}

/* ==========================================================================
   4. SCHEDULE SECTION (Accommodates Simultaneous & Overlapping Events)
   ========================================================================== */
function initScheduleTabs() {
  const day1Btn = document.getElementById('day1Tab');
  const day2Btn = document.getElementById('day2Tab');

  if (day1Btn && day2Btn) {
    day1Btn.addEventListener('click', () => {
      activeDay = 1;
      day1Btn.classList.add('active');
      day2Btn.classList.remove('active');
      renderSchedule(1);
    });

    day2Btn.addEventListener('click', () => {
      activeDay = 2;
      day2Btn.classList.add('active');
      day1Btn.classList.remove('active');
      renderSchedule(2);
    });
  }
}

function renderSchedule(day) {
  const timeline = document.getElementById('scheduleTimeline');
  if (!timeline) return;

  if (day === 1) {
    // 2 December 2026 Schedule
    timeline.innerHTML = `
      <!-- Morning Inception -->
      <div class="timeline-slot">
        <div class="slot-header">
          <div class="slot-time">09:00 AM – 10:30 AM</div>
          <span class="slot-badge">COMMON SESSION</span>
        </div>
        <div class="parallel-grid">
          <div class="parallel-card" style="grid-column: 1 / -1;">
            <h4 class="parallel-title">Grand Inaugural Ceremony & Keynote Address</h4>
            <div class="parallel-meta">
              <span><strong>Venue:</strong> Kailash Satyarthi Auditorium (Main Stage)</span>
              <span>Inauguration of Tecnovision 2026 and lighting of the lamp.</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Simultaneous Morning Competitions (10:45 AM - 01:30 PM) -->
      <div class="timeline-slot">
        <div class="slot-header">
          <div class="slot-time">10:45 AM – 01:30 PM</div>
          <span class="slot-badge">2 PARALLEL TRACKS</span>
        </div>
        <div class="parallel-grid">
          <div class="parallel-card" onclick="openEventModal('robo-rumble')">
            <h4 class="parallel-title">Robo Rumble (Combat Arena)</h4>
            <div class="parallel-meta">
              <span><strong>Venue:</strong> IT Garden Battle Arena</span>
              <span><strong>Club:</strong> Club FLUX</span>
              <span>Heavyweight & featherweight combat bouts inside steel cage.</span>
            </div>
          </div>
          <div class="parallel-card" onclick="openEventModal('model-presentation')">
            <h4 class="parallel-title">Model Presentation</h4>
            <div class="parallel-meta">
              <span><strong>Venue:</strong> Kailash Satyarthi Auditorium Foyer</span>
              <span><strong>Club:</strong> SATI Technical & Innovation Council</span>
              <span>Working hardware and prototype exhibition before jury.</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Lunch Intermission -->
      <div class="timeline-slot">
        <div class="slot-header">
          <div class="slot-time">01:30 PM – 02:30 PM</div>
          <span class="slot-badge">BREAK</span>
        </div>
        <div class="parallel-grid">
          <div class="parallel-card" style="grid-column: 1 / -1;">
            <h4 class="parallel-title">Lunch Intermission & Pit Recharging</h4>
            <div class="parallel-meta">
              <span><strong>Venue:</strong> Campus Canteen & Guest Dining</span>
              <span>Participant refreshment and bot maintenance window.</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Simultaneous Afternoon Tracks (With Overlapping Jamming Session) -->
      <div class="timeline-slot">
        <div class="slot-header">
          <div class="slot-time">02:30 PM – 06:00 PM</div>
          <span class="slot-badge">3 OVERLAPPING TRACKS</span>
        </div>
        <div class="parallel-grid">
          <div class="parallel-card" onclick="openEventModal('walking-bot')">
            <h4 class="parallel-title">Walking Bot Challenge</h4>
            <div class="parallel-meta">
              <span><strong>Time:</strong> 02:30 PM – 05:00 PM</span>
              <span><strong>Venue:</strong> IT Garden Outdoor Track</span>
              <span><strong>Club:</strong> Club FLUX</span>
              <span>Linkage walker race across rough terrain.</span>
            </div>
          </div>

          <div class="parallel-card" onclick="openEventModal('paper-presentation')">
            <h4 class="parallel-title">Paper Presentation</h4>
            <div class="parallel-meta">
              <span><strong>Time:</strong> 02:30 PM – 05:00 PM</span>
              <span><strong>Venue:</strong> ECE Department Seminar Hall</span>
              <span><strong>Club:</strong> SATI Research & Academic Council</span>
              <span>Technical research papers & jury defense.</span>
            </div>
          </div>

          <div class="parallel-card" onclick="openEventModal('jamming-session')" style="border-color: #fb7185;">
            <h4 class="parallel-title" style="color: #fda4af;">Jamming Session</h4>
            <div class="parallel-meta">
              <span><strong>Time:</strong> 4:00 PM – 06:00 PM (Sunset Overlap)</span>
              <span><strong>Venue:</strong> Civil Garden</span>
              <span><strong>Club:</strong> Swar (Music Club)</span>
              <span>Open-air acoustic instruments & live vocal sets.</span>
            </div>
          </div>
        </div>
      </div>
    `;
  } else {
    // 3 December 2026 Schedule
    timeline.innerHTML = `
      <!-- Morning Rover & Code Cracker Overlap (09:30 AM - 12:30 PM) -->
      <div class="timeline-slot">
        <div class="slot-header">
          <div class="slot-time">09:30 AM – 12:30 PM</div>
          <span class="slot-badge">2 PARALLEL TRACKS</span>
        </div>
        <div class="parallel-grid">
          <div class="parallel-card" onclick="openEventModal('roborace')">
            <h4 class="parallel-title">RoboRace: Death Valley Obstacle Sprint</h4>
            <div class="parallel-meta">
              <span><strong>Time:</strong> 09:30 AM – 12:30 PM</span>
              <span><strong>Venue:</strong> Mechanical Workshop Yard</span>
              <span><strong>Club:</strong> Club FLUX & SAE SATI</span>
              <span>High-speed all-terrain rover navigation through ramps, chicanes, and gravel pits.</span>
            </div>
          </div>

          <div class="parallel-card" onclick="openEventModal('code-cracker')" style="border-color: #38bdf8;">
            <h4 class="parallel-title" style="color: #7dd3fc;">Code Cracker</h4>
            <div class="parallel-meta">
              <span><strong>Time:</strong> 10:30 AM – 12:30 PM (Morning Overlap)</span>
              <span><strong>Venue:</strong> VVNCC Lab</span>
              <span><strong>Club:</strong> Coding Club</span>
              <span>Rapid code debugging, error hunting, and algorithmic problem-solving sprint.</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Lunch Break -->
      <div class="timeline-slot">
        <div class="slot-header">
          <div class="slot-time">12:30 PM – 01:30 PM</div>
          <span class="slot-badge">BREAK</span>
        </div>
        <div class="parallel-grid">
          <div class="parallel-card" style="grid-column: 1 / -1;">
            <h4 class="parallel-title">Jury Deliberation & Lunch Break</h4>
            <div class="parallel-meta">
              <span><strong>Venue:</strong> Central Dining Hall</span>
              <span>Refueling and score tabulations for final rounds.</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Afternoon Overlapping Championships -->
      <div class="timeline-slot">
        <div class="slot-header">
          <div class="slot-time">01:30 PM – 05:00 PM</div>
          <span class="slot-badge">2 CONCURRENT FINALS</span>
        </div>
        <div class="parallel-grid">
          <div class="parallel-card" onclick="openEventModal('robo-rumble-finals')">
            <h4 class="parallel-title">Robo Rumble: Grand Championship</h4>
            <div class="parallel-meta">
              <span><strong>Time:</strong> 01:30 PM – 04:30 PM</span>
              <span><strong>Venue:</strong> IT Garden Main Arena</span>
              <span><strong>Club:</strong> Club FLUX</span>
              <span>Sudden-death combat finals to determine the champion bot.</span>
            </div>
          </div>

          <div class="parallel-card" onclick="openEventModal('dance-competition')" style="border-color: #34d399;">
            <h4 class="parallel-title" style="color: #6ee7b7;">Dance Competition</h4>
            <div class="parallel-meta">
              <span><strong>Time:</strong> 3:00 PM – 05:00 PM (Afternoon Overlap)</span>
              <span><strong>Venue:</strong> Smart Classroom</span>
              <span><strong>Club:</strong> RDC</span>
              <span>Solo, duo, and group choreography showcase before jury.</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Grand Valedictory Ceremony -->
      <div class="timeline-slot">
        <div class="slot-header">
          <div class="slot-time">05:30 PM – 07:00 PM</div>
          <span class="slot-badge">VALEDICTORY</span>
        </div>
        <div class="parallel-grid">
          <div class="parallel-card" style="grid-column: 1 / -1;">
            <h4 class="parallel-title">Grand Valedictory Ceremony & Citation Distribution</h4>
            <div class="parallel-meta">
              <span><strong>Venue:</strong> Kailash Satyarthi Auditorium (Main Stage)</span>
              <span>Honoring winning delegates, project teams, and student organizing committees.</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }
}

/* ==========================================================================
   5. EVENT DETAILS POPUP MODAL
   ========================================================================== */
function openEventModal(eventId) {
  const event = festivalEvents.find(e => e.id === eventId);
  if (!event) return;

  const backdrop = document.getElementById('eventModalBackdrop');
  const meta = document.getElementById('modalEventMeta');
  const title = document.getElementById('modalEventTitle');
  const body = document.getElementById('modalEventBody');
  const regBtn = document.getElementById('modalRegisterBtn');

  meta.textContent = `DAY ${event.day} · ${event.category.toUpperCase()} · ${event.date}`;
  title.textContent = event.name;

  const rulesList = (event.rules || []).map(r => `<li>${escapeHtml(r)}</li>`).join('');
  const students = (event.studentCoordinators || []).join(', ') || 'Not provided';

  body.innerHTML = `
    <div class="modal-field">
      <div class="modal-field-title">Description</div>
      <div class="modal-field-content">${escapeHtml(event.description)}</div>
    </div>

    <div class="modal-field">
      <div class="modal-field-title">Schedule & Location</div>
      <div class="modal-field-content">
        <strong>Time:</strong> ${event.timeSlot}<br>
        <strong>Venue:</strong> ${escapeHtml(event.venue)} (SATI Campus)
      </div>
    </div>

    <div class="modal-field">
      <div class="modal-field-title">Rules & Guidelines</div>
      <ul class="modal-rules-list">
        ${rulesList}
      </ul>
    </div>

    <div class="modal-field">
      <div class="modal-field-title">Registration Instructions</div>
      <div class="modal-field-content">${escapeHtml(event.registrationInstructions || 'Not provided')}</div>
    </div>

    <div class="modal-field">
      <div class="modal-field-title">Organizers & Student Leads</div>
      <div class="modal-field-content">
        <strong>Organizing Club:</strong> ${escapeHtml(event.organizingClub)}<br>
        <strong>Student Leads:</strong> ${escapeHtml(students)}
      </div>
    </div>
  `;

  regBtn.onclick = () => {
    backdrop.style.display = 'none';
    selectEventForRegistration(event.id);
  };

  backdrop.style.display = 'flex';
}

function closeEventModal() {
  const backdrop = document.getElementById('eventModalBackdrop');
  if (backdrop) backdrop.style.display = 'none';
}

document.getElementById('modalCloseBtn')?.addEventListener('click', closeEventModal);
document.getElementById('modalDismissBtn')?.addEventListener('click', closeEventModal);
document.getElementById('eventModalBackdrop')?.addEventListener('click', (e) => {
  if (e.target.id === 'eventModalBackdrop') closeEventModal();
});

/* ==========================================================================
   6. REGISTRATION LOGIC WITH DYNAMIC MEMBER FIELDS (POST /api/register)
   ========================================================================== */
function populateEventSelectOptions(events) {
  const select = document.getElementById('eventSelect');
  if (!select) return;

  select.innerHTML = '<option value="" disabled selected>Choose an event...</option>' +
    events.map(e => `<option value="${e.id}">[${e.category}] ${escapeHtml(e.name)} (${e.date})</option>`).join('');
}

function selectEventForRegistration(eventId) {
  const select = document.getElementById('eventSelect');
  if (select) {
    select.value = eventId;
  }
  const regSection = document.getElementById('register');
  if (regSection) {
    regSection.scrollIntoView({ behavior: 'smooth' });
  }
}

function initDynamicRegistrationForm() {
  const numMembersSelect = document.getElementById('numMembersSelect');
  const teamNameGroup = document.getElementById('teamNameGroup');
  const teamNameInput = document.getElementById('teamNameInput');

  const m2Fieldset = document.getElementById('member2Fieldset');
  const m3Fieldset = document.getElementById('member3Fieldset');
  const m4Fieldset = document.getElementById('member4Fieldset');

  const m2Inputs = m2Fieldset ? m2Fieldset.querySelectorAll('input') : [];
  const m3Inputs = m3Fieldset ? m3Fieldset.querySelectorAll('input') : [];
  const m4Inputs = m4Fieldset ? m4Fieldset.querySelectorAll('input') : [];

  function updateDynamicFields(count) {
    const num = parseInt(count, 10);

    if (num > 1) {
      teamNameGroup.style.display = 'block';
      teamNameInput.setAttribute('required', 'required');
    } else {
      teamNameGroup.style.display = 'none';
      teamNameInput.removeAttribute('required');
      teamNameInput.value = '';
    }

    if (num >= 2) {
      m2Fieldset.style.display = 'block';
      document.getElementById('m2_name').setAttribute('required', 'required');
      document.getElementById('m2_email').setAttribute('required', 'required');
      document.getElementById('m2_phone').setAttribute('required', 'required');
    } else {
      m2Fieldset.style.display = 'none';
      m2Inputs.forEach(i => { i.removeAttribute('required'); i.value = ''; });
    }

    if (num >= 3) {
      m3Fieldset.style.display = 'block';
      document.getElementById('m3_name').setAttribute('required', 'required');
      document.getElementById('m3_email').setAttribute('required', 'required');
      document.getElementById('m3_phone').setAttribute('required', 'required');
    } else {
      m3Fieldset.style.display = 'none';
      m3Inputs.forEach(i => { i.removeAttribute('required'); i.value = ''; });
    }

    if (num >= 4) {
      m4Fieldset.style.display = 'block';
      document.getElementById('m4_name').setAttribute('required', 'required');
      document.getElementById('m4_email').setAttribute('required', 'required');
      document.getElementById('m4_phone').setAttribute('required', 'required');
    } else {
      m4Fieldset.style.display = 'none';
      m4Inputs.forEach(i => { i.removeAttribute('required'); i.value = ''; });
    }
  }

  if (numMembersSelect) {
    numMembersSelect.addEventListener('change', (e) => {
      updateDynamicFields(e.target.value);
    });
  }

  const form = document.getElementById('festivalRegistrationForm');
  const errorBox = document.getElementById('formErrorMessage');
  const successPass = document.getElementById('registrationSuccessPass');
  const passDetails = document.getElementById('passDetailsContent');
  const registerAnotherBtn = document.getElementById('registerAnotherBtn');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      errorBox.style.display = 'none';

      const eventId = document.getElementById('eventSelect').value;
      const targetEvent = festivalEvents.find(ev => ev.id === eventId);
      const college = document.getElementById('collegeInput').value.trim();
      const numMembers = parseInt(numMembersSelect.value, 10);
      const teamName = teamNameInput.value.trim();
      const specialNotes = document.getElementById('specialNotesInput').value.trim();

      if (!eventId || !targetEvent) {
        showError('Please choose an event to register for.');
        return;
      }
      if (!college) {
        showError('Please enter your college name.');
        return;
      }

      const members = [];

      // Member 1
      members.push({
        name: document.getElementById('m1_name').value.trim(),
        email: document.getElementById('m1_email').value.trim(),
        phone: document.getElementById('m1_phone').value.trim(),
        rollNo: document.getElementById('m1_roll').value.trim(),
      });

      // Member 2
      if (numMembers >= 2) {
        members.push({
          name: document.getElementById('m2_name').value.trim(),
          email: document.getElementById('m2_email').value.trim(),
          phone: document.getElementById('m2_phone').value.trim(),
          rollNo: document.getElementById('m2_roll').value.trim(),
        });
      }

      // Member 3
      if (numMembers >= 3) {
        members.push({
          name: document.getElementById('m3_name').value.trim(),
          email: document.getElementById('m3_email').value.trim(),
          phone: document.getElementById('m3_phone').value.trim(),
          rollNo: document.getElementById('m3_roll').value.trim(),
        });
      }

      // Member 4
      if (numMembers >= 4) {
        members.push({
          name: document.getElementById('m4_name').value.trim(),
          email: document.getElementById('m4_email').value.trim(),
          phone: document.getElementById('m4_phone').value.trim(),
          rollNo: document.getElementById('m4_roll').value.trim(),
        });
      }

      const payload = {
        eventId,
        eventName: targetEvent.name,
        college,
        teamName: numMembers > 1 ? teamName : null,
        numberOfMembers: numMembers,
        members,
        specialNotes,
      };

      try {
        const response = await fetch('/api/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || 'Failed to submit registration');
        }

        const reg = result.registration;
        form.style.display = 'none';
        successPass.style.display = 'block';

        passDetails.innerHTML = `
          <div class="pass-row">
            <span>Pass ID</span>
            <span style="font-family: var(--font-mono); color: var(--accent-cyan);">${reg.id}</span>
          </div>
          <div class="pass-row">
            <span>Event</span>
            <span>${escapeHtml(reg.eventName)}</span>
          </div>
          <div class="pass-row">
            <span>College</span>
            <span>${escapeHtml(reg.college)}</span>
          </div>
          ${reg.teamName ? `
            <div class="pass-row">
              <span>Team Name</span>
              <span style="color: var(--accent-amber);">${escapeHtml(reg.teamName)} (${reg.numberOfMembers} Members)</span>
            </div>
          ` : ''}
          <div class="pass-row">
            <span>Primary Contact</span>
            <span>${escapeHtml(reg.members[0].name)} (${escapeHtml(reg.members[0].phone)})</span>
          </div>
          <div class="pass-row">
            <span>Registration Time</span>
            <span>${reg.timestamp}</span>
          </div>
          <div style="margin-top: 0.75rem; padding-top: 0.75rem; border-top: 1px dashed #334155;">
            <strong style="color: #94a3b8; font-size: 0.75rem; display: block; margin-bottom: 0.25rem;">REGISTERED TEAM MEMBERS:</strong>
            <ol style="padding-left: 1.25rem; font-size: 0.8rem; color: #cbd5e1;">
              ${reg.members.map((m, idx) => `<li>${escapeHtml(m.name)} &middot; <span style="color: #94a3b8;">${escapeHtml(m.email)}</span></li>`).join('')}
            </ol>
          </div>
        `;

      } catch (err) {
        showError(err.message);
      }
    });
  }

  if (registerAnotherBtn) {
    registerAnotherBtn.addEventListener('click', () => {
      form.reset();
      updateDynamicFields(1);
      form.style.display = 'block';
      successPass.style.display = 'none';
      errorBox.style.display = 'none';
    });
  }

  function showError(msg) {
    if (errorBox) {
      errorBox.textContent = msg;
      errorBox.style.display = 'block';
    }
  }
}

/* ==========================================================================
   7. SATI CLUB ADMIN LOGIN & DASHBOARD (POST /api/login, GET /api/admin/registrations)
   ========================================================================== */
function initLoginAndDashboard() {
  const loginModal = document.getElementById('loginModalBackdrop');
  const openLoginBtn = document.getElementById('openLoginBtn');
  const mobileLoginBtn = document.getElementById('mobileLoginBtn');
  const footerLoginBtn = document.getElementById('footerLoginBtn');
  const loginCloseBtn = document.getElementById('loginModalCloseBtn');
  const loginDismissBtn = document.getElementById('loginDismissBtn');
  const loginForm = document.getElementById('adminLoginForm');
  const loginError = document.getElementById('loginErrorMessage');

  const publicView = document.getElementById('publicView');
  const dashboardView = document.getElementById('adminDashboardView');
  const adminLogoutBtn = document.getElementById('adminLogoutBtn');
  const adminRefreshBtn = document.getElementById('adminRefreshBtn');
  const backToSiteBtn = document.getElementById('backToSiteBtn');

  function openModal() {
    if (loginModal) {
      loginError.style.display = 'none';
      loginModal.style.display = 'flex';
      document.getElementById('adminIdInput').value = 'satiengg.in';
      document.getElementById('adminPasswordInput').value = '12345678';
    }
  }

  function closeModal() {
    if (loginModal) loginModal.style.display = 'none';
  }

  if (openLoginBtn) openLoginBtn.addEventListener('click', openModal);
  if (mobileLoginBtn) mobileLoginBtn.addEventListener('click', openModal);
  if (footerLoginBtn) footerLoginBtn.addEventListener('click', openModal);
  if (loginCloseBtn) loginCloseBtn.addEventListener('click', closeModal);
  if (loginDismissBtn) loginDismissBtn.addEventListener('click', closeModal);

  if (loginModal) {
    loginModal.addEventListener('click', (e) => {
      if (e.target.id === 'loginModalBackdrop') closeModal();
    });
  }

  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      loginError.style.display = 'none';

      const id = document.getElementById('adminIdInput').value.trim();
      const password = document.getElementById('adminPasswordInput').value.trim();

      try {
        const res = await fetch('/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id, password }),
        });

        const data = await res.json();

        if (!res.ok || !data.success) {
          throw new Error(data.error || 'Authentication failed');
        }

        currentAdminToken = data.token;
        localStorage.setItem('sati_admin_token', currentAdminToken);
        closeModal();
        showAdminDashboard();

      } catch (err) {
        if (loginError) {
          loginError.textContent = err.message;
          loginError.style.display = 'block';
        }
      }
    });
  }

  async function showAdminDashboard() {
    if (publicView) publicView.style.display = 'none';
    if (dashboardView) {
      dashboardView.style.display = 'block';
      window.scrollTo(0, 0);
    }
    await loadAdminRegistrations();
  }

  function hideAdminDashboard() {
    if (dashboardView) dashboardView.style.display = 'none';
    if (publicView) {
      publicView.style.display = 'block';
      window.scrollTo(0, 0);
    }
  }

  if (adminLogoutBtn) {
    adminLogoutBtn.addEventListener('click', () => {
      currentAdminToken = null;
      localStorage.removeItem('sati_admin_token');
      hideAdminDashboard();
    });
  }

  if (backToSiteBtn) {
    backToSiteBtn.addEventListener('click', hideAdminDashboard);
  }

  if (adminRefreshBtn) {
    adminRefreshBtn.addEventListener('click', loadAdminRegistrations);
  }
}

async function loadAdminRegistrations() {
  if (!currentAdminToken) return;

  const totalRegsEl = document.getElementById('adminTotalRegs');
  const totalPartEl = document.getElementById('adminTotalParticipants');
  const activeEventsEl = document.getElementById('adminActiveEvents');
  const statsGrid = document.getElementById('adminEventStatsGrid');
  const tableBody = document.getElementById('adminTableBody');

  try {
    const res = await fetch('/api/admin/registrations', {
      headers: {
        'Authorization': `Bearer ${currentAdminToken}`,
      },
    });

    if (!res.ok) throw new Error('Failed to load registrations data');
    const data = await res.json();

    if (totalRegsEl) totalRegsEl.textContent = data.totalRegistrations;
    if (totalPartEl) totalPartEl.textContent = data.totalParticipants;
    if (activeEventsEl) activeEventsEl.textContent = Object.keys(data.eventStats || {}).length;

    if (statsGrid) {
      const allEventsMap = {};
      festivalEvents.forEach(e => {
        allEventsMap[e.name] = { teams: 0, totalParticipants: 0 };
      });

      Object.keys(data.eventStats || {}).forEach(k => {
        allEventsMap[k] = data.eventStats[k];
      });

      statsGrid.innerHTML = Object.keys(allEventsMap).map(eName => {
        const stats = allEventsMap[eName] || { teams: 0, totalParticipants: 0 };
        return `
          <div class="event-stat-box">
            <div class="event-stat-name">${escapeHtml(eName)}</div>
            <div class="event-stat-numbers">
              <span>Registrations: <strong>${stats.teams}</strong></span>
              <span class="event-stat-count">Participants: <strong>${stats.totalParticipants}</strong></span>
            </div>
          </div>
        `;
      }).join('');
    }

    if (tableBody) {
      if (data.registrations.length === 0) {
        tableBody.innerHTML = `
          <tr>
            <td colspan="8" style="text-align: center; padding: 2rem; color: #64748b;">
              No registrations recorded yet. Submit an entry via the public registration form to see it reflected here in real time.
            </td>
          </tr>
        `;
        return;
      }

      tableBody.innerHTML = data.registrations.map(reg => {
        const primary = reg.members[0] || {};
        const others = reg.members.slice(1).map(m => escapeHtml(m.name)).join(', ') || '—';

        return `
          <tr>
            <td><code class="code-pill">${reg.id}</code></td>
            <td><strong>${escapeHtml(reg.eventName)}</strong></td>
            <td>${escapeHtml(reg.college)}</td>
            <td>${reg.teamName ? escapeHtml(reg.teamName) : '<span style="color: #64748b;">Solo</span>'}</td>
            <td><span style="font-weight: 700; color: #38bdf8;">${reg.numberOfMembers}</span></td>
            <td>
              <strong>${escapeHtml(primary.name || '—')}</strong><br>
              <small style="color: #94a3b8;">${escapeHtml(primary.email || '')}</small><br>
              <small style="color: #94a3b8;">${escapeHtml(primary.phone || '')}</small>
            </td>
            <td>${others}</td>
            <td style="white-space: nowrap; font-family: var(--font-mono); font-size: 0.75rem;">${reg.timestamp}</td>
          </tr>
        `;
      }).join('');
    }

  } catch (err) {
    console.error('Failed to load admin records:', err);
    alert('Session expired or unauthorized. Please log in again.');
  }
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

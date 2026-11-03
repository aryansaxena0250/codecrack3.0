import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend assets from public directory
app.use(express.static(path.join(__dirname, 'public')));

const EVENTS_FILE = path.join(__dirname, 'events.json');
const REGISTRATIONS_FILE = path.join(__dirname, 'registrations.json');

// Helper to ensure registrations.json exists
function readRegistrations() {
  try {
    if (!fs.existsSync(REGISTRATIONS_FILE)) {
      fs.writeFileSync(REGISTRATIONS_FILE, JSON.stringify([], null, 2), 'utf-8');
      return [];
    }
    const data = fs.readFileSync(REGISTRATIONS_FILE, 'utf-8');
    return JSON.parse(data || '[]');
  } catch (err) {
    console.error('Error reading registrations file:', err);
    return [];
  }
}

function writeRegistrations(data) {
  fs.writeFileSync(REGISTRATIONS_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

// 1. GET /api/events
app.get('/api/events', (req, res) => {
  try {
    if (!fs.existsSync(EVENTS_FILE)) {
      return res.status(404).json({ error: 'Events data file not found' });
    }
    const raw = fs.readFileSync(EVENTS_FILE, 'utf-8');
    const events = JSON.parse(raw);
    res.json(events);
  } catch (err) {
    console.error('Failed to load events:', err);
    res.status(500).json({ error: 'Failed to retrieve events data' });
  }
});

// 2. POST /api/register
app.post('/api/register', (req, res) => {
  try {
    const {
      eventId,
      eventName,
      college,
      teamName,
      numberOfMembers,
      members,
      specialNotes,
    } = req.body;

    // Validation
    if (!eventId || !eventName) {
      return res.status(400).json({ error: 'Event selection is required' });
    }
    if (!college || college.trim().length < 2) {
      return res.status(400).json({ error: 'College / Institution name is required' });
    }
    if (!members || !Array.isArray(members) || members.length === 0) {
      return res.status(400).json({ error: 'At least Member 1 details are required' });
    }

    // Validate each member provided
    const numMembers = parseInt(numberOfMembers, 10) || members.length || 1;
    for (let i = 0; i < numMembers; i++) {
      const member = members[i];
      if (!member || !member.name || member.name.trim().length < 2) {
        return res.status(400).json({ error: `Member ${i + 1} name is required` });
      }
      if (!member.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(member.email)) {
        return res.status(400).json({ error: `Member ${i + 1} valid email is required` });
      }
      if (!member.phone || !/^[0-9]{10}$/.test(member.phone.replace(/[\s-]/g, ''))) {
        return res.status(400).json({ error: `Member ${i + 1} 10-digit mobile number is required` });
      }
    }

    if (numMembers > 1 && (!teamName || teamName.trim().length < 2)) {
      return res.status(400).json({ error: 'Team name is required for team registrations' });
    }

    const registrations = readRegistrations();
    const passCode = Math.floor(10000 + Math.random() * 90000);
    const registrationId = `TV26-REG-${passCode}`;
    const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

    const newRecord = {
      id: registrationId,
      timestamp,
      eventId,
      eventName,
      college: college.trim(),
      teamName: numMembers > 1 ? teamName.trim() : null,
      numberOfMembers: numMembers,
      members: members.slice(0, numMembers),
      specialNotes: (specialNotes || '').trim(),
    };

    registrations.push(newRecord);
    writeRegistrations(registrations);

    res.status(201).json({
      success: true,
      message: 'Registration recorded successfully',
      registration: newRecord,
    });
  } catch (err) {
    console.error('Registration processing error:', err);
    res.status(500).json({ error: 'Server error while processing registration' });
  }
});

// 3. POST /api/login (Hardcoded prototype credentials)
app.post('/api/login', (req, res) => {
  const { id, password } = req.body;

  if (id === 'satiengg.in' && password === '12345678') {
    return res.json({
      success: true,
      token: 'sati_admin_auth_token_2026',
      user: {
        id: 'satiengg.in',
        role: 'Club Administrator',
        institution: 'Samrat Ashok Technological Institute (SATI)',
      },
    });
  }

  return res.status(401).json({
    success: false,
    error: 'Invalid credentials. Please verify your SATI ID and Password.',
  });
});

// 4. GET /api/admin/registrations
app.get('/api/admin/registrations', (req, res) => {
  // Check authorization header or token query
  const authHeader = req.headers.authorization;
  const tokenQuery = req.query.token;

  if (authHeader === 'Bearer sati_admin_auth_token_2026' || tokenQuery === 'sati_admin_auth_token_2026') {
    const registrations = readRegistrations();

    // Calculate event breakdown metrics
    const eventStats = {};
    registrations.forEach((reg) => {
      const eName = reg.eventName || reg.eventId;
      if (!eventStats[eName]) {
        eventStats[eName] = {
          teams: 0,
          totalParticipants: 0,
        };
      }
      eventStats[eName].teams += 1;
      eventStats[eName].totalParticipants += parseInt(reg.numberOfMembers, 10) || 1;
    });

    return res.json({
      success: true,
      totalRegistrations: registrations.length,
      totalParticipants: registrations.reduce((acc, r) => acc + (parseInt(r.numberOfMembers, 10) || 1), 0),
      eventStats,
      registrations,
    });
  }

  return res.status(403).json({
    success: false,
    error: 'Access denied. Valid administrator session required.',
  });
});

// Fallback route for SPA
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start Express server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`TECNOVISION 2026 server running at http://0.0.0.0:${PORT}`);
});

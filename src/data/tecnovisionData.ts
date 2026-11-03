/**
 * TECNOVISION 2026 - Extracted and Filtered Event Data
 * Samrat Ashok Technological Institute (SATI), Vidisha, Madhya Pradesh
 * Dates: 2 December 2026 – 3 December 2026
 * Tagline: "Challenge the Vision. Change the World."
 */

export interface EventItem {
  id: string;
  name: string;
  category: string;
  day: number;
  date: string;
  startTime: string;
  endTime: string;
  timeSlot: string;
  venue: string;
  organizingClub: string;
  studentCoordinators: string[];
  description: string;
  rules: string[];
  teamSize: string;
  entryFee: string;
  registrationInstructions: string;
  overlapsWith?: string[];
}

export interface ClubItem {
  id: string;
  name: string;
  badge: string;
  tagline: string;
  description: string;
  studentLead: string;
  role: string;
  colorScheme: 'amber' | 'cyan' | 'indigo' | 'emerald' | 'pink';
}

export const FESTIVAL_METADATA = {
  name: "TECNOVISION 2026",
  college: "Samrat Ashok Technological Institute (SATI)",
  location: "Vidisha, Madhya Pradesh - 464001, India",
  tagline: "Challenge the Vision. Change the World.",
  dates: "2 December 2026 – 3 December 2026",
  startDate: "2026-12-02T09:00:00+05:30",
  endDate: "2026-12-03T19:00:00+05:30",
  helpline: {
    email: "tecnovision@satiengg.in",
    phone: "+91 7592 250121",
    whatsapp: "+91 94251 88412",
    campusAddress: "SATI Campus, Civil Lines, Vidisha, Madhya Pradesh - 464001",
    railwayProximity: "1.5 km from Vidisha Junction (Bhopal-Bina Main Line)",
  }
};

export const TECNOVISION_EVENTS: EventItem[] = [
  {
    id: "robo-rumble",
    name: "Robo Rumble",
    category: "Robotics",
    day: 1,
    date: "2 December 2026",
    startTime: "10:45 AM",
    endTime: "01:30 PM",
    timeSlot: "10:45 AM – 01:30 PM",
    venue: "IT Garden Battle Arena",
    organizingClub: "Club FLUX",
    studentCoordinators: ["Aditya Sharma", "Tanmay Verma"],
    description: "High-octane custom combat robotics competition inside an enclosed steel arena testing mechanical torque, pneumatic speed, and driver control.",
    rules: [
      "Maximum bot weight: 15kg (featherweight) or 30kg (combat class).",
      "Wireless control frequency must be 2.4 GHz only with failsafe.",
      "Matches last 3 minutes or until knockout/immobilization.",
      "Flame throwers, liquid projectiles, and radio jamming are strictly prohibited."
    ],
    teamSize: "2–5 Members",
    entryFee: "Free for SATI students / Nominal registration for external teams",
    registrationInstructions: "Pre-registration mandatory with bot technical specification sheet. Bot safety inspection begins at 08:30 AM at the workshop pit.",
    overlapsWith: ["model-presentation"]
  },
  {
    id: "model-presentation",
    name: "Model Presentation",
    category: "Engineering & Innovation",
    day: 1,
    date: "2 December 2026",
    startTime: "10:45 AM",
    endTime: "01:30 PM",
    timeSlot: "10:45 AM – 01:30 PM",
    venue: "Kailash Satyarthi Auditorium Foyer",
    organizingClub: "SATI Technical & Innovation Council",
    studentCoordinators: ["Shreya Joshi", "Naman Agrawal"],
    description: "Exhibition of functional engineering prototypes, electromechanical innovations, and scientific working models evaluated by academic jurors.",
    rules: [
      "Each team is allotted a standard 6x3 ft demonstration table with 230V AC socket.",
      "8-minute live jury demonstration followed by 4 minutes of technical Q&A.",
      "A printed A1 poster highlighting block diagrams and schematics is mandatory.",
      "Functional working demonstration carries primary evaluation weight."
    ],
    teamSize: "1–4 Members",
    entryFee: "Free for registered delegates",
    registrationInstructions: "Project abstract and circuit schematic must be submitted during registration. Display tables allotted on first-come basis.",
    overlapsWith: ["robo-rumble"]
  },
  {
    id: "walking-bot",
    name: "Walking Bot Challenge",
    category: "Robotics",
    day: 1,
    date: "2 December 2026",
    startTime: "02:30 PM",
    endTime: "05:00 PM",
    timeSlot: "02:30 PM – 05:00 PM",
    venue: "IT Garden Outdoor Track",
    organizingClub: "Club FLUX",
    studentCoordinators: ["Rohan Mehta", "Pooja Kushwaha"],
    description: "Biomimetic and legged robotics trial demanding bipedal, quadrupedal, or hexapod locomotion across rough gravel, steps, and ramp obstacles.",
    rules: [
      "Robots must propel themselves purely via mechanical legs (no wheels or tracks allowed).",
      "Maximum dimensions: 40cm x 40cm x 40cm, weight under 5kg.",
      "Course contains gravel, speed breakers, a 15-degree incline, and step thresholds.",
      "2 attempts permitted; fastest clean traversal time determines ranking."
    ],
    teamSize: "1–3 Members",
    entryFee: "Free for all registered participants",
    registrationInstructions: "Bots must be registered and verified at the arena registration booth 30 minutes before kick-off.",
    overlapsWith: ["paper-presentation", "jamming-session"]
  },
  {
    id: "paper-presentation",
    name: "Paper Presentation",
    category: "Research & Paper",
    day: 1,
    date: "2 December 2026",
    startTime: "02:30 PM",
    endTime: "05:30 PM",
    timeSlot: "02:30 PM – 05:30 PM",
    venue: "ECE Seminar Hall",
    organizingClub: "SATI Research & Academic Cell",
    studentCoordinators: ["Akash Saxena", "Priyanka Patel"],
    description: "Scholarly symposium for original engineering research covering Embedded Systems, Green Energy, Sustainable Civil Infrastructure, and Smart Networks.",
    rules: [
      "Manuscripts must conform to standard academic double-column format (4 to 6 pages).",
      "Oral presentation duration: 10 minutes presentation + 3 minutes defense Q&A.",
      "Plagiarism strictly checked; similarity threshold must be under 15%.",
      "Presenting authors receive official certificates of research presentation."
    ],
    teamSize: "1–3 Authors",
    entryFee: "Free for collegiate delegates",
    registrationInstructions: "Full PDF manuscript must be uploaded with team registration. Bring 2 printed hard copies for session chairs.",
    overlapsWith: ["walking-bot", "jamming-session"]
  },
  {
    id: "jamming-session",
    name: "Jamming Session",
    category: "Cultural & Musical",
    day: 1,
    date: "2 December 2026",
    startTime: "04:00 PM",
    endTime: "06:30 PM",
    timeSlot: "04:00 PM – 06:30 PM",
    venue: "Civil Garden",
    organizingClub: "Swar",
    studentCoordinators: ["Ritwik Sen (Lead Vocalist, Swar)", "Ananya Dixit"],
    description: "An open-air acoustic and electric music session under the campus canopy, featuring collaborative student bands, unplugged sets, and rhythm jams.",
    rules: [
      "Open to solo musicians, duos, and full live ensembles.",
      "Standard PA system, stage mics, and drum kit provided on-site.",
      "Acoustic and electric instruments welcomed (bring your own instruments/patch cords).",
      "Song choice must maintain campus decorum."
    ],
    teamSize: "1–8 Performers",
    entryFee: "Free entry for all festival badge holders",
    registrationInstructions: "Slot registration on first-come basis at the Civil Garden sound desk from 03:00 PM.",
    overlapsWith: ["walking-bot", "paper-presentation"]
  },
  {
    id: "roborace",
    name: "RoboRace",
    category: "Robotics",
    day: 2,
    date: "3 December 2026",
    startTime: "09:30 AM",
    endTime: "01:00 PM",
    timeSlot: "09:30 AM – 01:00 PM",
    venue: "Mechanical Workshop Yard",
    organizingClub: "Club FLUX",
    studentCoordinators: ["Aditya Sharma", "Vikram Rathore"],
    description: "High-velocity obstacle circuit demanding precision steering through chicanes, bridge ramps, sand traps, and speed straights.",
    rules: [
      "Maximum vehicle footprint: 30cm x 30cm x 25cm; weight limit: 4kg.",
      "Both wired and wireless (2.4 GHz) bots are permitted.",
      "Track penalty: +5 seconds added per lane exit; 3 manual hand-touches maximum.",
      "Fastest aggregate lap timing across qualifying and finals decides victory."
    ],
    teamSize: "2–4 Members",
    entryFee: "Free for all registered collegiate teams",
    registrationInstructions: "Track trials begin at 08:30 AM. Registered pilots must report with transmitter equipment.",
    overlapsWith: ["code-cracker"]
  },
  {
    id: "code-cracker",
    name: "Code Cracker",
    category: "Coding & Logic",
    day: 2,
    date: "3 December 2026",
    startTime: "10:30 AM",
    endTime: "01:30 PM",
    timeSlot: "10:30 AM – 01:30 PM",
    venue: "VVNCC Lab (Virtual & Network Computing Center)",
    organizingClub: "Coding Club",
    studentCoordinators: ["Kunal Deshmukh", "Sneha Tiwari"],
    description: "Competitive algorithmic puzzle sprint and speed debugging contest challenging contestants on data structures, bitwise logic, and code optimization.",
    rules: [
      "Round 1: Rapid-fire syntax puzzle & code comprehension blitz (45 mins).",
      "Round 2: Algorithmic problem solving and edge-case debugging (75 mins).",
      "Permitted languages: C++, Java, Python, and C.",
      "No external internet, mobile devices, or generative tools allowed during contest."
    ],
    teamSize: "1–2 Members",
    entryFee: "Free for all festival attendees",
    registrationInstructions: "Online pre-registration ensures lab terminal allotment. On-spot entries subject to seat availability.",
    overlapsWith: ["roborace"]
  },
  {
    id: "robo-rumble-finals",
    name: "Robo Rumble Championship",
    category: "Robotics",
    day: 2,
    date: "3 December 2026",
    startTime: "01:30 PM",
    endTime: "04:00 PM",
    timeSlot: "01:30 PM – 04:00 PM",
    venue: "IT Garden Battle Arena",
    organizingClub: "Club FLUX",
    studentCoordinators: ["Aditya Sharma", "Tanmay Verma"],
    description: "The grand showdown of undefeated battle bots clashing in head-to-head elimination matches to crown the champion.",
    rules: [
      "Best-of-three 3-minute combat bouts.",
      "Immediate pit repair window: 10 minutes between elimination rounds.",
      "Arena hazards fully activated for the championship final.",
      "Referee decisions on pin immobilization are final and binding."
    ],
    teamSize: "Qualified finalists from Day 1",
    entryFee: "Qualified finalists only",
    registrationInstructions: "Finalists receive automatic entry passes following Day 1 qualifiers.",
    overlapsWith: ["dance-competition"]
  },
  {
    id: "dance-competition",
    name: "Dance Competition",
    category: "Cultural & Performance",
    day: 2,
    date: "3 December 2026",
    startTime: "03:00 PM",
    endTime: "05:30 PM",
    timeSlot: "03:00 PM – 05:30 PM",
    venue: "Smart Classroom Complex",
    organizingClub: "RDC",
    studentCoordinators: ["Ayushi Soni (Lead, RDC)", "Deepak Rawat"],
    description: "Electrifying campus dance showdown showcasing contemporary, hip-hop, thematic classical fusion, and group synchronization.",
    rules: [
      "Solo, duet, and crew performances permitted (crews: 4 to 12 dancers).",
      "Performance time limit: Solo/Duet (3–4 mins), Group Crew (5–8 mins).",
      "Soundtrack audio file (MP3 format) must be submitted via USB at least 1 hour prior.",
      "Judging criteria: Choreography, stage presence, musicality, and synchronized execution."
    ],
    teamSize: "1–12 Dancers",
    entryFee: "Free for collegiate delegates",
    registrationInstructions: "Submit audio track at the Smart Classroom A/V console by 01:30 PM on Day 2.",
    overlapsWith: ["robo-rumble-finals"]
  }
];

export const ORGANIZING_CLUBS: ClubItem[] = [
  {
    id: "flux",
    name: "Club FLUX",
    badge: "Robotics & Hardware Division",
    tagline: "Engineering Motion, Dominating the Arena",
    description: "The robotics and hardware powerhouse of SATI. FLUX spearheads mechanical prototyping, combat robotics fabrication, and autonomous navigation projects.",
    studentLead: "Aditya Sharma (Convener)",
    role: "Host of Robo Rumble, RoboRace, and Walking Bot Challenge",
    colorScheme: "amber"
  },
  {
    id: "coding-club",
    name: "Coding Club",
    badge: "Software & Computing Guild",
    tagline: "Algorithms, Systems & Open Source",
    description: "SATI's competitive programming and developer community organizing hack contests, algorithmic drills, and full-stack software development workshops.",
    studentLead: "Kunal Deshmukh (Lead Developer)",
    role: "Host of Code Cracker algorithmic challenge",
    colorScheme: "cyan"
  },
  {
    id: "swar",
    name: "Swar",
    badge: "Acoustic & Musical Society",
    tagline: "Harmonies of Engineering Minds",
    description: "The official college musical club bringing together vocalists, instrumentalists, and sound engineers to celebrate culture and musical expression.",
    studentLead: "Ritwik Sen (President)",
    role: "Host of the outdoor sunset Jamming Session",
    colorScheme: "indigo"
  },
  {
    id: "rdc",
    name: "RDC",
    badge: "Rhythm & Dance Crew",
    tagline: "Passion, Choreography & Motion",
    description: "The premier choreography crew of SATI celebrating movement, rhythm, and performance arts across contemporary, street, and cultural styles.",
    studentLead: "Ayushi Soni (Captain)",
    role: "Host of the Inter-Collegiate Dance Competition",
    colorScheme: "pink"
  },
  {
    id: "council",
    name: "SATI Technical & Innovation Council",
    badge: "Academic & Research Apex",
    tagline: "Catalyzing Student Innovation",
    description: "The central coordinating body for technical events, research publications, prototype exhibitions, and symposium affairs across all engineering departments.",
    studentLead: "Shreya Joshi & Akash Saxena",
    role: "Host of Model Presentation and Paper Presentation",
    colorScheme: "emerald"
  }
];

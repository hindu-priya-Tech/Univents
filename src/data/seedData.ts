import { CampusEvent, Department, EventCategory, NotificationItem, Registration } from '../types';

export const DEPARTMENTS: Department[] = [
  {
    id: 'dept-cse',
    code: 'CSE',
    name: 'Computer Science & Engineering',
    shortName: 'Computer Science',
    accentColor: '#1E40AF',
    badgeBg: '#EFF6FF',
    badgeText: '#1E40AF',
    coordinator: 'Dr. Ananya Krishnan',
    email: 'cse.events@stxaviercollege.edu',
  },
  {
    id: 'dept-ece',
    code: 'ECE',
    name: 'Electronics & Communication Engineering',
    shortName: 'Electronics & Comm.',
    accentColor: '#0F766E',
    badgeBg: '#F0FDFA',
    badgeText: '#0F766E',
    coordinator: 'Prof. Rajeshwari Nair',
    email: 'ece.events@stxaviercollege.edu',
  },
  {
    id: 'dept-mech',
    code: 'MECH',
    name: 'Mechanical Engineering',
    shortName: 'Mechanical Eng.',
    accentColor: '#B45309',
    badgeBg: '#FFFBEB',
    badgeText: '#B45309',
    coordinator: 'Dr. Vikramaditya Rao',
    email: 'mech.events@stxaviercollege.edu',
  },
  {
    id: 'dept-mba',
    code: 'MBA',
    name: 'School of Management Studies',
    shortName: 'Management (MBA)',
    accentColor: '#6D28D9',
    badgeBg: '#F5F3FF',
    badgeText: '#6D28D9',
    coordinator: 'Prof. Meera Deshmukh',
    email: 'mba.events@stxaviercollege.edu',
  },
  {
    id: 'dept-bio',
    code: 'BIO',
    name: 'Biotechnology & Life Sciences',
    shortName: 'Biotechnology',
    accentColor: '#047857',
    badgeBg: '#ECFDF5',
    badgeText: '#047857',
    coordinator: 'Dr. Karthik Subramanian',
    email: 'bio.events@stxaviercollege.edu',
  },
  {
    id: 'dept-design',
    code: 'ARTS',
    name: 'Fine Arts, Media & Design',
    shortName: 'Arts & Design',
    accentColor: '#9F1239',
    badgeBg: '#FFF1F2',
    badgeText: '#9F1239',
    coordinator: 'Prof. Kavya Menon',
    email: 'arts.events@stxaviercollege.edu',
  },
];

export const EVENT_CATEGORIES: EventCategory[] = [
  'Hackathon',
  'Workshop',
  'Symposium',
  'Guest Lecture',
  'Seminar',
  'Cultural',
  'Sports',
];

export const BANNER_TONES: Record<
  CampusEvent['bannerTone'],
  { label: string; gradient: string; accent: string }
> = {
  navy: {
    label: 'Oxford Navy',
    gradient: 'linear-gradient(135deg, #0F1F3D 0%, #1E3A8A 100%)',
    accent: '#D4AA3C',
  },
  royal: {
    label: 'Royal Blue',
    gradient: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)',
    accent: '#BFDBFE',
  },
  teal: {
    label: 'Emerald Teal',
    gradient: 'linear-gradient(135deg, #115E59 0%, #0D9488 100%)',
    accent: '#99F6E4',
  },
  amber: {
    label: 'Academic Bronze',
    gradient: 'linear-gradient(135deg, #78350F 0%, #B45309 100%)',
    accent: '#FDE68A',
  },
  burgundy: {
    label: 'Crimson Crest',
    gradient: 'linear-gradient(135deg, #881337 0%, #BE123C 100%)',
    accent: '#FECDD3',
  },
  slate: {
    label: 'Modern Slate',
    gradient: 'linear-gradient(135deg, #1E293B 0%, #475569 100%)',
    accent: '#CBD5E1',
  },
};

// Relative date helpers so demo events are always upcoming
const futureDate = (daysAhead: number): string => {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return d.toISOString().split('T')[0];
};

const pastHours = (hoursAgo: number): string => {
  const d = new Date();
  d.setHours(d.getHours() - hoursAgo);
  return d.toISOString();
};

const pastMinutes = (minutesAgo: number): string => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - minutesAgo);
  return d.toISOString();
};

export const SEED_EVENTS: CampusEvent[] = [
  {
    id: 'evt-ai-hackathon',
    title: 'CodeNova 2027: Campus AI & Systems Hackathon',
    departmentId: 'dept-cse',
    category: 'Hackathon',
    summary:
      'A 24-hour individual and sprint innovation challenge focused on applied AI, accessibility, and smart campus utilities.',
    description:
      'Join fellow builders across campus for a high-energy 24-hour engineering sprint. Participants will receive problem statements aligned with real university challenges—from automated lab scheduling to accessible study tools—along with live mentorship from senior faculty and industry engineers. Certificates and cash grants will be awarded to the top three prototypes.',
    date: futureDate(6),
    startTime: '09:00',
    endTime: '17:00',
    venue: 'Turing Innovation Lab, Block A',
    mode: 'In-Person',
    capacity: 80,
    deadline: futureDate(4),
    eligibility: 'Open to all UG & PG students',
    coordinatorName: 'Dr. Ananya Krishnan',
    coordinatorEmail: 'cse.events@stxaviercollege.edu',
    agenda: [
      '09:00 AM — Opening Briefing & Problem Track Reveal',
      '10:00 AM — Build Sprint & Mentor Office Hours',
      '02:30 PM — Mid-Point Architecture Check-in',
      '04:00 PM — Live Demo Showcase & Jury Q&A',
    ],
    status: 'published',
    publishedAt: pastMinutes(18),
    isFeatured: true,
    bannerTone: 'navy',
  },
  {
    id: 'evt-embedded-iot',
    title: 'Hands-on Workshop: Edge AI & Embedded IoT Systems',
    departmentId: 'dept-ece',
    category: 'Workshop',
    summary:
      'Build, flash, and deploy real-time sensor pipelines using ESP32 microcontrollers and lightweight ML inference.',
    description:
      'This practical lab workshop guides participants through sensor calibration, low-power wireless telemetry, and deploying quantized anomaly-detection models directly onto microcontrollers. Hardware kits will be provided to every registered student inside the lab.',
    date: futureDate(9),
    startTime: '10:00',
    endTime: '15:30',
    venue: 'VLSI & Embedded Lab 3, Block C',
    mode: 'In-Person',
    capacity: 45,
    deadline: futureDate(7),
    eligibility: '2nd, 3rd & Final Year Students',
    coordinatorName: 'Prof. Rajeshwari Nair',
    coordinatorEmail: 'ece.events@stxaviercollege.edu',
    agenda: [
      '10:00 AM — ESP32 Architecture & Pinout Walkthrough',
      '11:15 AM — Live Telemetry & MQTT Dashboard Setup',
      '01:30 PM — Edge Model Quantization & Flash Lab',
      '03:00 PM — Hardware Evaluation & Completion Badges',
    ],
    status: 'published',
    publishedAt: pastHours(2),
    bannerTone: 'teal',
  },
  {
    id: 'evt-cad-symposium',
    title: 'National Symposium on Sustainable Robotics & CAD',
    departmentId: 'dept-mech',
    category: 'Symposium',
    summary:
      'Keynote talks, parametric CAD design challenges, and live autonomous rover demonstrations from industry pioneers.',
    description:
      'Explore the intersection of lightweight composite manufacturing, energy-efficient actuation, and rapid CAD prototyping. The symposium features keynote addresses from robotics leads, live paper presentations, and an open showcase of student-built prototypes.',
    date: futureDate(12),
    startTime: '09:30',
    endTime: '16:00',
    venue: 'Sir M. Visvesvaraya Auditorium',
    mode: 'Hybrid',
    capacity: 120,
    deadline: futureDate(10),
    eligibility: 'All Engineering & Science Departments',
    coordinatorName: 'Dr. Vikramaditya Rao',
    coordinatorEmail: 'mech.events@stxaviercollege.edu',
    agenda: [
      '09:30 AM — Inaugural Keynote: Green Robotics',
      '11:00 AM — Technical Paper Presentations',
      '02:00 PM — CAD Rapid Prototyping Showcase',
      '03:30 PM — Panel Discussion & Valedictory',
    ],
    status: 'published',
    publishedAt: pastHours(5),
    bannerTone: 'amber',
  },
  {
    id: 'evt-venture-pitch',
    title: 'Founder’s Forum: From Campus Idea to Seed Funding',
    departmentId: 'dept-mba',
    category: 'Guest Lecture',
    summary:
      'An interactive fireside session with alumni startup founders on product validation, unit economics, and pitching.',
    description:
      'Learn how to turn an academic prototype or social venture into a sustainable organization. Three alumni founders share candid lessons on customer discovery, early traction, pricing, and raising pre-seed capital. Followed by an open Q&A and networking mixer.',
    date: futureDate(4),
    startTime: '14:00',
    endTime: '16:30',
    venue: 'Executive Seminar Hall, Block E',
    mode: 'In-Person',
    capacity: 60,
    deadline: futureDate(3),
    eligibility: 'Open to all students & faculty',
    coordinatorName: 'Prof. Meera Deshmukh',
    coordinatorEmail: 'mba.events@stxaviercollege.edu',
    agenda: [
      '02:00 PM — Welcome & Alumni Founder Introductions',
      '02:20 PM — Fireside Chat: Avoiding Early Mistakes',
      '03:30 PM — Open Student Q&A',
      '04:00 PM — Refreshments & Founder Networking',
    ],
    status: 'published',
    publishedAt: pastHours(9),
    bannerTone: 'royal',
  },
  {
    id: 'evt-bio-seminar',
    title: 'CRISPR & Precision Diagnostics: Research Colloquium',
    departmentId: 'dept-bio',
    category: 'Seminar',
    summary:
      'Faculty and guest researchers present breakthroughs in point-of-care gene diagnostics and bio-ethics.',
    description:
      'A curated half-day research colloquium covering recent advancements in CRISPR-based rapid diagnostics, computational protein folding, and ethical frameworks for clinical biotechnology. Ideal for students considering research internships or postgraduate study.',
    date: futureDate(15),
    startTime: '11:00',
    endTime: '13:30',
    venue: 'Life Sciences Conference Room, Block B',
    mode: 'Online',
    capacity: 100,
    deadline: futureDate(14),
    eligibility: 'All Students & Research Scholars',
    coordinatorName: 'Dr. Karthik Subramanian',
    coordinatorEmail: 'bio.events@stxaviercollege.edu',
    agenda: [
      '11:00 AM — Rapid Diagnostics Overview',
      '11:45 AM — Computational Biology Case Study',
      '12:30 PM — Research Ethics & Q&A Panel',
    ],
    status: 'published',
    publishedAt: pastHours(20),
    bannerTone: 'slate',
  },
  {
    id: 'evt-design-showcase',
    title: 'Kalakriti: Annual Visual Arts & Digital Media Expo',
    departmentId: 'dept-design',
    category: 'Cultural',
    summary:
      'A campus-wide exhibition celebrating typography, photography, short film screenings, and live acoustic performances.',
    description:
      'Submit your eye for detail or simply register to experience an inspiring evening of student creativity. Featuring curated photography walls, motion design reels, live sketching corners, and an evening auditorium showcase.',
    date: futureDate(18),
    startTime: '15:00',
    endTime: '19:30',
    venue: 'Central Heritage Courtyard & Gallery',
    mode: 'In-Person',
    capacity: 150,
    deadline: futureDate(16),
    eligibility: 'Open to entire college community',
    coordinatorName: 'Prof. Kavya Menon',
    coordinatorEmail: 'arts.events@stxaviercollege.edu',
    agenda: [
      '03:00 PM — Gallery Walk & Exhibition Opening',
      '04:30 PM — Student Short Film Screenings',
      '06:00 PM — Live Acoustic Set & Awards',
    ],
    status: 'published',
    publishedAt: pastHours(28),
    bannerTone: 'burgundy',
  },
  {
    id: 'evt-cloud-draft',
    title: 'Cloud-Native Kubernetes & DevOps Bootcamp',
    departmentId: 'dept-cse',
    category: 'Workshop',
    summary:
      'Two-day intensive bootcamp on containerization, CI/CD pipelines, and observability (drafting final lab schedule).',
    description:
      'Students will containerize a production microservice, configure automated GitHub Actions workflows, and deploy to a managed cluster with monitoring dashboards.',
    date: futureDate(24),
    startTime: '09:30',
    endTime: '16:30',
    venue: 'Cloud Computing Lab, Block A',
    mode: 'In-Person',
    capacity: 50,
    deadline: futureDate(21),
    eligibility: '3rd & Final Year CSE / IT Students',
    coordinatorName: 'Dr. Ananya Krishnan',
    coordinatorEmail: 'cse.events@stxaviercollege.edu',
    agenda: [
      '09:30 AM — Docker Fundamentals & Best Practices',
      '01:30 PM — Kubernetes Deployments & Services',
    ],
    status: 'draft',
    publishedAt: pastHours(1),
    bannerTone: 'royal',
  },
];

// Create realistic seat counts while ensuring the demo feels active
export const SEED_REGISTRATIONS: Registration[] = [
  {
    id: 'CP-CSE-1042',
    eventId: 'evt-ai-hackathon',
    studentName: 'Aarav Sharma',
    rollNumber: '22CSE014',
    email: 'aarav.sharma@stxaviercollege.edu',
    departmentId: 'dept-cse',
    yearOfStudy: '3rd Year',
    phone: '9845011223',
    registeredAt: pastMinutes(12),
  },
  {
    id: 'CP-CSE-1043',
    eventId: 'evt-ai-hackathon',
    studentName: 'Divya Raghavan',
    rollNumber: '23CSE041',
    email: 'divya.r@stxaviercollege.edu',
    departmentId: 'dept-cse',
    yearOfStudy: '2nd Year',
    phone: '9845022334',
    registeredAt: pastMinutes(9),
  },
  {
    id: 'CP-CSE-1044',
    eventId: 'evt-ai-hackathon',
    studentName: 'Rohan Kulkarni',
    rollNumber: '22ECE019',
    email: 'rohan.k@stxaviercollege.edu',
    departmentId: 'dept-ece',
    yearOfStudy: '3rd Year',
    phone: '9845033445',
    registeredAt: pastMinutes(5),
  },
  {
    id: 'CP-ECE-2011',
    eventId: 'evt-embedded-iot',
    studentName: 'Sneha Patel',
    rollNumber: '22ECE052',
    email: 'sneha.p@stxaviercollege.edu',
    departmentId: 'dept-ece',
    yearOfStudy: '3rd Year',
    phone: '9900112233',
    registeredAt: pastHours(1),
  },
  {
    id: 'CP-ECE-2012',
    eventId: 'evt-embedded-iot',
    studentName: 'Siddharth Verma',
    rollNumber: '21MECH033',
    email: 'siddharth.v@stxaviercollege.edu',
    departmentId: 'dept-mech',
    yearOfStudy: '4th Year',
    phone: '9900223344',
    registeredAt: pastMinutes(42),
  },
  {
    id: 'CP-MBA-3005',
    eventId: 'evt-venture-pitch',
    studentName: 'Niharika Iyer',
    rollNumber: '24MBA008',
    email: 'niharika.i@stxaviercollege.edu',
    departmentId: 'dept-mba',
    yearOfStudy: '1st Year PG',
    phone: '9880123456',
    registeredAt: pastHours(3),
  },
  {
    id: 'CP-MECH-4018',
    eventId: 'evt-cad-symposium',
    studentName: 'Pranav Menon',
    rollNumber: '22MECH027',
    email: 'pranav.m@stxaviercollege.edu',
    departmentId: 'dept-mech',
    yearOfStudy: '3rd Year',
    phone: '9740112299',
    registeredAt: pastHours(4),
  },
];

// Baseline attendee offsets so initial cards show realistic fill levels
export const BASELINE_COUNTS: Record<string, number> = {
  'evt-ai-hackathon': 59,
  'evt-embedded-iot': 34,
  'evt-cad-symposium': 74,
  'evt-venture-pitch': 49,
  'evt-bio-seminar': 38,
  'evt-design-showcase': 62,
  'evt-cloud-draft': 0,
};

export const SEED_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'New Event Published Immediately',
    message: 'CSE announced "CodeNova 2027: Campus AI & Systems Hackathon". Registration is now open.',
    eventId: 'evt-ai-hackathon',
    departmentCode: 'CSE',
    timestamp: pastMinutes(18),
    read: false,
    type: 'published',
  },
  {
    id: 'notif-2',
    title: 'Workshop Seats Filling Quickly',
    message: 'ECE published "Hands-on Workshop: Edge AI & Embedded IoT Systems" (Limited to 45 seats).',
    eventId: 'evt-embedded-iot',
    departmentCode: 'ECE',
    timestamp: pastHours(2),
    read: false,
    type: 'published',
  },
  {
    id: 'notif-3',
    title: 'Guest Lecture Announced',
    message: 'MBA opened registrations for "Founder’s Forum: From Campus Idea to Seed Funding".',
    eventId: 'evt-venture-pitch',
    departmentCode: 'MBA',
    timestamp: pastHours(9),
    read: true,
    type: 'published',
  },
];

export type EventCategory =
  | 'Workshop'
  | 'Hackathon'
  | 'Symposium'
  | 'Guest Lecture'
  | 'Cultural'
  | 'Sports'
  | 'Seminar';

export type EventMode = 'In-Person' | 'Hybrid' | 'Online';

export type EventStatus = 'published' | 'draft';

export interface Department {
  id: string;
  code: string;
  name: string;
  shortName: string;
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  coordinator: string;
  email: string;
}

export interface CampusEvent {
  id: string;
  title: string;
  departmentId: string;
  category: EventCategory;
  summary: string;
  description: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  venue: string;
  mode: EventMode;
  capacity: number;
  deadline: string; // YYYY-MM-DD
  eligibility: string;
  coordinatorName: string;
  coordinatorEmail: string;
  agenda: string[];
  status: EventStatus;
  publishedAt: string; // ISO string
  updatedAt?: string;
  isFeatured?: boolean;
  bannerTone: 'navy' | 'royal' | 'teal' | 'amber' | 'burgundy' | 'slate';
}

export interface Registration {
  id: string; // e.g., CP-CSE-4821
  eventId: string;
  studentName: string;
  rollNumber: string;
  email: string;
  departmentId: string;
  yearOfStudy: string;
  phone: string;
  notes?: string;
  registeredAt: string; // ISO string
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  eventId?: string;
  departmentCode: string;
  timestamp: string; // ISO string
  read: boolean;
  type: 'published' | 'updated' | 'registered';
}

export type ActiveView = 'discover' | 'my-registrations' | 'department';

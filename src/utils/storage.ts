import { CampusEvent, Department, NotificationItem, Registration } from '../types';
import {
  BASELINE_COUNTS,
  DEPARTMENTS,
  SEED_EVENTS,
  SEED_NOTIFICATIONS,
  SEED_REGISTRATIONS,
} from '../data/seedData';

const STORAGE_KEYS = {
  events: 'campuspulse_events_v1',
  registrations: 'campuspulse_registrations_v1',
  notifications: 'campuspulse_notifications_v1',
  myRegIds: 'campuspulse_my_reg_ids_v1',
};

export function loadEvents(): CampusEvent[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.events);
    if (!raw) return SEED_EVENTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_EVENTS;
  } catch {
    return SEED_EVENTS;
  }
}

export function saveEvents(events: CampusEvent[]): void {
  localStorage.setItem(STORAGE_KEYS.events, JSON.stringify(events));
}

export function loadRegistrations(): Registration[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.registrations);
    if (!raw) return SEED_REGISTRATIONS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEED_REGISTRATIONS;
  } catch {
    return SEED_REGISTRATIONS;
  }
}

export function saveRegistrations(registrations: Registration[]): void {
  localStorage.setItem(STORAGE_KEYS.registrations, JSON.stringify(registrations));
}

export function loadNotifications(): NotificationItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.notifications);
    if (!raw) return SEED_NOTIFICATIONS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEED_NOTIFICATIONS;
  } catch {
    return SEED_NOTIFICATIONS;
  }
}

export function saveNotifications(notifications: NotificationItem[]): void {
  localStorage.setItem(STORAGE_KEYS.notifications, JSON.stringify(notifications));
}

export function loadMyRegIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.myRegIds);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveMyRegIds(ids: string[]): void {
  localStorage.setItem(STORAGE_KEYS.myRegIds, JSON.stringify(ids));
}

export function clearAllDemoData(): void {
  Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
}

export function getDepartmentById(id: string): Department {
  return DEPARTMENTS.find((d) => d.id === id) ?? DEPARTMENTS[0];
}

export function getRegisteredCount(eventId: string, registrations: Registration[]): number {
  const actualCount = registrations.filter((r) => r.eventId === eventId).length;
  const baseline = BASELINE_COUNTS[eventId] ?? 0;
  // Seeded events include baseline counts for realistic institutional scale
  if (baseline > 0) {
    const seededForEvent = SEED_REGISTRATIONS.filter((r) => r.eventId === eventId).length;
    return Math.max(0, baseline + (actualCount - seededForEvent));
  }
  return actualCount;
}

export function generateRegistrationId(deptCode: string): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `CP-${deptCode}-${num}`;
}

export function formatEventDate(isoDate: string): string {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-').map(Number);
  const d = new Date(year, month - 1, day);
  return d.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatShortDate(isoDate: string): string {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-').map(Number);
  const d = new Date(year, month - 1, day);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function formatTime(time24: string): string {
  if (!time24) return '';
  const [hStr, mStr] = time24.split(':');
  const h = Number(hStr);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 || 12;
  return `${hour12}:${mStr} ${suffix}`;
}

export function timeAgo(isoTimestamp: string): string {
  const diffMs = Date.now() - new Date(isoTimestamp).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export function isNewlyPublished(isoTimestamp: string): boolean {
  const diffHours = (Date.now() - new Date(isoTimestamp).getTime()) / (1000 * 60 * 60);
  return diffHours <= 4;
}

export function exportAttendeesCsv(event: CampusEvent, attendees: Registration[]): void {
  const headers = [
    'Registration ID',
    'Student Name',
    'Roll Number',
    'Department',
    'Year of Study',
    'Email',
    'Phone',
    'Registered At',
  ];

  const rows = attendees.map((r) => {
    const dept = getDepartmentById(r.departmentId);
    return [
      r.id,
      r.studentName,
      r.rollNumber,
      dept.name,
      r.yearOfStudy,
      r.email,
      r.phone,
      new Date(r.registeredAt).toLocaleString(),
    ]
      .map((val) => `"${String(val ?? '').replace(/"/g, '""')}"`)
      .join(',');
  });

  const csvContent = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-attendees.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

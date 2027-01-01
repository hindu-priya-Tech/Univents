import React, { useMemo, useState } from 'react';
import { Download, Search, Users, X } from 'lucide-react';
import { CampusEvent, Registration } from '../types';
import {
  exportAttendeesCsv,
  formatEventDate,
  getDepartmentById,
  getRegisteredCount,
} from '../utils/storage';

interface AttendeesModalProps {
  event: CampusEvent | null;
  allRegistrations: Registration[];
  onClose: () => void;
}

export const AttendeesModal: React.FC<AttendeesModalProps> = ({
  event,
  allRegistrations,
  onClose,
}) => {
  const [query, setQuery] = useState('');

  const eventAttendees = useMemo(() => {
    if (!event) return [];
    return allRegistrations
      .filter((r) => r.eventId === event.id)
      .sort((a, b) => new Date(b.registeredAt).getTime() - new Date(a.registeredAt).getTime());
  }, [event, allRegistrations]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return eventAttendees;
    return eventAttendees.filter(
      (r) =>
        r.studentName.toLowerCase().includes(q) ||
        r.rollNumber.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q)
    );
  }, [eventAttendees, query]);

  if (!event) return null;
  const totalDisplayedCount = getRegisteredCount(event.id, allRegistrations);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09152B]/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-[#0F1F3D] px-6 py-4 text-white">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#D4AA3C]">
              Registered Attendee Roster
            </p>
            <h2 className="font-display mt-0.5 text-lg font-extrabold">{event.title}</h2>
            <p className="mt-0.5 text-xs text-slate-300">
              {formatEventDate(event.date)} • {totalDisplayedCount} / {event.capacity} total seats
              booked ({eventAttendees.length} individual records listed below)
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg bg-white/10 p-1.5 text-white/80 hover:bg-white/20 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Search & Export Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-6 py-3">
          <div className="relative min-w-[220px] flex-1 max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, roll no, pass ID..."
              className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pl-9 pr-3 text-xs text-[#0F1F3D] placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
            />
          </div>

          <button
            disabled={eventAttendees.length === 0}
            onClick={() => exportAttendeesCsv(event, eventAttendees)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              eventAttendees.length === 0
                ? 'cursor-not-allowed bg-slate-200 text-slate-400'
                : 'bg-[#1E40AF] text-white hover:bg-[#1E3A8A]'
            }`}
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV Roster
          </button>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-auto">
          {filtered.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <Users className="mx-auto h-10 w-10 text-slate-300" />
              <p className="mt-3 text-sm font-semibold text-[#0F1F3D]">
                No matching individual registrations found
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Students who register through the portal will appear here instantaneously.
              </p>
            </div>
          ) : (
            <table className="w-full min-w-[700px] text-left text-xs">
              <thead>
                <tr className="sticky top-0 border-b border-slate-200 bg-white text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-3">Pass ID</th>
                  <th className="px-4 py-3">Student</th>
                  <th className="px-4 py-3">Roll No</th>
                  <th className="px-4 py-3">Department & Year</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-6 py-3 text-right">Registered</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((r) => {
                  const dept = getDepartmentById(r.departmentId);
                  return (
                    <tr key={r.id} className="hover:bg-slate-50/70">
                      <td className="px-6 py-3 font-mono font-bold text-[#1E40AF]">{r.id}</td>
                      <td className="px-4 py-3 font-semibold text-[#0F1F3D]">{r.studentName}</td>
                      <td className="px-4 py-3 font-mono text-slate-700">{r.rollNumber}</td>
                      <td className="px-4 py-3 text-slate-600">
                        <span className="font-semibold text-slate-800">{dept.code}</span> •{' '}
                        {r.yearOfStudy}
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        <p>{r.email}</p>
                        <p className="text-slate-400">{r.phone}</p>
                      </td>
                      <td className="px-6 py-3 text-right text-slate-500">
                        {new Date(r.registeredAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: 'numeric',
                          minute: '2-digit',
                        })}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

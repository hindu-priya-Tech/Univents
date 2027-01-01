import React, { useMemo } from 'react';
import {
  Building2,
  CalendarDays,
  Edit3,
  Eye,
  FileText,
  Plus,
  RotateCcw,
  Send,
  Trash2,
  Users,
  Zap,
  Globe,
  CheckCircle2,
} from 'lucide-react';
import { CampusEvent, Registration } from '../types';
import { DEPARTMENTS } from '../data/seedData';
import {
  formatShortDate,
  formatTime,
  getDepartmentById,
  getRegisteredCount,
} from '../utils/storage';

interface DepartmentPortalProps {
  selectedDeptId: string;
  onSelectDept: (deptId: string) => void;
  events: CampusEvent[];
  registrations: Registration[];
  onOpenPublishModal: (eventToEdit?: CampusEvent | null) => void;
  onToggleStatus: (eventId: string) => void;
  onDeleteEvent: (eventId: string) => void;
  onViewAttendees: (event: CampusEvent) => void;
  onPreviewEvent: (event: CampusEvent) => void;
  onResetDemoData: () => void;
}

export const DepartmentPortal: React.FC<DepartmentPortalProps> = ({
  selectedDeptId,
  onSelectDept,
  events,
  registrations,
  onOpenPublishModal,
  onToggleStatus,
  onDeleteEvent,
  onViewAttendees,
  onPreviewEvent,
  onResetDemoData,
}) => {
  const activeDept = getDepartmentById(selectedDeptId);

  const deptEvents = useMemo(() => {
    const list =
      selectedDeptId === 'ALL'
        ? events
        : events.filter((e) => e.departmentId === selectedDeptId);
    return [...list].sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  }, [events, selectedDeptId]);

  const stats = useMemo(() => {
    const published = deptEvents.filter((e) => e.status === 'published');
    const drafts = deptEvents.filter((e) => e.status === 'draft');
    const totalRegistrations = deptEvents.reduce(
      (sum, e) => sum + getRegisteredCount(e.id, registrations),
      0
    );
    const totalCapacity = published.reduce((sum, e) => sum + e.capacity, 0);
    const openSeats = Math.max(0, totalCapacity - totalRegistrations);
    return { publishedCount: published.length, draftsCount: drafts.length, totalRegistrations, openSeats };
  }, [deptEvents, registrations]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-[#0F1F3D] p-6 text-white shadow-sm sm:p-8">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)',
            backgroundSize: '20px 20px',
          }}
        />
        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FDE68A] ring-1 ring-white/15">
              <Zap className="h-3 w-3" />
              Direct Self-Publishing Portal
            </div>
            <h1 className="font-display mt-3 text-2xl font-extrabold sm:text-3xl">
              {selectedDeptId === 'ALL' ? 'All College Departments' : activeDept.name}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
              Publish event announcements directly to every student in seconds—no email chains,
              noticeboard delays, or manual approval bottlenecks. Track individual registrations
              in real time.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onOpenPublishModal(null)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#D4AA3C] px-5 py-3 text-sm font-bold text-[#0F1F3D] shadow-sm transition-colors hover:bg-[#e1ba52]"
            >
              <Plus className="h-4 w-4" />
              Publish New Event
            </button>
          </div>
        </div>
      </div>

      {/* Department Switcher & Demo Reset */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Building2 className="h-3.5 w-3.5" />
            Workspace:
          </span>
          <button
            onClick={() => onSelectDept('ALL')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              selectedDeptId === 'ALL'
                ? 'bg-[#0F1F3D] text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            All Depts
          </button>
          {DEPARTMENTS.map((dept) => (
            <button
              key={dept.id}
              onClick={() => onSelectDept(dept.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedDeptId === dept.id
                  ? 'bg-[#1E40AF] text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {dept.code}
            </button>
          ))}
        </div>

        <button
          onClick={() => {
            if (window.confirm('Reset all events, registrations, and notifications to demo defaults?')) {
              onResetDemoData();
            }
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-500 transition-colors hover:border-slate-300 hover:text-slate-800"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Demo Data
        </button>
      </div>

      {/* KPI Strip */}
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Live Events
            </p>
            <div className="rounded-lg bg-emerald-50 p-2 text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
            </div>
          </div>
          <p className="font-display mt-3 text-3xl font-extrabold text-[#0F1F3D]">
            {stats.publishedCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">Visible to students now</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Total Registrations
            </p>
            <div className="rounded-lg bg-blue-50 p-2 text-[#1E40AF]">
              <Users className="h-4 w-4" />
            </div>
          </div>
          <p className="font-display mt-3 text-3xl font-extrabold text-[#0F1F3D]">
            {stats.totalRegistrations}
          </p>
          <p className="mt-1 text-xs text-slate-500">Individual seats booked</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Seats Remaining
            </p>
            <div className="rounded-lg bg-amber-50 p-2 text-amber-700">
              <CalendarDays className="h-4 w-4" />
            </div>
          </div>
          <p className="font-display mt-3 text-3xl font-extrabold text-[#0F1F3D]">
            {stats.openSeats}
          </p>
          <p className="mt-1 text-xs text-slate-500">Across published events</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Draft Announcements
            </p>
            <div className="rounded-lg bg-slate-100 p-2 text-slate-600">
              <FileText className="h-4 w-4" />
            </div>
          </div>
          <p className="font-display mt-3 text-3xl font-extrabold text-[#0F1F3D]">
            {stats.draftsCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">Ready to publish anytime</p>
        </div>
      </div>

      {/* Events Management Table */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0F1F3D]">
              Department Event Listings
            </h2>
            <p className="text-xs text-slate-500">
              Manage publication status, inspect attendee rosters, or export CSV sheets.
            </p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            {deptEvents.length} {deptEvents.length === 1 ? 'event' : 'events'}
          </span>
        </div>

        {deptEvents.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <CalendarDays className="mx-auto h-10 w-10 text-slate-300" />
            <h3 className="mt-3 text-sm font-bold text-[#0F1F3D]">
              No events created for {activeDept.shortName} yet
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Publish your first event announcement and it will appear live for all students immediately.
            </p>
            <button
              onClick={() => onOpenPublishModal(null)}
              className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-[#0F1F3D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF]"
            >
              <Plus className="h-3.5 w-3.5" />
              Create Event
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-3.5">Event Details</th>
                  <th className="px-4 py-3.5">Date & Venue</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Registrations</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {deptEvents.map((event) => {
                  const dept = getDepartmentById(event.departmentId);
                  const regCount = getRegisteredCount(event.id, registrations);
                  const pct = Math.min(
                    100,
                    Math.round((regCount / Math.max(1, event.capacity)) * 100)
                  );
                  const isPublished = event.status === 'published';

                  return (
                    <tr key={event.id} className="transition-colors hover:bg-slate-50/60">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1E40AF]">
                            {dept.code}
                          </span>
                          <span className="text-[11px] font-medium text-slate-500">
                            {event.category}
                          </span>
                          {event.mode === 'Online' && (
                            <span className="inline-flex items-center gap-0.5 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                              <Globe className="h-2.5 w-2.5" />
                              Online
                            </span>
                          )}
                        </div>
                        <p className="mt-1 font-semibold text-[#0F1F3D]">{event.title}</p>
                        <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                          {event.coordinatorName}
                        </p>
                      </td>

                      <td className="px-4 py-4 text-xs text-slate-600">
                        <p className="font-semibold text-slate-800">
                          {formatShortDate(event.date)} • {formatTime(event.startTime)}
                        </p>
                        <p className="mt-0.5 max-w-[190px] truncate text-slate-500">
                          {event.venue}
                        </p>
                      </td>

                      <td className="px-4 py-4">
                        {isPublished ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200/80">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Published Live
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200">
                            Draft
                          </span>
                        )}
                      </td>

                      <td className="px-4 py-4">
                        <div className="w-36">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-[#0F1F3D]">
                              {regCount}
                              <span className="font-normal text-slate-400">
                                /{event.capacity}
                              </span>
                            </span>
                            <span className="text-[11px] font-medium text-slate-500">{pct}%</span>
                          </div>
                          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                            <div
                              className={`h-full rounded-full ${
                                pct >= 100
                                  ? 'bg-rose-500'
                                  : pct >= 75
                                  ? 'bg-amber-500'
                                  : 'bg-[#1E40AF]'
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => onViewAttendees(event)}
                            title="View Registered Students"
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F1F3D] transition-colors hover:border-[#1E40AF]/40 hover:bg-blue-50 hover:text-[#1E40AF]"
                          >
                            <Users className="h-3.5 w-3.5" />
                            Roster
                          </button>

                          {!isPublished && (
                            <button
                              onClick={() => onToggleStatus(event.id)}
                              title="Publish Instantly"
                              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                            >
                              <Send className="h-3 w-3" />
                              Publish
                            </button>
                          )}

                          <button
                            onClick={() => onPreviewEvent(event)}
                            title="Preview Event"
                            className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#0F1F3D]"
                          >
                            <Eye className="h-3.5 w-3.5" />
                          </button>

                          <button
                            onClick={() => onOpenPublishModal(event)}
                            title="Edit Event"
                            className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#1E40AF]"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </button>

                          <button
                            onClick={() => {
                              if (
                                window.confirm(
                                  `Delete "${event.title}"? This removes the event announcement from the portal.`
                                )
                              ) {
                                onDeleteEvent(event.id);
                              }
                            }}
                            title="Delete Event"
                            className="rounded-lg border border-slate-200 p-1.5 text-slate-400 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};

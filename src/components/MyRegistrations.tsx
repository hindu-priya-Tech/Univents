import React from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Ticket,
  Trash2,
  ArrowRight,
} from 'lucide-react';
import { CampusEvent, Registration } from '../types';
import { formatEventDate, formatTime, getDepartmentById } from '../utils/storage';

interface MyRegistrationsProps {
  myRegistrations: Registration[];
  events: CampusEvent[];
  onViewTicket: (registration: Registration) => void;
  onCancelRegistration: (registrationId: string) => void;
  onExploreEvents: () => void;
}

export const MyRegistrations: React.FC<MyRegistrationsProps> = ({
  myRegistrations,
  events,
  onViewTicket,
  onCancelRegistration,
  onExploreEvents,
}) => {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#1E40AF]">
            Student Dashboard
          </p>
          <h1 className="font-display mt-1 text-2xl font-extrabold text-[#0F1F3D] sm:text-3xl">
            My Event Passes
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Access your instant registration IDs, check event venues, or manage your seats.
          </p>
        </div>
        <button
          onClick={onExploreEvents}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0F1F3D] transition-colors hover:bg-slate-50"
        >
          Browse More Events
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {myRegistrations.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#1E40AF]">
            <Ticket className="h-7 w-7" />
          </div>
          <h3 className="font-display mt-4 text-lg font-bold text-[#0F1F3D]">
            No event registrations yet
          </h3>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-500">
            Once you register individually for a department event, your verified digital pass
            will appear here automatically.
          </p>
          <button
            onClick={onExploreEvents}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0F1F3D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF]"
          >
            Explore Campus Events
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {myRegistrations.map((reg) => {
            const event = events.find((e) => e.id === reg.eventId);
            if (!event) return null;
            const dept = getDepartmentById(event.departmentId);

            return (
              <div
                key={reg.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#1E40AF]">
                      {dept.code}
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-600">
                      {reg.id}
                    </span>
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-700">
                      Confirmed
                    </span>
                  </div>

                  <h3 className="font-display mt-2 text-lg font-bold text-[#0F1F3D]">
                    {event.title}
                  </h3>

                  <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#1E40AF]" />
                      {formatEventDate(event.date)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      {formatTime(event.startTime)} – {formatTime(event.endTime)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {event.venue}
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-slate-500">
                    Registered as <strong className="text-slate-700">{reg.studentName}</strong> (
                    {reg.rollNumber})
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    onClick={() => onViewTicket(reg)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F1F3D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF]"
                  >
                    <Ticket className="h-3.5 w-3.5" />
                    View Pass
                  </button>
                  <button
                    onClick={() => {
                      if (
                        window.confirm(
                          `Cancel your registration (${reg.id}) for "${event.title}"? Your seat will be released.`
                        )
                      ) {
                        onCancelRegistration(reg.id);
                      }
                    }}
                    title="Cancel Registration"
                    className="rounded-lg border border-slate-200 p-2 text-slate-400 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

import React from 'react';
import { Calendar, Clock, MapPin, Printer, X, CheckCircle2 } from 'lucide-react';
import { CampusEvent, Registration } from '../types';
import { formatEventDate, formatTime, getDepartmentById } from '../utils/storage';

interface TicketModalProps {
  registration: Registration | null;
  event: CampusEvent | null;
  onClose: () => void;
}

export const TicketModal: React.FC<TicketModalProps> = ({ registration, event, onClose }) => {
  if (!registration || !event) return null;

  const hostDept = getDepartmentById(event.departmentId);
  const studentDept = getDepartmentById(registration.departmentId);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09152B]/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div id="printable-ticket">
          {/* Header */}
          <div className="relative bg-[#0F1F3D] px-6 py-5 text-white">
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-lg bg-white/10 p-1.5 text-white/80 hover:bg-white/20 hover:text-white print:hidden"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300 ring-1 ring-emerald-400/30">
              <CheckCircle2 className="h-3 w-3" />
              Verified Entry Pass
            </div>
            <h3 className="font-display mt-3 text-xl font-extrabold leading-snug">
              {event.title}
            </h3>
            <p className="mt-1 text-xs text-slate-300">
              Organized by {hostDept.name}
            </p>
          </div>

          {/* Perforated Divider */}
          <div className="relative flex items-center justify-between bg-slate-50 px-6 py-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Registration ID
              </p>
              <p className="font-mono text-lg font-extrabold tracking-wider text-[#1E40AF]">
                {registration.id}
              </p>
            </div>
            <span className="rounded-md bg-[#0F1F3D] px-2.5 py-1 text-xs font-bold text-[#FDE68A]">
              {hostDept.code}
            </span>
          </div>

          {/* Details */}
          <div className="space-y-4 border-t border-dashed border-slate-200 p-6 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[11px] font-medium text-slate-400">Attendee Name</p>
                <p className="font-bold text-[#0F1F3D]">{registration.studentName}</p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-400">Roll Number</p>
                <p className="font-mono font-bold text-[#0F1F3D]">{registration.rollNumber}</p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-400">Student Department</p>
                <p className="font-semibold text-slate-700">{studentDept.shortName}</p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-400">Year</p>
                <p className="font-semibold text-slate-700">{registration.yearOfStudy}</p>
              </div>
            </div>

            <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs text-slate-700">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#1E40AF]" />
                <span className="font-semibold">{formatEventDate(event.date)}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#1E40AF]" />
                <span>
                  {formatTime(event.startTime)} – {formatTime(event.endTime)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#1E40AF]" />
                <span>{event.venue}</span>
              </div>
            </div>

            <p className="text-center text-[11px] text-slate-400">
              Please present this pass or your Roll Number at the registration desk.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-slate-200 bg-slate-50 px-6 py-3.5 print:hidden">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / Save PDF
          </button>
          <button
            onClick={onClose}
            className="rounded-lg bg-[#0F1F3D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

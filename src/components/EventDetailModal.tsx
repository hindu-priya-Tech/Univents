import React from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Globe,
  Mail,
  MapPin,
  ShieldCheck,
  Ticket,
  User,
  Users,
  X,
} from 'lucide-react';
import { CampusEvent, Registration } from '../types';
import { BANNER_TONES } from '../data/seedData';
import {
  formatEventDate,
  formatTime,
  getDepartmentById,
  timeAgo,
} from '../utils/storage';

interface EventDetailModalProps {
  event: CampusEvent | null;
  registeredCount: number;
  existingRegistration?: Registration;
  onClose: () => void;
  onRegister: (event: CampusEvent) => void;
  onViewTicket: (registration: Registration) => void;
}

export const EventDetailModal: React.FC<EventDetailModalProps> = ({
  event,
  registeredCount,
  existingRegistration,
  onClose,
  onRegister,
  onViewTicket,
}) => {
  if (!event) return null;

  const dept = getDepartmentById(event.departmentId);
  const tone = BANNER_TONES[event.bannerTone] ?? BANNER_TONES.navy;
  const seatsLeft = Math.max(0, event.capacity - registeredCount);
  const percentFull = Math.min(100, Math.round((registeredCount / Math.max(1, event.capacity)) * 100));
  const isFull = seatsLeft === 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09152B]/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Banner */}
        <div
          className="relative px-6 pb-6 pt-5 text-white"
          style={{ background: tone.gradient }}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-white/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider backdrop-blur-sm">
                {dept.code} • {dept.shortName}
              </span>
              <span className="rounded-full bg-black/25 px-2.5 py-0.5 text-[11px] font-medium">
                {event.category}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium">
                {event.mode === 'Online' && <Globe className="h-3 w-3" />}
                {event.mode}
              </span>
            </div>

            <button
              onClick={onClose}
              aria-label="Close modal"
              className="rounded-lg bg-white/10 p-1.5 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <h2 className="font-display mt-4 text-2xl font-extrabold leading-tight">
            {event.title}
          </h2>
          <p className="mt-1.5 text-xs text-white/80">
            Announced directly by {dept.name} • {timeAgo(event.publishedAt)}
          </p>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Key Logistics Grid */}
          <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#1E40AF] shadow-sm ring-1 ring-slate-200">
                <Calendar className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Date
                </p>
                <p className="text-sm font-semibold text-[#0F1F3D]">
                  {formatEventDate(event.date)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#1E40AF] shadow-sm ring-1 ring-slate-200">
                <Clock className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Time
                </p>
                <p className="text-sm font-semibold text-[#0F1F3D]">
                  {formatTime(event.startTime)} – {formatTime(event.endTime)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#1E40AF] shadow-sm ring-1 ring-slate-200">
                <MapPin className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Venue
                </p>
                <p className="text-sm font-semibold text-[#0F1F3D]">{event.venue}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#1E40AF] shadow-sm ring-1 ring-slate-200">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Eligibility
                </p>
                <p className="text-sm font-semibold text-[#0F1F3D]">{event.eligibility}</p>
              </div>
            </div>
          </div>

          {/* Seat Availability Bar */}
          <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F1F3D]">
                <Users className="h-4 w-4 text-[#1E40AF]" />
                {registeredCount} of {event.capacity} seats filled
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 font-semibold ${
                  isFull
                    ? 'bg-rose-50 text-rose-700'
                    : seatsLeft <= 15
                    ? 'bg-amber-50 text-amber-800'
                    : 'bg-emerald-50 text-emerald-700'
                }`}
              >
                {isFull ? 'No seats left' : `${seatsLeft} seats available`}
              </span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isFull ? 'bg-rose-500' : seatsLeft <= 15 ? 'bg-amber-500' : 'bg-[#1E40AF]'
                }`}
                style={{ width: `${percentFull}%` }}
              />
            </div>
            <p className="mt-2 text-[11px] text-slate-500">
              Registration deadline: <strong className="text-slate-700">{formatEventDate(event.deadline)}</strong>
            </p>
          </div>

          {/* Description */}
          <div className="mt-6">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-500">
              About This Event
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{event.description}</p>
          </div>

          {/* Agenda */}
          {event.agenda.length > 0 && (
            <div className="mt-6">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-500">
                Schedule & Highlights
              </h3>
              <ul className="mt-2.5 space-y-2">
                {event.agenda.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-lg border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-700"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0F1F3D] text-[10px] font-bold text-white">
                      {idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Coordinator Contact */}
          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/50 p-4">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Department Event Coordinator
            </h3>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="inline-flex items-center gap-2 font-semibold text-[#0F1F3D]">
                <User className="h-4 w-4 text-slate-400" />
                {event.coordinatorName}
              </span>
              <a
                href={`mailto:${event.coordinatorEmail}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF] hover:underline"
              >
                <Mail className="h-3.5 w-3.5" />
                {event.coordinatorEmail}
              </a>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
          {existingRegistration ? (
            <>
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
                <CheckCircle2 className="h-5 w-5" />
                You&apos;re registered ({existingRegistration.id})
              </div>
              <button
                onClick={() => {
                  onClose();
                  onViewTicket(existingRegistration);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
              >
                <Ticket className="h-4 w-4" />
                View Digital Pass
              </button>
            </>
          ) : (
            <>
              <p className="text-xs text-slate-500">
                Instant individual confirmation & digital entry pass.
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={onClose}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Close
                </button>
                <button
                  disabled={isFull}
                  onClick={() => {
                    onClose();
                    onRegister(event);
                  }}
                  className={`rounded-lg px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors ${
                    isFull
                      ? 'cursor-not-allowed bg-slate-400'
                      : 'bg-[#0F1F3D] hover:bg-[#1E40AF]'
                  }`}
                >
                  {isFull ? 'Event Full' : 'Register Individually'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

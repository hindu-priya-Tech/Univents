import React from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Users,
  ArrowUpRight,
  Globe,
  Sparkles,
} from 'lucide-react';
import { CampusEvent } from '../types';
import { BANNER_TONES } from '../data/seedData';
import {
  formatShortDate,
  formatTime,
  getDepartmentById,
  isNewlyPublished,
  timeAgo,
} from '../utils/storage';

interface EventCardProps {
  event: CampusEvent;
  registeredCount: number;
  isStudentRegistered: boolean;
  onViewDetails: (event: CampusEvent) => void;
  onRegisterClick: (event: CampusEvent) => void;
}

export const EventCard: React.FC<EventCardProps> = ({
  event,
  registeredCount,
  isStudentRegistered,
  onViewDetails,
  onRegisterClick,
}) => {
  const dept = getDepartmentById(event.departmentId);
  const tone = BANNER_TONES[event.bannerTone] ?? BANNER_TONES.navy;
  const percentFull = Math.min(100, Math.round((registeredCount / Math.max(1, event.capacity)) * 100));
  const seatsLeft = Math.max(0, event.capacity - registeredCount);
  const isFull = seatsLeft === 0;
  const isClosingSoon = !isFull && percentFull >= 75;
  const isNew = isNewlyPublished(event.publishedAt);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_1px_3px_rgba(15,31,61,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_12px_28px_rgba(15,31,61,0.08)]">
      {/* Subtle Architectural Card Header */}
      <div
        className="relative flex h-24 flex-col justify-between p-4 text-white"
        style={{ background: tone.gradient }}
      >
        {/* Subtle decorative grid pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)',
            backgroundSize: '18px 18px',
          }}
        />
        <div className="relative flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-md bg-white/15 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
            {dept.code}
          </span>

          <div className="flex items-center gap-1.5">
            {isNew && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/25 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-100 ring-1 ring-emerald-300/40 backdrop-blur-sm">
                <Sparkles className="h-2.5 w-2.5" />
                New
              </span>
            )}
            <span className="rounded-full bg-black/25 px-2.5 py-0.5 text-[11px] font-medium text-white/95 backdrop-blur-sm">
              {event.category}
            </span>
          </div>
        </div>

        <div className="relative flex items-center justify-between text-[11px] text-white/85">
          <span className="truncate font-medium">{dept.shortName}</span>
          <span className="inline-flex shrink-0 items-center gap-1 rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold">
            {event.mode === 'Online' && <Globe className="h-2.5 w-2.5" />}
            {event.mode}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        {/* Status & Timestamp */}
        <div className="mb-2.5 flex items-center justify-between gap-2">
          {isStudentRegistered ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200/80">
              <CheckCircle2 className="h-3 w-3" />
              Registered
            </span>
          ) : isFull ? (
            <span className="inline-flex items-center rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-semibold text-rose-700 ring-1 ring-rose-200/80">
              Registrations Full
            </span>
          ) : isClosingSoon ? (
            <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200/80">
              Closing Soon • {seatsLeft} left
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200/80">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Open for Registration
            </span>
          )}

          <span className="text-[11px] font-medium text-slate-400">
            {timeAgo(event.publishedAt)}
          </span>
        </div>

        {/* Title */}
        <button
          onClick={() => onViewDetails(event)}
          className="text-left focus:outline-none"
        >
          <h3 className="font-display line-clamp-2 text-[17px] font-bold leading-snug text-[#0F1F3D] transition-colors group-hover:text-[#1E40AF]">
            {event.title}
          </h3>
        </button>

        {/* Summary */}
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
          {event.summary}
        </p>

        {/* Event Meta Info */}
        <div className="mt-4 space-y-2 border-t border-slate-100 pt-3.5 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-[#1E40AF]" />
            <span className="font-semibold text-slate-800">{formatShortDate(event.date)}</span>
            <span className="text-slate-300">•</span>
            <Clock className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span className="truncate">
              {formatTime(event.startTime)} – {formatTime(event.endTime)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span className="truncate">{event.venue}</span>
          </div>
        </div>

        {/* Seat Progress */}
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-[11px]">
            <span className="inline-flex items-center gap-1 font-medium text-slate-600">
              <Users className="h-3.5 w-3.5 text-slate-400" />
              <strong className="font-semibold text-[#0F1F3D]">{registeredCount}</strong> /{' '}
              {event.capacity} registered
            </span>
            <span className="font-semibold text-slate-500">{percentFull}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isFull
                  ? 'bg-rose-500'
                  : isClosingSoon
                  ? 'bg-amber-500'
                  : 'bg-[#1E40AF]'
              }`}
              style={{ width: `${percentFull}%` }}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="mt-4 flex items-center gap-2 pt-1">
          <button
            onClick={() => onViewDetails(event)}
            className="flex items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
          >
            Details
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          {isStudentRegistered ? (
            <button
              onClick={() => onViewDetails(event)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              View My Pass
            </button>
          ) : (
            <button
              disabled={isFull}
              onClick={() => onRegisterClick(event)}
              className={`flex flex-1 items-center justify-center rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                isFull
                  ? 'cursor-not-allowed bg-slate-100 text-slate-400'
                  : 'bg-[#0F1F3D] text-white hover:bg-[#1E40AF]'
              }`}
            >
              {isFull ? 'Waitlist Closed' : 'Register Individually'}
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

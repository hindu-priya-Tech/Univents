import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  MapPin,
  Printer,
  ShieldCheck,
  X,
} from 'lucide-react';
import { CampusEvent, Registration } from '../types';
import { DEPARTMENTS } from '../data/seedData';
import {
  formatEventDate,
  formatTime,
  generateRegistrationId,
  getDepartmentById,
} from '../utils/storage';

interface RegistrationModalProps {
  event: CampusEvent | null;
  existingRegistrations: Registration[];
  onClose: () => void;
  onConfirm: (registration: Registration) => void;
}

const YEARS = ['1st Year UG', '2nd Year UG', '3rd Year UG', '4th Year UG', '1st Year PG', '2nd Year PG'];

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  event,
  existingRegistrations,
  onClose,
  onConfirm,
}) => {
  const [studentName, setStudentName] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [email, setEmail] = useState('');
  const [departmentId, setDepartmentId] = useState(DEPARTMENTS[0].id);
  const [yearOfStudy, setYearOfStudy] = useState(YEARS[2]);
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmedReg, setConfirmedReg] = useState<Registration | null>(null);

  if (!event) return null;
  const hostDept = getDepartmentById(event.departmentId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanRoll = rollNumber.trim().toUpperCase();
    const cleanEmail = email.trim().toLowerCase();

    if (!studentName.trim() || !cleanRoll || !cleanEmail || !phone.trim()) {
      setError('Please complete all required fields to register.');
      return;
    }

    if (!cleanEmail.includes('@')) {
      setError('Please enter a valid college or personal email address.');
      return;
    }

    const duplicate = existingRegistrations.find(
      (r) =>
        r.eventId === event.id &&
        (r.rollNumber.toUpperCase() === cleanRoll || r.email.toLowerCase() === cleanEmail)
    );
    if (duplicate) {
      setError(
        `A registration already exists for ${cleanRoll} / ${cleanEmail} on this event (${duplicate.id}).`
      );
      return;
    }

    const newReg: Registration = {
      id: generateRegistrationId(hostDept.code),
      eventId: event.id,
      studentName: studentName.trim(),
      rollNumber: cleanRoll,
      email: cleanEmail,
      departmentId,
      yearOfStudy,
      phone: phone.trim(),
      notes: notes.trim() || undefined,
      registeredAt: new Date().toISOString(),
    };

    onConfirm(newReg);
    setConfirmedReg(newReg);
  };

  const resetAndClose = () => {
    setConfirmedReg(null);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09152B]/65 p-4 backdrop-blur-sm"
      onClick={resetAndClose}
    >
      <div
        className="animate-modal-in relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-[#0F1F3D] px-6 py-4 text-white">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#D4AA3C]">
              {confirmedReg ? 'Registration Confirmed' : 'Individual Student Registration'}
            </p>
            <h2 className="font-display mt-0.5 line-clamp-1 text-base font-bold">
              {event.title}
            </h2>
          </div>
          <button
            onClick={resetAndClose}
            className="rounded-lg bg-white/10 p-1.5 text-white/80 hover:bg-white/20 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {confirmedReg ? (
          <div className="overflow-y-auto p-6">
            <div
              id="printable-ticket"
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="bg-emerald-600 px-5 py-4 text-center text-white">
                <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-100" />
                <h3 className="font-display mt-2 text-lg font-extrabold">
                  You&apos;re Registered!
                </h3>
                <p className="text-xs text-emerald-100">
                  Show this digital pass at the event check-in desk.
                </p>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between border-b border-dashed border-slate-200 pb-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Pass ID
                    </p>
                    <p className="font-mono text-lg font-extrabold tracking-wider text-[#0F1F3D]">
                      {confirmedReg.id}
                    </p>
                  </div>
                  <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-bold text-[#1E40AF]">
                    {hostDept.code}
                  </span>
                </div>

                <div className="mt-4 space-y-3 text-sm">
                  <div>
                    <p className="text-[11px] font-medium text-slate-400">Event</p>
                    <p className="font-bold text-[#0F1F3D]">{event.title}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-[11px] font-medium text-slate-400">Student Name</p>
                      <p className="font-semibold text-slate-800">{confirmedReg.studentName}</p>
                    </div>
                    <div>
                      <p className="text-[11px] font-medium text-slate-400">Roll Number</p>
                      <p className="font-mono font-semibold text-slate-800">
                        {confirmedReg.rollNumber}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-1.5 text-xs text-slate-600">
                      <Calendar className="h-3.5 w-3.5 text-[#1E40AF]" />
                      {formatEventDate(event.date)}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-600">
                      <MapPin className="h-3.5 w-3.5 text-[#1E40AF]" />
                      <span className="truncate">{event.venue}</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500">
                    Time: {formatTime(event.startTime)} – {formatTime(event.endTime)}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Printer className="h-4 w-4" />
                Print Pass
              </button>
              <button
                onClick={resetAndClose}
                className="rounded-lg bg-[#0F1F3D] px-5 py-2 text-sm font-semibold text-white hover:bg-[#1E40AF]"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="overflow-y-auto p-6">
            <div className="mb-4 flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50/70 px-3.5 py-2.5 text-xs text-[#1E3A8A]">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>
                Registering directly with <strong>{hostDept.name}</strong> •{' '}
                {formatEventDate(event.date)}
              </span>
            </div>

            {error && (
              <div className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="e.g., Priya Ravichandran"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#0F1F3D] placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Roll / Register Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={rollNumber}
                    onChange={(e) => setRollNumber(e.target.value)}
                    placeholder="e.g., 22CSE045"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 font-mono text-sm uppercase text-[#0F1F3D] placeholder:font-sans placeholder:normal-case placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Phone Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g., 9845012345"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#0F1F3D] placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Student Email <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.name@stxaviercollege.edu"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#0F1F3D] placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Your Department
                  </label>
                  <select
                    value={departmentId}
                    onChange={(e) => setDepartmentId(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F1F3D] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept.id} value={dept.id}>
                        {dept.code} — {dept.shortName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Year of Study
                  </label>
                  <select
                    value={yearOfStudy}
                    onChange={(e) => setYearOfStudy(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F1F3D] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
                  >
                    {YEARS.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Special Notes / Questions <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any accessibility requirements, lab software queries, etc."
                  className="w-full resize-none rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#0F1F3D] placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={resetAndClose}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#0F1F3D] px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1E40AF]"
              >
                Confirm Registration
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { Send, FileText, X, Zap } from 'lucide-react';
import { CampusEvent, EventCategory, EventMode, EventStatus } from '../types';
import { BANNER_TONES, DEPARTMENTS, EVENT_CATEGORIES } from '../data/seedData';
import { getDepartmentById } from '../utils/storage';

interface PublishEventModalProps {
  isOpen: boolean;
  defaultDeptId: string;
  eventToEdit?: CampusEvent | null;
  onClose: () => void;
  onSaveEvent: (event: CampusEvent, isEdit: boolean) => void;
}

const getFutureDate = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
};

export const PublishEventModal: React.FC<PublishEventModalProps> = ({
  isOpen,
  defaultDeptId,
  eventToEdit,
  onClose,
  onSaveEvent,
}) => {
  const initialDeptId = defaultDeptId === 'ALL' ? DEPARTMENTS[0].id : defaultDeptId;
  const initialDept = getDepartmentById(initialDeptId);

  const [title, setTitle] = useState('');
  const [departmentId, setDepartmentId] = useState(initialDeptId);
  const [category, setCategory] = useState<EventCategory>('Workshop');
  const [mode, setMode] = useState<EventMode>('In-Person');
  const [date, setDate] = useState(getFutureDate(7));
  const [startTime, setStartTime] = useState('10:00');
  const [endTime, setEndTime] = useState('13:00');
  const [venue, setVenue] = useState('');
  const [capacity, setCapacity] = useState(60);
  const [deadline, setDeadline] = useState(getFutureDate(5));
  const [eligibility, setEligibility] = useState('Open to all UG & PG students');
  const [coordinatorName, setCoordinatorName] = useState(initialDept.coordinator);
  const [coordinatorEmail, setCoordinatorEmail] = useState(initialDept.email);
  const [summary, setSummary] = useState('');
  const [description, setDescription] = useState('');
  const [agendaText, setAgendaText] = useState('');
  const [bannerTone, setBannerTone] = useState<CampusEvent['bannerTone']>('navy');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (eventToEdit) {
      setTitle(eventToEdit.title);
      setDepartmentId(eventToEdit.departmentId);
      setCategory(eventToEdit.category);
      setMode(eventToEdit.mode);
      setDate(eventToEdit.date);
      setStartTime(eventToEdit.startTime);
      setEndTime(eventToEdit.endTime);
      setVenue(eventToEdit.venue);
      setCapacity(eventToEdit.capacity);
      setDeadline(eventToEdit.deadline);
      setEligibility(eventToEdit.eligibility);
      setCoordinatorName(eventToEdit.coordinatorName);
      setCoordinatorEmail(eventToEdit.coordinatorEmail);
      setSummary(eventToEdit.summary);
      setDescription(eventToEdit.description);
      setAgendaText(eventToEdit.agenda.join('\n'));
      setBannerTone(eventToEdit.bannerTone);
    } else {
      const dept = getDepartmentById(initialDeptId);
      setTitle('');
      setDepartmentId(dept.id);
      setCategory('Workshop');
      setMode('In-Person');
      setDate(getFutureDate(7));
      setStartTime('10:00');
      setEndTime('13:00');
      setVenue('');
      setCapacity(60);
      setDeadline(getFutureDate(5));
      setEligibility('Open to all UG & PG students');
      setCoordinatorName(dept.coordinator);
      setCoordinatorEmail(dept.email);
      setSummary('');
      setDescription('');
      setAgendaText('');
      setBannerTone('navy');
    }
    setError('');
  }, [isOpen, eventToEdit, initialDeptId]);

  if (!isOpen) return null;

  const handleDepartmentChange = (newDeptId: string) => {
    setDepartmentId(newDeptId);
    if (!eventToEdit) {
      const dept = getDepartmentById(newDeptId);
      setCoordinatorName(dept.coordinator);
      setCoordinatorEmail(dept.email);
    }
  };

  const handleSave = (targetStatus: EventStatus) => {
    setError('');
    if (!title.trim() || !venue.trim() || !summary.trim() || !date) {
      setError('Please fill in Event Title, Date, Venue, and Short Summary.');
      return;
    }

    const parsedAgenda = agendaText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const nowIso = new Date().toISOString();
    const savedEvent: CampusEvent = {
      id: eventToEdit ? eventToEdit.id : `evt-${Date.now()}`,
      title: title.trim(),
      departmentId,
      category,
      mode,
      date,
      startTime,
      endTime,
      venue: venue.trim(),
      capacity: Math.max(5, Number(capacity) || 60),
      deadline: deadline || date,
      eligibility: eligibility.trim() || 'Open to all students',
      coordinatorName: coordinatorName.trim() || getDepartmentById(departmentId).coordinator,
      coordinatorEmail: coordinatorEmail.trim() || getDepartmentById(departmentId).email,
      summary: summary.trim(),
      description: description.trim() || summary.trim(),
      agenda: parsedAgenda,
      status: targetStatus,
      publishedAt: eventToEdit ? eventToEdit.publishedAt : nowIso,
      updatedAt: eventToEdit ? nowIso : undefined,
      bannerTone,
    };

    onSaveEvent(savedEvent, Boolean(eventToEdit));
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09152B]/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between bg-[#0F1F3D] px-6 py-4 text-white">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#D4AA3C]">
              <Zap className="h-3.5 w-3.5" />
              {eventToEdit ? 'Update Event Announcement' : 'Instant Department Publishing'}
            </div>
            <h2 className="font-display mt-0.5 text-lg font-extrabold">
              {eventToEdit ? 'Edit Event Details' : 'Publish New College Event'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg bg-white/10 p-1.5 text-white/80 hover:bg-white/20 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {error && (
            <div className="mb-5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700">
              {error}
            </div>
          )}

          <div className="space-y-5">
            {/* Title & Department */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Event Title <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Robotics Design Sprint 2027"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#0F1F3D] placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Organizing Department
                </label>
                <select
                  value={departmentId}
                  onChange={(e) => handleDepartmentChange(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F1F3D] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
                >
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept.id} value={dept.id}>
                      {dept.code} — {dept.shortName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Category, Mode, Capacity */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as EventCategory)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F1F3D] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
                >
                  {EVENT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Format</label>
                <select
                  value={mode}
                  onChange={(e) => setMode(e.target.value as EventMode)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F1F3D] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
                >
                  <option value="In-Person">In-Person</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Online">Online</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Max Seat Capacity
                </label>
                <input
                  type="number"
                  min={5}
                  max={2000}
                  value={capacity}
                  onChange={(e) => setCapacity(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#0F1F3D] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
                />
              </div>
            </div>

            {/* Date, Start, End, Deadline */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Event Date <span className="text-rose-500">*</span>
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0F1F3D] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Start Time
                </label>
                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0F1F3D] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  End Time
                </label>
                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0F1F3D] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Reg. Deadline
                </label>
                <input
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0F1F3D] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
                />
              </div>
            </div>

            {/* Venue & Eligibility */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Venue / Platform Link <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  placeholder="e.g., Main Auditorium, Block B"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#0F1F3D] placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Eligibility
                </label>
                <input
                  type="text"
                  value={eligibility}
                  onChange={(e) => setEligibility(e.target.value)}
                  placeholder="e.g., Open to all departments"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#0F1F3D] placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
                />
              </div>
            </div>

            {/* Summary */}
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Short Announcement Summary <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="One-line highlight shown in event cards and live announcements..."
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#0F1F3D] placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
              />
            </div>

            {/* Full Description */}
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Full Event Description
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Share prerequisites, certificates, prizes, speaker profiles, or what students will learn..."
                className="w-full resize-none rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#0F1F3D] placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
              />
            </div>

            {/* Agenda */}
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Agenda / Schedule Items{' '}
                <span className="font-normal text-slate-400">(one per line, optional)</span>
              </label>
              <textarea
                rows={2}
                value={agendaText}
                onChange={(e) => setAgendaText(e.target.value)}
                placeholder={'10:00 AM — Welcome & Keynote\n11:15 AM — Hands-on Lab Session'}
                className="w-full resize-none rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#0F1F3D] placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
              />
            </div>

            {/* Coordinator & Banner Accent */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Coordinator Name
                </label>
                <input
                  type="text"
                  value={coordinatorName}
                  onChange={(e) => setCoordinatorName(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#0F1F3D] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Coordinator Email
                </label>
                <input
                  type="email"
                  value={coordinatorEmail}
                  onChange={(e) => setCoordinatorEmail(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#0F1F3D] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
                />
              </div>
            </div>

            {/* Card Header Color Tone */}
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-700">
                Announcement Banner Theme
              </label>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(BANNER_TONES) as CampusEvent['bannerTone'][]).map((toneKey) => {
                  const tone = BANNER_TONES[toneKey];
                  const selected = bannerTone === toneKey;
                  return (
                    <button
                      key={toneKey}
                      type="button"
                      onClick={() => setBannerTone(toneKey)}
                      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${
                        selected
                          ? 'border-[#0F1F3D] bg-slate-50 text-[#0F1F3D] ring-2 ring-[#0F1F3D]/15'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full"
                        style={{ background: tone.gradient }}
                      />
                      {tone.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
          <p className="text-xs text-slate-500">
            Publishing broadcasts immediately to the Student Hub & announcement bar.
          </p>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleSave('draft')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <FileText className="h-3.5 w-3.5" />
              Save Draft
            </button>
            <button
              type="button"
              onClick={() => handleSave('published')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F1F3D] px-5 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#1E40AF]"
            >
              <Send className="h-3.5 w-3.5" />
              {eventToEdit ? 'Update & Broadcast' : 'Publish Instantly'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

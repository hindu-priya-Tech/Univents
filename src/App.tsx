import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Clock,
  GraduationCap,
  Search,
  SlidersHorizontal,
  Sparkles,
  Users,
  X,
  Zap,
  CalendarDays,
} from 'lucide-react';
import {
  ActiveView,
  CampusEvent,
  EventCategory,
  NotificationItem,
  Registration,
} from './types';
import {
  DEPARTMENTS,
  EVENT_CATEGORIES,
  SEED_EVENTS,
  SEED_NOTIFICATIONS,
  SEED_REGISTRATIONS,
} from './data/seedData';
import {
  clearAllDemoData,
  getDepartmentById,
  getRegisteredCount,
  loadEvents,
  loadMyRegIds,
  loadNotifications,
  loadRegistrations,
  saveEvents,
  saveMyRegIds,
  saveNotifications,
  saveRegistrations,
} from './utils/storage';
import { Navbar } from './components/Navbar';
import { AnnouncementBar } from './components/AnnouncementBar';
import { EventCard } from './components/EventCard';
import { EventDetailModal } from './components/EventDetailModal';
import { RegistrationModal } from './components/RegistrationModal';
import { TicketModal } from './components/TicketModal';
import { MyRegistrations } from './components/MyRegistrations';
import { DepartmentPortal } from './components/DepartmentPortal';
import { PublishEventModal } from './components/PublishEventModal';
import { AttendeesModal } from './components/AttendeesModal';
import { ToastContainer, ToastMessage } from './components/ToastContainer';

type SortOption = 'newest' | 'upcoming' | 'popular';

export function App() {
  // Core Persistent State
  const [events, setEvents] = useState<CampusEvent[]>(() => loadEvents());
  const [registrations, setRegistrations] = useState<Registration[]>(() => loadRegistrations());
  const [notifications, setNotifications] = useState<NotificationItem[]>(() =>
    loadNotifications()
  );
  const [myRegIds, setMyRegIds] = useState<string[]>(() => loadMyRegIds());

  // Navigation & Filters
  const [activeView, setActiveView] = useState<ActiveView>('discover');
  const [selectedDeptFilter, setSelectedDeptFilter] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<EventCategory | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [portalDeptId, setPortalDeptId] = useState<string>('ALL');

  // Modals
  const [detailEvent, setDetailEvent] = useState<CampusEvent | null>(null);
  const [registerEvent, setRegisterEvent] = useState<CampusEvent | null>(null);
  const [ticketState, setTicketState] = useState<{
    registration: Registration;
    event: CampusEvent;
  } | null>(null);
  const [publishModalOpen, setPublishModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CampusEvent | null>(null);
  const [attendeesEvent, setAttendeesEvent] = useState<CampusEvent | null>(null);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    saveEvents(events);
  }, [events]);

  useEffect(() => {
    saveRegistrations(registrations);
  }, [registrations]);

  useEffect(() => {
    saveNotifications(notifications);
  }, [notifications]);

  useEffect(() => {
    saveMyRegIds(myRegIds);
  }, [myRegIds]);

  const addToast = (title: string, description?: string, variant: ToastMessage['variant'] = 'success') => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, title, description, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  // Published events only for Student Hub
  const publishedEvents = useMemo(
    () => events.filter((e) => e.status === 'published'),
    [events]
  );

  const latestPublishedEvent = useMemo(() => {
    if (publishedEvents.length === 0) return null;
    return [...publishedEvents].sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )[0];
  }, [publishedEvents]);

  // Student's own registrations
  const myRegistrations = useMemo(() => {
    const idSet = new Set(myRegIds);
    return registrations
      .filter((r) => idSet.has(r.id))
      .sort((a, b) => new Date(b.registeredAt).getTime() - new Date(a.registeredAt).getTime());
  }, [registrations, myRegIds]);

  const myRegByEventId = useMemo(() => {
    const map = new Map<string, Registration>();
    myRegistrations.forEach((r) => map.set(r.eventId, r));
    return map;
  }, [myRegistrations]);

  // Filtered & Sorted Student Event Feed
  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = publishedEvents.filter((event) => {
      if (selectedDeptFilter !== 'ALL' && event.departmentId !== selectedDeptFilter) {
        return false;
      }
      if (selectedCategory !== 'ALL' && event.category !== selectedCategory) {
        return false;
      }
      if (q) {
        const dept = getDepartmentById(event.departmentId);
        const match =
          event.title.toLowerCase().includes(q) ||
          event.summary.toLowerCase().includes(q) ||
          event.venue.toLowerCase().includes(q) ||
          event.category.toLowerCase().includes(q) ||
          dept.name.toLowerCase().includes(q) ||
          dept.code.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });

    return list.sort((a, b) => {
      if (sortBy === 'upcoming') {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      }
      if (sortBy === 'popular') {
        return (
          getRegisteredCount(b.id, registrations) - getRegisteredCount(a.id, registrations)
        );
      }
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    });
  }, [publishedEvents, selectedDeptFilter, selectedCategory, searchQuery, sortBy, registrations]);

  // Aggregate Platform Metrics
  const totalCampusRegistrations = useMemo(
    () =>
      publishedEvents.reduce(
        (sum, e) => sum + getRegisteredCount(e.id, registrations),
        0
      ),
    [publishedEvents, registrations]
  );

  // Handlers
  const handleSaveEvent = (savedEvent: CampusEvent, isEdit: boolean) => {
    const dept = getDepartmentById(savedEvent.departmentId);
    if (isEdit) {
      setEvents((prev) => prev.map((e) => (e.id === savedEvent.id ? savedEvent : e)));
      if (savedEvent.status === 'published') {
        const notif: NotificationItem = {
          id: `notif-${Date.now()}`,
          title: 'Event Details Updated',
          message: `${dept.code} updated "${savedEvent.title}". View the latest schedule & venue.`,
          eventId: savedEvent.id,
          departmentCode: dept.code,
          timestamp: new Date().toISOString(),
          read: false,
          type: 'updated',
        };
        setNotifications((prev) => [notif, ...prev]);
        addToast('Event Updated & Broadcasted', `"${savedEvent.title}" is updated live for all students.`);
      } else {
        addToast('Draft Updated', 'Saved privately in Department Portal.', 'info');
      }
    } else {
      setEvents((prev) => [savedEvent, ...prev]);
      if (savedEvent.status === 'published') {
        const notif: NotificationItem = {
          id: `notif-${Date.now()}`,
          title: 'Published Instantly',
          message: `${dept.code} just announced "${savedEvent.title}". Individual registration is now open.`,
          eventId: savedEvent.id,
          departmentCode: dept.code,
          timestamp: new Date().toISOString(),
          read: false,
          type: 'published',
        };
        setNotifications((prev) => [notif, ...prev]);
        addToast(
          'Published to All Students!',
          `${dept.code} event "${savedEvent.title}" is live on CampusPulse now.`
        );
      } else {
        addToast('Saved as Draft', 'Publish it anytime from the Department Portal.', 'info');
      }
    }
  };

  const handleToggleEventStatus = (eventId: string) => {
    const target = events.find((e) => e.id === eventId);
    if (!target) return;
    const dept = getDepartmentById(target.departmentId);
    const updated: CampusEvent = {
      ...target,
      status: 'published',
      publishedAt: new Date().toISOString(),
    };
    setEvents((prev) => prev.map((e) => (e.id === eventId ? updated : e)));
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: 'New Event Published Immediately',
        message: `${dept.code} published "${target.title}". Registration is now open.`,
        eventId: target.id,
        departmentCode: dept.code,
        timestamp: new Date().toISOString(),
        read: false,
        type: 'published',
      },
      ...prev,
    ]);
    addToast('Published Live!', `"${target.title}" is now visible to all students.`);
  };

  const handleDeleteEvent = (eventId: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== eventId));
    setRegistrations((prev) => prev.filter((r) => r.eventId !== eventId));
    addToast('Event Removed', 'The announcement has been deleted.', 'info');
  };

  const handleConfirmRegistration = (newReg: Registration) => {
    setRegistrations((prev) => [newReg, ...prev]);
    setMyRegIds((prev) => [newReg.id, ...prev]);
    const ev = events.find((e) => e.id === newReg.eventId);
    if (ev) {
      addToast(
        'Registration Confirmed!',
        `Pass ID ${newReg.id} issued for "${ev.title}".`
      );
    }
  };

  const handleCancelRegistration = (regId: string) => {
    setRegistrations((prev) => prev.filter((r) => r.id !== regId));
    setMyRegIds((prev) => prev.filter((id) => id !== regId));
    addToast('Registration Cancelled', 'Your seat has been released immediately.', 'info');
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleOpenEventById = (eventId: string) => {
    const found = events.find((e) => e.id === eventId);
    if (found) {
      setDetailEvent(found);
      setNotifications((prev) =>
        prev.map((n) => (n.eventId === eventId ? { ...n, read: true } : n))
      );
    }
  };

  const handleResetDemoData = () => {
    clearAllDemoData();
    setEvents(SEED_EVENTS);
    setRegistrations(SEED_REGISTRATIONS);
    setNotifications(SEED_NOTIFICATIONS);
    setMyRegIds([]);
    addToast('Demo Data Reset', 'Restored initial college events and registrations.', 'info');
  };

  const clearFilters = () => {
    setSelectedDeptFilter('ALL');
    setSelectedCategory('ALL');
    setSearchQuery('');
  };

  const hasActiveFilters =
    selectedDeptFilter !== 'ALL' || selectedCategory !== 'ALL' || searchQuery.trim().length > 0;

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F8FB] text-[#0F1F3D]">
      {/* Live Broadcast Ticker */}
      <AnnouncementBar
        latestEvent={latestPublishedEvent}
        onViewEvent={(ev) => setDetailEvent(ev)}
      />

      {/* Sticky Top Navigation */}
      <Navbar
        activeView={activeView}
        onChangeView={setActiveView}
        myRegistrationsCount={myRegistrations.length}
        notifications={notifications}
        onMarkAllRead={handleMarkAllRead}
        onOpenEventFromNotif={handleOpenEventById}
        onQuickPublish={() => {
          setEditingEvent(null);
          setPublishModalOpen(true);
        }}
      />

      {/* Main Content */}
      <main className="flex-1">
        {activeView === 'discover' && (
          <>
            {/* Academic Hero Section */}
            <section className="border-b border-slate-200 bg-white">
              <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
                <div className="grid items-center gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AA3C]/40 bg-[#FBF3D9] px-3 py-1 text-xs font-bold text-[#9F7815]">
                      <Zap className="h-3.5 w-3.5" />
                      Zero-Delay Department Event Announcements
                    </div>
                    <h1 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-[#0F1F3D] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
                      Every Campus Event.
                      <br />
                      <span className="text-[#1E40AF]">Announced Instantly.</span>
                    </h1>
                    <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                      No more waiting hours for circulars or noticeboard updates. Departments
                      publish directly to this hub, and students register individually with an
                      instant digital entry pass.
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href="#events-directory"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#0F1F3D] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1E40AF]"
                      >
                        Explore Live Events
                        <ArrowRight className="h-4 w-4" />
                      </a>
                      <button
                        onClick={() => setActiveView('department')}
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F1F3D] transition-colors hover:border-slate-400 hover:bg-slate-50"
                      >
                        <Building2 className="h-4 w-4 text-[#1E40AF]" />
                        Department Portal
                      </button>
                    </div>
                  </div>

                  {/* Live Institutional Metrics Card */}
                  <div className="lg:col-span-5">
                    <div className="grid grid-cols-2 gap-3.5 rounded-2xl border border-slate-200 bg-[#F6F8FB] p-4 sm:p-5">
                      <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70">
                        <div className="flex items-center gap-2 text-[#1E40AF]">
                          <CalendarDays className="h-4 w-4" />
                          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            Live Events
                          </span>
                        </div>
                        <p className="font-display mt-2 text-2xl font-extrabold text-[#0F1F3D]">
                          {publishedEvents.length}
                        </p>
                        <p className="text-[11px] text-slate-500">Open across campus</p>
                      </div>

                      <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70">
                        <div className="flex items-center gap-2 text-emerald-600">
                          <Clock className="h-4 w-4" />
                          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            Publish Speed
                          </span>
                        </div>
                        <p className="font-display mt-2 text-2xl font-extrabold text-[#0F1F3D]">
                          &lt; 1 sec
                        </p>
                        <p className="text-[11px] text-slate-500">Vs. hours of delay</p>
                      </div>

                      <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70">
                        <div className="flex items-center gap-2 text-amber-600">
                          <Building2 className="h-4 w-4" />
                          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            Departments
                          </span>
                        </div>
                        <p className="font-display mt-2 text-2xl font-extrabold text-[#0F1F3D]">
                          {DEPARTMENTS.length}
                        </p>
                        <p className="text-[11px] text-slate-500">Self-publishing live</p>
                      </div>

                      <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70">
                        <div className="flex items-center gap-2 text-indigo-600">
                          <Users className="h-4 w-4" />
                          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            Seats Booked
                          </span>
                        </div>
                        <p className="font-display mt-2 text-2xl font-extrabold text-[#0F1F3D]">
                          {totalCampusRegistrations}
                        </p>
                        <p className="text-[11px] text-slate-500">Individual student passes</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Search, Filter & Directory */}
            <section
              id="events-directory"
              className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
            >
              {/* Controls Bar */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                  {/* Search Input */}
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search events, hackathons, workshops, departments, or venues..."
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-9 text-sm text-[#0F1F3D] placeholder:text-slate-400 focus:border-[#1E40AF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/15"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-600"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  {/* Category & Sort Dropdowns */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                      <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400" />
                      <select
                        value={selectedCategory}
                        onChange={(e) =>
                          setSelectedCategory(e.target.value as EventCategory | 'ALL')
                        }
                        aria-label="Filter by category"
                        className="bg-transparent text-xs font-semibold text-[#0F1F3D] focus:outline-none"
                      >
                        <option value="ALL">All Categories</option>
                        {EVENT_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      aria-label="Sort events"
                      className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-[#0F1F3D] focus:border-[#1E40AF] focus:outline-none"
                    >
                      <option value="newest">Sort: Just Announced</option>
                      <option value="upcoming">Sort: Soonest Date</option>
                      <option value="popular">Sort: Most Registered</option>
                    </select>
                  </div>
                </div>

                {/* Department Filter Chips */}
                <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3.5">
                  <button
                    onClick={() => setSelectedDeptFilter('ALL')}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                      selectedDeptFilter === 'ALL'
                        ? 'bg-[#0F1F3D] text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    All Departments
                  </button>
                  {DEPARTMENTS.map((dept) => (
                    <button
                      key={dept.id}
                      onClick={() => setSelectedDeptFilter(dept.id)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                        selectedDeptFilter === dept.id
                          ? 'bg-[#1E40AF] text-white shadow-sm'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {dept.code}
                    </button>
                  ))}

                  {hasActiveFilters && (
                    <button
                      onClick={clearFilters}
                      className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline"
                    >
                      <X className="h-3.5 w-3.5" />
                      Clear filters
                    </button>
                  )}
                </div>
              </div>

              {/* Section Heading */}
              <div className="mt-7 mb-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#B48A1E]" />
                  <h2 className="font-display text-lg font-bold text-[#0F1F3D]">
                    {selectedDeptFilter === 'ALL'
                      ? 'Upcoming Campus Events'
                      : `${getDepartmentById(selectedDeptFilter).name} Events`}
                  </h2>
                </div>
                <span className="text-xs font-semibold text-slate-500">
                  Showing {filteredEvents.length} of {publishedEvents.length} live events
                </span>
              </div>

              {/* Event Grid */}
              {filteredEvents.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                  <Search className="mx-auto h-9 w-9 text-slate-300" />
                  <h3 className="font-display mt-3 text-base font-bold text-[#0F1F3D]">
                    No events match your filters
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Try clearing your search query or selecting a different department.
                  </p>
                  <button
                    onClick={clearFilters}
                    className="mt-4 rounded-lg bg-[#0F1F3D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF]"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {filteredEvents.map((event) => (
                    <EventCard
                      key={event.id}
                      event={event}
                      registeredCount={getRegisteredCount(event.id, registrations)}
                      isStudentRegistered={myRegByEventId.has(event.id)}
                      onViewDetails={(ev) => setDetailEvent(ev)}
                      onRegisterClick={(ev) => setRegisterEvent(ev)}
                    />
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {activeView === 'my-registrations' && (
          <MyRegistrations
            myRegistrations={myRegistrations}
            events={events}
            onViewTicket={(reg) => {
              const ev = events.find((e) => e.id === reg.eventId);
              if (ev) setTicketState({ registration: reg, event: ev });
            }}
            onCancelRegistration={handleCancelRegistration}
            onExploreEvents={() => setActiveView('discover')}
          />
        )}

        {activeView === 'department' && (
          <DepartmentPortal
            selectedDeptId={portalDeptId}
            onSelectDept={setPortalDeptId}
            events={events}
            registrations={registrations}
            onOpenPublishModal={(ev) => {
              setEditingEvent(ev ?? null);
              setPublishModalOpen(true);
            }}
            onToggleStatus={handleToggleEventStatus}
            onDeleteEvent={handleDeleteEvent}
            onViewAttendees={(ev) => setAttendeesEvent(ev)}
            onPreviewEvent={(ev) => setDetailEvent(ev)}
            onResetDemoData={handleResetDemoData}
          />
        )}
      </main>

      {/* Clean Institutional Footer */}
      <footer className="mt-16 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-7 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0F1F3D] text-[#D4AA3C]">
              <GraduationCap className="h-4 w-4" />
            </div>
            <span>
              <strong className="font-semibold text-[#0F1F3D]">CampusPulse</strong> • St.
              Xavier&apos;s College Instant Event Publishing & Student Registration Platform
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setActiveView('discover')}
              className="font-medium hover:text-[#0F1F3D]"
            >
              Student Hub
            </button>
            <button
              onClick={() => setActiveView('department')}
              className="font-medium hover:text-[#0F1F3D]"
            >
              Department Portal
            </button>
            <span className="text-slate-300">|</span>
            <span>Academic Year 2026–27</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <EventDetailModal
        event={detailEvent}
        registeredCount={detailEvent ? getRegisteredCount(detailEvent.id, registrations) : 0}
        existingRegistration={detailEvent ? myRegByEventId.get(detailEvent.id) : undefined}
        onClose={() => setDetailEvent(null)}
        onRegister={(ev) => setRegisterEvent(ev)}
        onViewTicket={(reg) => {
          const ev = events.find((e) => e.id === reg.eventId);
          if (ev) setTicketState({ registration: reg, event: ev });
        }}
      />

      <RegistrationModal
        event={registerEvent}
        existingRegistrations={registrations}
        onClose={() => setRegisterEvent(null)}
        onConfirm={handleConfirmRegistration}
      />

      <TicketModal
        registration={ticketState?.registration ?? null}
        event={ticketState?.event ?? null}
        onClose={() => setTicketState(null)}
      />

      <PublishEventModal
        isOpen={publishModalOpen}
        defaultDeptId={portalDeptId}
        eventToEdit={editingEvent}
        onClose={() => {
          setPublishModalOpen(false);
          setEditingEvent(null);
        }}
        onSaveEvent={handleSaveEvent}
      />

      <AttendeesModal
        event={attendeesEvent}
        allRegistrations={registrations}
        onClose={() => setAttendeesEvent(null)}
      />

      <ToastContainer
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />
    </div>
  );
}

export default App;

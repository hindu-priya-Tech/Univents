import React, { useEffect, useRef, useState } from 'react';
import {
  Bell,
  Building2,
  CalendarDays,
  CheckCheck,
  GraduationCap,
  Ticket,
  Plus,
} from 'lucide-react';
import { ActiveView, NotificationItem } from '../types';
import { timeAgo } from '../utils/storage';

interface NavbarProps {
  activeView: ActiveView;
  onChangeView: (view: ActiveView) => void;
  myRegistrationsCount: number;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onOpenEventFromNotif: (eventId: string) => void;
  onQuickPublish: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  onChangeView,
  myRegistrationsCount,
  notifications,
  onMarkAllRead,
  onOpenEventFromNotif,
  onQuickPublish,
}) => {
  const [notifOpen, setNotifOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          onClick={() => onChangeView('discover')}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F1F3D] text-white shadow-sm transition-transform group-hover:scale-[1.03]">
            <GraduationCap className="h-5 w-5 text-[#D4AA3C]" />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="font-display text-lg font-extrabold tracking-tight text-[#0F1F3D]">
                CampusPulse
              </span>
              <span className="hidden rounded-full bg-[#FBF3D9] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#9F7815] sm:inline-block">
                Live Hub
              </span>
            </div>
            <p className="hidden text-[11px] font-medium text-slate-500 sm:block">
              St. Xavier&apos;s College Event Network
            </p>
          </div>
        </button>

        {/* Primary View Switcher */}
        <nav className="hidden items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1 md:flex">
          <button
            onClick={() => onChangeView('discover')}
            className={`flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-all ${
              activeView === 'discover'
                ? 'bg-white text-[#0F1F3D] shadow-sm ring-1 ring-slate-200/80'
                : 'text-slate-600 hover:text-[#0F1F3D]'
            }`}
          >
            <CalendarDays className="h-4 w-4" />
            Discover Events
          </button>

          <button
            onClick={() => onChangeView('my-registrations')}
            className={`flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-all ${
              activeView === 'my-registrations'
                ? 'bg-white text-[#0F1F3D] shadow-sm ring-1 ring-slate-200/80'
                : 'text-slate-600 hover:text-[#0F1F3D]'
            }`}
          >
            <Ticket className="h-4 w-4" />
            My Passes
            {myRegistrationsCount > 0 && (
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#1E40AF] px-1.5 text-[11px] font-bold text-white">
                {myRegistrationsCount}
              </span>
            )}
          </button>

          <button
            onClick={() => onChangeView('department')}
            className={`flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-all ${
              activeView === 'department'
                ? 'bg-[#0F1F3D] text-white shadow-sm'
                : 'text-slate-600 hover:text-[#0F1F3D]'
            }`}
          >
            <Building2 className="h-4 w-4" />
            Department Portal
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {/* Quick Publish Button */}
          <button
            onClick={onQuickPublish}
            className="hidden items-center gap-1.5 rounded-lg bg-[#1E40AF] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#1E3A8A] sm:inline-flex"
          >
            <Plus className="h-4 w-4" />
            Publish Event
          </button>

          {/* Notification Bell */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-label="Event announcements notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-[#0F1F3D]"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-rose-600 px-1 text-[10px] font-bold text-white ring-2 ring-white">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="animate-slide-down absolute right-0 mt-2 w-80 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl sm:w-96">
                <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-4 py-3">
                  <div>
                    <h3 className="text-sm font-bold text-[#0F1F3D]">Instant Announcements</h3>
                    <p className="text-[11px] text-slate-500">
                      Real-time updates from all departments
                    </p>
                  </div>
                  {unreadCount > 0 && (
                    <button
                      onClick={onMarkAllRead}
                      className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold text-[#1E40AF] hover:bg-blue-50"
                    >
                      <CheckCheck className="h-3.5 w-3.5" />
                      Mark read
                    </button>
                  )}
                </div>

                <div className="max-h-80 divide-y divide-slate-100 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="px-4 py-8 text-center text-sm text-slate-500">
                      No announcements yet.
                    </div>
                  ) : (
                    notifications.slice(0, 8).map((n) => (
                      <button
                        key={n.id}
                        onClick={() => {
                          if (n.eventId) onOpenEventFromNotif(n.eventId);
                          setNotifOpen(false);
                        }}
                        className={`w-full px-4 py-3 text-left transition-colors hover:bg-slate-50 ${
                          !n.read ? 'bg-blue-50/40' : 'bg-white'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            {!n.read && (
                              <span className="h-2 w-2 shrink-0 rounded-full bg-[#1E40AF]" />
                            )}
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-700">
                              {n.departmentCode}
                            </span>
                            <span className="text-xs font-semibold text-[#0F1F3D]">{n.title}</span>
                          </div>
                          <span className="shrink-0 text-[10px] font-medium text-slate-400">
                            {timeAgo(n.timestamp)}
                          </span>
                        </div>
                        <p className="mt-1 line-clamp-2 text-xs text-slate-600">{n.message}</p>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Navigation Tabs */}
      <div className="flex border-t border-slate-100 bg-slate-50/70 px-2 py-1.5 md:hidden">
        <button
          onClick={() => onChangeView('discover')}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold ${
            activeView === 'discover'
              ? 'bg-white text-[#0F1F3D] shadow-sm'
              : 'text-slate-600'
          }`}
        >
          <CalendarDays className="h-3.5 w-3.5" />
          Events
        </button>
        <button
          onClick={() => onChangeView('my-registrations')}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold ${
            activeView === 'my-registrations'
              ? 'bg-white text-[#0F1F3D] shadow-sm'
              : 'text-slate-600'
          }`}
        >
          <Ticket className="h-3.5 w-3.5" />
          Passes ({myRegistrationsCount})
        </button>
        <button
          onClick={() => onChangeView('department')}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold ${
            activeView === 'department'
              ? 'bg-[#0F1F3D] text-white shadow-sm'
              : 'text-slate-600'
          }`}
        >
          <Building2 className="h-3.5 w-3.5" />
          Department
        </button>
      </div>
    </header>
  );
};

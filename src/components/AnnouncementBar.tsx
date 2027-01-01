import React from 'react';
import { ArrowRight, Radio } from 'lucide-react';
import { CampusEvent } from '../types';
import { getDepartmentById, timeAgo } from '../utils/storage';

interface AnnouncementBarProps {
  latestEvent: CampusEvent | null;
  onViewEvent: (event: CampusEvent) => void;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({ latestEvent, onViewEvent }) => {
  if (!latestEvent) return null;
  const dept = getDepartmentById(latestEvent.departmentId);

  return (
    <div className="border-b border-[#1E3A8A]/30 bg-[#0F1F3D] text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300 ring-1 ring-emerald-400/30">
            <span className="animate-live-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <Radio className="h-3 w-3" />
            Just Announced
          </span>
          <p className="truncate text-slate-200">
            <span className="font-semibold text-[#FDE68A]">{dept.code}</span>
            <span className="mx-1.5 text-slate-500">•</span>
            <span className="font-medium text-white">{latestEvent.title}</span>
            <span className="ml-2 hidden text-slate-400 sm:inline">
              Published {timeAgo(latestEvent.publishedAt)}
            </span>
          </p>
        </div>

        <button
          onClick={() => onViewEvent(latestEvent)}
          className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#FDE68A] transition-colors hover:text-white"
        >
          View & Register
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};

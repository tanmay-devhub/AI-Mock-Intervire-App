'use client';

import Link from 'next/link';
import { CalendarDays, Clock } from 'lucide-react';

interface Interview {
  mockId: string;
  jobPosition: string;
  jobExperience: string;
  createdAt: string | null;
}

export default function InterviewCard({ interview }: { interview: Interview }) {
  return (
    <div className="card-lift relative bg-surface-container-lowest rounded-2xl border border-amber-100 overflow-hidden flex flex-col">
      {/* Colored left strip */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-amber-400 to-orange-500 rounded-l-2xl" />

      <div className="p-5 pl-6 flex flex-col gap-4 flex-1">
        {/* Title + badge */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-on-surface text-base leading-snug truncate">
              {interview.jobPosition}
            </h3>
            <div className="flex items-center gap-1.5 mt-1.5">
              <span className="inline-flex items-center gap-1 bg-primary-fixed text-on-primary-container text-xs font-medium px-2.5 py-0.5 rounded-full">
                <Clock className="h-3 w-3" />
                {interview.jobExperience} {Number(interview.jobExperience) === 1 ? 'yr' : 'yrs'} exp
              </span>
            </div>
          </div>
        </div>

        {/* Date */}
        {interview.createdAt && (
          <p className="flex items-center gap-1.5 text-xs text-outline">
            <CalendarDays className="h-3.5 w-3.5" />
            {interview.createdAt}
          </p>
        )}

        {/* Buttons */}
        <div className="flex gap-2 mt-auto">
          <Link href={`/dashboard/interview/${interview.mockId}/feedback`} className="flex-1">
            <button className="w-full py-2 rounded-xl border border-amber-400 text-amber-700 text-xs font-semibold hover:bg-primary-fixed transition-colors">
              Feedback
            </button>
          </Link>
          <Link href={`/dashboard/interview/${interview.mockId}`} className="flex-1">
            <button className="w-full py-2 rounded-xl btn-gradient text-white text-xs font-semibold">
              Start Again
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

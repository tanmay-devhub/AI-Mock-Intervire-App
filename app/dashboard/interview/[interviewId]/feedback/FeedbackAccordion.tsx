'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface Answer {
  id: number;
  question: string;
  userAns: string | null;
  correctAns: string | null;
  feedback: string | null;
  rating: string | null;
}

export default function FeedbackAccordion({ answer, index }: { answer: Answer; index: number }) {
  const [open, setOpen] = useState(false);
  const rating = Number(answer.rating) || 0;

  const badge =
    rating >= 7
      ? { label: 'Strong', bg: 'bg-green-100', text: 'text-green-800' }
      : rating >= 4
      ? { label: 'Average', bg: 'bg-amber-100', text: 'text-amber-800' }
      : { label: 'Needs Work', bg: 'bg-red-100', text: 'text-red-800' };

  return (
    <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant overflow-hidden">
      {/* Header row */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-surface-container-low transition-colors"
      >
        {/* Q pill */}
        <span className="flex-shrink-0 w-9 h-9 rounded-full bg-primary-fixed text-amber-700 text-xs font-bold flex items-center justify-center">
          Q{index + 1}
        </span>

        {/* Question text */}
        <p className="flex-1 text-sm font-medium text-on-surface truncate min-w-0">
          {answer.question}
        </p>

        {/* Performance badge + score + chevron */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${badge.bg} ${badge.text}`}>
            {badge.label}
          </span>
          <span className="text-xs text-on-surface-variant font-mono">{rating}/10</span>
          {open ? (
            <ChevronUp className="h-4 w-4 text-outline" />
          ) : (
            <ChevronDown className="h-4 w-4 text-outline" />
          )}
        </div>
      </button>

      {/* Expanded content: 2x2 grid */}
      {open && (
        <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-outline-variant">
          {/* Question — stone */}
          <div className="bg-stone-50 border-b sm:border-b-0 sm:border-r border-outline-variant p-4">
            <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">Question</p>
            <p className="text-sm text-on-surface leading-relaxed">{answer.question}</p>
          </div>

          {/* Your Answer — orange */}
          <div className="bg-orange-50 border-b sm:border-b-0 border-outline-variant p-4">
            <p className="text-xs font-semibold text-orange-600 uppercase tracking-wide mb-2">Your Answer</p>
            <p className="text-sm text-on-surface leading-relaxed">
              {answer.userAns || <em className="text-outline">No answer recorded</em>}
            </p>
          </div>

          {/* Ideal Response — green */}
          <div className="bg-green-50 border-t sm:border-t-0 sm:border-r border-outline-variant p-4">
            <p className="text-xs font-semibold text-green-700 uppercase tracking-wide mb-2">Ideal Response</p>
            <p className="text-sm text-on-surface leading-relaxed">{answer.correctAns}</p>
          </div>

          {/* AI Feedback — amber */}
          <div className="bg-amber-50 border-t sm:border-t-0 border-outline-variant p-4">
            <p className="text-xs font-semibold text-amber-700 uppercase tracking-wide mb-2">AI Feedback</p>
            <p className="text-sm text-on-surface leading-relaxed">{answer.feedback}</p>
          </div>
        </div>
      )}
    </div>
  );
}

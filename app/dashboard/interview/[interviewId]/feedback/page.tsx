import { db } from '@/db';
import { UserAnswer, MockInterview } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Home, RotateCcw, Download, Share2, ChevronRight, BarChart3 } from 'lucide-react';
import FeedbackAccordion from './FeedbackAccordion';

interface PageProps {
  params: Promise<{ interviewId: string }>;
}

export default async function FeedbackPage({ params }: PageProps) {
  const { interviewId } = await params;

  const [interview] = await db
    .select()
    .from(MockInterview)
    .where(eq(MockInterview.mockId, interviewId));

  if (!interview) notFound();

  const answers = await db
    .select()
    .from(UserAnswer)
    .where(eq(UserAnswer.mockIdRef, interviewId));

  const totalRating = answers.reduce((sum, a) => sum + (Number(a.rating) || 0), 0);
  const avgRating = answers.length > 0 ? (totalRating / answers.length).toFixed(1) : '0';
  const overallScore = answers.length > 0 ? Math.round((totalRating / (answers.length * 10)) * 100) : 0;

  const performanceBadge =
    overallScore >= 70
      ? { label: 'Strong Performance', bg: 'bg-green-100', text: 'text-green-800' }
      : overallScore >= 40
      ? { label: 'Room for Improvement', bg: 'bg-amber-100', text: 'text-amber-800' }
      : { label: 'Keep Practicing', bg: 'bg-red-100', text: 'text-red-800' };

  // Donut chart degree
  const donutDeg = Math.round((overallScore / 100) * 360);
  const donutColor =
    overallScore >= 70 ? '#16a34a' : overallScore >= 40 ? '#f59e0b' : '#ba1a1a';

  return (
    <div className="max-w-4xl mx-auto">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-on-surface-variant mb-6">
        <Link href="/dashboard" className="hover:text-on-surface transition-colors">Dashboard</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-on-surface font-medium">Interview Feedback</span>
      </div>

      {/* Header: donut + summary */}
      <div className="bg-surface-container-lowest rounded-3xl border border-outline-variant p-6 mb-6 flex flex-col sm:flex-row items-center gap-6">
        {/* CSS Donut chart */}
        <div className="relative flex-shrink-0">
          <div
            className="w-32 h-32 rounded-full flex items-center justify-center"
            style={{
              background: `conic-gradient(${donutColor} 0deg ${donutDeg}deg, #e7d7c9 ${donutDeg}deg 360deg)`,
            }}
          >
            <div className="w-24 h-24 rounded-full bg-surface-container-lowest flex flex-col items-center justify-center">
              <span className="text-2xl font-extrabold text-on-surface">{overallScore}%</span>
              <span className="text-xs text-on-surface-variant">Score</span>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="flex-1 text-center sm:text-left">
          <h1 className="text-2xl font-extrabold text-on-surface mb-1">Interview Feedback</h1>
          <p className="text-on-surface-variant mb-3">{interview.jobPosition}</p>

          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${performanceBadge.bg} ${performanceBadge.text} mb-4`}
          >
            {performanceBadge.label}
          </span>

          <div className="flex flex-wrap justify-center sm:justify-start gap-6 mt-2">
            <div className="text-center">
              <div className="text-2xl font-extrabold text-primary">{avgRating}/10</div>
              <div className="text-xs text-on-surface-variant">Avg Rating</div>
            </div>
            <div className="w-px bg-outline-variant" />
            <div className="text-center">
              <div className="text-2xl font-extrabold text-on-surface">{answers.length}</div>
              <div className="text-xs text-on-surface-variant">Questions Answered</div>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col gap-2 flex-shrink-0">
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-outline-variant text-on-surface-variant text-sm font-medium hover:bg-surface-container-low transition-colors">
            <Download className="h-4 w-4" />
            Download Report
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-outline-variant text-on-surface-variant text-sm font-medium hover:bg-surface-container-low transition-colors">
            <Share2 className="h-4 w-4" />
            Share Results
          </button>
        </div>
      </div>

      {/* Detailed Analysis */}
      {answers.length === 0 ? (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 text-center text-amber-800 mb-6">
          <p className="font-medium">No answers found for this interview.</p>
          <p className="text-sm mt-1">Complete the interview first to see your feedback.</p>
          <Link href={`/dashboard/interview/${interviewId}/start`} className="mt-4 inline-block">
            <button className="btn-gradient text-white font-semibold px-6 py-2.5 rounded-xl mt-3">
              Start Interview
            </button>
          </Link>
        </div>
      ) : (
        <>
          <h2 className="text-lg font-bold text-on-surface mb-4">Detailed Analysis</h2>
          <div className="space-y-4 mb-8">
            {answers.map((answer, index) => (
              <FeedbackAccordion key={answer.id} answer={answer} index={index} />
            ))}
          </div>

          {/* Confidence Analysis bento card (decorative) */}
          <div className="bg-surface-container-low rounded-2xl border border-outline-variant p-6 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="h-5 w-5 text-amber-600" />
              <h3 className="font-semibold text-on-surface">Confidence Analysis</h3>
            </div>
            <div className="flex items-end gap-2 h-16">
              {answers.map((a, i) => {
                const h = Math.max(20, Math.round((Number(a.rating || 0) / 10) * 64));
                const color =
                  Number(a.rating || 0) >= 7
                    ? 'bg-green-500'
                    : Number(a.rating || 0) >= 4
                    ? 'bg-amber-500'
                    : 'bg-red-400';
                return (
                  <div key={i} className="flex flex-col items-center gap-1 flex-1">
                    <div className={`w-full ${color} rounded-t-md`} style={{ height: `${h}px` }} />
                    <span className="text-xs text-on-surface-variant">Q{i + 1}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* Footer actions */}
      <div className="flex gap-3 justify-center flex-wrap">
        <Link href="/dashboard">
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-outline-variant text-on-surface-variant font-semibold text-sm hover:bg-surface-container-low transition-colors">
            <Home className="h-4 w-4" />
            Dashboard
          </button>
        </Link>
        <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-outline-variant text-on-surface-variant font-semibold text-sm hover:bg-surface-container-low transition-colors">
          <Share2 className="h-4 w-4" />
          Share Results
        </button>
        <Link href={`/dashboard/interview/${interviewId}/start`}>
          <button className="btn-gradient flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm">
            <RotateCcw className="h-4 w-4" />
            Retake Interview
          </button>
        </Link>
      </div>
    </div>
  );
}

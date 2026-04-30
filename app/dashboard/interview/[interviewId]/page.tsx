import { db } from '@/db';
import { MockInterview } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Lightbulb, Shield, ArrowRight, Briefcase, Clock, Code2, ChevronRight, Sparkles } from 'lucide-react';

interface PageProps {
  params: Promise<{ interviewId: string }>;
}

export default async function InterviewDetailPage({ params }: PageProps) {
  const { interviewId } = await params;

  const [interview] = await db
    .select()
    .from(MockInterview)
    .where(eq(MockInterview.mockId, interviewId));

  if (!interview) notFound();

  return (
    <div className="max-w-6xl mx-auto">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-on-surface-variant mb-6">
        <Link href="/dashboard" className="hover:text-on-surface transition-colors">Dashboard</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-on-surface font-medium">Interview Overview</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Title + metadata */}
          <div>
            <h1 className="text-3xl font-extrabold text-on-surface mb-3">
              {interview.jobPosition}
            </h1>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 bg-primary-fixed text-on-primary-container text-sm font-medium px-3 py-1 rounded-full">
                <Clock className="h-3.5 w-3.5" />
                {interview.jobExperience} years experience
              </span>
              <span className="inline-flex items-center gap-1.5 bg-surface-container text-on-surface-variant text-sm font-medium px-3 py-1 rounded-full">
                <Briefcase className="h-3.5 w-3.5" />
                5 questions
              </span>
              <span className="inline-flex items-center gap-1.5 bg-surface-container text-on-surface-variant text-sm font-medium px-3 py-1 rounded-full">
                ~15 min
              </span>
            </div>
          </div>

          {/* Info cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-surface-container-lowest rounded-2xl border-l-4 border-amber-500 border border-outline-variant p-5">
              <div className="flex items-center gap-2 text-amber-700 mb-2">
                <Briefcase className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-wide">Position</span>
              </div>
              <p className="text-on-surface font-semibold text-sm">{interview.jobPosition}</p>
            </div>

            <div className="bg-surface-container-lowest rounded-2xl border-l-4 border-amber-500 border border-outline-variant p-5">
              <div className="flex items-center gap-2 text-amber-700 mb-2">
                <Clock className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-wide">Experience</span>
              </div>
              <p className="text-on-surface font-semibold text-sm">{interview.jobExperience} years</p>
            </div>

            <div className="bg-surface-container-lowest rounded-2xl border-l-4 border-amber-500 border border-outline-variant p-5">
              <div className="flex items-center gap-2 text-amber-700 mb-2">
                <Code2 className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-wide">Tech Stack</span>
              </div>
              <p className="text-on-surface text-sm line-clamp-2">{interview.jobDesc}</p>
            </div>
          </div>

          {/* Before You Begin tips */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
            <div className="flex items-center gap-2 text-amber-700 font-semibold mb-4">
              <Lightbulb className="h-5 w-5" />
              Before You Begin
            </div>
            <ul className="space-y-2.5 text-sm text-amber-800">
              {[
                'Enable your webcam and microphone when prompted.',
                'You will be asked 5 questions — answer each one carefully.',
                'Click Record Answer to start recording via speech-to-text.',
                'Your answers are saved and evaluated by Gemini AI after submission.',
                'You can re-record an answer before moving to the next question.',
              ].map((tip) => (
                <li key={tip} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          {/* PrepAI Insight */}
          <div className="bg-surface-container rounded-2xl p-5 border border-outline-variant">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="h-4 w-4 text-amber-600" />
              <span className="text-xs font-semibold text-amber-700 uppercase tracking-wide">PrepAI Insight</span>
            </div>
            <blockquote className="text-on-surface-variant text-sm leading-relaxed italic">
              &ldquo;For {interview.jobPosition} roles, interviewers typically focus on real-world problem solving, architectural decisions, and behavioral competencies. Use the STAR method for behavioral answers.&rdquo;
            </blockquote>
          </div>
        </div>

        {/* Right column (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          {/* Privacy card */}
          <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-5">
            <div className="flex items-center gap-2 text-tertiary mb-3">
              <Shield className="h-5 w-5" />
              <span className="font-semibold text-sm">Privacy First</span>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Your webcam feed is shown locally only — it is <strong>never recorded or stored</strong> on our servers. Your answers are processed securely by Gemini AI.
            </p>
          </div>

          {/* Start button */}
          <Link href={`/dashboard/interview/${interviewId}/start`}>
            <button className="btn-gradient w-full py-4 rounded-2xl text-white font-bold flex items-center justify-center gap-2 text-base">
              Start Interview
              <ArrowRight className="h-5 w-5" />
            </button>
          </Link>

          {/* Back button */}
          <Link href="/dashboard">
            <button className="w-full py-3 rounded-2xl border border-outline-variant text-on-surface-variant font-semibold text-sm hover:bg-surface-container-low transition-colors">
              Back to Dashboard
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

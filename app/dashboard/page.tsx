import { auth, currentUser } from '@clerk/nextjs/server';
import { db } from '@/db';
import { MockInterview, UserAnswer } from '@/db/schema';
import { eq, inArray } from 'drizzle-orm';
import AddNewInterview from '@/components/AddNewInterview';
import InterviewCard from '@/components/InterviewCard';
import { BarChart3, CheckCircle, MessageSquare, Trophy } from 'lucide-react';

export default async function DashboardPage() {
  const { userId } = await auth();
  const user = await currentUser();

  const interviews = userId
    ? await db
        .select()
        .from(MockInterview)
        .where(eq(MockInterview.createdBy, userId))
        .orderBy(MockInterview.id)
        .then((rows) => rows.reverse())
    : [];

  const allAnswers =
    userId && interviews.length > 0
      ? await db
          .select()
          .from(UserAnswer)
          .where(inArray(UserAnswer.mockIdRef, interviews.map((i) => i.mockId)))
      : [];

  const avgScore =
    allAnswers.length > 0
      ? (allAnswers.reduce((s, a) => s + Number(a.rating || 0), 0) / allAnswers.length).toFixed(1)
      : '0';

  const bestScore =
    allAnswers.length > 0
      ? Math.max(...allAnswers.map((a) => Number(a.rating || 0))).toFixed(1)
      : '0';

  const stats = [
    {
      label: 'Total Interviews',
      value: interviews.length,
      icon: <BarChart3 className="h-5 w-5 text-amber-700" />,
      bg: 'bg-primary-fixed',
    },
    {
      label: 'Avg Score',
      value: `${avgScore}/10`,
      icon: <CheckCircle className="h-5 w-5 text-amber-700" />,
      bg: 'bg-primary-fixed',
    },
    {
      label: 'Questions Answered',
      value: allAnswers.length,
      icon: <MessageSquare className="h-5 w-5 text-amber-700" />,
      bg: 'bg-primary-fixed',
    },
    {
      label: 'Best Score',
      value: `${bestScore}/10`,
      icon: <Trophy className="h-5 w-5 text-amber-700" />,
      bg: 'bg-primary-fixed',
    },
  ];

  return (
    <div>
      {/* Welcome header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-on-surface">
          Welcome back, {user?.firstName ?? 'there'}! 👋
        </h1>
        <p className="text-on-surface-variant mt-1">
          Create and manage your AI mock interview sessions.
        </p>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-5 flex items-center gap-4"
          >
            <div className={`w-11 h-11 rounded-xl ${stat.bg} flex items-center justify-center flex-shrink-0`}>
              {stat.icon}
            </div>
            <div>
              <div className="text-2xl font-extrabold text-on-surface">{stat.value}</div>
              <div className="text-xs text-on-surface-variant mt-0.5">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Interview grid */}
      <section>
        <h2 className="text-lg font-semibold text-on-surface mb-4">Your Interviews</h2>

        {interviews.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 rounded-full bg-primary-fixed flex items-center justify-center mb-5">
              <BarChart3 className="h-9 w-9 text-amber-700" />
            </div>
            <h3 className="text-lg font-semibold text-on-surface mb-2">No interviews yet</h3>
            <p className="text-on-surface-variant text-sm mb-6 max-w-sm">
              Create your first AI mock interview to start practicing and get personalized feedback.
            </p>
            <AddNewInterview />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <AddNewInterview />
            {interviews.map((interview) => (
              <InterviewCard
                key={interview.mockId}
                interview={{
                  mockId: interview.mockId,
                  jobPosition: interview.jobPosition,
                  jobExperience: interview.jobExperience,
                  createdAt: interview.createdAt,
                }}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

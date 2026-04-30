import { db } from '@/db';
import { MockInterview } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { notFound } from 'next/navigation';
import InterviewClient from './InterviewClient';

interface PageProps {
  params: Promise<{ interviewId: string }>;
}

export default async function StartInterviewPage({ params }: PageProps) {
  const { interviewId } = await params;

  const [interview] = await db
    .select()
    .from(MockInterview)
    .where(eq(MockInterview.mockId, interviewId));

  if (!interview) notFound();

  const questions: { question: string; answer: string }[] = JSON.parse(interview.jsonMockResp);

  return (
    <InterviewClient
      mockId={interview.mockId}
      jobPosition={interview.jobPosition}
      questions={questions}
    />
  );
}

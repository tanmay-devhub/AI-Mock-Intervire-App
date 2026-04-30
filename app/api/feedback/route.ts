import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { generateContent } from '@/lib/gemini';
import { db } from '@/db';
import { UserAnswer } from '@/db/schema';

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { mockIdRef, question, correctAns, userAns, userEmail } = await req.json();

  const prompt = `Question: ${question}
User Answer: ${userAns}
Correct/Expected Answer: ${correctAns}

Please evaluate the user's answer compared to the expected answer.
Return ONLY a valid JSON object (no markdown, no code blocks) with exactly these keys:
- "rating": a number from 1 to 10
- "feedback": a string with 2-3 sentences of constructive feedback and improvement tips

Example: {"rating":7,"feedback":"Your answer covers the basics well..."}`;

  try {
    const rawText = (await generateContent(prompt)).trim();
    const cleaned = rawText.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '').trim();
    const parsed = JSON.parse(cleaned);

    await db.insert(UserAnswer).values({
      mockIdRef,
      question,
      correctAns,
      userAns,
      feedback: parsed.feedback,
      rating: String(parsed.rating),
      userEmail,
    });

    return NextResponse.json({ rating: parsed.rating, feedback: parsed.feedback });
  } catch (err) {
    console.error('Feedback error:', err);
    return NextResponse.json({ error: 'Failed to generate feedback' }, { status: 500 });
  }
}

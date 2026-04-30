import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { v4 as uuidv4 } from 'uuid';
import { generateContent } from '@/lib/gemini';
import { db } from '@/db';
import { MockInterview } from '@/db/schema';

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { jobPosition, jobDesc, jobExperience } = await req.json();

  const prompt = `Job Position: ${jobPosition}
Job Description / Tech Stack: ${jobDesc}
Years of Experience: ${jobExperience}

Based on the above job information, generate exactly 5 interview questions with detailed answers in JSON format.
Return ONLY a valid JSON array with no markdown, no code blocks, just the raw JSON.
Each element must have exactly two keys: "question" and "answer".
Example format:
[{"question":"...","answer":"..."},{"question":"...","answer":"..."}]`;

  try {
    const rawText = (await generateContent(prompt)).trim();

    // Strip markdown code fences if present
    const cleaned = rawText.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '').trim();

    // Validate JSON
    JSON.parse(cleaned);

    const mockId = uuidv4();
    const createdAt = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });

    await db.insert(MockInterview).values({
      mockId,
      jsonMockResp: cleaned,
      jobPosition,
      jobDesc,
      jobExperience,
      createdBy: userId,
      createdAt,
    });

    return NextResponse.json({ mockId });
  } catch (err) {
    console.error('Generate interview error:', err);
    return NextResponse.json({ error: 'Failed to generate interview' }, { status: 500 });
  }
}

# PrepAI — AI Mock Interview App

A full-stack AI-powered mock interview application built with Next.js 16, Clerk, Drizzle ORM, Neon PostgreSQL, and Google Gemini 2.5 Flash. Practice role-specific interviews, answer questions via voice or text, and receive instant AI-generated feedback with ratings, model answers, and improvement tips.

---

## Changelog

### v1.2 — UI Cleanup & Interview Controls (current)

- Added **Stop Interview** button on the live interview screen with a confirmation dialog before exiting
- Cleaned up landing page navbar: removed unnecessary links and "Get Started" button, kept Sign In only
- Stripped testimonials, pricing section, and footer from the landing page
- Fixed duplicate close button in the Create Interview modal
- Replaced all em dashes in displayed text with punctuation throughout the app
- Corrected `proxy.ts` convention for Next.js 16 (middleware file naming changed in this version)

### v1.1 — Warm Frontend Redesign

- Complete UI overhaul using the **"Warm Modernism"** design system (cream/amber/orange palette, Plus Jakarta Sans font)
- New landing page: hero, features, how-it-works, testimonials, pricing (Basic / Pro), dark footer, mobile bottom nav
- Dashboard stats bar showing real-time Total Interviews, Avg Score, Questions Answered, Best Score
- Interview cards with colored left-strip (amber gradient), amber-tinted badges, gradient action buttons
- Interview overview redesigned with 2-column layout, amber tip cards, PrepAI insight quote
- Live interview screen: top amber progress bar, elapsed timer, word count, animated waveform bars while recording, sticky action bar
- Feedback page: CSS-only animated donut chart, 2×2 color-coded accordion panels (Your Answer / Ideal Response / AI Feedback / Question)
- Create interview modal: difficulty pills (Junior / Mid-level / Senior), interview type tabs (Technical / Behavioral / Mixed), loading overlay with Gemini branding
- Auth pages: warm cream background with amber blur blobs
- Fixed critical bug: `proxy.ts` renamed to `middleware.ts` — Clerk auth middleware was not being applied to protected routes

### v1.0 — Initial Release

- Role-based AI interview question generation (Gemini 2.5 Flash)
- Voice answers via Web Speech API with text fallback
- Live webcam feed (local only, never stored)
- Per-answer AI feedback with rating out of 10 + model answers
- Dashboard with interview history
- Clerk authentication
- Neon PostgreSQL + Drizzle ORM

## Features (v1.1)

- AI interview question generation tailored to your job role, stack, and experience
- Voice answers via browser Speech-to-Text + editable textarea
- Live webcam preview (local only, never recorded or stored)
- Per-answer AI feedback: rating 1–10, model answer, improvement tips
- Dashboard with stats: total interviews, average score, questions answered, best score
- Interview cards with score-color indicators
- Difficulty selector: Junior / Mid-level / Senior
- Interview type tabs: Technical / Behavioral / Mixed
- Elapsed timer and word count during live interview
- Animated waveform recording indicator
- CSS donut score chart on feedback page
- Color-coded accordion feedback panels
- Secure authentication via Clerk
- Serverless PostgreSQL via Neon + Drizzle ORM
- Deployed on Vercel

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Auth | Clerk |
| Database | Neon (PostgreSQL serverless) |
| ORM | Drizzle ORM |
| AI | Google Gemini 2.5 Flash (`@google/genai`) |
| Styling | Tailwind CSS v4 + shadcn/ui |
| Font | Plus Jakarta Sans (Google Fonts via next/font) |
| Webcam | react-webcam |
| Deployment | Vercel |

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

```bash
cp .env.example .env.local
```

Open `.env.local` and fill in each key (see below).

### 4. Push the database schema

```bash
npm run db:push
```

### 5. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Environment Variables

All keys are documented in `.env.example`.

### Clerk (Authentication)

1. Go to [clerk.com](https://clerk.com) → Create application
2. Sidebar → **API Keys**
3. Copy Publishable key → `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
4. Copy Secret key → `CLERK_SECRET_KEY`

Redirect URLs (keep as-is):
```
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_SIGN_IN_FORCE_REDIRECT_URL=/dashboard
NEXT_PUBLIC_CLERK_SIGN_UP_FORCE_REDIRECT_URL=/dashboard
```

### Neon PostgreSQL

1. Go to [neon.tech](https://neon.tech) → New Project
2. Dashboard → **Connection string** → copy pooled URL
3. Paste as `DATABASE_URL`

After setting it, run `npm run db:push` to create tables.

### Google Gemini AI

1. Go to [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2. Create API key → paste as `GEMINI_API_KEY`

The app uses `gemini-2.5-flash`. The free tier is enough for development.

---

## Project Structure

```
app/
├── (auth)/                     # Sign-in + sign-up pages (Clerk)
├── api/
│   ├── generate-interview/     # POST: Gemini generates 5 Q&As
│   └── feedback/               # POST: Gemini evaluates each answer
├── dashboard/
│   ├── page.tsx                # Dashboard with stats + interview grid
│   ├── layout.tsx              # Header wrapper
│   └── interview/
│       └── [interviewId]/
│           ├── page.tsx        # Interview overview + tips
│           ├── start/          # Live interview (webcam + voice)
│           └── feedback/       # AI score + per-question review
├── LandingPageClient.tsx       # Landing page (client component)
├── page.tsx                    # Root — redirects to dashboard if authed
├── layout.tsx                  # Root layout (ClerkProvider + font)
└── globals.css                 # Tailwind v4 + warm color system

components/
├── AddNewInterview.tsx         # Create interview dialog
├── InterviewCard.tsx           # Dashboard interview card
├── Header.tsx                  # Top navigation
└── ui/                         # shadcn/ui primitives

db/
├── schema.ts                   # MockInterview + UserAnswer tables
└── index.ts                    # Neon + Drizzle connection

lib/
└── gemini.ts                   # Gemini AI client wrapper

middleware.ts                   # Clerk auth middleware (protects /dashboard + /api)
```

---

## Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:push      # Push Drizzle schema to Neon
npm run db:studio    # Open Drizzle Studio (visual DB browser)
```

---

## Deployment (Vercel)

1. Push code to GitHub
2. Import repo at [vercel.com](https://vercel.com)
3. Add all `.env.local` variables in Vercel → **Environment Variables**
4. Deploy

Vercel auto-deploys on every push to `main`.

---

## License

MIT

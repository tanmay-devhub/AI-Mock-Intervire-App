# PrepAI — AI Mock Interview App

A full-stack AI-powered mock interview application built with Next.js, Clerk, Drizzle ORM, Neon PostgreSQL, and Google Gemini AI. Practice role-specific interviews, answer questions via voice or text, and receive instant AI-generated feedback with ratings and improvement tips.

---

## Features

- Role-based AI interview question generation (powered by Gemini 2.5 Flash)
- Voice answers via browser Speech-to-Text API + editable text fallback
- Live webcam feed during interview (local only, never stored)
- Per-answer AI feedback with a rating out of 10 and model answers
- Interview history dashboard — view, retake, or review past sessions
- Secure authentication and session management via Clerk
- Serverless PostgreSQL database via Neon + Drizzle ORM

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Auth | Clerk |
| Database | Neon (PostgreSQL) |
| ORM | Drizzle ORM |
| AI | Google Gemini 2.5 Flash |
| Styling | Tailwind CSS + shadcn/ui |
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

Copy the example file and fill in your keys:

```bash
cp .env.example .env.local
```

Then open `.env.local` and fill in each value — see the section below for how to get each key.

### 4. Push the database schema

```bash
npm run db:push
```

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables

All required variables are listed in `.env.example`. Here is how to obtain each one:

---

### Clerk (Authentication)

`NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY`

1. Go to [https://clerk.com](https://clerk.com) and create a free account.
2. Click **Create application**.
3. Choose a name, select sign-in options (Email, Google, etc.), and click **Create**.
4. In the left sidebar go to **API Keys**.
5. Copy the **Publishable key** → paste as `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
6. Copy the **Secret key** → paste as `CLERK_SECRET_KEY`

The redirect URLs can stay as-is (they point to `/dashboard`):

```
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_SIGN_IN_FORCE_REDIRECT_URL=/dashboard
NEXT_PUBLIC_CLERK_SIGN_UP_FORCE_REDIRECT_URL=/dashboard
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/dashboard
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/dashboard
```

---

### Neon PostgreSQL (Database)

`NEXT_PUBLIC_DRIZZLE_DB_URL`

1. Go to [https://neon.tech](https://neon.tech) and create a free account.
2. Click **New Project**, give it a name, and select a region.
3. Once created, go to the **Dashboard** of your project.
4. Under **Connection string**, select **Pooled connection** and copy the full URL.
5. Paste it as `NEXT_PUBLIC_DRIZZLE_DB_URL`.

It will look like:
```
postgresql://user:password@ep-xxxx-pooler.region.aws.neon.tech/neondb?sslmode=require
```

After setting the variable, run:
```bash
npm run db:push
```
This creates the `mockInterview` and `userAnswer` tables automatically.

---

### Google Gemini AI

`NEXT_PUBLIC_GEMINI_API_KEY`

1. Go to [https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey).
2. Sign in with your Google account.
3. Click **Create API key**.
4. Copy the key and paste it as `NEXT_PUBLIC_GEMINI_API_KEY`.

> The app uses the `gemini-2.5-flash` model. The free tier is sufficient for development.

---

## Project Structure

```
app/
├── (auth)/                        # Clerk sign-in and sign-up pages
├── api/
│   ├── generate-interview/        # POST: Gemini generates 5 questions
│   └── feedback/                  # POST: Gemini evaluates each answer
├── dashboard/
│   ├── page.tsx                   # Interview history dashboard
│   └── interview/
│       └── [interviewId]/
│           ├── page.tsx           # Interview overview & tips
│           ├── start/             # Live interview (webcam + voice)
│           └── feedback/          # AI feedback results
├── page.tsx                       # Landing page
components/
├── AddNewInterview.tsx            # Create interview dialog
├── InterviewCard.tsx              # Dashboard interview card
└── Header.tsx                     # Navigation header
db/
├── schema.ts                      # Drizzle table definitions
└── index.ts                       # Neon DB connection
lib/
└── gemini.ts                      # Gemini AI client
```

---

## Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run db:push    # Push Drizzle schema to Neon
npm run db:studio  # Open Drizzle Studio (DB GUI)
```

---

## Deployment (Vercel)

1. Push your code to GitHub.
2. Go to [https://vercel.com](https://vercel.com) and import the repository.
3. In the Vercel project settings, go to **Environment Variables** and add all the variables from your `.env.local`.
4. Click **Deploy**.

Vercel will automatically redeploy on every push to `main`.

---

## License

MIT

'use client';

import Link from 'next/link';
import { Brain, Sparkles, Mic, Star, ArrowRight, CheckCircle, Shield, Zap, Home, Clock, User } from 'lucide-react';

export default function LandingPageClient() {
  return (
    <div className="min-h-screen bg-background text-on-surface">
      {/* Sticky Navbar */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-surface-container-lowest/90 backdrop-blur-md border-b border-outline-variant">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-extrabold tracking-tighter text-amber-600">PrepAI</span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/sign-in"
            className="px-4 py-2 rounded-lg text-sm font-medium text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors"
          >
            Sign In
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#2a1700] to-[#382f25] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-amber-400 blur-3xl" />
          <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-orange-500 blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-400/40 rounded-full px-4 py-1.5 text-sm text-amber-300 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
              </span>
              AI-Powered Career Coaching
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-6">
              Ace Your Next Interview{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">
                Powered by AI
              </span>
            </h1>
            <p className="text-lg text-white/70 mb-8 leading-relaxed max-w-lg">
              Generate role-specific questions with Google Gemini, answer via voice, and receive detailed AI feedback to sharpen your skills.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/sign-up"
                className="btn-gradient inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl font-semibold text-white"
              >
                Start Practicing Free
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/sign-in"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl font-semibold border border-white/30 text-white hover:bg-white/10 transition-colors"
              >
                Sign In
              </Link>
            </div>
          </div>

          {/* Right: Dark Mockup Card */}
          <div className="hidden lg:block">
            <div className="bg-[#221a12]/80 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
              {/* Browser dots */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <div className="ml-4 flex-1 h-5 bg-white/10 rounded-md" />
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-amber-400" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">Senior Frontend Engineer</div>
                    <div className="text-xs text-white/50">Interview Session • 5 Questions</div>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-amber-600/30 to-orange-600/30 border border-amber-500/30 rounded-xl p-4">
                  <div className="text-xs text-amber-300 mb-2">Question 2 of 5</div>
                  <div className="text-sm text-white/90">Explain how React's reconciliation algorithm works and when you'd use the key prop to optimize renders.</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-xs text-red-400 font-medium">Recording...</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-2/3 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" />
                  </div>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <div
                      key={n}
                      className={`h-8 rounded-lg flex items-center justify-center text-xs font-bold ${n <= 2 ? 'bg-green-500/30 text-green-400' : n === 3 ? 'bg-amber-500/30 text-amber-400 border border-amber-500/50' : 'bg-white/5 text-white/30'}`}
                    >
                      {n <= 2 ? '✓' : n}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="bg-surface-container-low border-y border-outline-variant">
        <div className="max-w-5xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: <Sparkles className="h-5 w-5" />, name: 'Google Gemini', desc: 'AI engine' },
            { icon: <Shield className="h-5 w-5" />, name: 'Clerk Auth', desc: 'Secure login' },
            { icon: <Zap className="h-5 w-5" />, name: 'Neon DB', desc: 'Serverless data' },
            { icon: <CheckCircle className="h-5 w-5" />, name: 'Privacy First', desc: 'No recordings stored' },
          ].map((item) => (
            <div
              key={item.name}
              className="flex items-center gap-3 grayscale hover:grayscale-0 transition-all duration-300"
            >
              <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center text-amber-700 flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <div className="text-sm font-semibold text-on-surface">{item.name}</div>
                <div className="text-xs text-on-surface-variant">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-on-surface mb-3">Everything you need to succeed</h2>
          <p className="text-on-surface-variant max-w-xl mx-auto">
            PrepAI combines cutting-edge AI with a seamless interview experience.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: <Brain className="h-6 w-6 text-amber-700" />,
              title: 'Role-Based Questions',
              desc: 'Gemini AI generates tailored questions based on your target role, tech stack, and experience level.',
            },
            {
              icon: <Mic className="h-6 w-6 text-amber-700" />,
              title: 'Voice Answers',
              desc: 'Answer naturally using speech-to-text. Your microphone captures responses in real time with no typing required.',
            },
            {
              icon: <Star className="h-6 w-6 text-amber-700" />,
              title: 'Instant AI Feedback',
              desc: 'Each answer is rated and reviewed by Gemini AI with actionable tips and model answers to help you improve.',
            },
          ].map((f) => (
            <div
              key={f.title}
              className="card-lift bg-surface-container-lowest rounded-2xl border border-outline-variant p-6"
            >
              <div className="w-12 h-12 rounded-xl bg-primary-fixed flex items-center justify-center mb-4">
                {f.icon}
              </div>
              <h3 className="font-semibold text-lg text-on-surface mb-2">{f.title}</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-surface-container py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-on-surface mb-12">How It Works</h2>
          <div className="relative">
            <div className="hidden md:block absolute top-6 left-[calc(16.6%-1px)] right-[calc(16.6%-1px)] h-0.5 bg-outline-variant" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { step: '1', title: 'Create an Interview', desc: 'Enter your target job role, tech stack, and years of experience.' },
                { step: '2', title: 'Answer AI Questions', desc: 'Respond to 5 custom questions using your webcam and microphone.' },
                { step: '3', title: 'Review AI Feedback', desc: 'Get detailed ratings, model answers, and improvement tips for each response.' },
              ].map((item) => (
                <div key={item.step} className="flex flex-col items-center text-center">
                  <div className="relative z-10 w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center text-white font-bold text-lg mb-4 shadow-lg">
                    {item.step}
                  </div>
                  <h4 className="font-semibold text-on-surface mb-2">{item.title}</h4>
                  <p className="text-on-surface-variant text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile bottom nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-surface-container-lowest border-t border-outline-variant z-50">
        <div className="grid grid-cols-4">
          {[
            { icon: <Home className="h-5 w-5" />, label: 'Home' },
            { icon: <Mic className="h-5 w-5" />, label: 'Practice' },
            { icon: <Clock className="h-5 w-5" />, label: 'History' },
            { icon: <User className="h-5 w-5" />, label: 'Profile' },
          ].map((item) => (
            <button
              key={item.label}
              className="flex flex-col items-center gap-1 py-3 text-on-surface-variant hover:text-primary transition-colors"
            >
              {item.icon}
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

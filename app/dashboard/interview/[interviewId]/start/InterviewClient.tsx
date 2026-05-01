'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Webcam from 'react-webcam';
import { useUser } from '@clerk/nextjs';
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Loader2,
  Lightbulb,
  Flag,
  Sparkles,
  X,
} from 'lucide-react';

interface Question {
  question: string;
  answer: string;
}

interface Props {
  mockId: string;
  jobPosition: string;
  questions: Question[];
}

interface SpeechRecognitionEvent extends Event {
  resultIndex: number;
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
}

declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognitionInstance;
    webkitSpeechRecognition: new () => SpeechRecognitionInstance;
  }
}

export default function InterviewClient({ mockId, jobPosition, questions }: Props) {
  const { user } = useUser();
  const router = useRouter();

  const [activeIndex, setActiveIndex] = useState(0);
  const [webcamEnabled, setWebcamEnabled] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [savedAnswers, setSavedAnswers] = useState<Record<number, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<Record<number, boolean>>({});
  const [finishing, setFinishing] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showStopConfirm, setShowStopConfirm] = useState(false);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  useEffect(() => {
    return () => recognitionRef.current?.stop();
  }, []);

  // Load saved answer when switching questions
  useEffect(() => {
    setUserAnswer(savedAnswers[activeIndex] || '');
    setElapsedSeconds(0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  // Timer
  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (s: number) =>
    `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  const wordCount = userAnswer.trim().split(/\s+/).filter(Boolean).length;

  const startRecording = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in your browser. Please use Chrome.');
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    let finalTranscript = savedAnswers[activeIndex] || '';

    recognition.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const t = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += t + ' ';
        } else {
          interim = t;
        }
      }
      setUserAnswer(finalTranscript + interim);
    };

    recognition.onerror = (e) => {
      console.error('Speech recognition error:', e.error);
      setIsRecording(false);
    };

    recognition.onend = () => setIsRecording(false);

    recognitionRef.current = recognition;
    recognition.start();
    setIsRecording(true);
  };

  const stopRecording = () => {
    recognitionRef.current?.stop();
    setIsRecording(false);
  };

  const handleSaveAnswer = async () => {
    const answer = userAnswer.trim();
    if (!answer) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mockIdRef: mockId,
          question: questions[activeIndex].question,
          correctAns: questions[activeIndex].answer,
          userAns: answer,
          userEmail: user?.primaryEmailAddress?.emailAddress ?? '',
        }),
      });
      if (res.ok) {
        setSubmitted((prev) => ({ ...prev, [activeIndex]: true }));
        setSavedAnswers((prev) => ({ ...prev, [activeIndex]: answer }));
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleFinish = async () => {
    setFinishing(true);
    router.push(`/dashboard/interview/${mockId}/feedback`);
  };

  const answeredCount = Object.keys(submitted).length;
  const allAnswered = answeredCount === questions.length;
  const progressPercent = Math.round((answeredCount / questions.length) * 100);

  if (finishing) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-4 border-amber-200" />
          <div className="absolute inset-0 rounded-full border-4 border-t-amber-500 animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Sparkles className="h-6 w-6 text-amber-600" />
          </div>
        </div>
        <p className="text-on-surface font-semibold">Generating your AI feedback...</p>
        <p className="text-on-surface-variant text-sm">This may take a few seconds</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Fixed top progress bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-surface-container z-50">
        <div
          className="h-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-500"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pt-2">
        <div className="flex items-center gap-3">
          <span className="text-xl font-extrabold tracking-tighter text-amber-600">PrepAI</span>
          <span className="text-on-surface-variant text-sm">
            {jobPosition} Interview
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Question nav pills */}
          <div className="flex gap-1.5 flex-wrap">
            {questions.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-9 h-9 rounded-full text-xs font-bold transition-all ${
                  submitted[i]
                    ? 'bg-green-500 text-white shadow-sm'
                    : i === activeIndex
                    ? 'bg-amber-500 text-white shadow-sm border-2 border-amber-300'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                {submitted[i] ? '✓' : i + 1}
              </button>
            ))}
          </div>

          <button
            onClick={() => { if (isRecording) stopRecording(); setShowStopConfirm(true); }}
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl border border-red-200 text-red-600 text-xs font-medium hover:bg-red-50 transition-colors"
          >
            <X className="h-3.5 w-3.5" />
            Stop Interview
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left col */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* Question card */}
          <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">
                Question {activeIndex + 1} of {questions.length}
              </span>
              <span className="text-white/70 text-xs font-mono">{formatTime(elapsedSeconds)}</span>
            </div>
            <p className="text-base font-medium leading-relaxed">
              {questions[activeIndex].question}
            </p>
          </div>

          {/* Webcam */}
          <div className="bg-[#1a1208] rounded-2xl overflow-hidden aspect-video flex items-center justify-center relative">
            {webcamEnabled ? (
              <Webcam
                mirrored
                className="w-full h-full object-cover"
                videoConstraints={{ facingMode: 'user' }}
              />
            ) : (
              <div className="flex flex-col items-center gap-3 text-stone-400">
                <VideoOff className="h-10 w-10" />
                <p className="text-sm">Webcam is off</p>
              </div>
            )}
            {/* Bottom gradient overlay */}
            {webcamEnabled && (
              <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-black/50 to-transparent" />
            )}
          </div>

          <button
            onClick={() => setWebcamEnabled(!webcamEnabled)}
            className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-outline-variant text-on-surface-variant text-sm hover:bg-surface-container-low transition-colors"
          >
            {webcamEnabled ? <><VideoOff className="h-4 w-4" /> Disable Webcam</> : <><Video className="h-4 w-4" /> Enable Webcam</>}
          </button>

          {/* STAR tip */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-2.5 text-sm text-amber-800">
            <Lightbulb className="h-4 w-4 mt-0.5 flex-shrink-0 text-amber-600" />
            <span><strong>Tip:</strong> Use the STAR method: Situation, Task, Action, Result for behavioural questions.</span>
          </div>
        </div>

        {/* Right col */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {/* Answer panel */}
          <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-5 flex flex-col gap-3 flex-1">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-on-surface">Your Response</h3>
              <div className="flex items-center gap-2">
                <span className="text-xs text-on-surface-variant">{wordCount} words</span>
                {submitted[activeIndex] && (
                  <span className="text-xs text-green-600 flex items-center gap-1 font-medium">
                    <CheckCircle className="h-3.5 w-3.5" /> Saved
                  </span>
                )}
              </div>
            </div>

            <textarea
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder={isRecording ? 'Listening… speak now.' : 'Type your answer here, or click "Record" to use your microphone.'}
              className="min-h-[200px] w-full text-sm resize-none bg-surface-container-low rounded-xl p-4 border border-outline-variant text-on-surface placeholder-outline focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all"
              disabled={isRecording}
            />

            {/* Recording state */}
            {isRecording ? (
              <div className="flex items-center gap-3">
                <button
                  onClick={stopRecording}
                  className="mic-pulse flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-500 text-white text-sm font-semibold"
                >
                  <MicOff className="h-4 w-4" />
                  Stop Recording
                </button>
                <div className="flex items-center gap-0.5 text-red-500 h-6">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <span
                      key={i}
                      className="waveform-bar"
                      style={{ animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>
                <span className="text-xs text-red-500 font-medium">Recording...</span>
              </div>
            ) : (
              <div className="flex gap-3">
                <button
                  onClick={startRecording}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-outline-variant text-on-surface-variant text-sm font-medium hover:border-amber-400 hover:text-amber-700 transition-colors"
                >
                  <Mic className="h-4 w-4" />
                  Record
                </button>
                <button
                  onClick={handleSaveAnswer}
                  disabled={!userAnswer.trim() || submitting}
                  className="flex-1 btn-gradient flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-sm font-semibold disabled:opacity-50"
                >
                  {submitting ? (
                    <><Loader2 className="h-4 w-4 animate-spin" /> Saving…</>
                  ) : submitted[activeIndex] ? (
                    <><CheckCircle className="h-4 w-4" /> Re-save</>
                  ) : (
                    'Save Answer'
                  )}
                </button>
              </div>
            )}

            {submitted[activeIndex] && !isRecording && (
              <p className="text-xs text-on-surface-variant">
                You can edit and re-save this answer anytime before finishing.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Stop Interview confirmation overlay */}
      {showStopConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="bg-surface-bright rounded-2xl border border-outline-variant shadow-2xl p-6 w-full max-w-sm text-center">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
              <X className="h-6 w-6 text-red-600" />
            </div>
            <h3 className="font-bold text-on-surface text-lg mb-1">Stop Interview?</h3>
            <p className="text-on-surface-variant text-sm mb-6">
              Your saved answers will be kept. You can review feedback for answered questions or retake the interview later.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowStopConfirm(false)}
                className="flex-1 py-2.5 rounded-xl border border-outline-variant text-on-surface text-sm font-semibold hover:bg-surface-container-low transition-colors"
              >
                Keep Going
              </button>
              <button
                onClick={() => router.push('/dashboard')}
                className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-colors"
              >
                Stop & Exit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom sticky action bar */}
      <div className="sticky bottom-0 bg-surface-container-lowest border-t border-outline-variant mt-6 px-4 py-4 -mx-4 flex items-center justify-between gap-3 flex-wrap">
        <button
          onClick={() => setActiveIndex((i) => i - 1)}
          disabled={activeIndex === 0}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-outline-variant text-on-surface-variant text-sm font-medium hover:bg-surface-container-low transition-colors disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </button>

        <div className="flex gap-3 items-center">
          <button
            onClick={handleFinish}
            disabled={answeredCount === 0}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              allAnswered
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'bg-surface-container text-on-surface-variant border border-outline-variant hover:bg-surface-container-high disabled:opacity-40'
            }`}
          >
            <Flag className="h-4 w-4" />
            {allAnswered
              ? 'Finish & View Feedback'
              : answeredCount === 0
              ? 'Answer at least 1 question'
              : `Finish Early (${answeredCount}/${questions.length})`}
          </button>

          {activeIndex < questions.length - 1 && (
            <button
              onClick={() => setActiveIndex((i) => i + 1)}
              className="btn-gradient flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-white text-sm font-semibold"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

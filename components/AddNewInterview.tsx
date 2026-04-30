'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Briefcase, Code2, Clock, Sparkles, X, Plus, Loader2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog';

const difficultyLevels = ['Junior', 'Mid-level', 'Senior'];
const interviewTypes = ['Technical', 'Behavioral', 'Mixed'];

export default function AddNewInterview() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [difficulty, setDifficulty] = useState('Mid-level');
  const [interviewType, setInterviewType] = useState('Technical');
  const [form, setForm] = useState({ jobPosition: '', jobDesc: '', jobExperience: '' });
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/generate-interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, difficulty, interviewType }),
      });
      const data = await res.json();
      if (data.mockId) {
        setOpen(false);
        router.push(`/dashboard/interview/${data.mockId}`);
      } else {
        setError(data.error || 'Failed to generate interview. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Trigger card */}
      <button
        onClick={() => setOpen(true)}
        className="group flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-amber-300 bg-surface-container-lowest p-8 text-on-surface-variant transition-all hover:border-amber-500 hover:bg-amber-50 min-h-[160px]"
      >
        <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center transition-transform group-hover:scale-110">
          <Plus className="h-6 w-6 text-amber-700" />
        </div>
        <span className="font-semibold text-sm text-amber-700">Add New Interview</span>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg bg-surface-bright rounded-3xl shadow-2xl border border-outline-variant p-0 overflow-hidden">
          {/* Loading overlay */}
          {loading && (
            <div className="absolute inset-0 bg-surface-bright/90 flex flex-col items-center justify-center z-50 rounded-3xl gap-4">
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-full border-4 border-amber-200" />
                <div className="absolute inset-0 rounded-full border-4 border-t-amber-500 animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="h-6 w-6 text-amber-600" />
                </div>
              </div>
              <div className="text-center">
                <p className="font-semibold text-on-surface">Generating your interview...</p>
                <p className="text-sm text-on-surface-variant mt-1">Gemini AI is crafting your questions</p>
              </div>
            </div>
          )}

          {/* Header */}
          <div className="flex items-center justify-between px-6 pt-6 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary-fixed flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-amber-700" />
              </div>
              <div>
                <h2 className="font-bold text-on-surface text-lg leading-tight">Create AI Mock Interview</h2>
                <p className="text-xs text-on-surface-variant">Tell us about the role</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Step indicator */}
          <div className="flex items-center gap-1.5 px-6 pb-4">
            <div className="h-1.5 w-8 rounded-full bg-amber-500" />
            <div className="h-1.5 w-3 rounded-full bg-outline-variant" />
            <div className="h-1.5 w-3 rounded-full bg-outline-variant" />
          </div>

          <form onSubmit={handleSubmit} className="px-6 pb-6 space-y-4">
            {/* Job Role */}
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1.5 uppercase tracking-wide">
                Job Role
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-600">
                  <Briefcase className="h-4 w-4" />
                </div>
                <input
                  type="text"
                  placeholder="e.g. Senior Frontend Engineer"
                  value={form.jobPosition}
                  onChange={(e) => setForm({ ...form, jobPosition: e.target.value })}
                  required
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface text-sm placeholder-outline focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all"
                />
              </div>
            </div>

            {/* Tech Stack */}
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1.5 uppercase tracking-wide">
                Tech Stack
              </label>
              <div className="relative">
                <div className="absolute left-3 top-3 text-amber-600">
                  <Code2 className="h-4 w-4" />
                </div>
                <textarea
                  placeholder="e.g. React, TypeScript, Node.js, REST APIs..."
                  rows={3}
                  value={form.jobDesc}
                  onChange={(e) => setForm({ ...form, jobDesc: e.target.value })}
                  required
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface text-sm placeholder-outline focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all resize-none"
                />
              </div>
            </div>

            {/* Years of Experience */}
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1.5 uppercase tracking-wide">
                Years of Experience
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-600">
                  <Clock className="h-4 w-4" />
                </div>
                <input
                  type="number"
                  placeholder="e.g. 3"
                  min="0"
                  value={form.jobExperience}
                  onChange={(e) => setForm({ ...form, jobExperience: e.target.value })}
                  required
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-outline-variant bg-surface-container-lowest text-on-surface text-sm placeholder-outline focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all"
                />
              </div>
            </div>

            {/* Difficulty pills */}
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-2 uppercase tracking-wide">
                Difficulty
              </label>
              <div className="flex gap-2">
                {difficultyLevels.map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setDifficulty(level)}
                    className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-all ${
                      difficulty === level
                        ? 'bg-amber-500 border-amber-500 text-white'
                        : 'border-outline-variant text-on-surface-variant hover:border-amber-400 hover:text-amber-700'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* Interview Type tabs */}
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-2 uppercase tracking-wide">
                Interview Type
              </label>
              <div className="flex gap-2">
                {interviewTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setInterviewType(type)}
                    className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-all ${
                      interviewType === type
                        ? 'bg-surface-container-high border-amber-400 text-amber-700'
                        : 'border-outline-variant text-on-surface-variant hover:border-amber-300'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Error */}
            {error && (
              <p className="text-sm text-on-error-container bg-error-container border border-error/30 rounded-xl px-3 py-2">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-gradient py-3 rounded-xl text-white font-semibold flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Generate Interview
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="border-t border-outline-variant bg-surface-container-low px-6 py-3 flex items-center justify-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-amber-600" />
            <span className="text-xs text-on-surface-variant">Powered by Gemini Pro</span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

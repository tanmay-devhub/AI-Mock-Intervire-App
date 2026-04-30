import { SignUp } from '@clerk/nextjs';

export default function SignUpPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-background overflow-hidden">
      {/* Decorative warm blobs */}
      <div className="absolute top-0 left-0 w-80 h-80 rounded-full bg-amber-200/40 blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-orange-200/30 blur-3xl translate-x-1/3 translate-y-1/3" />
      <div className="absolute top-1/2 right-1/4 w-48 h-48 rounded-full bg-amber-100/50 blur-2xl" />

      <div className="relative z-10 flex flex-col items-center gap-6">
        {/* PrepAI Logo */}
        <div className="text-center">
          <span className="text-3xl font-extrabold tracking-tighter text-amber-600">PrepAI</span>
          <p className="text-on-surface-variant text-sm mt-1">AI-Powered Mock Interviews</p>
        </div>

        {/* Clerk SignUp component */}
        <SignUp />
      </div>
    </div>
  );
}

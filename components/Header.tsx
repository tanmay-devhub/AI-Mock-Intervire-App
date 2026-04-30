'use client';

import Link from 'next/link';
import { UserButton } from '@clerk/nextjs';
import { Bell } from 'lucide-react';
import { usePathname } from 'next/navigation';

const navItems = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Practice', href: '/dashboard/interview/new' },
  { label: 'History', href: '/dashboard' },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-stone-50/80 backdrop-blur-md border-b border-amber-100">
      {/* Brand */}
      <Link href="/dashboard" className="text-xl font-extrabold tracking-tighter text-amber-600">
        PrepAI
      </Link>

      {/* Nav links (desktop) */}
      <nav className="hidden md:flex items-center gap-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'text-amber-600 border-b-2 border-amber-500 rounded-none'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-amber-50'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Right side */}
      <div className="flex items-center gap-3">
        <button
          className="hidden md:flex items-center justify-center w-9 h-9 rounded-xl text-stone-500 hover:text-stone-800 hover:bg-amber-50 transition-colors"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
        </button>
        <UserButton />
      </div>
    </header>
  );
}

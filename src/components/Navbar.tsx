'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import type { User } from '@supabase/supabase-js';
import { Bookmark, LogOut } from 'lucide-react';

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (!supabase) return;

    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    router.push('/');
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-[#FAF8F5]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 h-16">
        <Link href="/" className="group flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F294A] to-[#1E467A] font-mono text-xs font-bold text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            B2C
          </span>
          <div>
            <span className="block text-base font-extrabold tracking-tight text-stone-950 leading-none">
              BuildToCite
            </span>
            <span className="block font-mono text-[10px] tracking-wide text-stone-500 mt-1">
              WORKBENCH &amp; PAPER INDEX
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2 text-sm font-semibold text-stone-600">
          <Link
            href="/projects"
            className="rounded-xl px-3 py-2 hover:bg-stone-200/70 hover:text-stone-950 transition"
          >
            Explore <span className="hidden md:inline font-mono text-xs text-stone-400">(125)</span>
          </Link>
          <Link
            href="/recommendations"
            className="rounded-xl px-3 py-2 text-[#C2410C] bg-orange-500/10 hover:bg-orange-500/15 transition"
          >
            For You
          </Link>
          <Link
            href="/community"
            className="hidden sm:inline-block rounded-xl px-3 py-2 hover:bg-stone-200/70 hover:text-stone-950 transition"
          >
            Community
          </Link>
          <Link
            href="/saved"
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 hover:bg-stone-200/70 hover:text-stone-950 transition"
          >
            <Bookmark className="h-3.5 w-3.5 text-[#0F294A]" />
            <span>Saved</span>
          </Link>

          {user ? (
            <button
              onClick={handleSignOut}
              title={user.email || 'Sign out'}
              className="ml-1 inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-bold text-stone-700 hover:bg-stone-100 transition cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          ) : (
            <Link
              href="/login"
              className="ml-1 rounded-xl bg-[#0F294A] px-4 py-2 text-xs font-bold text-white hover:bg-[#193d6b] transition shadow-sm"
            >
              Sign In
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

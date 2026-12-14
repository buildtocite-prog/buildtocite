'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import type { User } from '@supabase/supabase-js';
import { Bookmark, LogOut, Sun, Moon } from 'lucide-react';

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const router = useRouter();
  const pathname = usePathname();
  const isLoginPage = pathname === '/login';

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

  // Enforce default Light Mode on /login; restore saved preference on all other pages
  useEffect(() => {
    if (isLoginPage) {
      document.documentElement.classList.remove('dark');
      return;
    }
    const savedTheme = localStorage.getItem('btc_theme');
    if (savedTheme === 'dark') {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    } else {
      setTheme('light');
      document.documentElement.classList.remove('dark');
    }
  }, [isLoginPage]);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    localStorage.setItem('btc_theme', next);
    if (next === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleSignOut = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    document.documentElement.classList.remove('dark');
    router.replace('/login');
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/90 bg-white/95 backdrop-blur-xl shadow-2xs">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 h-22 sm:h-26">
        <Link href={user ? '/' : '/login'} className="group flex items-center shrink-0 py-1.5">
          <div className="rounded-xl bg-white px-2.5 py-1 shadow-2xs">
            <img
              src="/images/logo.png"
              alt="BuildToCite — Build, Explore, Cite"
              className="h-12 sm:h-16 md:h-18 w-auto max-w-[210px] sm:max-w-[270px] object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            />
          </div>
        </Link>

        {user ? (
          <nav className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-bold text-stone-700">
            <Link
              href="/"
              className="rounded-xl px-2.5 sm:px-3 py-2 hover:bg-stone-100 hover:text-stone-950 transition"
            >
              Home
            </Link>
            <Link
              href="/projects"
              className="rounded-xl px-2.5 sm:px-3 py-2 hover:bg-stone-100 hover:text-stone-950 transition"
            >
              Explore
            </Link>
            <Link
              href="/careers"
              className="rounded-xl px-2.5 sm:px-3 py-2 text-[#0F294A] bg-blue-500/10 hover:bg-blue-500/15 transition"
            >
              Careers
            </Link>
            <Link
              href="/resume"
              className="rounded-xl px-2.5 sm:px-3 py-2 text-[#C2410C] bg-orange-500/10 hover:bg-orange-500/15 transition"
            >
              AI Resume
            </Link>
            <Link
              href="/community"
              className="hidden lg:inline-block rounded-xl px-3 py-2 hover:bg-stone-100 hover:text-stone-950 transition"
            >
              Community
            </Link>
            <Link
              href="/saved"
              className="inline-flex items-center gap-1 rounded-xl px-2.5 py-2 hover:bg-stone-100 hover:text-stone-950 transition"
            >
              <Bookmark className="h-4 w-4 text-[#0F294A]" />
              <span className="hidden sm:inline">Saved</span>
            </Link>

            {/* Dark / Light Mode Toggle (Shown on all authenticated pages, hidden on /login) */}
            {!isLoginPage && (
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle dark and light mode"
                title={theme === 'light' ? 'Switch to Blueprint Dark Mode' : 'Switch to Drafting Light Mode'}
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-stone-50 px-2.5 py-2 text-xs font-bold text-stone-700 hover:border-[#0F294A] transition cursor-pointer"
              >
                {theme === 'light' ? (
                  <>
                    <Moon className="h-3.5 w-3.5 text-[#0F294A]" />
                    <span className="hidden md:inline">Dark</span>
                  </>
                ) : (
                  <>
                    <Sun className="h-3.5 w-3.5 text-amber-400" />
                    <span className="hidden md:inline">Light</span>
                  </>
                )}
              </button>
            )}

            <button
              onClick={handleSignOut}
              title={`Signed in as ${user.email || 'Member'}`}
              className="ml-0.5 inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-bold text-stone-700 hover:border-red-300 hover:bg-red-50 hover:text-red-700 transition cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </nav>
        ) : (
          !isLoginPage && (
            <Link
              href="/login"
              className="rounded-xl bg-[#0F294A] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#193d6b] transition shadow-sm"
            >
              Login / Sign Up
            </Link>
          )
        )}
      </div>
    </header>
  );
}


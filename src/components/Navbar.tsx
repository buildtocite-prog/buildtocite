'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import type { User } from '@supabase/supabase-js';
import { Bookmark, LogOut, Sun, Moon, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const isAboutPage = pathname === '/';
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

  useEffect(() => {
    setMobileMenuOpen(false);
    const savedTheme = localStorage.getItem('btc_theme');
    if (savedTheme === 'dark') {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    } else {
      setTheme('light');
      document.documentElement.classList.remove('dark');
    }
  }, [pathname]);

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
    setMobileMenuOpen(false);
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.replace('/login');
  };

  if (isAboutPage || isLoginPage) return null;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-stone-200/90 dark:border-slate-800 bg-white/95 dark:bg-[#0B1426]/95 backdrop-blur-xl shadow-2xs">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-3.5 sm:px-6 h-16 sm:h-20">
        {/* Brand Logo */}
        <Link href={user ? '/workspace' : '/'} className="group flex items-center shrink-0 min-w-0">
          <img
            src={theme === 'dark' ? '/images/logo-dark.png' : '/images/logo.png'}
            alt="BuildToCite — Build, Explore, Cite"
            className="h-9 sm:h-13 w-auto max-w-[138px] sm:max-w-[235px] object-contain transition-transform duration-200 group-hover:scale-[1.02]"
          />
        </Link>

        {/* Desktop Navigation (strictly hidden on mobile so header never stretches) */}
        {user ? (
          <nav className="hidden md:flex items-center gap-1.5 text-xs lg:text-sm font-bold text-stone-700 dark:text-slate-100">
            <Link
              href="/workspace"
              className="rounded-xl px-2.5 py-2 hover:bg-stone-100 dark:hover:bg-slate-800 hover:text-stone-950 dark:hover:text-white transition"
            >
              Home
            </Link>
            <Link
              href="/projects"
              className="rounded-xl px-2.5 py-2 hover:bg-stone-100 dark:hover:bg-slate-800 hover:text-stone-950 dark:hover:text-white transition"
            >
              Explore
            </Link>
            <Link
              href="/careers"
              className="rounded-xl px-2.5 py-2 text-[#0F294A] dark:text-sky-300 bg-blue-500/10 dark:bg-sky-500/15 hover:bg-blue-500/15 dark:hover:bg-sky-500/25 transition"
            >
              Careers
            </Link>
            <Link
              href="/jobs"
              className="rounded-xl px-2.5 py-2 text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 dark:bg-emerald-500/15 hover:bg-emerald-500/20 transition"
            >
              Jobs (25+)
            </Link>
            <Link
              href="/resume"
              className="rounded-xl px-2.5 py-2 text-[#C2410C] dark:text-orange-300 bg-orange-500/10 dark:bg-orange-500/15 hover:bg-orange-500/15 dark:hover:bg-orange-500/25 transition"
            >
              AI Resume
            </Link>
            <Link
              href="/community"
              className="hidden lg:inline-block rounded-xl px-2.5 py-2 hover:bg-stone-100 dark:hover:bg-slate-800 hover:text-stone-950 dark:hover:text-white transition"
            >
              Community
            </Link>
            <Link
              href="/saved"
              className="inline-flex items-center gap-1 rounded-xl px-2.5 py-2 hover:bg-stone-100 dark:hover:bg-slate-800 hover:text-stone-950 dark:hover:text-white transition"
            >
              <Bookmark className="h-4 w-4 text-[#0F294A] dark:text-sky-400" />
              <span>Saved</span>
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark and light mode"
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 dark:border-slate-700 bg-stone-50 dark:bg-slate-900 px-2.5 py-2 text-xs font-bold text-stone-700 dark:text-slate-100 hover:border-[#0F294A] transition cursor-pointer"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="h-3.5 w-3.5 text-[#0F294A]" />
                  <span className="hidden lg:inline">Dark</span>
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" />
                  <span className="hidden lg:inline">Light</span>
                </>
              )}
            </button>

            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F294A] dark:bg-sky-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-[#193d6b] dark:hover:bg-sky-500 transition shadow-xs"
            >
              Dashboard
            </Link>

            <button
              type="button"
              onClick={handleSignOut}
              title="Sign out"
              className="inline-flex items-center gap-1 rounded-xl border border-stone-200 dark:border-slate-700 px-2.5 py-2 text-xs font-bold text-stone-600 dark:text-slate-200 hover:border-rose-300 hover:text-rose-700 transition cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </nav>
        ) : (
          <Link
            href="/login"
            className="rounded-xl bg-[#0F294A] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#193d6b] transition shadow-sm"
          >
            Login / Sign Up
          </Link>
        )}

        {/* Mobile Compact Actions + Hamburger Menu (strictly below md) */}
        {user && (
          <div className="flex md:hidden items-center gap-1.5 shrink-0">
            <Link
              href="/dashboard"
              className="rounded-xl bg-[#0F294A] dark:bg-sky-600 px-2.5 py-1.5 text-[11px] font-bold text-white shadow-2xs"
            >
              Dashboard
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="rounded-xl border border-stone-300 dark:border-slate-700 bg-stone-50 dark:bg-slate-900 p-2 text-stone-700 dark:text-amber-300 cursor-pointer"
            >
              {theme === 'light' ? (
                <Moon className="h-4 w-4 text-[#0F294A]" />
              ) : (
                <Sun className="h-4 w-4 text-amber-400" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Open navigation menu"
              className="rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-2 text-stone-800 dark:text-slate-100 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        )}
      </div>

      {/* Mobile Dropdown Drawer */}
      {user && mobileMenuOpen && (
        <div className="md:hidden border-t border-stone-200 dark:border-slate-800 bg-white dark:bg-[#0B1426] px-4 py-3.5 space-y-2 shadow-xl">
          <div className="grid grid-cols-2 gap-2 text-xs font-bold">
            <Link
              href="/workspace"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-900 px-3 py-2.5 text-stone-900 dark:text-slate-100"
            >
              Home Workspace
            </Link>
            <Link
              href="/projects"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-900 px-3 py-2.5 text-stone-900 dark:text-slate-100"
            >
              Explore Projects (250+)
            </Link>
            <Link
              href="/careers"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl border border-blue-200 dark:border-sky-800 bg-blue-50/80 dark:bg-sky-950/60 px-3 py-2.5 text-[#0F294A] dark:text-sky-300"
            >
              Career Roadmaps (20)
            </Link>
            <Link
              href="/resume"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl border border-orange-200 dark:border-orange-800 bg-orange-50/80 dark:bg-orange-950/60 px-3 py-2.5 text-[#C2410C] dark:text-orange-300"
            >
              AI ATS Resume
            </Link>
            <Link
              href="/jobs"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/80 dark:bg-emerald-950/60 px-3 py-2.5 text-emerald-800 dark:text-emerald-300"
            >
              Startup &amp; MNC Jobs
            </Link>
            <Link
              href="/saved"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-900 px-3 py-2.5 text-stone-900 dark:text-slate-100"
            >
              Saved Blueprints
            </Link>
            <Link
              href="/community"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-900 px-3 py-2.5 text-stone-900 dark:text-slate-100"
            >
              Community Feed
            </Link>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/50 py-2.5 text-xs font-bold text-rose-700 dark:text-rose-300 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      )}
    </header>
  );
}

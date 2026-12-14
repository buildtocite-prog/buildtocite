'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import LoginComet3D from '@/components/LoginComet3D';
import { TiltCard3D } from '@/components/TiltCard3D';
import {
  ArrowLeft,
  Mail,
  Lock,
  User,
  Briefcase,
  GraduationCap,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Sun,
  Moon,
} from 'lucide-react';

function AuthFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialMode = searchParams.get('mode') === 'signup' ? 'signup' : 'login';

  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [fullName, setFullName] = useState('');
  const [persona, setPersona] = useState<'student' | 'professional'>('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('btc_theme');
    if (saved === 'dark') {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    } else {
      setTheme('light');
      document.documentElement.classList.remove('dark');
    }
  }, []);

  useEffect(() => {
    const paramMode = searchParams.get('mode');
    if (paramMode === 'signup') setMode('signup');
    if (paramMode === 'login') setMode('login');
  }, [searchParams]);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setInfoMsg('');

    if (!supabase) {
      router.push('/workspace');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'signup') {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: fullName.trim() || email.split('@')[0],
              persona,
            },
          },
        });
        if (error) throw error;

        if (data.session) {
          router.push('/workspace');
        } else {
          setInfoMsg(
            'Account created! Please check your email inbox to confirm your address, or log in directly.'
          );
          setMode('login');
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) throw error;
        router.push('/workspace');
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#FAF8F5] dark:bg-[#070E1C] flex flex-col justify-center py-8 px-4 sm:px-6 transition-colors duration-300">
      {/* 3D Perspective Comets & Starfield Sky */}
      <LoginComet3D />

      <div className="relative z-10 mx-auto w-full max-w-md space-y-5">
        {/* Top Navigation Row: Back to About + Theme Switcher */}
        <div className="flex items-center justify-between gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200/90 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 px-3 py-1.5 text-xs font-bold text-stone-700 dark:text-slate-200 hover:border-[#0F294A] dark:hover:border-sky-400 backdrop-blur-xs transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to About
          </Link>

          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-orange-50 dark:bg-orange-950/70 border border-orange-200 dark:border-orange-800/70 px-2.5 py-1 font-mono text-[11px] font-bold text-[#C2410C] dark:text-amber-300">
              STEP 2 OF 3
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Light and Dark Mode"
              className="inline-flex items-center justify-center rounded-xl border border-stone-200 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 p-2 text-stone-700 dark:text-amber-300 hover:border-sky-500 backdrop-blur-xs transition cursor-pointer"
            >
              {theme === 'light' ? (
                <Moon className="h-3.5 w-3.5 text-[#0F294A]" />
              ) : (
                <Sun className="h-3.5 w-3.5 text-amber-400" />
              )}
            </button>
          </div>
        </div>

        {/* 3D Interactive Glass Auth Card */}
        <TiltCard3D
          lightGlow="rgba(67, 56, 202, 0.16)"
          darkGlow="rgba(56, 189, 248, 0.22)"
          className="rounded-3xl border border-stone-200/95 dark:border-slate-800 bg-white/95 dark:bg-[#0F172A]/95 p-6 sm:p-8 shadow-xl backdrop-blur-md"
        >
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <img
                src={theme === 'dark' ? '/images/icon-dark.png' : '/icon.png'}
                alt="BuildToCite Logo"
                className="h-11 w-11 rounded-xl object-contain shrink-0"
              />
              <div>
                <h1 className="text-lg sm:text-xl font-extrabold text-stone-950 dark:text-white">
                  {mode === 'signup' ? 'Create Your Account' : 'Welcome Back to BuildToCite'}
                </h1>
                <p className="text-xs text-stone-600 dark:text-slate-300">
                  {mode === 'signup'
                    ? 'New user registration to enter your Engineering Homepage'
                    : 'Existing user login to continue your projects & assessments'}
                </p>
              </div>
            </div>

            {/* Login / Sign Up Switcher */}
            <div className="grid grid-cols-2 rounded-xl bg-stone-100 dark:bg-slate-900 p-1 border border-stone-200/70 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setErrorMsg('');
                  setInfoMsg('');
                }}
                className={`rounded-lg py-2 text-xs font-bold transition cursor-pointer ${
                  mode === 'login'
                    ? 'bg-white dark:bg-sky-600 text-[#0F294A] dark:text-white shadow-xs'
                    : 'text-stone-600 dark:text-slate-300 hover:text-stone-950 dark:hover:text-white'
                }`}
              >
                Existing User · Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setErrorMsg('');
                  setInfoMsg('');
                }}
                className={`rounded-lg py-2 text-xs font-bold transition cursor-pointer ${
                  mode === 'signup'
                    ? 'bg-gradient-to-r from-[#EA580C] to-[#FF6B4A] text-white shadow-xs'
                    : 'text-stone-600 dark:text-slate-300 hover:text-stone-950 dark:hover:text-white'
                }`}
              >
                New User · Sign Up
              </button>
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/60 p-3 text-xs text-rose-800 dark:text-rose-200 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {infoMsg && (
              <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 p-3 text-xs text-emerald-800 dark:text-emerald-200 flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-teal-400 shrink-0 mt-0.5" />
                <span>{infoMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-stone-700 dark:text-slate-200">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="h-4 w-4 text-stone-400 dark:text-slate-400 absolute left-3.5 top-3" />
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Bhavankumar D"
                        className="w-full rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-10 pr-3.5 py-2.5 text-sm text-stone-900 dark:text-white placeholder-stone-400 focus:border-[#0F294A] dark:focus:border-sky-400 focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-stone-700 dark:text-slate-200">
                      Select Your Primary Track
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setPersona('student')}
                        className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-bold transition cursor-pointer ${
                          persona === 'student'
                            ? 'border-[#0F294A] dark:border-sky-500 bg-[#0F294A] dark:bg-sky-600 text-white'
                            : 'border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-900 text-stone-700 dark:text-slate-200'
                        }`}
                      >
                        <GraduationCap className="h-4 w-4" /> Student
                      </button>
                      <button
                        type="button"
                        onClick={() => setPersona('professional')}
                        className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-bold transition cursor-pointer ${
                          persona === 'professional'
                            ? 'border-[#C2410C] bg-[#C2410C] text-white'
                            : 'border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-900 text-stone-700 dark:text-slate-200'
                        }`}
                      >
                        <Briefcase className="h-4 w-4" /> Professional
                      </button>
                    </div>
                  </div>
                </>
              )}

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-stone-700 dark:text-slate-200">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="h-4 w-4 text-stone-400 dark:text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="engineer@example.com"
                    className="w-full rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-10 pr-3.5 py-2.5 text-sm text-stone-900 dark:text-white placeholder-stone-400 focus:border-[#0F294A] dark:focus:border-sky-400 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-stone-700 dark:text-slate-200">
                  Password
                </label>
                <div className="relative">
                  <Lock className="h-4 w-4 text-stone-400 dark:text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-10 pr-3.5 py-2.5 text-sm text-stone-900 dark:text-white placeholder-stone-400 focus:border-[#0F294A] dark:focus:border-sky-400 focus:outline-hidden"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-gradient-to-r from-[#0F294A] to-[#1E3A8A] dark:from-sky-500 dark:to-indigo-600 py-3 text-sm font-bold text-white hover:opacity-95 disabled:opacity-50 transition flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>
                  {mode === 'signup'
                    ? 'Create Account & Enter Homepage →'
                    : 'Login & Enter Homepage →'}
                </span>
              </button>
            </form>
          </div>
        </TiltCard3D>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF8F5] dark:bg-[#070E1C]" />}>
      <AuthFormContent />
    </Suspense>
  );
}

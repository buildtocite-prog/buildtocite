'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { ArrowLeft, Mail, Lock, User, Briefcase, GraduationCap, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

function AuthFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialMode = searchParams.get('mode') === 'signup' ? 'signup' : 'login';

  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [fullName, setFullName] = useState('');
  const [persona, setPersona] = useState<'student' | 'professional'>('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  useEffect(() => {
    const paramMode = searchParams.get('mode');
    if (paramMode === 'signup') setMode('signup');
    if (paramMode === 'login') setMode('login');
  }, [searchParams]);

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
          setInfoMsg('Account created! Please check your email inbox to confirm your address, or log in directly.');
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
    <div className="min-h-screen bg-[#FAF8F5] flex flex-col justify-center py-10 px-4 sm:px-6">
      <div className="mx-auto w-full max-w-md space-y-6">
        {/* Back to About Page */}
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-600 hover:text-[#0F294A] transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to About BuildToCite
          </Link>
          <span className="font-mono text-[11px] font-bold text-[#C2410C]">STEP 2 OF 3</span>
        </div>

        {/* Auth Card */}
        <div className="rounded-3xl border border-stone-200 bg-white p-7 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <img
              src="/icon.png"
              alt="BuildToCite Logo"
              className="h-10 w-10 rounded-xl border border-stone-200 btc-logo-pill p-0.5 object-contain"
            />
            <div>
              <h1 className="text-xl font-extrabold text-stone-950">
                {mode === 'signup' ? 'Create Your Account' : 'Welcome Back to BuildToCite'}
              </h1>
              <p className="text-xs text-stone-500">
                {mode === 'signup'
                  ? 'New user registration to enter your Engineering Homepage'
                  : 'Existing user login to continue your projects & assessments'}
              </p>
            </div>
          </div>

          {/* Login / Sign Up Mode Switcher */}
          <div className="grid grid-cols-2 rounded-xl bg-stone-100 p-1">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMsg('');
                setInfoMsg('');
              }}
              className={`rounded-lg py-2 text-xs font-bold transition cursor-pointer ${
                mode === 'login' ? 'bg-white text-[#0F294A] shadow-xs' : 'text-stone-600 hover:text-stone-900'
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
                mode === 'signup' ? 'bg-[#EA580C] text-white shadow-xs' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              New User · Sign Up
            </button>
          </div>

          {errorMsg && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800 flex items-start gap-2">
              <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {infoMsg && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800 flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{infoMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700">Full Name</label>
                  <div className="relative">
                    <User className="h-4 w-4 text-stone-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Bhavankumar D"
                      className="w-full rounded-xl border border-stone-300 bg-white pl-10 pr-3.5 py-2.5 text-sm text-stone-900 focus:border-[#0F294A] focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700">Select Your Primary Track</label>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setPersona('student')}
                      className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-bold transition cursor-pointer ${
                        persona === 'student'
                          ? 'border-[#0F294A] bg-[#0F294A] text-white'
                          : 'border-stone-200 bg-stone-50 text-stone-700 hover:border-stone-400'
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
                          : 'border-stone-200 bg-stone-50 text-stone-700 hover:border-stone-400'
                      }`}
                    >
                      <Briefcase className="h-4 w-4" /> Professional
                    </button>
                  </div>
                </div>
              </>
            )}

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-stone-700">Email Address</label>
              <div className="relative">
                <Mail className="h-4 w-4 text-stone-400 absolute left-3.5 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="engineer@example.com"
                  className="w-full rounded-xl border border-stone-300 bg-white pl-10 pr-3.5 py-2.5 text-sm text-stone-900 focus:border-[#0F294A] focus:outline-hidden"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-stone-700">Password</label>
              <div className="relative">
                <Lock className="h-4 w-4 text-stone-400 absolute left-3.5 top-3" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full rounded-xl border border-stone-300 bg-white pl-10 pr-3.5 py-2.5 text-sm text-stone-900 focus:border-[#0F294A] focus:outline-hidden"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#0F294A] py-3 text-sm font-bold text-white hover:bg-[#193d6b] disabled:opacity-50 transition flex items-center justify-center gap-2 cursor-pointer shadow-xs"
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
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF8F5]" />}>
      <AuthFormContent />
    </Suspense>
  );
}



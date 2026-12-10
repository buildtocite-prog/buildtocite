'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { KeyRound, Mail, Sparkles, ShieldCheck, CheckCircle2, ArrowLeft } from 'lucide-react';

function LoginInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get('next') || '/projects';

  const [mode, setMode] = useState<'signin' | 'signup' | 'magic'>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      setMessage({ type: 'error', text: 'Supabase client is not configured.' });
      return;
    }

    setLoading(true);
    setMessage(null);

    if (mode === 'magic') {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: `${window.location.origin}${nextPath}` },
      });
      setLoading(false);
      if (error) setMessage({ type: 'error', text: error.message });
      else setMessage({ type: 'success', text: 'Magic sign-in link sent! Check your inbox.' });
      return;
    }

    if (mode === 'signup') {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName },
          emailRedirectTo: `${window.location.origin}${nextPath}`,
        },
      });
      setLoading(false);
      if (error) setMessage({ type: 'error', text: error.message });
      else if (data.session) {
        router.push(nextPath);
        router.refresh();
      } else {
        setMessage({ type: 'success', text: 'Account created! Check your email to verify, then sign in.' });
      }
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) setMessage({ type: 'error', text: error.message });
    else {
      router.push(nextPath);
      router.refresh();
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10 sm:py-14 animate-enter">
      <div className="mb-5">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-stone-950 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
        </Link>
      </div>

      <div className="grid overflow-hidden rounded-3xl border border-stone-200/90 bg-white shadow-xl lg:grid-cols-12">
        <div className="relative flex flex-col justify-between bg-[#08172E] p-7 sm:p-10 text-white lg:col-span-6 overflow-hidden">
          <img
            src="/images/login-banner.jpg"
            alt="BuildToCite Secure Engineering Workbench"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071428]/95 via-[#071428]/55 to-[#071428]/75" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/30 bg-orange-500/15 px-3 py-1 font-mono text-[11px] font-bold text-orange-300 backdrop-blur-xs">
              <ShieldCheck className="h-3.5 w-3.5" /> BUILDTOCITE WORKBENCH ACCESS
            </span>
            <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold leading-tight text-white">
              From Lab Prototype to{' '}
              <span className="text-[#FF7A1A]">Peer-Reviewed IEEE Paper.</span>
            </h2>
          </div>

          <div className="relative z-10 mt-10 space-y-2.5 rounded-2xl border border-white/15 bg-[#071428]/75 p-4 backdrop-blur-md text-xs text-slate-200">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>Unlock all 125 engineering blueprints across 5 streams</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>Access the personalized Recommendation Engine &amp; AI prompts</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>Share your builds and publish community blueprints</span>
            </div>
          </div>
        </div>

        <div className="p-7 sm:p-10 lg:col-span-6 flex flex-col justify-center">
          <div className="mb-4">
            <img src="/images/logo.png" alt="BuildToCite" className="h-12 w-auto object-contain" />
          </div>

          <div className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#C2410C]">
            <KeyRound className="h-3.5 w-3.5" /> Builder Portal
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-950 mt-1">
            {mode === 'signup'
              ? 'Create Builder Account'
              : mode === 'magic'
              ? 'Passwordless Magic Link'
              : 'Sign in to Continue'}
          </h1>
          <p className="text-xs text-stone-500 mt-1.5 leading-relaxed">
            Sign in once to unlock all 5 engineering streams, personalized project matches, AI build trackers, and community submissions.
          </p>

          <div className="mt-6 grid grid-cols-3 gap-1.5 rounded-xl bg-stone-100 p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => { setMode('signin'); setMessage(null); }}
              className={`rounded-lg py-2 transition cursor-pointer ${
                mode === 'signin' ? 'bg-white text-stone-950 shadow-xs' : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => { setMode('signup'); setMessage(null); }}
              className={`rounded-lg py-2 transition cursor-pointer ${
                mode === 'signup' ? 'bg-white text-stone-950 shadow-xs' : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              Sign Up
            </button>
            <button
              type="button"
              onClick={() => { setMode('magic'); setMessage(null); }}
              className={`rounded-lg py-2 transition cursor-pointer ${
                mode === 'magic' ? 'bg-white text-stone-950 shadow-xs' : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              Magic Link
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Bhavankumar D"
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#0F294A] focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@college.edu.in"
                  className="w-full rounded-xl border border-stone-300 pl-10 pr-3.5 py-2.5 text-sm text-stone-900 focus:border-[#0F294A] focus:outline-none"
                />
              </div>
            </div>

            {mode !== 'magic' && (
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Password</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#0F294A] focus:outline-none"
                />
              </div>
            )}

            {message && (
              <div
                className={`rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
                  message.type === 'error'
                    ? 'border-red-200 bg-red-50 text-red-800'
                    : 'border-emerald-200 bg-emerald-50 text-emerald-800'
                }`}
              >
                {message.text}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F294A] py-3 text-sm font-bold text-white hover:bg-[#193d6b] transition shadow-sm cursor-pointer disabled:opacity-60"
            >
              <Sparkles className="h-4 w-4 text-orange-300" />
              {loading
                ? 'Please wait...'
                : mode === 'signup'
                ? 'Create Account & Unlock Access'
                : mode === 'magic'
                ? 'Send One-Click Sign-In Link'
                : 'Sign In & Unlock Access'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-5xl px-4 py-16 text-center text-xs text-stone-500">Loading login portal...</div>}>
      <LoginInner />
    </Suspense>
  );
}

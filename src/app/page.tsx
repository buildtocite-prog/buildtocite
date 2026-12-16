'use client';

import { Icon3D } from '@/components/ThreeDUIComponents';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import About3DHero from '@/components/About3DHero';
import {
  TiltCard3D,
  Mini3DObject,
  PageAmbient3DBackground,
  CtaWave3DBackdrop,
} from '@/components/TiltCard3D';
import {
  Target,
  Compass,
  Cpu,
  FileText,
  CheckCircle2,
  Layers,
  ShieldCheck,
  LogIn,
  UserPlus,
  Sun,
  Moon,
} from 'lucide-react';

export default function AboutLandingPage() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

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

  return (
    <div className="relative min-h-screen bg-[#FAF8F5] dark:bg-[#08101E] text-slate-900 dark:text-slate-100 overflow-x-hidden">
      <PageAmbient3DBackground />

      {/* Top Sticky Header with Protected .& Theme Toggle + Login / Sign Up */}
      <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0B1426]/95 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-3.5 sm:px-6 h-16 flex items-center justify-between gap-2">
          <Link href="/" className="flex items-center gap-2.5 min-w-0">
            <div className="rounded-xl p-1 shrink-0">
              <img
                src={theme === 'dark' ? '/images/icon-dark.png' : '/icon.png'}
                alt="BuildToCite Logo"
                className="h-7 w-7 sm:h-8 sm:w-8 object-contain"
              />
            </div>
            <div className="truncate">
              <span className="text-base sm:text-lg font-extrabold tracking-tight text-slate-950 dark:text-white">
                BuildToCite
              </span>
              <span className="hidden md:inline-block ml-2 rounded-md bg-sky-50 dark:bg-sky-950/70 border border-sky-200 dark:border-sky-800 px-2 py-0.5 font-mono text-[10px] font-bold text-sky-700 dark:text-sky-300">
                BUILD · EXPLORE · CITE
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Light and Dark Mode"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-2 text-slate-700 dark:text-amber-300 hover:border-sky-500 transition cursor-pointer"
            >
              {theme === 'light' ? <Moon className="h-4 w-4 text-[#0F294A]" /> : <Sun className="h-4 w-4" />}
            </button>
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 hover:border-sky-500 transition"
            >
              <LogIn className="h-3.5 w-3.5 text-teal-600 dark:text-teal-300" />
              <span>Login</span>
            </Link>
            <Link
              href="/login?mode=signup"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FF6B4A] to-[#EA580C] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold text-white hover:opacity-95 transition shadow-xs"
            >
              <UserPlus className="h-3.5 w-3.5" />
              <span>Sign Up</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-3.5 sm:px-6 py-6 sm:py-12 space-y-12">
        <About3DHero />

        {/* Our Goal & Our Mission */}
        <section className="grid gap-6 md:grid-cols-2">
          <TiltCard3D
            glowColor="rgba(255, 107, 74, 0.18)"
            className="rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-[#FF6B4A] bg-white dark:bg-[#0F172A] p-5 sm:p-8 shadow-md"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 rounded-xl bg-orange-50 dark:bg-orange-950/60 border border-orange-200 dark:border-orange-800/70 px-3 py-1.5 font-mono text-xs font-bold text-[#C2410C] dark:text-[#FF7A59]">
                    <Target className="h-4 w-4" /> OUR GOAL
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white leading-snug">
                    Eliminate the Gap Between Academic Degrees &amp; Industry Deployment
                  </h2>
                </div>
                <Mini3DObject variant="octahedron" />
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Thousands of engineers graduate every year with theoretical grades yet struggle to
                scope real hardware/software architectures, estimate realistic Indian Bills of
                Materials (BOM), pass technical viva/system-design defenses, or clear automated ATS
                resume filters.
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 pt-1">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-teal-400 shrink-0 mt-0.5" />
                  <span>
                    Replace copied tutorial projects with reproducible, industry-benchmarked builds.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-teal-400 shrink-0 mt-0.5" />
                  <span>
                    Verify real practical competence through 80%-pass stage assessments and mandatory
                    capstone evidence gates.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-teal-400 shrink-0 mt-0.5" />
                  <span>
                    Distinguish clearly between passive course completion and true{' '}
                    <strong className="text-slate-950 dark:text-amber-300">Industry-Ready</strong> execution.
                  </span>
                </li>
              </ul>
            </div>
          </TiltCard3D>

          <TiltCard3D
            glowColor="rgba(56, 189, 248, 0.20)"
            className="rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-sky-400 bg-white dark:bg-[#0F172A] p-5 sm:p-8 shadow-md"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800/70 px-3 py-1.5 font-mono text-xs font-bold text-[#0F294A] dark:text-sky-300">
                    <Compass className="h-4 w-4 text-teal-600 dark:text-teal-300" /> OUR MISSION
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white leading-snug">
                    Democratize Structured Mentorship Across All 10 Engineering Disciplines
                  </h2>
                </div>
                <Mini3DObject variant="diamond" />
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Whether you specialize in <strong className="text-slate-950 dark:text-white">ECE, CSE, AI/DS, EEE, Mechanical, Robotics,
                Aerospace, Chemical, Nuclear, or Civil Engineering</strong>, our mission is to give
                every builder an accessible, high-rigor workspace pairing step-by-step AI tutoring
                with verifiable deliverables.
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 pt-1">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-950 dark:text-white">For Students:</strong> 4-phase project trackers, INR BOM costings, viva
                    Q&amp;A prep, and instant IEEE Paper / Report / PPTX generation.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-950 dark:text-white">For Professionals:</strong> 10-week career transition roadmaps across 20
                    high-demand roles with 75 role-specific questions per track.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-950 dark:text-white">For Career Readiness:</strong> Inbuilt AI ATS Resume &amp; Overleaf LaTeX
                    studio tuned to real recruiter keywords.
                  </span>
                </li>
              </ul>
            </div>
          </TiltCard3D>
        </section>

        {/* 3-Step Workflow Overview */}
        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-block rounded-full bg-sky-50 dark:bg-sky-950/70 border border-sky-200 dark:border-sky-800 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F294A] dark:text-sky-300">
              HOW BUILDTOCITE WORKS
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
              Three Integrated Studios.{' '}
              <span className="text-[#EA580C] dark:text-amber-400">
                One Engineering Workspace.
              </span>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <TiltCard3D
              glowColor="rgba(56, 189, 248, 0.20)"
              className="rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-sky-400 bg-white dark:bg-[#0F172A] p-5 sm:p-6 shadow-md"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="h-11 w-11 rounded-2xl bg-[#0F294A] text-sky-300 flex items-center justify-center shadow-xs">
                    <Cpu className="h-5 w-5" />
                  </div>
                  <Mini3DObject variant="cube" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-950 dark:text-white">
                  1. Student Capstone Studio (10 Streams)
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  Explore 250+ hardware and software project blueprints with realistic INR Bills of
                  Materials, 4-phase build checklists, viva defense Q&amp;A, and IEEE-formatted
                  documentation exports.
                </p>
              </div>
            </TiltCard3D>

            <TiltCard3D
              glowColor="rgba(99, 102, 241, 0.22)"
              className="rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-indigo-400 bg-white dark:bg-[#0F172A] p-5 sm:p-6 shadow-md"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="h-11 w-11 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-xs">
                    <Layers className="h-5 w-5" />
                  </div>
                  <Mini3DObject variant="prism" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-950 dark:text-white">
                  2. 20-Role Career Learning &amp; Verification
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  Follow 3-stage roadmaps (Core Foundations to Production Standards to Capstone
                  Portfolio) with copyable AI Tutor prompts, 1,500 verified questions, and mandatory
                  capstone evidence gates.
                </p>
              </div>
            </TiltCard3D>

            <TiltCard3D
              glowColor="rgba(45, 212, 191, 0.20)"
              className="rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-teal-400 bg-white dark:bg-[#0F172A] p-5 sm:p-6 shadow-md"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="h-11 w-11 rounded-2xl bg-teal-600 text-white flex items-center justify-center shadow-xs">
                    <FileText className="h-5 w-5" />
                  </div>
                  <Mini3DObject variant="torus" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-950 dark:text-white">
                  3. Dashboard &amp; AI ATS Resume Vault
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  Track stage scores, resume right where you stopped, store existing PDF/DOCX/LaTeX
                  resumes in your cloud vault, and auto-inject role keywords into ATS-ready formats.
                </p>
              </div>
            </TiltCard3D>
          </div>
        </section>

        {/* Bottom Sign Up / Login Call-To-Action Card */}
        <section className="relative overflow-hidden rounded-3xl border border-sky-500/30 bg-gradient-to-r from-[#08172E] via-[#0F294A] to-[#162C54] p-6 sm:p-10 text-white shadow-2xl">
          <CtaWave3DBackdrop />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex items-center gap-2.5">
                <div className="rounded-lg p-1 shrink-0">
                  <img
                    src={theme === 'dark' ? '/images/icon-dark.png' : '/icon.png'}
                    alt="BuildToCite Logo"
                    className="h-7 w-7 object-contain"
                  />
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-amber-300">
                  <ShieldCheck className="h-4 w-4 text-teal-300" /> STEP 2 · LOGIN OR CREATE YOUR ACCOUNT
                </span>
              </div>
              <h2 className="text-xl sm:text-3xl font-extrabold text-white">
                New User? Sign Up. Existing User? Login to Enter Homepage.
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Sign up as a Student or Working Professional to unlock all 250+ project blueprints,
                all 20 career learning roadmaps, 1,500 assessment questions, and your personal
                progress &amp; resume vault.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-2xl border border-sky-300/40 bg-white/10 px-5 py-3.5 text-sm font-bold text-white hover:bg-white/20 backdrop-blur-xs transition"
              >
                <LogIn className="h-4 w-4 text-teal-300" />
                <span>Existing User · Login</span>
              </Link>
              <Link
                href="/login?mode=signup"
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF6B4A] to-[#EA580C] px-6 py-3.5 text-sm font-bold text-white hover:opacity-95 transition shadow-lg shadow-orange-950/40"
              >
                <UserPlus className="h-4 w-4" />
                <span>New User · Sign Up</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}


'use client';

import Link from 'next/link';
import About3DHero from '@/components/About3DHero';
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
} from 'lucide-react';

export default function AboutLandingPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-900">
      {/* Top Sticky Header with BuildToCite Logo & Top-Right Login / Sign Up */}
      <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/icon.png"
              alt="BuildToCite Logo"
              className="h-9 w-9 rounded-xl object-contain shadow-xs border border-stone-200 bg-white p-0.5"
            />
            <div>
              <span className="text-base sm:text-lg font-extrabold tracking-tight text-stone-950">
                BuildToCite
              </span>
              <span className="hidden sm:inline-block ml-2 rounded-md bg-orange-50 border border-orange-200 px-2 py-0.5 font-mono text-[10px] font-bold text-[#C2410C]">
                BUILD · EXPLORE · CITE
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-bold text-stone-800 hover:border-[#0F294A] hover:text-[#0F294A] transition"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>Login</span>
            </Link>
            <Link
              href="/login?mode=signup"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#EA580C] px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-[#C2410C] transition shadow-xs"
            >
              <UserPlus className="h-3.5 w-3.5" />
              <span>Sign Up</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12 space-y-12">
        {/* Interactive 3D Cursor & Scroll-Driven Hero */}
        <About3DHero />

        {/* Our Goal & Our Mission */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="card-tactile rounded-3xl border border-stone-200 bg-white p-7 sm:p-8 shadow-xs space-y-4">
            <div className="inline-flex items-center gap-2 rounded-xl bg-orange-50 border border-orange-200 px-3 py-1.5 font-mono text-xs font-bold text-[#C2410C]">
              <Target className="h-4 w-4" /> OUR GOAL
            </div>
            <h2 className="text-2xl font-extrabold text-stone-950">
              Eliminate the Gap Between Academic Degrees &amp; Industry Deployment
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              Thousands of engineers graduate every year with theoretical grades yet struggle to
              scope real hardware/software architectures, estimate realistic Indian Bills of
              Materials (BOM), pass technical viva/system-design defenses, or clear automated ATS
              resume filters.
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm text-stone-700 pt-1">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  Replace copied tutorial projects with reproducible, industry-benchmarked builds.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  Verify real practical competence through 80%-pass stage assessments and mandatory
                  capstone evidence gates.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  Distinguish clearly between passive course completion and true{' '}
                  <strong>Industry-Ready</strong> execution.
                </span>
              </li>
            </ul>
          </div>

          <div className="card-tactile rounded-3xl border border-stone-200 bg-white p-7 sm:p-8 shadow-xs space-y-4">
            <div className="inline-flex items-center gap-2 rounded-xl bg-blue-50 border border-blue-200 px-3 py-1.5 font-mono text-xs font-bold text-[#0F294A]">
              <Compass className="h-4 w-4" /> OUR MISSION
            </div>
            <h2 className="text-2xl font-extrabold text-stone-950">
              Democratize Structured Mentorship Across All 10 Engineering Disciplines
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              Whether you specialize in <strong>ECE, CSE, AI/DS, EEE, Mechanical, Robotics,
              Aerospace, Chemical, Nuclear, or Civil Engineering</strong>, our mission is to give
              every builder an accessible, high-rigor workspace pairing step-by-step AI tutoring
              with verifiable deliverables.
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm text-stone-700 pt-1">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#0F294A] shrink-0 mt-0.5" />
                <span>
                  <strong>For Students:</strong> 4-phase project trackers, INR BOM costings, viva
                  Q&amp;A prep, and instant IEEE Paper / Report / PPTX generation.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#0F294A] shrink-0 mt-0.5" />
                <span>
                  <strong>For Professionals:</strong> 10-week career transition roadmaps across 20
                  high-demand roles with 75 role-specific questions per track.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#0F294A] shrink-0 mt-0.5" />
                <span>
                  <strong>For Career Readiness:</strong> Inbuilt AI ATS Resume &amp; Overleaf LaTeX
                  studio tuned to real recruiter keywords.
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* 3-Step Workflow Overview */}
        <section className="space-y-5">
          <div className="text-center max-w-2xl mx-auto space-y-1.5">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#C2410C]">
              HOW BUILDTOCITE WORKS
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-950">
              Three Integrated Studios. One Engineering Workspace.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="card-tactile rounded-3xl border border-stone-200 bg-white p-6 space-y-3 shadow-xs">
              <div className="h-11 w-11 rounded-2xl bg-[#0F294A] text-orange-300 flex items-center justify-center">
                <Cpu className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-extrabold text-stone-950">
                1. Student Capstone Studio (10 Streams)
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Explore 250+ hardware and software project blueprints with realistic INR Bills of
                Materials, 4-phase build checklists, viva defense Q&amp;A, and IEEE-formatted
                documentation exports.
              </p>
            </div>

            <div className="card-tactile rounded-3xl border border-stone-200 bg-white p-6 space-y-3 shadow-xs">
              <div className="h-11 w-11 rounded-2xl bg-[#C2410C] text-white flex items-center justify-center">
                <Layers className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-extrabold text-stone-950">
                2. 20-Role Career Learning &amp; Verification
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Follow 3-stage roadmaps (Core Foundations to Production Standards to Capstone
                Portfolio) with copyable AI Tutor prompts, 1,500 verified questions, and mandatory
                capstone evidence gates.
              </p>
            </div>

            <div className="card-tactile rounded-3xl border border-stone-200 bg-white p-6 space-y-3 shadow-xs">
              <div className="h-11 w-11 rounded-2xl bg-emerald-700 text-white flex items-center justify-center">
                <FileText className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-extrabold text-stone-950">
                3. Dashboard &amp; AI ATS Resume Vault
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Track stage scores, resume right where you stopped, store existing PDF/DOCX/LaTeX
                resumes in your cloud vault, and auto-inject role keywords into ATS-ready formats.
              </p>
            </div>
          </div>
        </section>

        {/* Bottom Sign Up / Login Call-To-Action Card */}
        <section className="rounded-3xl border border-slate-800 bg-gradient-to-r from-[#08172E] via-[#0F294A] to-[#193D6B] p-8 sm:p-10 text-white shadow-lg">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2.5">
                <img
                  src="/icon.png"
                  alt="BuildToCite Logo"
                  className="h-8 w-8 rounded-lg bg-white p-0.5 object-contain"
                />
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-orange-300">
                  <ShieldCheck className="h-4 w-4" /> STEP 2 · LOGIN OR CREATE YOUR ACCOUNT
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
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
                className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition"
              >
                <LogIn className="h-4 w-4" />
                <span>Existing User · Login</span>
              </Link>
              <Link
                href="/login?mode=signup"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#EA580C] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#C2410C] transition shadow-md"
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

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import {
  ArrowRight,
  Target,
  Compass,
  Cpu,
  FileText,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Sparkles,
  LogIn,
  UserPlus,
} from 'lucide-react';

export default function AboutLandingPage() {
  const [isSignedIn, setIsSignedIn] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) setIsSignedIn(true);
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-900">
      {/* Top Header with BuildToCite Logo & Top-Right Login / Sign Up Buttons */}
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
                ENGINEERING &amp; CAREER STUDIO
              </span>
            </div>
          </Link>

          {/* Top-Right Login / Sign Up Actions (Always Visible Before Entering App) */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {isSignedIn && (
              <Link
                href="/workspace"
                className="hidden md:inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition"
              >
                <span>Workspace</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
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

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12 space-y-12 animate-enter">
        {/* Hero Banner Section */}
        <section className="overflow-hidden rounded-3xl border border-slate-800 bg-[#08172E] shadow-xl">
          <div className="relative h-56 sm:h-72 md:h-80 w-full">
            <img
              src="/images/about-banner.png"
              alt="BuildToCite Engineering Execution & Career Verification Banner"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08172E] via-[#08172E]/35 to-transparent" />
          </div>

          <div className="p-6 sm:p-10 md:p-12 -mt-12 relative z-10 space-y-5 text-white">
            <div className="flex flex-wrap items-center gap-3">
              <img
                src="/icon.png"
                alt="BuildToCite Emblem"
                className="h-10 w-10 rounded-xl bg-white p-1 shadow-md object-contain"
              />
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/15 px-3.5 py-1 font-mono text-xs font-bold text-orange-300">
                <Sparkles className="h-3.5 w-3.5" /> ABOUT BUILDTOCITE · BRIDGING THEORY TO VERIFIED EXECUTION
              </div>
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight max-w-4xl">
              Learn by Building Real Systems.{' '}
              <span className="text-[#FF7A1A]">Prove Your Engineering Readiness.</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
              BuildToCite is an end-to-end engineering execution and career verification platform
              built for both <strong className="text-white">Engineering Students</strong> and{' '}
              <strong className="text-white">Working Professionals</strong>. Instead of passive video
              watching or generic templates, we guide you step-by-step from first-principles
              blueprints and real bills of materials to verified assessments, IEEE-grade project
              reports, and ATS-scored resumes.
            </p>

            {/* Quick Key Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {[
                { value: '250+', label: 'Capstone Blueprints across 10 Streams' },
                { value: '20 Roles', label: 'Tech & Core Career Roadmaps' },
                { value: '1,500+', label: 'Verified Stage Assessment Questions' },
                { value: '60 Prompts', label: 'Structured AI Engineering Tutors' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/12 bg-white/8 p-4 backdrop-blur-xs"
                >
                  <div className="text-xl sm:text-2xl font-extrabold text-[#FF7A1A] font-mono">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-200 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Goal & Our Mission Grid */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-stone-200 bg-white p-7 sm:p-8 shadow-xs space-y-4">
            <div className="inline-flex items-center gap-2 rounded-xl bg-orange-50 border border-orange-200 px-3 py-1.5 font-mono text-xs font-bold text-[#C2410C]">
              <Target className="h-4 w-4" /> OUR GOAL
            </div>
            <h2 className="text-2xl font-extrabold text-stone-950">
              Eliminate the Gap Between Academic Degrees &amp; Industry Deployment
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              Thousands of engineers graduate every year with theoretical grades yet struggle to
              scope real hardware/software architectures, estimate realistic Indian Bills of
              Materials (BOM), pass technical viva/system-design defenses, or get past automated
              Applicant Tracking Systems (ATS).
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

          <div className="rounded-3xl border border-stone-200 bg-white p-7 sm:p-8 shadow-xs space-y-4">
            <div className="inline-flex items-center gap-2 rounded-xl bg-blue-50 border border-blue-200 px-3 py-1.5 font-mono text-xs font-bold text-[#0F294A]">
              <Compass className="h-4 w-4" /> OUR MISSION
            </div>
            <h2 className="text-2xl font-extrabold text-stone-950">
              Democratize Structured Mentorship Across All 10 Engineering Disciplines
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              Whether you specialize in <strong>ECE, CSE, AI/DS, EEE, Mechanical, Robotics,
              Aerospace, Chemical, Nuclear, or Civil Engineering</strong>, our mission is to give
              every builder an accessible, high-rigor workspace that pairs step-by-step AI
              tutoring with verifiable engineering deliverables.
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

        {/* How BuildToCite Works — 3 Pillars */}
        <section className="space-y-5">
          <div className="text-center max-w-2xl mx-auto space-y-1.5">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#C2410C]">
              THE BUILDTOCITE ECOSYSTEM
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-950">
              Everything You Need From Concept to Offer Letter
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-3xl border border-stone-200 bg-white p-6 space-y-3 shadow-xs">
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

            <div className="rounded-3xl border border-stone-200 bg-white p-6 space-y-3 shadow-xs">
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

            <div className="rounded-3xl border border-stone-200 bg-white p-6 space-y-3 shadow-xs">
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
                  <ShieldCheck className="h-4 w-4" /> READY TO START BUILDING &amp; VERIFYING YOUR SKILLS?
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Create Your Free Engineering Workspace Today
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
                <span>Login</span>
              </Link>
              <Link
                href="/login?mode=signup"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#EA580C] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#C2410C] transition shadow-md"
              >
                <UserPlus className="h-4 w-4" />
                <span>Sign Up Free</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

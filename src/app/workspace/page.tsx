'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { WorkspaceHero3DCanvas, CardDeck3DUnfold, DeckCardItem } from '@/components/Workspace3DCanvas';
import { HeroBannerSlideshow } from '@/components/HeroBannerSlideshow';
import { PageAmbient3DBackground } from '@/components/TiltCard3D';
import { Icon3D, Icon3DType } from '@/components/ThreeDUIComponents';
import { STREAM_META, StreamCode, ALL_PROJECTS, normalizeStreamCode } from '@/data/projects';
import { CAREER_ROADMAPS, CareerCategory } from '@/data/careers';
import { supabase } from '@/lib/supabase';
import {
  Search,
  ArrowRight,
  Sparkles,
  Compass,
  GraduationCap,
  Briefcase,
  FileText,
  Layers,
  CheckCircle2,
  Lock,
  AlertTriangle,
  X,
} from 'lucide-react';

const CARD_PALETTE_WASHES = [
  'border-[#0F294A]/20 bg-gradient-to-br from-[#0F294A]/[0.045] via-white/95 dark:via-[#0F172A]/95 to-[#0F294A]/[0.015] hover:border-[#0F294A]/50',
  'border-[#006272]/20 bg-gradient-to-br from-[#006272]/[0.045] via-white/95 dark:via-[#0F172A]/95 to-[#006272]/[0.015] hover:border-[#006272]/50',
  'border-[#C2410C]/20 bg-gradient-to-br from-[#C2410C]/[0.045] via-white/95 dark:via-[#0F172A]/95 to-[#C2410C]/[0.015] hover:border-[#C2410C]/50',
  'border-amber-600/20 bg-gradient-to-br from-amber-500/[0.045] via-white/95 dark:via-[#0F172A]/95 to-amber-500/[0.015] hover:border-amber-600/50',
  'border-emerald-700/20 bg-gradient-to-br from-emerald-600/[0.045] via-white/95 dark:via-[#0F172A]/95 to-emerald-600/[0.015] hover:border-emerald-700/50',
];

const CARD_3D_ICONS: Icon3DType[] = ['neural-core', 'blueprint-cube', 'rocket-stage', 'spark-ai', 'shield-verify', 'trophy-badge'];

export default function HomePage() {
  const [query, setQuery] = useState('');
  const [accountRole, setAccountRole] = useState<'student' | 'professional'>('student');
  const [userStream, setUserStream] = useState<StreamCode | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const [userDesignation, setUserDesignation] = useState<string | null>(null);
  const [roleWarning, setRoleWarning] = useState<string | null>(null);
  const [careerFilter, setCareerFilter] = useState<'all' | CareerCategory>('all');
  const router = useRouter();

  useEffect(() => {
    async function loadProfile() {
      if (!supabase) return;
      const { data } = await supabase.auth.getUser();
      const user = data.user;
      if (user) {
        const meta = user.user_metadata || {};
        if (meta.full_name) setUserName(meta.full_name);
        if (meta.designation) setUserDesignation(meta.designation);
        if (meta.role === 'professional') {
          setAccountRole('professional');
        } else {
          setAccountRole('student');
        }
        setUserStream(normalizeStreamCode(meta.stream));
      }
    }
    loadProfile();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (accountRole === 'professional') {
      router.push(trimmed ? `/careers?q=${encodeURIComponent(trimmed)}` : '/careers');
    } else {
      router.push(trimmed ? `/projects?q=${encodeURIComponent(trimmed)}` : '/projects');
    }
  };

  const visibleCareers =
    careerFilter === 'all'
      ? CAREER_ROADMAPS
      : CAREER_ROADMAPS.filter((c) => c.category === careerFilter);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-10">
      <PageAmbient3DBackground />
      {/* Main Hero Banner Section */}
      <section className="animate-enter relative overflow-hidden rounded-3xl border border-slate-800/80 bg-[#08172E] shadow-xl mb-10">
        <HeroBannerSlideshow />
<WorkspaceHero3DCanvas mode={accountRole === 'professional' ? 'professional' : 'student'} />
        
        <div className="absolute inset-0 bg-gradient-to-r from-[#071428]/95 via-[#071428]/82 to-[#071428]/15" />

        <div className="relative z-10 px-6 py-10 sm:px-12 sm:py-14 lg:w-7/12">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/15 px-3.5 py-1.5 text-xs font-semibold text-orange-300 backdrop-blur-xs mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              {userName
                ? `${userName} · ${
                    accountRole === 'professional'
                      ? userDesignation || 'Professional Account'
                      : 'Student Account'
                  }`
                : '250 Engineering Blueprints · 20 Career Roadmaps'}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
            Build Real Projects &amp;{' '}
            <span className="text-[#FF7A1A]">Launch Your Career.</span>
          </h1>

          <p className="mt-3.5 text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
            {accountRole === 'professional'
              ? 'Your Professional Workspace: Explore 20 high-demand Tech & Core engineering career roadmaps, free upskilling courses, and our inbuilt AI ATS Resume Builder.'
              : 'Your Student Workspace: Explore 250+ engineering blueprints across 10 streams, complete AI-verified build phases, and auto-generate IEEE Papers, Reports & Decks.'}
          </p>

          <form onSubmit={handleSearch} className="mt-6 flex flex-col sm:flex-row gap-2.5 max-w-xl">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-3.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  accountRole === 'student'
                    ? "Search 250+ projects: 'RISC-V', 'GraphRAG', 'GaN', 'CubeSat'..."
                    : "Search 20 job roles: 'AI Engineer', 'VLSI', 'Robotics', 'Nuclear'..."
                }
                className="w-full rounded-2xl border border-white/15 bg-white/95 pl-11 pr-4 py-3 text-sm text-stone-900 placeholder-stone-400 shadow-sm focus:border-orange-400 focus:outline-none transition"
              />
            </div>
            <button
              type="submit"
              className="rounded-2xl bg-[#EA580C] px-6 py-3 text-sm font-bold text-white hover:bg-[#C2410C] shadow-md transition cursor-pointer"
            >
              {accountRole === 'student' ? 'Explore Projects' : 'Explore Job Paths'}
            </button>
          </form>
        </div>
      </section>

      {/* Role-Locked Dual-Track Selector Bar with Inline Warning Note */}
      <section className="animate-enter mb-10 space-y-3">
        <div className="rounded-3xl border border-stone-200/90 bg-white p-4 sm:p-5 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="grid grid-cols-2 gap-2 sm:w-auto">
              <button
                type="button"
                onClick={() => {
                  if (accountRole === 'professional') {
                    setRoleWarning(
                      'Note: You are currently signed in with a Professional account. The "For Students" workflow is reserved for Student credentials—if you wish to use the Student workspace, please sign out from the top bar and register/login with a separate Student Mail ID.'
                    );
                  } else {
                    setRoleWarning(null);
                  }
                }}
                className={`flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-xs sm:text-sm font-extrabold transition cursor-pointer ${
                  accountRole === 'student'
                    ? 'bg-[#0F294A] text-white shadow-sm'
                    : 'bg-stone-100 text-stone-600 hover:bg-blue-50 hover:text-[#0F294A]'
                }`}
              >
                <GraduationCap className="h-4 w-4" />
                <span>For Students (10 Streams)</span>
                {accountRole === 'professional' && <Lock className="h-3 w-3 text-stone-400" />}
              </button>

              <button
                type="button"
                onClick={() => {
                  if (accountRole === 'student') {
                    setRoleWarning(
                      'Note: You are currently signed in with a Student account. The "For Professionals" workflow is reserved for Professional credentials—if you wish to access the Professional workspace, please sign out from the top bar and register/login with a separate Professional Mail ID.'
                    );
                  } else {
                    setRoleWarning(null);
                  }
                }}
                className={`flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-xs sm:text-sm font-extrabold transition cursor-pointer ${
                  accountRole === 'professional'
                    ? 'bg-[#C2410C] text-white shadow-sm'
                    : 'bg-stone-100 text-stone-600 hover:bg-orange-50 hover:text-[#C2410C]'
                }`}
              >
                <Briefcase className="h-4 w-4" />
                <span>For Professionals (20 Roles)</span>
                {accountRole === 'student' && <Lock className="h-3 w-3 text-stone-400" />}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-stone-600">
              {accountRole === 'student' ? (
                <>
                  <span className="rounded-lg bg-blue-50 px-2.5 py-1 font-bold text-[#0F294A]">
                    1. 10 Streams
                  </span>
                  <span>→</span>
                  <span className="rounded-lg bg-blue-50 px-2.5 py-1 font-bold text-[#0F294A]">
                    2. 250+ Blueprints
                  </span>
                  <span>→</span>
                  <span className="rounded-lg bg-blue-50 px-2.5 py-1 font-bold text-[#0F294A]">
                    3. 4-Phase Builder
                  </span>
                  <span>→</span>
                  <span className="rounded-lg bg-orange-50 px-2.5 py-1 font-bold text-[#C2410C]">
                    4. AI Report, PPT &amp; Paper
                  </span>
                </>
              ) : (
                <>
                  <span className="rounded-lg bg-orange-50 px-2.5 py-1 font-bold text-[#C2410C]">
                    1. 20 Job Streams
                  </span>
                  <span>→</span>
                  <span className="rounded-lg bg-orange-50 px-2.5 py-1 font-bold text-[#C2410C]">
                    2. Career Learning Path
                  </span>
                  <span>→</span>
                  <span className="rounded-lg bg-blue-50 px-2.5 py-1 font-bold text-[#0F294A]">
                    3. AI ATS Resume Builder
                  </span>
                </>
              )}
            </div>
          </div>

          {roleWarning && (
            <div className="mt-4 flex items-start justify-between gap-3 rounded-2xl border border-amber-300 bg-amber-50/95 px-4 py-3 text-xs text-amber-950">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="leading-relaxed font-medium">{roleWarning}</p>
              </div>
              <button
                type="button"
                onClick={() => setRoleWarning(null)}
                aria-label="Dismiss note"
                className="text-amber-700 hover:text-amber-950 cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* WORKFLOW A: FOR STUDENTS (10 Engineering Streams, 25+ Projects Each) */}
      {accountRole === 'student' && (
        <section className="animate-enter">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-7">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#C2410C]">
                Student Workflow · 10 Engineering Streams
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-950 mt-1">
                Browse by Engineering Stream ({ALL_PROJECTS.length} Projects)
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F294A] hover:underline"
            >
              Open Full Project Explorer ({ALL_PROJECTS.length}) <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <CardDeck3DUnfold triggerKey={accountRole} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(Object.entries(STREAM_META) as [StreamCode, (typeof STREAM_META)[StreamCode]][]).map(
              ([code, meta], streamIdx) => {
                const count = ALL_PROJECTS.filter((p) => p.stream === code).length;
                const isUserStream = userStream === code;
                const washStyle = CARD_PALETTE_WASHES[streamIdx % CARD_PALETTE_WASHES.length];
                const iconType = CARD_3D_ICONS[streamIdx % CARD_3D_ICONS.length];

                return (
                  <DeckCardItem key={code} index={streamIdx} total={11}>
                  <Link
                    href={`/projects?stream=${code}`}
                    className={`card-tactile group overflow-hidden rounded-2xl border bg-white flex flex-col justify-between transition ${
                      isUserStream
                        ? 'border-[#C2410C] ring-2 ring-orange-500/20'
                        : washStyle
                    }`}
                  >
                    <div>
                      <div className="relative h-36 w-full overflow-hidden bg-[#08172E]">
                        <img
                          src={meta.banner}
                          alt={meta.label}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#08172E]/88 via-[#08172E]/25 to-transparent" />
                        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                          <span className="font-mono text-[11px] font-bold text-orange-300">
                            {isUserStream ? '★ YOUR STREAM' : `STREAM ${meta.code} · ${meta.short}`}
                          </span>
                          <span className="rounded-full bg-white/15 backdrop-blur-xs px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                            {count} Projects
                          </span>
                        </div>
                      </div>

                      <div className="p-5">
                        <div className="flex items-start gap-2.5"><Icon3D type={iconType} size={30} className="mt-0.5" /><h3 className="text-base sm:text-lg font-extrabold text-stone-950 group-hover:text-[#0F294A] transition">
                          {meta.label}
                        </h3></div>
                        <p className="mt-1.5 text-xs text-stone-500 leading-relaxed">{meta.desc}</p>
                      </div>
                    </div>

                    <div className="px-5 pb-5">
                      <div className="pt-3 border-t border-stone-100 inline-flex items-center gap-1.5 text-xs font-bold text-[#0F294A]">
                        Explore {count} blueprints{' '}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                  </DeckCardItem>
                );
              }
            )}

            <DeckCardItem index={10} total={11} className="sm:col-span-2 lg:col-span-2">
            <Link
              href="/recommendations"
              className="card-tactile group rounded-2xl border border-orange-200 bg-gradient-to-br from-[#0F294A] to-[#1A3F6E] p-6 text-white shadow-md flex flex-col justify-between sm:col-span-2 lg:col-span-2"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-orange-300">
                    SMART RECOMMENDATION ENGINE
                  </span>
                  <Compass className="h-5 w-5 text-orange-300" />
                </div>
                <h3 className="mt-4 text-xl sm:text-2xl font-extrabold text-white">
                  Not sure which of the 250 projects to build?
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-200 leading-relaxed max-w-2xl">
                  Filter across all 10 engineering streams by branch, INR budget, and software/hardware stack to match your capstone blueprint and auto-generate your IEEE Paper, Report &amp; PPTX.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/15 inline-flex items-center gap-1.5 text-xs font-bold text-orange-300">
                Open Smart Recommendation Engine{' '}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
            </DeckCardItem>
          </CardDeck3DUnfold>
        </section>
      )}

      {/* WORKFLOW B: FOR PROFESSIONALS (20 Job Streams & Career Roadmaps) */}
      {accountRole === 'professional' && (
        <section className="animate-enter">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#C2410C]">
                Professional Workflow · 20 Engineering Job Streams
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-950 mt-1">
                Browse by Career Building Roadmap
              </h2>
            </div>
            <Link
              href="/resume"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F294A] hover:underline"
            >
              Jump Directly to AI ATS Resume Builder <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Tech vs Core Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-6">
            {[
              { id: 'all', label: `All Job Streams (${CAREER_ROADMAPS.length})` },
              { id: 'tech_digital', label: 'Tech, Data & Digital Engineering (10)' },
              { id: 'core_industrial', label: 'Core, Energy & Industrial Engineering (10)' },
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setCareerFilter(pill.id as 'all' | CareerCategory)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
                  careerFilter === pill.id
                    ? 'bg-[#0F294A] text-white shadow-xs'
                    : 'border border-stone-200 bg-white text-stone-700 hover:border-[#0F294A]'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>

          <CardDeck3DUnfold triggerKey={`${accountRole}-${careerFilter}`} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCareers.map((track, careerIdx) => {
              const washStyle = CARD_PALETTE_WASHES[careerIdx % CARD_PALETTE_WASHES.length];
              const iconType = CARD_3D_ICONS[careerIdx % CARD_3D_ICONS.length];
              return (
              <DeckCardItem key={track.id} index={careerIdx} total={visibleCareers.length + 1}>
              <div
                className={`h-full card-tactile group overflow-hidden rounded-2xl border flex flex-col justify-between transition ${washStyle}`}
              >
                <div>
                  <div className="relative h-36 w-full overflow-hidden bg-[#08172E]">
                    <img
                      src={track.banner}
                      alt={track.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08172E]/88 via-[#08172E]/25 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-bold text-orange-300">
                        {track.trackCode}
                      </span>
                      <span className="rounded-full bg-emerald-950/80 border border-emerald-400/30 backdrop-blur-xs px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-200">
                        {track.salaryRangeInr}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 pb-0">
                    <div className="flex items-start gap-2.5"><Icon3D type={iconType} size={30} className="mt-0.5" /><h3 className="text-lg font-extrabold text-stone-950">{track.title}</h3></div>
                    <p className="mt-2 text-xs text-stone-600 leading-relaxed">{track.tagline}</p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {track.coreSkills.slice(0, 4).map((s) => (
                        <span
                          key={s}
                          className="rounded-md border border-stone-200 bg-[#FAF8F5] px-2 py-0.5 text-[11px] font-semibold text-stone-800"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mx-5 mb-5 mt-5 pt-4 border-t border-stone-100 flex items-center justify-between gap-2 text-xs font-bold">
                  <Link
                    href={`/careers?track=${track.id}`}
                    className="inline-flex items-center gap-1 text-[#0F294A] hover:underline"
                  >
                    <Layers className="h-3.5 w-3.5" /> 3-Stage Roadmap
                  </Link>
                  <Link
                    href={`/resume?track=${track.id}`}
                    className="inline-flex items-center gap-1 text-[#C2410C] hover:underline"
                  >
                    <FileText className="h-3.5 w-3.5" /> ATS Resume →
                  </Link>
                </div>
              </div>
              </DeckCardItem>
            );
            })}

            <DeckCardItem index={visibleCareers.length} total={visibleCareers.length + 1}>
            <Link
              href="/resume"
              className="h-full card-tactile group rounded-2xl border border-orange-200 bg-gradient-to-br from-[#0F294A] to-[#1A3F6E] p-6 text-white shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-orange-300">
                    INBUILT AI RESUME STUDIO
                  </span>
                  <CheckCircle2 className="h-5 w-5 text-orange-300" />
                </div>
                <h3 className="mt-5 text-xl font-extrabold text-white">
                  AI ATS Resume &amp; LaTeX Builder
                </h3>
                <p className="mt-2.5 text-xs text-slate-200 leading-relaxed">
                  Auto-hydrates your uploaded resume, designation, and experience—scoring keyword match across all 20 engineering job roles and exporting an Overleaf-ready .TEX file.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/15 inline-flex items-center gap-1.5 text-xs font-bold text-orange-300">
                Open ATS Resume Builder{' '}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
            </DeckCardItem>
          </CardDeck3DUnfold>
        </section>
      )}
    </div>
  );
}









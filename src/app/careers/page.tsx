'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { CAREER_ROADMAPS, CareerCategory } from '@/data/careers';
import {
  Search,
  ExternalLink,
  FileText,
  Layers,
  CheckCircle2,
  ArrowLeft,
  TrendingUp,
} from 'lucide-react';

function CareersInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams.get('q') || '';
  const focusedTrackParam = searchParams.get('track') || '';

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<'all' | CareerCategory>('all');
  const [selectedId, setSelectedId] = useState<string>(focusedTrackParam);

  useEffect(() => {
    setSelectedId(focusedTrackParam);
  }, [focusedTrackParam]);

  const isFocusedMode = Boolean(focusedTrackParam);

  const filtered = CAREER_ROADMAPS.filter((track) => {
    const matchesCat = category === 'all' || track.category === category;
    const q = query.trim().toLowerCase();
    const matchesQ =
      !q ||
      track.title.toLowerCase().includes(q) ||
      track.tagline.toLowerCase().includes(q) ||
      track.coreSkills.some((s) => s.toLowerCase().includes(q)) ||
      track.roles.some((r) => r.toLowerCase().includes(q));
    return matchesCat && matchesQ;
  });

  const activeRoadmap =
    CAREER_ROADMAPS.find((t) => t.id === (selectedId || focusedTrackParam)) ||
    filtered[0] ||
    CAREER_ROADMAPS[0];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-10 animate-enter">
      {/* Top Navigation Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        {isFocusedMode ? (
          <button
            type="button"
            onClick={() => router.push('/careers')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-bold text-stone-700 hover:border-[#0F294A] hover:text-[#0F294A] transition cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> View All 20 Career Roadmaps
          </button>
        ) : (
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-stone-950 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Homepage
          </Link>
        )}

        <Link
          href={`/resume?track=${activeRoadmap.id}`}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#C2410C] px-4 py-2 text-xs font-bold text-white hover:bg-[#9a3412] transition shadow-xs"
        >
          <FileText className="h-3.5 w-3.5" /> Build ATS Resume for {activeRoadmap.title} →
        </Link>
      </div>

      {/* Show Directory Header & Filter Bar ONLY when browsing all 20 streams */}
      {!isFocusedMode && (
        <>
          <div className="mb-6">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#C2410C]">
              20 High-Demand Engineering Career Paths
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-stone-950 mt-1">
              Career Building Roadmaps &amp; Free Upskilling
            </h1>
            <p className="mt-1.5 text-sm text-stone-600 max-w-2xl">
              Structured 3-stage learning paths, Indian compensation benchmarks, and ATS resume keyword maps across 10 Tech/Digital and 10 Core/Industrial engineering roles.
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-4 mb-6 shadow-xs space-y-3">
            <div className="relative">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter 20 job roadmaps by role, tool, or domain (e.g., AI, VLSI, Robotics, Nuclear, Civil)..."
                className="w-full rounded-xl border border-stone-300 bg-stone-50/70 pl-10 pr-4 py-2.5 text-sm text-stone-900 focus:border-[#0F294A] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: `All 20 Job Streams (${CAREER_ROADMAPS.length})` },
                { id: 'tech_digital', label: 'Tech, Data & Digital Engineering (10)' },
                { id: 'core_industrial', label: 'Core, Energy & Industrial Engineering (10)' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id as 'all' | CareerCategory)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                    category === tab.id
                      ? 'bg-[#0F294A] text-white'
                      : 'border border-stone-200 bg-white text-stone-600 hover:border-[#0F294A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Layout: Focused Single-Stream View OR Master-Detail Split View */}
      <div className={isFocusedMode ? 'mx-auto max-w-4xl' : 'grid gap-6 lg:grid-cols-12'}>
        {!isFocusedMode && (
          <div className="lg:col-span-5 space-y-2.5 max-h-[760px] overflow-y-auto pr-1">
            {filtered.map((track) => {
              const isSelected = activeRoadmap.id === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setSelectedId(track.id)}
                  className={`w-full text-left rounded-2xl border p-4 transition cursor-pointer ${
                    isSelected
                      ? 'border-[#C2410C] bg-orange-50/40 ring-1 ring-orange-500/30'
                      : 'border-stone-200 bg-white hover:border-[#0F294A]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono text-[11px] font-bold text-[#C2410C]">
                      {track.trackCode}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-emerald-700">
                      {track.salaryRangeInr}
                    </span>
                  </div>
                  <h2 className="text-sm sm:text-base font-extrabold text-stone-950">
                    {track.title}
                  </h2>
                  <p className="mt-1 text-xs text-stone-600 line-clamp-2">{track.tagline}</p>
                </button>
              );
            })}
          </div>
        )}

        {/* Active Career Roadmap Detail Card */}
        <div className={isFocusedMode ? 'w-full' : 'lg:col-span-7'}>
          {activeRoadmap && (
            <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xs">
              <div className="relative h-48 sm:h-60 w-full bg-[#08172E]">
                <img
                  src={activeRoadmap.banner}
                  alt={activeRoadmap.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08172E]/88 via-[#08172E]/20 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-orange-300">
                    {activeRoadmap.trackCode}
                  </span>
                  <span className="rounded-full bg-emerald-950/85 border border-emerald-400/30 px-3 py-1 font-mono text-xs font-bold text-emerald-200">
                    {activeRoadmap.salaryRangeInr} · {activeRoadmap.demandGrowth}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2 font-mono text-xs">
                    <span className="rounded-md bg-[#0F294A] px-2.5 py-0.5 text-white font-bold">
                      {activeRoadmap.trackCode}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-emerald-800 font-bold">
                      <TrendingUp className="h-3 w-3" /> {activeRoadmap.salaryRangeInr} ·{' '}
                      {activeRoadmap.demandGrowth}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-950">
                    {activeRoadmap.title}
                  </h2>
                  <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                    {activeRoadmap.tagline}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {activeRoadmap.roles.map((r) => (
                      <span
                        key={r}
                        className="rounded-lg border border-stone-200 bg-[#FAF8F5] px-2.5 py-1 text-xs font-bold text-stone-800"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 3-Stage Learning Path */}
                <div className="space-y-3">
                  <h3 className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#0F294A]">
                    <Layers className="h-3.5 w-3.5" /> 10-Week Career Building Roadmap
                  </h3>

                  {activeRoadmap.stages.map((st, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-4 sm:p-5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm sm:text-base font-extrabold text-stone-950">
                          {st.stage}
                        </span>
                        <span className="rounded-full bg-white border border-stone-200 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#C2410C]">
                          {st.duration}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                        {st.focus}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {st.skills.map((sk) => (
                          <span
                            key={sk}
                            className="rounded-md bg-white border border-stone-200 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0F294A]"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs font-semibold text-emerald-800 flex items-center gap-1.5 pt-1">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                        Deliverable: {st.deliverable}
                      </p>
                    </div>
                  ))}
                </div>

                {/* ATS Keywords & Free Courses */}
                <div className="grid gap-4 sm:grid-cols-2 pt-2 border-t border-stone-100">
                  <div>
                    <h4 className="font-mono text-[11px] font-bold uppercase text-stone-500 mb-2">
                      High-Impact ATS Resume Keywords
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {activeRoadmap.atsKeywords.map((kw) => (
                        <span
                          key={kw}
                          className="rounded-md bg-blue-50 border border-blue-200 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0F294A]"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] font-bold uppercase text-stone-500 mb-2">
                      Recommended Free Learning Resource
                    </h4>
                    {activeRoadmap.freeCourses.map((c, idx) => (
                      <a
                        key={idx}
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block rounded-xl border border-stone-200 bg-[#FAF8F5] p-3 hover:border-[#0F294A] transition"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs font-bold text-stone-900">{c.title}</span>
                          <ExternalLink className="h-3.5 w-3.5 text-[#0F294A] shrink-0 mt-0.5" />
                        </div>
                        <span className="mt-1 block font-mono text-[10px] text-emerald-700 font-bold">
                          {c.provider} · Free
                        </span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href={`/resume?track=${activeRoadmap.id}`}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0F294A] py-3.5 text-sm font-bold text-white hover:bg-[#193d6b] transition shadow-sm"
                  >
                    <FileText className="h-4 w-4 text-orange-300" />
                    Auto-Load {activeRoadmap.title} Keywords into AI ATS Resume Builder →
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CareersPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-16 text-center text-xs text-stone-500">Loading career roadmap...</div>}>
      <CareersInner />
    </Suspense>
  );
}

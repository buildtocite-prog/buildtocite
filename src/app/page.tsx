'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { STREAM_META, StreamCode, ALL_PROJECTS } from '@/data/projects';
import { Search, ArrowRight, Sparkles, BookOpen, Compass, Cpu, FileCheck2, Layers } from 'lucide-react';

export default function HomePage() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/projects?q=${encodeURIComponent(trimmed)}` : '/projects');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-20">
      {/* Hero Section */}
      <section className="animate-enter grid gap-12 lg:grid-cols-12 items-center pb-16 border-b border-stone-200/90">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-200/90 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#C2410C] shadow-xs mb-6">
            <Sparkles className="h-3.5 w-3.5" />
            <span>125 Verified Blueprints · 25 Projects per Stream</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-stone-950 leading-[1.08]">
            Build real hardware &amp; software.{' '}
            <span className="bg-gradient-to-r from-[#0F294A] via-[#1E4E8C] to-[#C2410C] bg-clip-text text-transparent">
              Publish work worth citing.
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-stone-600 leading-relaxed max-w-xl">
            Skip vague project titles. Explore 125 complete B.E. &amp; B.Tech engineering blueprints
            with realistic INR Bills of Materials, 4-phase roadmaps, panel viva answers, and IEEE LaTeX starters.
          </p>

          <form onSubmit={handleSearch} className="mt-8 flex flex-col sm:flex-row gap-2.5 max-w-xl">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-3.5 h-4 w-4 text-stone-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 'STM32', 'RAG', 'Geopolymer', 'eBPF', 'E-Textile'..."
                className="w-full rounded-2xl border border-stone-300 bg-white pl-11 pr-4 py-3 text-sm text-stone-900 placeholder-stone-400 shadow-xs focus:border-[#0F294A] focus:ring-2 focus:ring-[#0F294A]/15 focus:outline-none transition"
              />
            </div>
            <button
              type="submit"
              className="rounded-2xl bg-[#0F294A] px-6 py-3 text-sm font-bold text-white hover:bg-[#193d6b] shadow-sm transition cursor-pointer"
            >
              Search 125 Projects
            </button>
          </form>

          <div className="mt-6 flex flex-wrap items-center gap-5 text-xs font-semibold">
            <Link
              href="/recommendations"
              className="inline-flex items-center gap-2 rounded-xl bg-orange-500/10 px-3.5 py-2 text-[#C2410C] hover:bg-orange-500/15 transition"
            >
              <Compass className="h-4 w-4" /> Match Projects to Your Interests →
            </Link>
            <span className="text-stone-400 font-mono">₹0 Software &amp; Lab Hardware Tracks</span>
          </div>
        </div>

        {/* Elevated Blueprint Preview Card */}
        <div className="lg:col-span-5 rounded-3xl border border-stone-200/90 bg-white p-7 shadow-lg shadow-stone-900/5">
          <div className="flex items-center justify-between border-b border-stone-100 pb-4 mb-5">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C2410C]">
                Blueprint Anatomy
              </span>
              <p className="text-sm font-bold text-stone-900 mt-0.5">What is inside every project</p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F294A]/10 text-[#0F294A]">
              <BookOpen className="h-4 w-4" />
            </div>
          </div>

          <div className="space-y-5">
            <div className="flex gap-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#0F294A]">
                <Cpu className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-bold text-stone-900">Transparent INR BOM &amp; Stack</p>
                <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                  Filter ₹0 pure-software builds or realistic lab hardware budgets in Indian Rupees.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-800">
                <Layers className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-bold text-stone-900">4-Phase Engineering Execution</p>
                <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                  Baseline modeling, prototype integration, ablation metrics, and experimental validation.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#C2410C]">
                <FileCheck2 className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-bold text-stone-900">IEEE Paper Novelty &amp; Viva Prep</p>
                <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                  Reviewer novelty framing, target conferences, and downloadable Overleaf .TEX starter.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Engineering Streams Grid */}
      <section className="mt-14 animate-enter" style={{ animationDelay: '90ms' }}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-7">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#C2410C]">
              5 Core Disciplines
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-950 mt-1">
              Browse by Engineering Stream
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F294A] hover:underline"
          >
            View All {ALL_PROJECTS.length} Projects <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {(Object.entries(STREAM_META) as [StreamCode, (typeof STREAM_META)[StreamCode]][]).map(
            ([code, meta]) => {
              const count = ALL_PROJECTS.filter((p) => p.stream === code).length;
              return (
                <Link
                  key={code}
                  href={`/projects?stream=${code}`}
                  className="card-tactile group rounded-2xl border border-stone-200/90 bg-white p-6 hover:border-[#0F294A]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#C2410C]">
                      STREAM {meta.code}
                    </span>
                    <span className="rounded-full bg-stone-100 px-3 py-1 font-mono text-[11px] font-semibold text-stone-700">
                      {count} Projects
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-stone-950 group-hover:text-[#0F294A] transition">
                    {meta.label}
                  </h3>
                  <p className="mt-2 text-xs text-stone-500 leading-relaxed">{meta.desc}</p>
                  <div className="mt-5 pt-4 border-t border-stone-100 inline-flex items-center gap-1.5 text-xs font-bold text-[#0F294A]">
                    Explore stream <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            }
          )}

          {/* Recommendation Engine Card */}
          <Link
            href="/recommendations"
            className="card-tactile group rounded-2xl border border-orange-200 bg-gradient-to-br from-[#0F294A] to-[#1A3F6E] p-6 text-white shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-orange-300">
                SMART MATCHER
              </span>
              <Compass className="h-4 w-4 text-orange-300" />
            </div>
            <h3 className="mt-4 text-lg font-extrabold text-white">
              Not sure what to build?
            </h3>
            <p className="mt-2 text-xs text-slate-200 leading-relaxed">
              Pick your engineering branch, budget ceiling, and favorite tools to get ranked project
              matches tailored to your interests.
            </p>
            <div className="mt-5 pt-4 border-t border-white/15 inline-flex items-center gap-1.5 text-xs font-bold text-orange-300">
              Open Recommendation Engine <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}

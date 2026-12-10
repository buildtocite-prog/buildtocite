'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { STREAM_META, StreamCode, ALL_PROJECTS } from '@/data/projects';
import { Search, ArrowRight, Sparkles, BookOpen, Compass } from 'lucide-react';

export default function HomePage() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/projects?q=${encodeURIComponent(trimmed)}` : '/projects');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
      <section className="animate-enter grid gap-10 lg:grid-cols-12 items-center pb-14 border-b border-stone-200">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-medium text-[#C2410C] mb-5">
            <Sparkles className="h-3.5 w-3.5" />
            <span>125 Verified Blueprints · 25 Projects per Engineering Stream</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-stone-900 leading-[1.12]">
            Build real hardware &amp; software. Publish work worth citing.
          </h1>

          <p className="mt-4 text-base text-stone-600 leading-relaxed max-w-xl">
            Skip vague project titles. Browse 125 complete B.E. &amp; B.Tech blueprints with realistic
            INR Bills of Materials, phased build roadmaps, panel viva answers, and IEEE LaTeX starters.
          </p>

          <form onSubmit={handleSearch} className="mt-7 flex flex-col sm:flex-row gap-2.5 max-w-xl">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Try 'STM32', 'RAG', 'Geopolymer', 'eBPF', or 'E-Textile'..."
                className="w-full rounded-xl border border-stone-300 bg-white pl-10 pr-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:border-[#1E3A5F] focus:outline-none transition"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-[#1E3A5F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#162c49] transition cursor-pointer"
            >
              Search 125 Projects
            </button>
          </form>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium">
            <Link
              href="/recommendations"
              className="inline-flex items-center gap-1.5 text-[#C2410C] font-semibold hover:underline"
            >
              <Compass className="h-4 w-4" /> Get Personalized Project Recommendations →
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-stone-200 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3 mb-4">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-stone-400">
              Inside Every Blueprint
            </span>
            <BookOpen className="h-4 w-4 text-[#1E3A5F]" />
          </div>
          <div className="space-y-4">
            <div className="flex gap-3.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-stone-100 font-mono text-xs font-bold text-[#1E3A5F]">
                1
              </span>
              <div>
                <p className="text-sm font-bold text-stone-900">Transparent INR BOM &amp; Stack</p>
                <p className="text-xs text-stone-500 mt-0.5">
                  Filter ₹0 pure-software builds or realistic lab hardware budgets.
                </p>
              </div>
            </div>
            <div className="flex gap-3.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-stone-100 font-mono text-xs font-bold text-[#1E3A5F]">
                2
              </span>
              <div>
                <p className="text-sm font-bold text-stone-900">4-Phase Engineering Execution</p>
                <p className="text-xs text-stone-500 mt-0.5">
                  Baseline modeling, prototype integration, ablation metrics, and validation.
                </p>
              </div>
            </div>
            <div className="flex gap-3.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-stone-100 font-mono text-xs font-bold text-[#C2410C]">
                3
              </span>
              <div>
                <p className="text-sm font-bold text-stone-900">IEEE Paper Novelty &amp; Viva Prep</p>
                <p className="text-xs text-stone-500 mt-0.5">
                  Reviewer novelty framing, target conferences, and downloadable .TEX starter.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-12 animate-enter" style={{ animationDelay: '80ms' }}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900">
              Browse by Engineering Stream
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 mt-1">
              25 curated mini-projects, capstones, and research-grade builds in each stream
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A5F] hover:underline"
          >
            View All {ALL_PROJECTS.length} Projects <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(Object.entries(STREAM_META) as [StreamCode, (typeof STREAM_META)[StreamCode]][]).map(
            ([code, meta]) => {
              const count = ALL_PROJECTS.filter((p) => p.stream === code).length;
              return (
                <Link
                  key={code}
                  href={`/projects?stream=${code}`}
                  className="card-tactile group rounded-2xl border border-stone-200 bg-white p-6 hover:border-[#1E3A5F]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#C2410C]">
                      STREAM {meta.code}
                    </span>
                    <span className="rounded-full bg-stone-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-stone-700">
                      {count} Projects
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-stone-900 group-hover:text-[#1E3A5F] transition">
                    {meta.label}
                  </h3>
                  <p className="mt-1.5 text-xs text-stone-500 leading-relaxed">{meta.desc}</p>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A5F]">
                    Explore stream <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            }
          )}

          <Link
            href="/recommendations"
            className="card-tactile group rounded-2xl border border-orange-200 bg-gradient-to-br from-orange-50/90 to-amber-50/60 p-6 hover:border-[#C2410C]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-[#C2410C]">
                PERSONALIZED MATCH
              </span>
              <Compass className="h-4 w-4 text-[#C2410C]" />
            </div>
            <h3 className="mt-3 text-lg font-bold text-stone-900">
              Not sure what to build?
            </h3>
            <p className="mt-1.5 text-xs text-stone-600 leading-relaxed">
              Select your branch, budget ceiling, and favorite technologies to get ranked project
              matches tailored to your interests.
            </p>
            <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#C2410C]">
              Open Recommendation Engine <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}

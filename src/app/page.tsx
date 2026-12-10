'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { STREAM_META, StreamCode, ALL_PROJECTS } from '@/data/projects';
import { Search, ArrowRight, Sparkles, Compass, Cpu, FileCheck2, Layers } from 'lucide-react';

const STREAM_BANNERS: Record<StreamCode, string> = {
  CS_IT: '/images/stream-cs.jpg',
  ECE_EEE: '/images/stream-ece.jpg',
  MECH_AERO: '/images/stream-mech.jpg',
  CIVIL_ENV: '/images/stream-civil.jpg',
  CHEM_BIO_TEXTILE: '/images/stream-chem.jpg',
};

export default function HomePage() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/projects?q=${encodeURIComponent(trimmed)}` : '/projects');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12">
      {/* Main Hero Banner Section */}
      <section className="animate-enter relative overflow-hidden rounded-3xl border border-slate-800/80 bg-[#08172E] shadow-xl mb-14">
        <img
          src="/images/hero-banner.jpg"
          alt="BuildToCite Engineering Workbench Banner"
          className="absolute inset-0 h-full w-full object-cover object-right opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071428]/95 via-[#071428]/80 to-[#071428]/15" />

        <div className="relative z-10 px-6 py-12 sm:px-12 sm:py-16 lg:w-7/12">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/15 px-3.5 py-1.5 text-xs font-semibold text-orange-300 backdrop-blur-xs mb-5">
            <Sparkles className="h-3.5 w-3.5" />
            <span>125 Verified Blueprints · 25 Projects per Stream</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
            Build Real Hardware &amp;{' '}
            <span className="text-[#FF7A1A]">Publish with Confidence.</span>
          </h1>

          <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
            Explore 125+ engineering blueprints across 5 streams with realistic INR Bills of
            Materials, AI-verified 4-phase build trackers, and ready-to-cite IEEE LaTeX starters.
          </p>

          <form onSubmit={handleSearch} className="mt-7 flex flex-col sm:flex-row gap-2.5 max-w-xl">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-3.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 'ESP32-S3', 'STM32', 'RAG', 'Geopolymer'..."
                className="w-full rounded-2xl border border-white/15 bg-white/95 pl-11 pr-4 py-3 text-sm text-stone-900 placeholder-stone-400 shadow-sm focus:border-orange-400 focus:outline-none transition"
              />
            </div>
            <button
              type="submit"
              className="rounded-2xl bg-[#EA580C] px-6 py-3 text-sm font-bold text-white hover:bg-[#C2410C] shadow-md transition cursor-pointer"
            >
              Explore Projects
            </button>
          </form>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-semibold">
            <Link
              href="/recommendations"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-white hover:bg-white/20 backdrop-blur-xs transition"
            >
              <Compass className="h-4 w-4 text-orange-300" /> Match Projects to Your Interests →
            </Link>
            <span className="text-slate-300 font-mono">₹0 Software &amp; Lab Hardware Tracks</span>
          </div>
        </div>
      </section>

      {/* Blueprint Anatomy Strip */}
      <section className="animate-enter grid gap-4 sm:grid-cols-3 mb-14">
        <div className="rounded-2xl border border-stone-200/90 bg-white p-5 flex gap-3.5 shadow-xs">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#0F294A]">
            <Cpu className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-stone-950">Transparent INR BOM &amp; Stack</p>
            <p className="text-xs text-stone-500 mt-1 leading-relaxed">
              Filter ₹0 pure-software builds or realistic lab hardware budgets in Indian Rupees.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-stone-200/90 bg-white p-5 flex gap-3.5 shadow-xs">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-800">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-stone-950">AI-Verified 4-Phase Tracker</p>
            <p className="text-xs text-stone-500 mt-1 leading-relaxed">
              Run tailored prompts per phase and unlock milestones with your acquired results.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-stone-200/90 bg-white p-5 flex gap-3.5 shadow-xs">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#C2410C]">
            <FileCheck2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-stone-950">IEEE Paper Novelty &amp; Viva Prep</p>
            <p className="text-xs text-stone-500 mt-1 leading-relaxed">
              Reviewer novelty framing, target conferences, and downloadable Overleaf .TEX starter.
            </p>
          </div>
        </div>
      </section>

      {/* 5 Engineering Streams Grid with Custom Banners */}
      <section className="animate-enter" style={{ animationDelay: '90ms' }}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-7">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#C2410C]">
              5 Core Disciplines + Community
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

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(Object.entries(STREAM_META) as [StreamCode, (typeof STREAM_META)[StreamCode]][]).map(
            ([code, meta]) => {
              const count = ALL_PROJECTS.filter((p) => p.stream === code).length;
              return (
                <Link
                  key={code}
                  href={`/projects?stream=${code}`}
                  className="card-tactile group overflow-hidden rounded-2xl border border-stone-200/90 bg-white flex flex-col justify-between hover:border-[#0F294A]"
                >
                  <div>
                    <div className="relative h-40 w-full overflow-hidden bg-[#08172E]">
                      <img
                        src={STREAM_BANNERS[code]}
                        alt={meta.label}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#08172E]/85 via-[#08172E]/20 to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                        <span className="font-mono text-[11px] font-bold text-orange-300">
                          STREAM {meta.code}
                        </span>
                        <span className="rounded-full bg-white/15 backdrop-blur-xs px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                          {count} Projects
                        </span>
                      </div>
                    </div>

                    <div className="p-5">
                      <h3 className="text-lg font-extrabold text-stone-950 group-hover:text-[#0F294A] transition">
                        {meta.label}
                      </h3>
                      <p className="mt-1.5 text-xs text-stone-500 leading-relaxed">{meta.desc}</p>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <div className="pt-3.5 border-t border-stone-100 inline-flex items-center gap-1.5 text-xs font-bold text-[#0F294A]">
                      Explore stream{' '}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              );
            }
          )}

          {/* Recommendation Engine Card */}
          <Link
            href="/recommendations"
            className="card-tactile group rounded-2xl border border-orange-200 bg-gradient-to-br from-[#0F294A] to-[#1A3F6E] p-6 text-white shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-orange-300">
                  SMART MATCHER
                </span>
                <Compass className="h-5 w-5 text-orange-300" />
              </div>
              <h3 className="mt-5 text-xl font-extrabold text-white">
                Not sure what to build?
              </h3>
              <p className="mt-2.5 text-xs text-slate-200 leading-relaxed">
                Pick your engineering branch, budget ceiling, and favorite tools to get ranked project
                matches tailored to your interests.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/15 inline-flex items-center gap-1.5 text-xs font-bold text-orange-300">
              Open Recommendation Engine{' '}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}



'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ALL_PROJECTS, STREAM_META, StreamCode } from '@/data/projects';
import { Search, ArrowUpRight, SlidersHorizontal } from 'lucide-react';

const DIFFICULTY_LABELS: Record<string, string> = {
  ALL: 'All Levels',
  mini_project: 'Mini Project',
  capstone: 'Final-Year Capstone',
  research_grade: 'Research Grade',
};

function ExplorerInner() {
  const searchParams = useSearchParams();
  const [selectedStream, setSelectedStream] = useState<string>(
    searchParams.get('stream') || 'ALL'
  );
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('ALL');
  const [maxBudget, setMaxBudget] = useState<number>(15000);
  const [searchQuery, setSearchQuery] = useState<string>(searchParams.get('q') || '');

  useEffect(() => {
    const s = searchParams.get('stream');
    const q = searchParams.get('q');
    if (s) setSelectedStream(s);
    if (q !== null) setSearchQuery(q);
  }, [searchParams]);

  const filtered = ALL_PROJECTS.filter((p) => {
    const matchesStream = selectedStream === 'ALL' || p.stream === selectedStream;
    const matchesDiff = selectedDifficulty === 'ALL' || p.difficulty === selectedDifficulty;
    const matchesBudget = p.costInr <= maxBudget;

    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q)) ||
      p.branches.some((b) => b.toLowerCase().includes(q));

    return matchesStream && matchesDiff && matchesBudget && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 animate-enter">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[#C2410C] font-semibold">
            Complete Engineering Index
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
            Project Explorer ({filtered.length} of {ALL_PROJECTS.length})
          </h1>
        </div>
        <Link
          href="/recommendations"
          className="inline-flex items-center gap-1.5 rounded-xl border border-orange-200 bg-orange-50 px-3.5 py-2 text-xs font-semibold text-[#C2410C] hover:bg-orange-100 transition"
        >
          Match by Your Interests →
        </Link>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-5 mb-7 shadow-xs space-y-4">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search keyword, branch (ECE, CSE, Mech), or tool..."
              className="w-full rounded-xl border border-stone-300 bg-stone-50 pl-10 pr-3 py-2 text-sm text-stone-900 placeholder-stone-400 focus:border-[#1E3A5F] focus:bg-white focus:outline-none transition"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3 py-2 text-sm text-stone-800 focus:border-[#1E3A5F] focus:bg-white focus:outline-none transition"
            >
              {Object.entries(DIFFICULTY_LABELS).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3 flex items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5">
            <SlidersHorizontal className="h-3.5 w-3.5 text-stone-500 shrink-0" />
            <div className="flex-1">
              <div className="flex justify-between font-mono text-[10px] text-stone-600">
                <span>Max BOM</span>
                <span>{maxBudget === 0 ? '₹0 Only' : `₹${maxBudget.toLocaleString('en-IN')}`}</span>
              </div>
              <input
                type="range"
                min={0}
                max={15000}
                step={500}
                value={maxBudget}
                onChange={(e) => setMaxBudget(Number(e.target.value))}
                className="w-full accent-[#1E3A5F] cursor-pointer"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          <button
            onClick={() => setSelectedStream('ALL')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              selectedStream === 'ALL'
                ? 'bg-[#1E3A5F] text-white'
                : 'border border-stone-200 bg-stone-50 text-stone-600 hover:border-stone-300 hover:text-stone-900'
            }`}
          >
            All Streams (125)
          </button>

          {(Object.entries(STREAM_META) as [StreamCode, (typeof STREAM_META)[StreamCode]][]).map(
            ([code, meta]) => (
              <button
                key={code}
                onClick={() => setSelectedStream(code)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  selectedStream === code
                    ? 'bg-[#1E3A5F] text-white'
                    : 'border border-stone-200 bg-stone-50 text-stone-600 hover:border-stone-300 hover:text-stone-900'
                }`}
              >
                {meta.short} (25)
              </button>
            )
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-12 text-center">
          <p className="text-sm font-semibold text-stone-800">
            No projects matched your active filters.
          </p>
          <button
            onClick={() => {
              setSelectedStream('ALL');
              setSelectedDifficulty('ALL');
              setMaxBudget(15000);
              setSearchQuery('');
            }}
            className="mt-3 rounded-lg border border-stone-300 px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="card-tactile group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 hover:border-[#1E3A5F]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[11px] font-semibold uppercase text-[#1E3A5F]">
                    {STREAM_META[project.stream].short}
                  </span>
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${
                      project.difficulty === 'research_grade'
                        ? 'bg-orange-50 text-[#C2410C] border border-orange-200'
                        : project.difficulty === 'capstone'
                        ? 'bg-blue-50 text-[#1E3A5F] border border-blue-200'
                        : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    }`}
                  >
                    {DIFFICULTY_LABELS[project.difficulty]}
                  </span>
                </div>

                <h2 className="text-base font-bold text-stone-900 group-hover:text-[#1E3A5F] transition line-clamp-2">
                  {project.title}
                </h2>
                <p className="mt-2 text-xs text-stone-600 leading-relaxed line-clamp-3">
                  {project.subtitle}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-stone-200 bg-stone-50 px-2 py-0.5 font-mono text-[10px] text-stone-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-stone-100 flex items-center justify-between font-mono text-xs text-stone-500">
                <span>
                  {project.costInr > 0
                    ? `~₹${project.costInr.toLocaleString('en-IN')}`
                    : '₹0 (Software)'}{' '}
                  · {project.weeks}w
                </span>
                <span className="inline-flex items-center gap-0.5 font-sans font-semibold text-[#1E3A5F]">
                  Blueprint <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-12 text-sm text-stone-500">Loading directory...</div>}>
      <ExplorerInner />
    </Suspense>
  );
}

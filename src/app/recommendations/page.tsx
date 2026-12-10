'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ALL_PROJECTS, STREAM_META, StreamCode, ProjectBlueprint } from '@/data/projects';
import { Sparkles, ArrowUpRight, Check, RotateCcw } from 'lucide-react';

const INTEREST_TOPICS = [
  'Embedded C',
  'STM32',
  'ESP32',
  '5G NR',
  'VLSI',
  'Power Electronics',
  'RAG',
  'LLM',
  'Computer Vision',
  'Security',
  'Distributed Systems',
  'Robotics',
  'EV',
  'CFD',
  '3D Printing',
  'Control Systems',
  'SHM',
  'Green Concrete',
  'GIS',
  'Water Treatment',
  'Biopolymers',
  'E-Textiles',
  'Microfluidics',
  'Carbon Capture',
  'Wearables',
];

interface ScoredProject {
  project: ProjectBlueprint;
  score: number;
  reasons: string[];
}

export default function RecommendationsPage() {
  const [stream, setStream] = useState<StreamCode | 'ALL'>('ALL');
  const [goal, setGoal] = useState<'ALL' | 'mini_project' | 'capstone' | 'research_grade'>('ALL');
  const [budget, setBudget] = useState<number>(15000);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    'Embedded C',
    'STM32',
    'RAG',
  ]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('b2c_prefs');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.stream) setStream(parsed.stream);
        if (parsed.goal) setGoal(parsed.goal);
        if (typeof parsed.budget === 'number') setBudget(parsed.budget);
        if (Array.isArray(parsed.selectedInterests)) setSelectedInterests(parsed.selectedInterests);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        'b2c_prefs',
        JSON.stringify({ stream, goal, budget, selectedInterests })
      );
    } catch {
      // ignore
    }
  }, [stream, goal, budget, selectedInterests]);

  const toggleInterest = (topic: string) => {
    setSelectedInterests((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const ranked: ScoredProject[] = ALL_PROJECTS.filter((p) => p.costInr <= budget)
    .map((project) => {
      let score = 0;
      const reasons: string[] = [];

      if (stream !== 'ALL' && project.stream === stream) {
        score += 35;
        reasons.push(`Matches ${STREAM_META[project.stream].short}`);
      }

      if (goal !== 'ALL' && project.difficulty === goal) {
        score += 25;
        reasons.push(
          goal === 'research_grade'
            ? 'IEEE Publication Track'
            : goal === 'capstone'
            ? 'Capstone Scope'
            : 'Mini-Project Scope'
        );
      }

      const matchedTags = project.tags.filter((tag) =>
        selectedInterests.some(
          (interest) =>
            tag.toLowerCase().includes(interest.toLowerCase()) ||
            interest.toLowerCase().includes(tag.toLowerCase())
        )
      );

      if (matchedTags.length > 0) {
        score += matchedTags.length * 25;
        reasons.push(`Matches ${matchedTags.join(', ')}`);
      }

      if (project.costInr === 0 && budget === 0) {
        score += 15;
        reasons.push('Zero-cost software build');
      }

      return { project, score, reasons };
    })
    .filter((item) => item.score > 0 || (stream === 'ALL' && goal === 'ALL' && selectedInterests.length === 0))
    .sort((a, b) => b.score - a.score)
    .slice(0, 12);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 animate-enter">
      <div className="mb-8">
        <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#C2410C]">
          <Sparkles className="h-3.5 w-3.5" /> Personalized Project Matcher
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
          Recommended Blueprints for Your Interests
        </h1>
        <p className="text-sm text-stone-600 mt-1 max-w-2xl">
          Tune your department, academic goal, hardware budget, and technical interests below. Your
          preferences save automatically in your browser.
        </p>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-6 mb-8 shadow-xs space-y-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1.5">
              1. Primary Engineering Stream
            </label>
            <select
              value={stream}
              onChange={(e) => setStream(e.target.value as StreamCode | 'ALL')}
              className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3 py-2.5 text-sm text-stone-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
            >
              <option value="ALL">All Streams (Cross-Disciplinary)</option>
              {(Object.entries(STREAM_META) as [StreamCode, (typeof STREAM_META)[StreamCode]][]).map(
                ([code, meta]) => (
                  <option key={code} value={code}>
                    {meta.label}
                  </option>
                )
              )}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1.5">
              2. Target Complexity &amp; Goal
            </label>
            <select
              value={goal}
              onChange={(e) =>
                setGoal(e.target.value as 'ALL' | 'mini_project' | 'capstone' | 'research_grade')
              }
              className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3 py-2.5 text-sm text-stone-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
            >
              <option value="ALL">Any Complexity Level</option>
              <option value="mini_project">Mini Project (4–6 Weeks)</option>
              <option value="capstone">Final-Year Capstone (7–10 Weeks)</option>
              <option value="research_grade">IEEE / Scopus Research Paper</option>
            </select>
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold text-stone-700 mb-1.5">
              <span>3. Hardware Budget Ceiling</span>
              <span className="font-mono text-[#1E3A5F]">
                {budget === 0 ? '₹0 (Software Only)' : `Up to ₹${budget.toLocaleString('en-IN')}`}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={15000}
              step={500}
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full accent-[#1E3A5F] mt-2 cursor-pointer"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-bold text-stone-700">
              4. Select Your Technical Interests ({selectedInterests.length} selected)
            </label>
            <button
              type="button"
              onClick={() => setSelectedInterests([])}
              className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-stone-900 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" /> Clear tags
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {INTEREST_TOPICS.map((topic) => {
              const active = selectedInterests.includes(topic);
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => toggleInterest(topic)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                    active
                      ? 'bg-[#1E3A5F] text-white shadow-xs'
                      : 'border border-stone-200 bg-stone-50 text-stone-700 hover:border-stone-400'
                  }`}
                >
                  {active && <Check className="h-3 w-3" />}
                  {topic}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-stone-900">
          Top {ranked.length} Tailored Matches
        </h2>
        <span className="font-mono text-xs text-stone-500">Sorted by relevance score</span>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {ranked.map(({ project, reasons }, idx) => (
          <Link
            key={project.id}
            href={`/projects/${project.slug}`}
            className="card-tactile group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 hover:border-[#C2410C]"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="rounded-md bg-orange-50 border border-orange-200 px-2 py-0.5 font-mono text-[10px] font-bold text-[#C2410C]">
                  #{idx + 1} MATCH
                </span>
                <span className="font-mono text-[11px] font-semibold text-stone-500">
                  {STREAM_META[project.stream].short}
                </span>
              </div>

              <h3 className="text-base font-bold text-stone-900 group-hover:text-[#1E3A5F] transition line-clamp-2">
                {project.title}
              </h3>
              <p className="mt-2 text-xs text-stone-600 leading-relaxed line-clamp-2">
                {project.subtitle}
              </p>

              {reasons.length > 0 && (
                <div className="mt-3 rounded-lg bg-stone-50 border border-stone-100 px-2.5 py-2 text-[11px] text-stone-700">
                  <span className="font-semibold text-[#1E3A5F]">Why this fits: </span>
                  {reasons.slice(0, 2).join(' · ')}
                </div>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between font-mono text-xs text-stone-500">
              <span>
                {project.costInr > 0 ? `~₹${project.costInr.toLocaleString('en-IN')}` : '₹0'} ·{' '}
                {project.weeks}w
              </span>
              <span className="inline-flex items-center gap-0.5 font-sans font-semibold text-[#C2410C]">
                Open Blueprint <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

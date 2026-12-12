'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CAREER_ROADMAPS } from '@/data/careers';
import { ALL_PROJECTS } from '@/data/projects';
import {
  Briefcase,
  ExternalLink,
  ArrowRight,
  GraduationCap,
  CheckCircle2,
  FileText,
  Sparkles,
  Layers,
} from 'lucide-react';

export default function CareersPage() {
  const [selectedId, setSelectedId] = useState<string>(CAREER_ROADMAPS[0].id);
  const activeTrack =
    CAREER_ROADMAPS.find((c) => c.id === selectedId) || CAREER_ROADMAPS[0];

  // Match 3 relevant BuildToCite blueprints for the selected career track
  const matchedProjects = ALL_PROJECTS.filter((p) => {
    const text = `${p.title} ${p.subtitle} ${p.tags.join(' ')}`.toLowerCase();
    const keywordHit = activeTrack.sampleKeywords.some((kw) =>
      text.includes(kw.toLowerCase())
    );
    return p.stream === activeTrack.matchedStream || keywordHit;
  }).slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 animate-enter">
      {/* Header Banner */}
      <div className="rounded-3xl border border-slate-800/80 bg-gradient-to-br from-[#08172E] via-[#0F294A] to-[#163B6B] p-7 sm:p-10 text-white shadow-lg mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/30 bg-orange-500/15 px-3 py-1 font-mono text-[11px] font-bold text-orange-300">
              <Briefcase className="h-3.5 w-3.5" /> 2026 CAREER ROADMAPS &amp; FREE UPSKILLING
            </span>
            <h1 className="mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              Turn Engineering Blueprints into{' '}
              <span className="text-[#FF7A1A]">High-Demand Roles.</span>
            </h1>
            <p className="mt-3 text-xs sm:text-sm text-slate-200 leading-relaxed">
              Explore structured step-by-step roadmaps for the top 5 fastest-growing career fields in India and global markets—complete with free verified certifications, linked BuildToCite proof-of-work projects, and our inbuilt AI ATS Resume Builder.
            </p>
          </div>

          <Link
            href={`/resume?track=${activeTrack.id}`}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#EA580C] px-5 py-3.5 text-xs sm:text-sm font-bold text-white hover:bg-[#C2410C] shadow-md transition shrink-0"
          >
            <FileText className="h-4 w-4" />
            Build ATS Resume for This Track →
          </Link>
        </div>
      </div>

      {/* 5 Career Track Selector Tabs */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5 mb-8">
        {CAREER_ROADMAPS.map((track) => {
          const isSelected = track.id === activeTrack.id;
          return (
            <button
              key={track.id}
              type="button"
              onClick={() => setSelectedId(track.id)}
              className={`text-left rounded-2xl border p-4 transition cursor-pointer ${
                isSelected
                  ? 'border-[#0F294A] bg-[#0F294A] text-white shadow-md'
                  : 'border-stone-200 bg-white text-stone-800 hover:border-[#0F294A]'
              }`}
            >
              <span
                className={`block font-mono text-[10px] font-bold uppercase ${
                  isSelected ? 'text-orange-300' : 'text-[#C2410C]'
                }`}
              >
                {track.trackCode}
              </span>
              <span className="mt-1 block text-xs sm:text-sm font-extrabold leading-snug">
                {track.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Career Roadmap Details */}
      <div className="space-y-6">
        <div className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-bold text-[#C2410C]">
                {activeTrack.trackCode} · IN-DEMAND DOMAIN
              </span>
              <h2 className="text-2xl font-extrabold text-stone-950 mt-1">
                {activeTrack.title}
              </h2>
              <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                {activeTrack.whyGrowing}
              </p>

              <div className="mt-4">
                <span className="block font-mono text-[11px] font-bold uppercase text-stone-500 mb-2">
                  Target Job Roles
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeTrack.roles.map((role) => (
                    <span
                      key={role}
                      className="rounded-lg bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-bold text-[#0F294A]"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-5 lg:w-80 shrink-0">
              <span className="block font-mono text-[11px] font-bold uppercase text-stone-500 mb-2.5">
                Core Hiring Skill Stack
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeTrack.coreSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-stone-200 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-stone-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4-Stage Execution Roadmap */}
        <div className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-2 mb-5">
            <Layers className="h-5 w-5 text-[#C2410C]" />
            <h3 className="text-lg font-extrabold text-stone-950">
              14-Week Step-by-Step Career Roadmap
            </h3>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {activeTrack.stages.map((st) => (
              <div
                key={st.step}
                className="rounded-2xl border border-stone-200/90 bg-[#FAF8F5] p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] font-bold">
                    <span className="text-[#C2410C]">{st.step}</span>
                    <span className="text-stone-500">{st.duration}</span>
                  </div>
                  <h4 className="mt-2 text-sm font-extrabold text-stone-950">{st.title}</h4>
                  <p className="mt-2 text-xs text-stone-600 leading-relaxed">
                    {st.deliverable}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-stone-200/70 flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Portfolio Milestone
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Free Upskilling & Certifications + Proof-of-Work Blueprints */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Free Upskilling Resources */}
          <div className="lg:col-span-6 rounded-3xl border border-stone-200 bg-white p-6 sm:p-7 shadow-xs">
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="h-5 w-5 text-[#0F294A]" />
              <h3 className="text-lg font-extrabold text-stone-950">
                Free Upskilling &amp; Certifications
              </h3>
            </div>
            <div className="space-y-3">
              {activeTrack.freeResources.map((res) => (
                <a
                  key={res.title}
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-2xl border border-stone-200 bg-[#FAF8F5] p-4 hover:border-[#0F294A] transition group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase text-[#C2410C]">
                      {res.provider}
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                      {res.cost}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-stone-950 group-hover:text-[#0F294A]">
                      {res.title}
                    </p>
                    <ExternalLink className="h-3.5 w-3.5 text-stone-400 group-hover:text-[#0F294A] shrink-0" />
                  </div>
                  <p className="mt-1 text-xs text-stone-600">{res.focus}</p>
                </a>
              ))}
            </div>
          </div>

          {/* Linked BuildToCite Proof-of-Work Blueprints */}
          <div className="lg:col-span-6 rounded-3xl border border-stone-200 bg-white p-6 sm:p-7 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="h-5 w-5 text-[#C2410C]" />
                <h3 className="text-lg font-extrabold text-stone-950">
                  Recommended Proof-of-Work Blueprints
                </h3>
              </div>
              <p className="text-xs text-stone-500 mb-4">
                Recruiters prioritize verified builds over passive certificates. Complete one of these BuildToCite blueprints to generate resume metrics:
              </p>

              <div className="space-y-3">
                {matchedProjects.map((proj) => (
                  <Link
                    key={proj.id}
                    href={`/projects/${proj.slug}`}
                    className="block rounded-2xl border border-stone-200 p-4 hover:border-[#0F294A] transition group"
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] text-stone-500 mb-1">
                      <span>{proj.branches.join(' · ')}</span>
                      <span>
                        {proj.costInr > 0 ? `~₹${proj.costInr.toLocaleString('en-IN')}` : '₹0'} · {proj.weeks}w
                      </span>
                    </div>
                    <p className="text-sm font-bold text-stone-950 group-hover:text-[#0F294A] line-clamp-1">
                      {proj.title}
                    </p>
                    <p className="mt-1 text-xs text-stone-600 line-clamp-1">{proj.noveltyAngle}</p>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2">
              <Link
                href={`/projects?stream=${activeTrack.matchedStream}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0F294A] hover:underline"
              >
                Explore All {activeTrack.matchedStreamLabel} <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              <Link
                href={`/resume?track=${activeTrack.id}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F294A] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#193d6b] transition"
              >
                <FileText className="h-3.5 w-3.5 text-orange-300" /> Auto-Fill in AI Resume Builder
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

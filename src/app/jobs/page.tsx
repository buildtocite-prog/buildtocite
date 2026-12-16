'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  STARTUP_JOB_PORTALS,
  FEATURED_MNC_AND_STARTUP_JOBS,
  type StartupJobPortal,
} from '@/data/jobs';
import { Icon3D, Ambient3DOrbitalCanvas } from '@/components/ThreeDUIComponents';
import {
  Briefcase,
  Search,
  ExternalLink,
  MapPin,
  Building2,
  Sparkles,
  FileText,
  Filter,
  Globe,
  Rocket,
  CheckCircle2,
} from 'lucide-react';

const PORTAL_CATEGORIES: ('All' | StartupJobPortal['category'])[] = [
  'All',
  'Startup',
  'Tech & Product',
  'VC Job Board',
  'Fresher & Campus',
  'Remote & Global',
  'General India',
];

const JOB_DOMAINS = [
  'All Domains',
  'Embedded & IoT',
  '5G & Wireless / ECE',
  'Hardware & MCU Firmware',
  'Automotive Embedded',
  'EV & Embedded Systems',
  'AI / Full-Stack / Cloud',
  'Robotics & Edge AI',
  'Core EEE / Mech / ECE',
  'Full-Stack / SaaS',
  'Backend & Cloud',
];

export default function JobsPortalPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPortalCategory, setSelectedPortalCategory] =
    useState<('All' | StartupJobPortal['category'])>('All');
  const [selectedDomain, setSelectedDomain] = useState('All Domains');
  const [selectedCompanyType, setSelectedCompanyType] = useState<string>('All');
  const [savedJobIds, setSavedJobIds] = useState<string[]>([]);

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FEATURED_MNC_AND_STARTUP_JOBS.filter((job) => {
      if (selectedDomain !== 'All Domains' && job.domain !== selectedDomain) return false;
      if (selectedCompanyType !== 'All' && job.companyType !== selectedCompanyType) return false;
      if (!q) return true;
      return (
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.skills.some((s) => s.toLowerCase().includes(q)) ||
        job.sourcePortal.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedDomain, selectedCompanyType]);

  const filteredPortals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return STARTUP_JOB_PORTALS.filter((p) => {
      if (selectedPortalCategory !== 'All' && p.category !== selectedPortalCategory) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.focus.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedPortalCategory]);

  const toggleSaveJob = (id: string) => {
    setSavedJobIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="mx-auto w-full max-w-6xl overflow-x-hidden px-3.5 sm:px-6 py-6 sm:py-10 space-y-8 animate-enter">
      {/* Retro Arcade Job Portal Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border-2 border-amber-300/90 dark:border-amber-500/45 bg-gradient-to-r from-sky-100/95 via-white/95 to-amber-100/90 dark:from-[#0A1628]/95 dark:via-[#112240]/95 dark:to-[#1E1B4B]/95 p-6 sm:p-8 shadow-sm">
        <Ambient3DOrbitalCanvas
          variant="career"
          className="absolute right-2 top-1/2 -translate-y-1/2 h-44 w-44 opacity-85"
        />
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-xl bg-[#C84C0C] dark:bg-amber-500/20 dark:border dark:border-amber-400/50 px-3 py-1.5 font-pixel text-[10px] uppercase tracking-wider text-white dark:text-amber-300">
            ★ JOB WARP ZONE · 25 STARTUP PORTALS + TOP MNC CAREERS
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white flex items-center gap-3">
            <Icon3D type="rocket-stage" size={40} bob />
            <span>Startup &amp; Top MNC Engineering Job Portal</span>
          </h1>
          <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
            Direct openings from top MNCs (Zoho, Qualcomm, Texas Instruments, Bosch, Tata Elxsi,
            TCS, NVIDIA, LTTS, Siemens) paired with all 25 verified Indian &amp; global startup,
            fresher, and remote job portals—plus one-click ATS resume tailoring.
          </p>

          {/* Search & Quick Stats Bar */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 dark:text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search role, skill (Embedded C, 5G, React, Python), MNC, city, or portal..."
                className="w-full rounded-2xl border-2 border-slate-300 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 pl-10 pr-4 py-3 text-xs sm:text-sm font-semibold text-slate-950 dark:text-white placeholder:text-slate-500 focus:border-[#0F294A] dark:focus:border-sky-400 focus:outline-hidden"
              />
            </div>
            <Link
              href="/resume"
              className="retro-stage-btn inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0F294A] dark:bg-sky-600 px-5 py-3 text-xs sm:text-sm font-extrabold text-white shadow-xs"
            >
              <FileText className="h-4 w-4 text-amber-300" />
              <span>Open AI ATS Resume Studio</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 1: Featured Top MNC & High-Growth Startup Jobs */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Icon3D type="blueprint-cube" size={34} bob />
            <div>
              <span className="font-arcade text-[11px] font-bold uppercase text-[#B91C1C] dark:text-amber-300">
                WORLD 1 · VERIFIED DIRECT CAREERS
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white">
                Top MNC &amp; High-Growth Startup Openings ({filteredJobs.length})
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
              <Filter className="h-3.5 w-3.5 text-[#C2410C]" />
            </div>
            <select
              value={selectedCompanyType}
              onChange={(e) => setSelectedCompanyType(e.target.value)}
              aria-label="Filter by company tier"
              className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 px-3 py-2 text-xs font-bold text-slate-900 dark:text-slate-100"
            >
              <option value="All">All Tiers (MNC &amp; Startup)</option>
              <option value="Top MNC">Top MNC</option>
              <option value="Core Engineering MNC">Core Engineering MNC</option>
              <option value="High-Growth Startup">High-Growth Startup</option>
            </select>

            <select
              value={selectedDomain}
              onChange={(e) => setSelectedDomain(e.target.value)}
              aria-label="Filter by engineering domain"
              className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 px-3 py-2 text-xs font-bold text-slate-900 dark:text-slate-100"
            >
              {JOB_DOMAINS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {filteredJobs.map((job) => {
            const isSaved = savedJobIds.includes(job.id);
            return (
              <article
                key={job.id}
                className="rounded-3xl border-2 border-slate-200/95 dark:border-slate-700/90 bg-white/95 dark:bg-slate-900/95 p-5 shadow-xs flex flex-col justify-between space-y-4 hover:border-amber-400 dark:hover:border-sky-400 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-lg px-2.5 py-1 font-arcade text-[10px] font-bold uppercase ${
                        job.companyType === 'Top MNC'
                          ? 'bg-sky-100 text-sky-900 dark:bg-sky-500/20 dark:text-sky-300'
                          : job.companyType === 'Core Engineering MNC'
                          ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-500/20 dark:text-emerald-300'
                          : 'bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-300'
                      }`}
                    >
                      {job.companyType} · {job.postedTag}
                    </span>
                    <span className="font-mono text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                      {job.packageRange}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-950 dark:text-white leading-snug">
                      {job.title}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold text-slate-700 dark:text-slate-200">
                      <span className="inline-flex items-center gap-1 text-[#0F294A] dark:text-sky-300">
                        <Building2 className="h-3.5 w-3.5" /> {job.company}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[#C2410C]" /> {job.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {job.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/90 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-800 dark:text-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    {job.experience} · Via {job.sourcePortal}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleSaveJob(job.id)}
                      className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                        isSaved
                          ? 'border-emerald-400 bg-emerald-50 text-emerald-800 dark:border-emerald-500/50 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {isSaved ? '✓ Saved' : 'Save'}
                    </button>
                    <Link
                      href={`/resume?track=${job.resumeTrackId}`}
                      className="rounded-xl border border-amber-300 dark:border-amber-500/40 bg-amber-50 dark:bg-amber-950/40 px-3 py-1.5 text-xs font-bold text-amber-900 dark:text-amber-200 hover:bg-amber-100 transition"
                    >
                      Tailor Resume
                    </Link>
                    <a
                      href={job.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="retro-stage-btn inline-flex items-center gap-1 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#FF6B4A] px-3.5 py-1.5 text-xs font-extrabold text-white shadow-xs"
                    >
                      <span>Apply Now</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SECTION 2: 25 Real Websites to Apply for Startup, Fresher & Remote Jobs in India */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Icon3D type="neural-core" size={34} bob />
            <div>
              <span className="font-arcade text-[11px] font-bold uppercase text-[#B91C1C] dark:text-amber-300">
                WORLD 2 · 25 VERIFIED STARTUP &amp; FRESHER PORTALS
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white">
                25 Websites to Apply for Startup, MNC &amp; Remote Jobs ({filteredPortals.length}/25)
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {PORTAL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedPortalCategory(cat)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  selectedPortalCategory === cat
                    ? 'bg-[#0F294A] dark:bg-sky-600 text-white shadow-2xs'
                    : 'border border-slate-300 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 text-slate-800 dark:text-slate-200 hover:border-[#0F294A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPortals.map((portal) => (
            <a
              key={portal.id}
              href={portal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="retro-stage-btn group rounded-2xl border-2 border-slate-200/95 dark:border-slate-700/90 bg-white/95 dark:bg-slate-900/95 p-4 shadow-xs hover:border-amber-400 dark:hover:border-amber-400/60 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-arcade text-[11px] font-bold text-[#C84C0C] dark:text-amber-300">
                    #{String(portal.id).padStart(2, '0')} · {portal.category}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400 group-hover:text-[#0F294A] dark:group-hover:text-amber-300 transition" />
                </div>
                <h3 className="text-base font-extrabold text-slate-950 dark:text-white group-hover:text-[#0F294A] dark:group-hover:text-sky-300 transition">
                  {portal.name}
                </h3>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300 leading-relaxed">
                  {portal.focus}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between font-mono text-[11px] font-bold text-[#0F294A] dark:text-sky-300">
                <span className="truncate">{portal.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</span>
                <span className="shrink-0">Visit Portal →</span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
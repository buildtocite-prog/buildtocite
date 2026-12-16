'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { CAREER_ROADMAPS } from '@/data/careers';
import { Icon3D, Ambient3DOrbitalCanvas } from '@/components/ThreeDUIComponents';
import {
  FileText,
  Sparkles,
  Download,
  Copy,
  Check,
  FileUp,
  PlusCircle,
  CheckCircle2,
  Award,
  Layers,
  ArrowLeft,
} from 'lucide-react';

interface StoredResume {
  name: string;
  mimeType: string;
  sizeKb: number;
  textContent: string;
  dataUrl: string;
  uploadedAt: string;
}

function ResumeStudioContent() {
  const searchParams = useSearchParams();
  const initialTrackId = searchParams.get('track') || CAREER_ROADMAPS[0]?.id || 'ai-ml-engineer';
  const uploadRef = useRef<HTMLInputElement | null>(null);

  const [selectedTrackId, setSelectedTrackId] = useState(initialTrackId);
  const [existingResume, setExistingResume] = useState<StoredResume | null>(null);
  const [profile, setProfile] = useState<Record<string, string>>({});
  const [completedCourses, setCompletedCourses] = useState<
    { trackTitle: string; stageName: string; deliverable: string; score?: number }[]
  >([]);

  // Upgraded Resume Builder State
  const [isUpgradeActive, setIsUpgradeActive] = useState(false);
  const [candidateName, setCandidateName] = useState('');
  const [candidateEmail, setCandidateEmail] = useState('');
  const [candidateRole, setCandidateRole] = useState('');
  const [candidateOrg, setCandidateOrg] = useState('');
  const [experienceYears, setExperienceYears] = useState('');
  const [summaryText, setSummaryText] = useState('');
  const [extraSkills, setExtraSkills] = useState('');
  const [copiedTex, setCopiedTex] = useState(false);

  const selectedTrack = useMemo(
    () => CAREER_ROADMAPS.find((t) => t.id === selectedTrackId) || CAREER_ROADMAPS[0],
    [selectedTrackId]
  );

  useEffect(() => {
    try {
      const cachedProfile = JSON.parse(localStorage.getItem('btc_user_profile') || '{}');
      setProfile(cachedProfile);
      if (cachedProfile.full_name) setCandidateName(cachedProfile.full_name);
      if (cachedProfile.profession) setCandidateRole(cachedProfile.profession);
      if (cachedProfile.organisation || cachedProfile.organization) {
        setCandidateOrg(cachedProfile.organisation || cachedProfile.organization);
      }
      if (cachedProfile.experience_years) setExperienceYears(cachedProfile.experience_years);
    } catch {}

    try {
      const rawCached = localStorage.getItem('btc_existing_resume');
      if (rawCached && rawCached.length < 250_000) {
        const cachedResume = JSON.parse(rawCached);
        if (cachedResume && cachedResume.name) {
          setExistingResume({
            ...cachedResume,
            textContent: String(cachedResume.textContent || '').slice(0, 8000),
            dataUrl: '',
          });
        }
      } else if (rawCached) {
        localStorage.removeItem('btc_existing_resume');
      }
    } catch {
      try { localStorage.removeItem('btc_existing_resume'); } catch {}
    }

    const localCompleted: { trackTitle: string; stageName: string; deliverable: string; score?: number }[] = [];
    try {
      const progressRaw = JSON.parse(localStorage.getItem('btc_career_progress') || '{}');
      Object.entries(progressRaw).forEach(([trackId, val]) => {
        const trackObj = CAREER_ROADMAPS.find((t) => t.id === trackId);
        const entry = val as { completedStages?: number[]; stageScores?: Record<string, number> };
        if (trackObj && Array.isArray(entry?.completedStages)) {
          entry.completedStages.forEach((stIdx) => {
            const st = trackObj.stages[stIdx];
            if (st) {
              localCompleted.push({
                trackTitle: trackObj.title,
                stageName: st.stage,
                deliverable: st.deliverable,
                score: entry.stageScores?.[String(stIdx)],
              });
            }
          });
        }
      });
    } catch {}
    if (localCompleted.length > 0) {
      setCompletedCourses(localCompleted);
    }

    const client = supabase;
    if (!client) return;
    client.auth.getSession().then(async ({ data }) => {
      const u = data.session?.user;
      if (!u) return;
      const rawMeta = (u.user_metadata || {}) as Record<string, string>;
      const meta: Record<string, string> = {};
      for (const [k, v] of Object.entries(rawMeta)) {
        if (typeof v === 'string') meta[k] = v.slice(0, 4000);
      }
      setProfile((prev) => ({ ...prev, ...meta }));
      if (u.email) setCandidateEmail(u.email);
      if (meta.full_name) setCandidateName(meta.full_name);
      if (meta.profession) setCandidateRole(meta.profession);
      if (meta.organisation || meta.organization) {
        setCandidateOrg(meta.organisation || meta.organization);
      }
      if (meta.experience_years) setExperienceYears(meta.experience_years);

      if (!localStorage.getItem('btc_existing_resume') && meta.existing_resume_name) {
        setExistingResume({
          name: meta.existing_resume_name,
          mimeType: 'text/plain',
          sizeKb: Math.max(1, Math.round((meta.existing_resume_text?.length || 500) / 1024)),
          textContent: meta.existing_resume_text || '',
          dataUrl: '',
          uploadedAt: new Date().toISOString(),
        });
      }

      const { data: rows } = await client
        .from('career_progress')
        .select('*')
        .eq('user_id', u.id);

      if (rows && rows.length > 0) {
        const dbCourses: { trackTitle: string; stageName: string; deliverable: string; score?: number }[] = [];
        rows.forEach((row: { track_id: string; completed_stages?: number[]; stage_scores?: Record<string, number> }) => {
          const trackObj = CAREER_ROADMAPS.find((t) => t.id === row.track_id);
          if (trackObj && Array.isArray(row.completed_stages)) {
            row.completed_stages.forEach((stIdx) => {
              const st = trackObj.stages[stIdx];
              if (st) {
                dbCourses.push({
                  trackTitle: trackObj.title,
                  stageName: st.stage,
                  deliverable: st.deliverable,
                  score: row.stage_scores?.[String(stIdx)],
                });
              }
            });
          }
        });
        if (dbCourses.length > 0) setCompletedCourses(dbCourses);
      }
    });
  }, []);

  const handleUploadNewExistingResume = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await new Promise<string>((resolve) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result || ''));
      r.readAsDataURL(file);
    });
    const lower = file.name.toLowerCase();
    let textContent = '';
    if (lower.endsWith('.txt') || lower.endsWith('.tex') || lower.endsWith('.md')) {
      textContent = await file.text();
    } else {
      const raw = await file.text();
      const cleaned = raw
        .replace(/[^\x20-\x7E\r\n\t]/g, ' ')
        .replace(/\s{3,}/g, '\n')
        .trim();
      textContent =
        cleaned.length > 80
          ? cleaned.slice(0, 12000)
          : `Uploaded Resume Document: ${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`;
    }

    const stored: StoredResume = {
      name: file.name,
      mimeType: file.type || 'application/octet-stream',
      sizeKb: Math.max(1, Math.round(file.size / 1024)),
      textContent,
      dataUrl,
      uploadedAt: new Date().toISOString(),
    };
    setExistingResume(stored);
    try {
      localStorage.setItem('btc_existing_resume', JSON.stringify({ ...stored, textContent: stored.textContent.slice(0, 8000), dataUrl: '' }));
    } catch {
      localStorage.setItem('btc_existing_resume', JSON.stringify({ ...stored, dataUrl: '' }));
    }
  };

  // Triggered when user clicks "New Resume" button at the bottom of the Existing Resume pane
  const handleGenerateUpgradedFromExisting = () => {
    setIsUpgradeActive(true);
    const mergedSkills = Array.from(
      new Set([
        ...(selectedTrack?.coreSkills || []),
        ...(selectedTrack?.atsKeywords || []),
        ...completedCourses.map((c) => c.trackTitle),
      ])
    );
    setExtraSkills(mergedSkills.join(', '));

    const roleTitle = candidateRole || selectedTrack?.title || 'Engineering Specialist';
    const orgLine = candidateOrg ? ` at ${candidateOrg}` : '';
    const expLine = experienceYears ? ` with ${experienceYears} of hands-on experience` : '';
    const courseHighlight =
      completedCourses.length > 0
        ? ` Recently verified ${completedCourses.length} industry module(s) including ${completedCourses
            .slice(0, 2)
            .map((c) => `${c.trackTitle} (${c.stageName})`)
            .join(' and ')}.`
        : ` Certified in ${selectedTrack?.title} workflows and production engineering benchmarks.`;

    setSummaryText(
      `Results-driven ${roleTitle}${orgLine}${expLine}, specializing in ${selectedTrack?.coreSkills
        .slice(0, 4)
        .join(', ')}.${courseHighlight}`
    );
  };

  const upgradedLatexSource = useMemo(() => {
    const name = (candidateName || profile.full_name || 'Engineer Name').replace(/[&%$#_{}]/g, '');
    const email = candidateEmail || 'engineer@example.com';
    const role = (candidateRole || selectedTrack?.title || 'Engineering Professional').replace(/[&%$#_{}]/g, '');
    const org = (candidateOrg || profile.organisation || 'BuildToCite Engineering').replace(/[&%$#_{}]/g, '');
    const exp = (experienceYears || profile.experience_years || '1-3 Years').replace(/[&%$#_{}]/g, '');
    const skillsLine = (extraSkills || selectedTrack?.atsKeywords.join(', ') || '').replace(/[&%$#_{}]/g, '');

    const coursesLatex =
      completedCourses.length > 0
        ? completedCourses
            .map(
              (c) =>
                `  \\item \\textbf{${c.trackTitle.replace(/[&%$#_{}]/g, '')} --- ${c.stageName.replace(
                  /[&%$#_{}]/g,
                  ''
                )}}: ${c.deliverable.replace(/[&%$#_{}]/g, '')}${
                  typeof c.score === 'number' ? ` (Verified Assessment Score: ${c.score}\\%)` : ''
                }`
            )
            .join('\n')
        : `  \\item \\textbf{${selectedTrack?.title.replace(/[&%$#_{}]/g, '')} Specialization}: Completed ${
            selectedTrack?.freeCourses?.[0]?.title.replace(/[&%$#_{}]/g, '') || 'Core Engineering Track'
          } with verified ATS deliverables.`;

    const existingExcerpt = (existingResume?.textContent || '')
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 18 && l.length < 180)
      .slice(0, 4)
      .map((l) => `  \\item ${l.replace(/[&%$#_{}\\]/g, '')}`)
      .join('\n');

    return `\\documentclass[11pt,a4paper]{article}
\\usepackage[margin=0.85in]{geometry}
\\usepackage[T1]{fontenc}
\\usepackage{lmodern}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}
\\usepackage{xcolor}
\\definecolor{navy}{HTML}{0F294A}

\\begin{document}
\\pagestyle{empty}

{\\LARGE\\bfseries\\color{navy} ${name}} \\\\
\\textbf{${role}} \\textbar\\ ${org} (${exp}) \\textbar\\ \\href{mailto:${email}}{${email}}
\\vspace{4pt}\\hrule\\vspace{8pt}

\\section*{\\color{navy} PROFESSIONAL SUMMARY}
${summaryText.replace(/[&%$#_{}\\]/g, '')}

\\section*{\\color{navy} TECHNICAL SKILLS \\& ATS KEYWORDS}
\\textbf{Core Competencies:} ${skillsLine}

\\section*{\\color{navy} EXPERIENCE \\& EXISTING PORTFOLIO HIGHLIGHTS}
\\begin{itemize}[leftmargin=1.4em,itemsep=3pt]
  \\item \\textbf{${role}} --- ${org} (${exp})
${existingExcerpt || '  \\item Architected and deployed production engineering modules aligned with industry reliability standards.'}
\\end{itemize}

\\section*{\\color{navy} VERIFIED COURSES \\& SKILL UPGRADES (BUILDTOCITE)}
\\begin{itemize}[leftmargin=1.4em,itemsep=3pt]
${coursesLatex}
\\end{itemize}

\\end{document}`;
  }, [
    candidateName,
    candidateEmail,
    candidateRole,
    candidateOrg,
    experienceYears,
    extraSkills,
    summaryText,
    completedCourses,
    selectedTrack,
    existingResume,
    profile,
  ]);

  const handleCopyTex = async () => {
    await navigator.clipboard.writeText(upgradedLatexSource);
    setCopiedTex(true);
    setTimeout(() => setCopiedTex(false), 2000);
  };

  const handleDownloadTex = () => {
    const blob = new Blob([upgradedLatexSource], { type: 'application/x-tex;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(candidateName || 'BuildToCite').replace(/\s+/g, '_')}_Upgraded_ATS_Resume.tex`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto w-full max-w-6xl overflow-x-hidden px-3.5 sm:px-6 py-6 sm:py-10 space-y-6 animate-enter">
      {/* Top Header */}
      <div className="relative overflow-hidden rounded-3xl border-2 border-sky-300/85 dark:border-sky-500/40 bg-gradient-to-r from-sky-100/90 via-white/95 to-amber-100/85 dark:from-[#0B192C] dark:via-[#112240] dark:to-[#1E1B4B] p-5 sm:p-6 shadow-xs">
        <Ambient3DOrbitalCanvas variant="career" className="absolute right-2 top-1/2 -translate-y-1/2 h-36 w-36 opacity-80" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <Link
              href="/workspace"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-500 dark:text-slate-300 hover:text-[#0F294A] dark:hover:text-white mb-2"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Homepage
            </Link>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#C2410C] dark:text-amber-300">
              AI ATS Resume &amp; Course Upgrade Studio
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-950 dark:text-white mt-0.5 flex items-center gap-2.5">
              <Icon3D type="spark-ai" size={34} bob />
              <span>Existing Resume Viewer &amp; Skill Upgrade Generator</span>
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={selectedTrackId}
              onChange={(e) => setSelectedTrackId(e.target.value)}
              className="rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs font-bold text-stone-900 dark:text-slate-100 focus:border-[#0F294A] focus:outline-hidden"
            >
              {CAREER_ROADMAPS.map((t) => (
                <option key={t.id} value={t.id}>
                  Target Role: {t.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Split Layout: LEFT = Entire Existing Uploaded Resume + Bottom "New Resume" Button | RIGHT = Upgraded Resume */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* LEFT COLUMN (6 cols): Entire Existing Resume + Bottom Upgrade Button */}
        <section className="lg:col-span-6 rounded-3xl border-2 border-amber-300/85 dark:border-amber-500/40 bg-gradient-to-br from-amber-50/90 via-white/95 to-sky-50/80 dark:from-amber-500/[0.14] dark:via-[#0F172A]/95 dark:to-sky-950/60 p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 border-b border-stone-100 pb-3">
              <div className="flex items-center gap-2 min-w-0">
                <div className="h-9 w-9 rounded-xl bg-[#0F294A] text-orange-300 flex items-center justify-center shrink-0">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm sm:text-base font-extrabold text-stone-950 truncate">
                    Existing Uploaded Resume
                  </h2>
                  <p className="text-[11px] text-stone-500 truncate">
                    {existingResume
                      ? `${existingResume.name} · ${existingResume.sizeKb} KB`
                      : 'No resume uploaded during sign-up yet'}
                  </p>
                </div>
              </div>

              <div>
                <input
                  ref={uploadRef}
                  type="file"
                  accept=".pdf,.doc,.docx,.tex,.txt,.md"
                  onChange={handleUploadNewExistingResume}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => uploadRef.current?.click()}
                  className="inline-flex items-center gap-1 rounded-xl border border-stone-300 bg-stone-50 px-3 py-1.5 text-xs font-bold text-stone-800 hover:border-[#0F294A] transition cursor-pointer"
                >
                  <FileUp className="h-3.5 w-3.5 text-[#C2410C]" />
                  <span>{existingResume ? 'Replace File' : 'Upload Resume'}</span>
                </button>
              </div>
            </div>

            {/* Full Existing Resume Display Area */}
            {existingResume ? (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-300/80 dark:border-amber-500/40 bg-amber-50/85 dark:bg-amber-950/35 px-4 py-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon3D type="neural-core" size={28} />
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-stone-900 dark:text-white truncate">
                        {existingResume.name}
                      </p>
                      <p className="font-mono text-[10px] text-stone-600 dark:text-slate-300">
                        {existingResume.sizeKb} KB · Ready for ATS Upgrade
                      </p>
                    </div>
                  </div>
                  {existingResume.dataUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        try {
                          const parts = existingResume.dataUrl.split(',');
                          const mime = parts[0].match(/:(.*?);/)?.[1] || 'application/pdf';
                          const bin = atob(parts[1] || '');
                          const bytes = new Uint8Array(bin.length);
                          for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
                          const blobUrl = URL.createObjectURL(new Blob([bytes], { type: mime }));
                          window.open(blobUrl, '_blank', 'noopener,noreferrer');
                        } catch {}
                      }}
                      className="retro-stage-btn rounded-xl bg-[#0F294A] dark:bg-sky-600 px-3 py-1.5 text-[11px] font-bold text-white cursor-pointer"
                    >
                      Open Original File ↗
                    </button>
                  )}
                </div>

                <div className="rounded-2xl border border-stone-200 dark:border-slate-700/80 bg-[#FAF8F5] dark:bg-slate-950/90 p-4 max-h-[460px] overflow-y-auto">
                  <pre className="whitespace-pre-wrap font-mono text-xs text-stone-800 dark:text-slate-200 leading-relaxed">
                    {existingResume.textContent || `Uploaded document: ${existingResume.name}`}
                  </pre>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-stone-300 bg-[#FAF8F5] p-10 text-center space-y-3">
                <FileUp className="h-8 w-8 text-stone-400 mx-auto" />
                <p className="text-sm font-bold text-stone-900">
                  Upload Your Existing Resume (.PDF, .DOCX, .TEX, .TXT)
                </p>
                <p className="text-xs text-stone-600 max-w-sm mx-auto leading-relaxed">
                  Your entire existing resume will appear here on the left so you can inspect it
                  and click <strong>New Resume</strong> below to upgrade it with your newly
                  completed courses and skills.
                </p>
                <button
                  type="button"
                  onClick={() => uploadRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F294A] px-4 py-2 text-xs font-bold text-white hover:bg-[#193d6b] transition cursor-pointer"
                >
                  <FileUp className="h-3.5 w-3.5" /> Select Existing Resume File
                </button>
              </div>
            )}
          </div>

          {/* Bottom "New Resume" Upgrade Action Button */}
          <div className="pt-3 border-t border-stone-200 space-y-2">
            <button
              type="button"
              onClick={handleGenerateUpgradedFromExisting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#EA580C] to-[#FF6B4A] py-3.5 px-5 text-sm font-extrabold text-white hover:opacity-95 transition shadow-md cursor-pointer"
            >
              <PlusCircle className="h-4 w-4" />
              <span>New Resume · Upgrade Existing Template with Completed Courses</span>
            </button>
            <p className="text-[11px] text-center text-stone-500">
              Merges your existing resume template with newly updated skills and completed BuildToCite courses.
            </p>
          </div>
        </section>

        {/* RIGHT COLUMN (6 cols): Upgraded Resume Template + Completed Courses Injector */}
        <section className="lg:col-span-6 rounded-3xl border-2 border-emerald-300/85 dark:border-emerald-500/40 bg-gradient-to-br from-emerald-50/90 via-white/95 to-purple-50/80 dark:from-emerald-500/[0.14] dark:via-[#0F172A]/95 dark:to-purple-950/60 p-5 sm:p-6 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-sm sm:text-base font-extrabold text-stone-950">
                  Upgraded ATS Resume Template
                </h2>
                <p className="text-[11px] text-stone-500">
                  {isUpgradeActive
                    ? 'Upgraded with your latest skills & completed courses'
                    : 'Click "New Resume" on the left to upgrade from your existing resume'}
                </p>
              </div>
            </div>

            <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 font-mono text-[10px] font-bold text-emerald-800">
              {completedCourses.length} Completed Course(s) Synced
            </span>
          </div>

          {/* Completed Courses & Verified Skills Ready to Inject */}
          <div className="rounded-2xl border border-blue-200/80 bg-blue-50/50 p-4 space-y-2">
            <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#0F294A]">
              <Award className="h-3.5 w-3.5 text-[#C2410C]" />
              <span>COMPLETED COURSES &amp; VERIFIED SKILLS TO ADD</span>
            </div>
            {completedCourses.length > 0 ? (
              <ul className="space-y-1.5 text-xs text-stone-800">
                {completedCourses.map((c, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>{c.trackTitle}</strong> — {c.stageName}
                      {typeof c.score === 'number' ? ` (${c.score}% Verified)` : ''}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-stone-600 leading-relaxed">
                Target track <strong>{selectedTrack?.title}</strong> skills (
                {selectedTrack?.coreSkills.slice(0, 4).join(', ')}) are queued. Any stages you
                complete in{' '}
                <Link href="/careers" className="font-bold text-[#0F294A] underline">
                  Career Roadmaps
                </Link>{' '}
                appear here automatically.
              </p>
            )}
          </div>

          {/* Editable Profile & Skill Upgrade Fields */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block font-mono text-[10px] font-bold uppercase text-stone-500 mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                placeholder="Your Full Name"
                className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs text-stone-900"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] font-bold uppercase text-stone-500 mb-1">
                Profession / Target Role
              </label>
              <input
                type="text"
                value={candidateRole}
                onChange={(e) => setCandidateRole(e.target.value)}
                placeholder={selectedTrack?.title}
                className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs text-stone-900"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] font-bold uppercase text-stone-500 mb-1">
                Organisation / Company
              </label>
              <input
                type="text"
                value={candidateOrg}
                onChange={(e) => setCandidateOrg(e.target.value)}
                placeholder="Organisation Name"
                className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs text-stone-900"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] font-bold uppercase text-stone-500 mb-1">
                Experience
              </label>
              <input
                type="text"
                value={experienceYears}
                onChange={(e) => setExperienceYears(e.target.value)}
                placeholder="e.g. 1–3 Years"
                className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs text-stone-900"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-[10px] font-bold uppercase text-stone-500 mb-1">
              Updated Skills &amp; ATS Keywords (Comma Separated)
            </label>
            <input
              type="text"
              value={extraSkills}
              onChange={(e) => setExtraSkills(e.target.value)}
              placeholder={selectedTrack?.atsKeywords.join(', ')}
              className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs text-stone-900"
            />
          </div>

          <div>
            <label className="block font-mono text-[10px] font-bold uppercase text-stone-500 mb-1">
              Upgraded Professional Summary
            </label>
            <textarea
              rows={3}
              value={summaryText}
              onChange={(e) => setSummaryText(e.target.value)}
              placeholder="Click 'New Resume' on the left to auto-generate an upgraded summary merging your existing resume and completed courses..."
              className="w-full rounded-xl border border-stone-300 bg-white p-3 text-xs text-stone-900 leading-relaxed"
            />
          </div>

          {/* Overleaf LaTeX Upgraded Output & Download Actions */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold uppercase text-[#0F294A] flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-[#C2410C]" /> Upgraded Overleaf LaTeX (.TEX) Source
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyTex}
                  className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1 text-[11px] font-bold text-stone-700 hover:border-[#0F294A] cursor-pointer"
                >
                  {copiedTex ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-600" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" /> Copy .TEX
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadTex}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#0F294A] px-3 py-1 text-[11px] font-bold text-white hover:bg-[#193d6b] cursor-pointer"
                >
                  <Download className="h-3 w-3" /> Download .TEX
                </button>
              </div>
            </div>

            <pre className="max-h-56 overflow-y-auto rounded-2xl border border-stone-200 dark:border-slate-700 bg-[#FAF8F5] dark:bg-slate-950/90 p-3.5 font-mono text-[11px] text-stone-800 dark:text-slate-200 leading-relaxed">
              {upgradedLatexSource}
            </pre>
          </div>
        </section>
      </div>
    </div>
  );
}

export default function ResumePage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-12 text-xs text-stone-500">Loading Resume Studio...</div>}>
      <ResumeStudioContent />
    </Suspense>
  );
}



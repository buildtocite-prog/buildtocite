'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CAREER_ROADMAPS } from '@/data/careers';
import { ALL_PROJECTS } from '@/data/projects';
import { supabase } from '@/lib/supabase';
import {
  FileText,
  Sparkles,
  Copy,
  Check,
  Download,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Trash2,
} from 'lucide-react';

interface ResumeProject {
  title: string;
  stack: string;
  bullet1: string;
  bullet2: string;
}

function escapeLatex(str: string): string {
  return str
    .replace(/\\/g, '\\textbackslash{}')
    .replace(/&/g, '\\&')
    .replace(/%/g, '\\%')
    .replace(/\$/g, '\\$')
    .replace(/#/g, '\\#')
    .replace(/_/g, '\\_')
    .replace(/\{/g, '\\{')
    .replace(/\}/g, '\\}');
}

function ResumeBuilderInner() {
  const searchParams = useSearchParams();
  const initialTrack = searchParams.get('track') || CAREER_ROADMAPS[0].id;

  const [selectedTrackId, setSelectedTrackId] = useState<string>(initialTrack);
  const activeTrack =
    CAREER_ROADMAPS.find((t) => t.id === selectedTrackId) || CAREER_ROADMAPS[0];

  const [fullName, setFullName] = useState('Bhavankumar D');
  const [roleHeadline, setRoleHeadline] = useState('B.E. Electronics & Communication Engineering');
  const [location, setLocation] = useState('Erode, Tamil Nadu, India');
  const [email, setEmail] = useState('buildtocite@gmail.com');
  const [phone, setPhone] = useState('+91 96299 74001');
  const [linkedin, setLinkedin] = useState('linkedin.com/in/bhavankumar-d-318531255');
  const [github, setGithub] = useState('github.com/buildtocite-prog');

  const [educationDegree, setEducationDegree] = useState(
    'B.E. in Electronics and Communication Engineering (CGPA: 9.90 / 10)'
  );
  const [educationYear, setEducationYear] = useState('2021 – 2024');
  const [skillsText, setSkillsText] = useState(activeTrack.coreSkills.join(', '));
  const [certificationsText, setCertificationsText] = useState(
    activeTrack.freeResources.map((r) => `${r.title} (${r.provider})`).join(' | ')
  );

  const [projects, setProjects] = useState<ResumeProject[]>([
    {
      title: 'Edge-AI Predictive Bearing Fault Classifier on ESP32-S3',
      stack: 'Embedded C, ESP32-S3, INT8 1D-CNN, FFT',
      bullet1:
        'Engineered an INT8-quantized 1D-CNN vibration fault classifier on ESP32-S3 SRAM achieving <12 ms local inference latency without cloud dependency.',
      bullet2:
        'Integrated real-time FFT spectral feature extraction and benchmarked accuracy, peak SRAM footprint, and energy per inference against IEEE baselines.',
    },
  ]);

  const [selectedBlueprintSlug, setSelectedBlueprintSlug] = useState<string>(
    ALL_PROJECTS[0].slug
  );
  const [aiPromptInput, setAiPromptInput] = useState('');
  const [generatingAi, setGeneratingAi] = useState(false);
  const [copiedTex, setCopiedTex] = useState(false);

  // Automatically load user's saved BuildToCite projects if signed in
  useEffect(() => {
    async function hydrateFromAccount() {
      if (!supabase) return;
      const { data: authData } = await supabase.auth.getUser();
      const user = authData.user;
      if (!user) return;

      if (user.email) setEmail(user.email);
      const meta = user.user_metadata || {};
      if (meta.full_name) setFullName(meta.full_name);
      if (meta.designation) {
        setRoleHeadline(
          meta.experience_years
            ? `${meta.designation} (${meta.experience_years} Yrs Experience)`
            : meta.designation
        );
      }

      const { data: savedRows } = await supabase
        .from('saved_projects')
        .select('project_slug')
        .eq('user_id', user.id)
        .limit(3);

      if (savedRows && savedRows.length > 0) {
        const imported: ResumeProject[] = savedRows
          .map((r) => ALL_PROJECTS.find((p) => p.slug === r.project_slug))
          .filter((p): p is NonNullable<typeof p> => Boolean(p))
          .map((p) => ({
            title: p.title,
            stack: p.tags.join(', '),
            bullet1: `Architected and validated ${p.title} using ${p.tags.slice(0, 3).join(', ')}, implementing ${p.noveltyAngle}`,
            bullet2: `Conducted multi-regime ablation experiments and authored an IEEE-structured technical manuscript with reproducible benchmarks.`,
          }));

        if (imported.length > 0) {
          setProjects(imported);
        }
      }
    }
    hydrateFromAccount();
  }, []);

  const handleTrackSwitch = (newTrackId: string) => {
    setSelectedTrackId(newTrackId);
    const found = CAREER_ROADMAPS.find((t) => t.id === newTrackId);
    if (found) {
      setRoleHeadline(found.roles[0]);
      setSkillsText(found.coreSkills.join(', '));
      setCertificationsText(
        found.freeResources.map((r) => `${r.title} (${r.provider})`).join(' | ')
      );
    }
  };

  const handleImportBlueprint = () => {
    const bp = ALL_PROJECTS.find((p) => p.slug === selectedBlueprintSlug);
    if (!bp) return;

    const newProj: ResumeProject = {
      title: bp.title,
      stack: bp.tags.join(', '),
      bullet1: `Designed and implemented ${bp.title} (${bp.tags.slice(0, 3).join(', ')}), achieving ${bp.noveltyAngle}`,
      bullet2: `Evaluated baseline vs. proposed system across ${bp.metrics[0] || 'key performance metrics'} and prepared IEEE double-column documentation.`,
    };

    setProjects((prev) => [newProj, ...prev]);
  };

  // Inbuilt AI Resume Bullet & Keyword Optimizer
  const handleAiOptimize = () => {
    setGeneratingAi(true);
    setTimeout(() => {
      const targetRole = activeTrack.roles[0];
      setRoleHeadline(`${targetRole} · ${activeTrack.title}`);

      // Merge track core skills without duplicates
      const existing = skillsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const mergedSkills = Array.from(new Set([...activeTrack.coreSkills, ...existing]));
      setSkillsText(mergedSkills.join(', '));

      // Rewrite project bullets with strong action verbs + metric framing
      const actionVerbs = ['Architected', 'Engineered', 'Optimized', 'Validated', 'Deployed'];
      setProjects((prev) =>
        prev.map((proj, idx) => {
          const verb1 = actionVerbs[idx % actionVerbs.length];
          const verb2 = actionVerbs[(idx + 2) % actionVerbs.length];
          const cleanB1 = proj.bullet1.replace(/^[A-Za-z]+\s/, '');
          const cleanB2 = proj.bullet2.replace(/^[A-Za-z]+\s/, '');
          return {
            ...proj,
            bullet1: `${verb1} ${cleanB1}`,
            bullet2: `${verb2} ${cleanB2}`,
          };
        })
      );

      if (aiPromptInput.trim()) {
        const extraBullets = aiPromptInput
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);
        if (extraBullets.length > 0) {
          setProjects((prev) => [
            {
              title: `${targetRole} Capstone Implementation`,
              stack: activeTrack.coreSkills.slice(0, 4).join(', '),
              bullet1: `Engineered ${extraBullets[0].replace(/^[•\-*]\s*/, '')}`,
              bullet2:
                extraBullets[1]?.replace(/^[•\-*]\s*/, '') ||
                `Benchmarked system throughput, reliability, and latency against baseline specifications for ${targetRole} readiness.`,
            },
            ...prev,
          ]);
          setAiPromptInput('');
        }
      }

      setGeneratingAi(false);
    }, 450);
  };

  // Real-time ATS Score Calculation
  const combinedResumeText = `${roleHeadline} ${skillsText} ${projects
    .map((p) => `${p.title} ${p.stack} ${p.bullet1} ${p.bullet2}`)
    .join(' ')}`.toLowerCase();

  const matchedKeywords = activeTrack.coreSkills.filter((sk) =>
    combinedResumeText.includes(sk.split(' ')[0].toLowerCase())
  );
  const hasQuantifiedMetrics = /(\d+%|\d+\s*ms|\d+\.\d+|cgpa|ieee|latency|accuracy|rmse)/i.test(
    combinedResumeText
  );
  const atsScore = Math.min(
    98,
    Math.round(
      (matchedKeywords.length / Math.max(1, activeTrack.coreSkills.length)) * 65 +
        (hasQuantifiedMetrics ? 20 : 5) +
        (projects.length >= 2 ? 13 : 7)
    )
  );

  // Generate Overleaf-ready 11pt pdflatex ATS Resume
  const latexSource = `% BuildToCite Inbuilt AI ATS-Friendly LaTeX Resume (pdflatex)
\\documentclass[11pt,a4paper]{article}
\\usepackage[top=0.55in,bottom=0.55in,left=0.6in,right=0.6in]{geometry}
\\usepackage[T1]{fontenc}
\\usepackage{lmodern}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}
\\pagestyle{empty}

\\begin{document}

\\begin{center}
  {\\LARGE \\textbf{${escapeLatex(fullName)}}} \\\\[4pt]
  \\textbf{${escapeLatex(roleHeadline)}} \\\\[3pt]
  ${escapeLatex(location)} $\\cdot$ ${escapeLatex(phone)} $\\cdot$ \\href{mailto:${email}}{${escapeLatex(email)}} \\\\
  \\href{https://${linkedin.replace(/^https?:\/\//, '')}}{${escapeLatex(linkedin)}} $\\cdot$ \\href{https://${github.replace(/^https?:\/\//, '')}}{${escapeLatex(github)}}
\\end{center}

\\vspace{4pt}
\\noindent\\textbf{\\large TECHNICAL SKILLS} \\hrulefill
\\begin{itemize}[leftmargin=1.2em, itemsep=2pt, topsep=4pt]
  \\item \\textbf{Core Stack (${escapeLatex(activeTrack.title)}):} ${escapeLatex(skillsText)}
\\end{itemize}

\\vspace{4pt}
\\noindent\\textbf{\\large ENGINEERING PROJECTS \\& RESEARCH} \\hrulefill
${projects
  .map(
    (p) => `\\vspace{4pt}
\\noindent\\textbf{${escapeLatex(p.title)}} \\hfill \\textit{${escapeLatex(p.stack)}}
\\begin{itemize}[leftmargin=1.2em, itemsep=2pt, topsep=3pt]
  \\item ${escapeLatex(p.bullet1)}
  \\item ${escapeLatex(p.bullet2)}
\\end{itemize}`
  )
  .join('\n')}

\\vspace{4pt}
\\noindent\\textbf{\\large EDUCATION} \\hrulefill
\\begin{itemize}[leftmargin=1.2em, itemsep=2pt, topsep=4pt]
  \\item \\textbf{${escapeLatex(educationDegree)}} \\hfill ${escapeLatex(educationYear)}
\\end{itemize}

\\vspace{4pt}
\\noindent\\textbf{\\large CERTIFICATIONS \\& UPSKILLING} \\hrulefill
\\begin{itemize}[leftmargin=1.2em, itemsep=2pt, topsep=4pt]
  \\item ${escapeLatex(certificationsText)}
\\end{itemize}

\\end{document}
`;

  const handleCopyLatex = async () => {
    try {
      await navigator.clipboard.writeText(latexSource);
      setCopiedTex(true);
      setTimeout(() => setCopiedTex(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleDownloadTex = () => {
    const blob = new Blob([latexSource], { type: 'application/x-tex;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${fullName.replace(/\s+/g, '_')}_ATS_Resume.tex`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 animate-enter">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[#C2410C] font-bold">
            Inbuilt AI Career Studio
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-950 mt-1">
            AI ATS Resume &amp; Overleaf LaTeX Builder
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 mt-1">
            Import your verified BuildToCite projects, optimize bullets with inbuilt AI keyword scoring, and export a clean 11pt Overleaf-ready <code className="font-mono text-[#0F294A]">.tex</code> resume.
          </p>
        </div>

        {/* Live ATS Match Score Pill */}
        <div className="rounded-2xl border border-stone-200 bg-white px-5 py-3 shadow-xs flex items-center gap-4 shrink-0">
          <div>
            <span className="block font-mono text-[10px] font-bold uppercase text-stone-500">
              ATS Track Match Score
            </span>
            <span className="text-xl font-extrabold text-[#0F294A]">{atsScore} / 100</span>
          </div>
          {atsScore >= 80 ? (
            <CheckCircle2 className="h-6 w-6 text-emerald-600" />
          ) : (
            <AlertTriangle className="h-6 w-6 text-amber-500" />
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Editor Column */}
        <div className="lg:col-span-6 space-y-5">
          {/* Target Career Track & AI Optimizer */}
          <div className="rounded-2xl border border-orange-200 bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold uppercase text-[#C2410C]">
                1. Target Career Field &amp; Inbuilt AI Optimizer
              </span>
            </div>

            <select
              value={selectedTrackId}
              onChange={(e) => handleTrackSwitch(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-sm font-bold text-stone-900"
            >
              {CAREER_ROADMAPS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.trackCode}: {t.title}
                </option>
              ))}
            </select>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">
                Paste Raw Project Notes or Internship Work (Optional — AI formats into ATS bullets)
              </label>
              <textarea
                rows={2}
                value={aiPromptInput}
                onChange={(e) => setAiPromptInput(e.target.value)}
                placeholder="e.g., Built a 5G NR PRACH simulator in MATLAB R2025b evaluating Zadoff-Chu detection RMSE across SNR sweeps..."
                className="w-full rounded-xl border border-stone-300 p-3 text-xs text-stone-900"
              />
            </div>

            <button
              type="button"
              onClick={handleAiOptimize}
              disabled={generatingAi}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] py-2.5 text-xs font-bold text-white hover:bg-[#C2410C] transition cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              {generatingAi
                ? 'Optimizing Keywords & Action Verbs...'
                : 'AI Optimize Resume Keywords & Action Bullets'}
            </button>
          </div>

          {/* Candidate Header & Education */}
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs space-y-3">
            <span className="block font-mono text-xs font-bold uppercase text-[#0F294A]">
              2. Header, Skills &amp; Education
            </span>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full Name"
                className="rounded-xl border border-stone-300 px-3 py-2 text-xs text-stone-900"
              />
              <input
                type="text"
                value={roleHeadline}
                onChange={(e) => setRoleHeadline(e.target.value)}
                placeholder="Target Role Headline"
                className="rounded-xl border border-stone-300 px-3 py-2 text-xs text-stone-900"
              />
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="rounded-xl border border-stone-300 px-3 py-2 text-xs text-stone-900"
              />
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone"
                className="rounded-xl border border-stone-300 px-3 py-2 text-xs text-stone-900"
              />
              <input
                type="text"
                value={linkedin}
                onChange={(e) => setLinkedin(e.target.value)}
                placeholder="LinkedIn URL"
                className="rounded-xl border border-stone-300 px-3 py-2 text-xs text-stone-900"
              />
              <input
                type="text"
                value={github}
                onChange={(e) => setGithub(e.target.value)}
                placeholder="GitHub URL"
                className="rounded-xl border border-stone-300 px-3 py-2 text-xs text-stone-900"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-600 mb-1">
                Technical Skills (ATS Keywords)
              </label>
              <textarea
                rows={2}
                value={skillsText}
                onChange={(e) => setSkillsText(e.target.value)}
                className="w-full rounded-xl border border-stone-300 p-2.5 text-xs text-stone-900"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <input
                type="text"
                value={educationDegree}
                onChange={(e) => setEducationDegree(e.target.value)}
                placeholder="Degree & CGPA"
                className="sm:col-span-2 rounded-xl border border-stone-300 px-3 py-2 text-xs text-stone-900"
              />
              <input
                type="text"
                value={educationYear}
                onChange={(e) => setEducationYear(e.target.value)}
                placeholder="Year"
                className="rounded-xl border border-stone-300 px-3 py-2 text-xs text-stone-900"
              />
            </div>
          </div>

          {/* Import BuildToCite Blueprints into Resume */}
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs space-y-3">
            <span className="block font-mono text-xs font-bold uppercase text-[#0F294A]">
              3. Proof-of-Work Projects ({projects.length})
            </span>

            <div className="flex gap-2">
              <select
                value={selectedBlueprintSlug}
                onChange={(e) => setSelectedBlueprintSlug(e.target.value)}
                className="flex-1 rounded-xl border border-stone-300 bg-stone-50 px-3 py-2 text-xs text-stone-900"
              >
                {ALL_PROJECTS.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.title}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleImportBlueprint}
                className="inline-flex items-center gap-1 rounded-xl bg-[#0F294A] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#193d6b] transition shrink-0 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" /> Add Blueprint
              </button>
            </div>

            <div className="space-y-3 pt-2">
              {projects.map((proj, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-stone-200 bg-[#FAF8F5] p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={proj.title}
                      onChange={(e) => {
                        const copy = [...projects];
                        copy[idx].title = e.target.value;
                        setProjects(copy);
                      }}
                      className="flex-1 font-bold text-xs text-stone-950 bg-white border border-stone-200 rounded-lg px-2.5 py-1.5"
                    />
                    <button
                      type="button"
                      onClick={() => setProjects(projects.filter((_, i) => i !== idx))}
                      className="text-stone-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={proj.bullet1}
                    onChange={(e) => {
                      const copy = [...projects];
                      copy[idx].bullet1 = e.target.value;
                      setProjects(copy);
                    }}
                    className="w-full text-xs text-stone-700 bg-white border border-stone-200 rounded-lg p-2"
                  />
                  <textarea
                    rows={2}
                    value={proj.bullet2}
                    onChange={(e) => {
                      const copy = [...projects];
                      copy[idx].bullet2 = e.target.value;
                      setProjects(copy);
                    }}
                    className="w-full text-xs text-stone-700 bg-white border border-stone-200 rounded-lg p-2"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Live ATS Preview & Overleaf .TEX Output Column */}
        <div className="lg:col-span-6 space-y-5">
          {/* Live Formatted ATS Preview */}
          <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-7 shadow-sm">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3 mb-4">
              <span className="font-mono text-xs font-bold uppercase text-[#0F294A]">
                Live ATS Resume Preview
              </span>
              <span className="font-mono text-[11px] text-emerald-700 font-bold">
                {matchedKeywords.length}/{activeTrack.coreSkills.length} Core Keywords Matched
              </span>
            </div>

            <div className="space-y-4 text-stone-900">
              <div className="text-center border-b border-stone-200 pb-3">
                <h2 className="text-xl font-extrabold">{fullName}</h2>
                <p className="text-xs font-bold text-[#0F294A] mt-0.5">{roleHeadline}</p>
                <p className="text-[11px] text-stone-500 mt-1">
                  {location} · {phone} · {email}
                </p>
              </div>

              <div>
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-stone-800 border-b border-stone-200 pb-1">
                  Technical Skills
                </h3>
                <p className="mt-1.5 text-xs text-stone-700 leading-relaxed">{skillsText}</p>
              </div>

              <div>
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-stone-800 border-b border-stone-200 pb-1">
                  Engineering Projects &amp; Research
                </h3>
                <div className="mt-2 space-y-3">
                  {projects.map((p, i) => (
                    <div key={i}>
                      <div className="flex flex-wrap justify-between gap-1 text-xs">
                        <strong className="text-stone-950">{p.title}</strong>
                        <span className="font-mono text-[10px] text-stone-500">{p.stack}</span>
                      </div>
                      <ul className="mt-1 list-disc pl-4 space-y-1 text-xs text-stone-700">
                        <li>{p.bullet1}</li>
                        <li>{p.bullet2}</li>
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-stone-800 border-b border-stone-200 pb-1">
                  Education &amp; Free Certifications
                </h3>
                <p className="mt-1.5 text-xs font-bold text-stone-900">
                  {educationDegree} <span className="font-normal text-stone-500">({educationYear})</span>
                </p>
                <p className="mt-1 text-xs text-stone-600">{certificationsText}</p>
              </div>
            </div>
          </div>

          {/* Overleaf pdflatex Export Card */}
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-[#C2410C]" />
                <span className="font-mono text-xs font-bold uppercase text-stone-900">
                  Overleaf-Ready LaTeX (.TEX)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyLatex}
                  className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-bold text-stone-700 hover:border-[#0F294A] transition cursor-pointer"
                >
                  {copiedTex ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy .TEX
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadTex}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#0F294A] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#193d6b] transition cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" /> Download .TEX
                </button>
              </div>
            </div>

            <pre className="max-h-56 overflow-auto rounded-xl border border-stone-200 bg-[#FAF8F5] p-3 font-mono text-[11px] text-stone-700">
              {latexSource}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ResumePage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-12 text-xs text-stone-500">Loading AI Resume Builder...</div>}>
      <ResumeBuilderInner />
    </Suspense>
  );
}


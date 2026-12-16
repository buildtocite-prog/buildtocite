'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ALL_PROJECTS, STREAM_META, ProjectBlueprint, StreamCode } from '@/data/projects';
import { supabase } from '@/lib/supabase';
import {
  downloadIeeeConferencePaperDocx,
  downloadIeeeBrandedReportDocx,
  downloadIeeePresentationPptx,
} from '@/lib/ieeeGenerators';
import {
  Tilt3DCard,
  Ambient3DOrbitalCanvas,
  Icon3D,
  Icon3DType,
  MarioWorldStageMap,
} from '@/components/ThreeDUIComponents';
import type { User } from '@supabase/supabase-js';
import {
  ArrowLeft,
  Download,
  CheckCircle2,
  Bookmark,
  BookmarkCheck,
  Lock,
  Sparkles,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  FileCheck,
  AlertCircle,
  FileText,
  Presentation,
  BookOpen,
} from 'lucide-react';

const PHASE_3D_ICONS: Record<number, Icon3DType> = {
  1: 'neural-core',
  2: 'blueprint-cube',
  3: 'rocket-stage',
  4: 'spark-ai',
};

const PHASE_SURFACE_STYLES: Record<number, string> = {
  1: 'border-amber-400/75 dark:border-amber-500/45 bg-gradient-to-br from-amber-100/85 via-yellow-50/75 to-sky-100/70 dark:from-amber-500/[0.18] dark:via-[#0F172A]/95 dark:to-sky-950/60',
  2: 'border-emerald-400/75 dark:border-emerald-500/45 bg-gradient-to-br from-emerald-100/85 via-teal-50/75 to-sky-100/70 dark:from-emerald-500/[0.18] dark:via-[#0F172A]/95 dark:to-teal-950/60',
  3: 'border-rose-400/75 dark:border-orange-500/45 bg-gradient-to-br from-rose-100/85 via-orange-50/75 to-amber-100/70 dark:from-rose-500/[0.18] dark:via-[#0F172A]/95 dark:to-orange-950/60',
  4: 'border-sky-400/75 dark:border-sky-500/45 bg-gradient-to-br from-sky-100/85 via-indigo-50/75 to-amber-100/70 dark:from-sky-500/[0.18] dark:via-[#0F172A]/95 dark:to-indigo-950/60',
};

const PHASE_VERIFICATION_RULES: Record<
  number,
  {
    placeholder: string;
    requirementLabel: string;
    keywords: RegExp;
    hint: string;
  }
> = {
  1: {
    placeholder:
      'Paste the cited IEEE/Scopus papers (with authors, venues, years/DOIs), governing equations, and baseline benchmark output generated from the Phase 01 AI prompts...',
    requirementLabel:
      'Requires cited literature (years/DOIs/authors) or baseline model & benchmark summary (min 150 chars)',
    keywords:
      /(202[0-6]|doi\.org|ieee|scopus|baseline|equation|et al|benchmark|literature|abstract|journal|conference)/i,
    hint: 'Paste the full AI literature review or baseline derivation including paper years/DOIs, venues, or baseline metrics.',
  },
  2: {
    placeholder:
      'Paste your generated hardware pinout/interface mapping, starter code/schema, or calibration/telemetry log output from the Phase 02 AI prompts...',
    requirementLabel:
      'Requires system architecture mapping, firmware/software code, or calibration protocol (min 150 chars)',
    keywords:
      /(pin|gpio|uart|spi|i2c|api|schema|csv|json|log|calibrate|sensor|module|pipeline|function|void|def|import|architecture|block)/i,
    hint: 'Include your system interface mapping, starter code, or calibration/troubleshooting output from your AI tool.',
  },
  3: {
    placeholder:
      'Paste your 3-condition ablation comparison table (Baseline vs. Proposed) and quantitative improvement metrics from the Phase 03 AI prompts...',
    requirementLabel:
      'Requires comparative ablation matrix or numerical benchmark results (min 150 chars)',
    keywords:
      /(\d+(\.\d+)?\s*(%|ms|hz|db|mv|w|fps|kb|mb|mj|accuracy|latency|error|rmse|snr|yield|efficiency)|baseline|ablation|proposed|metric)/i,
    hint: 'Include quantitative comparison metrics (e.g., %, ms, KB, accuracy, or Baseline vs. Proposed numbers) from your ablation prompt.',
  },
  4: {
    placeholder:
      'Paste your drafted IEEEtran Abstract/LaTeX snippet and reviewed panel viva responses from the Phase 04 AI prompts...',
    requirementLabel:
      'Requires IEEE abstract/LaTeX section draft or viva defense Q&A (min 150 chars)',
    keywords:
      /(abstract|section|begin\{|cite\{|contribution|ieee|conclusion|viva|question|limitation|novelty|proposed)/i,
    hint: 'Include your drafted IEEE abstract, LaTeX section text, or panel viva Q&A notes from your Phase 04 prompt.',
  },
};

function buildCommunityProjectObject(row: {
  id: string;
  author_name: string;
  author_role: string;
  stream: string;
  title: string;
  subtitle: string;
  hardware_stack: string;
  novelty_angle: string;
  cost_inr: number;
  weeks: number;
  tags: string[];
}): ProjectBlueprint {
  const validStream = (['CS_IT', 'ECE_EEE', 'MECH_AERO', 'CIVIL_ENV', 'CHEM_BIO_TEXTILE'].includes(
    row.stream
  )
    ? row.stream
    : 'ECE_EEE') as StreamCode;
  const tags =
    Array.isArray(row.tags) && row.tags.length > 0 ? row.tags : ['Community', 'Prototype'];
  const primaryTool = row.hardware_stack.split(',')[0]?.trim() || row.hardware_stack;

  return {
    id: `community-${row.id}`,
    slug: `community-${row.id}`,
    title: row.title,
    subtitle: `${row.subtitle} (Submitted by ${row.author_name} · ${row.author_role})`,
    stream: validStream,
    branches: [STREAM_META[validStream].short, 'Community Build'],
    tags,
    difficulty: 'capstone',
    costInr: Number(row.cost_inr) || 0,
    weeks: Number(row.weeks) || 8,
    problemStatement: `${row.subtitle} Contributed to the BuildToCite Community Index by ${row.author_name} (${row.author_role}). Uses ${row.hardware_stack} with core technical focus: ${row.novelty_angle}`,
    bom: [
      {
        category: 'Community Hardware / Stack',
        item: row.hardware_stack,
        spec: 'Contributor-specified experimental setup',
        costInr: Number(row.cost_inr) || 0,
      },
      {
        category: 'Benchmarking & Typesetting',
        item: 'Python Matplotlib + Overleaf pdfLaTeX',
        spec: 'Publication-grade figure generation',
        costInr: 0,
      },
    ],
    phases: [
      {
        step: 1,
        phase: 'Phase 01 · Literature & Baseline',
        title: 'Define Mathematical Model & Baseline Benchmark',
        details: `Survey 5–8 recent IEEE/Scopus papers on ${tags[0]} and implement a baseline reference model using ${primaryTool}.`,
        aiPrompts: [
          {
            platform: 'Perplexity / Consensus / Google Scholar',
            purpose: 'Find 6–8 real IEEE/Scopus baseline papers & benchmark metrics',
            prompt: `Find 6 peer-reviewed IEEE or Scopus papers published between 2022 and 2026 on "${row.title}" focusing on ${tags.join(', ')}. For each paper, list: (1) exact title, authors, venue, and year, (2) hardware/simulation setup, (3) quantitative evaluation metrics used, and (4) the key technical limitation or bottleneck that my proposed approach ("${row.novelty_angle}") can improve upon. Do not invent citations.`,
          },
          {
            platform: 'Claude / ChatGPT / Gemini',
            purpose: 'Derive mathematical model & generate minimal baseline code',
            prompt: `Act as a senior engineering research mentor. I am building "${row.title}" using ${row.hardware_stack}. Write: (1) the core governing equations and system block diagram description for a standard baseline implementation, and (2) starter code for ${primaryTool} to reproduce a conventional baseline benchmark before adding my novelty ("${row.novelty_angle}").`,
          },
        ],
      },
      {
        step: 2,
        phase: 'Phase 02 · Core Architecture',
        title: 'Build Prototype & Integrate Data Pipeline',
        details: `Assemble and configure ${row.hardware_stack}. Log raw time-series or experimental outputs with deterministic timestamps.`,
        aiPrompts: [
          {
            platform: 'Cursor / Claude / GitHub Copilot',
            purpose: 'Generate full system architecture, wiring/pinout & data logger',
            prompt: `Design the complete end-to-end prototype architecture for "${row.title}" using ${row.hardware_stack}. Provide: (1) module-by-module interface mapping, (2) a deterministic data-acquisition and CSV/JSON logging pipeline with timestamps, and (3) a pre-flight calibration checklist.`,
          },
        ],
      },
      {
        step: 3,
        phase: 'Phase 03 · Optimization & Ablation',
        title: 'Validate Novelty & Run Ablation Studies',
        details: `${row.novelty_angle} Compare proposed method against the Phase 01 baseline across at least 3 operating conditions.`,
        aiPrompts: [
          {
            platform: 'Claude / ChatGPT / Python Copilot',
            purpose: 'Design 3-regime ablation test matrix & 300-DPI IEEE plots',
            prompt: `My project "${row.title}" introduces: "${row.novelty_angle}". Design a 3-condition ablation experiment comparing Conventional Baseline vs. Full Proposed System using ${row.hardware_stack}, and provide a Python Matplotlib script to plot 300-DPI comparative figures.`,
          },
        ],
      },
      {
        step: 4,
        phase: 'Phase 04 · IEEE Manuscript',
        title: 'Generate Vector Plots & Compile Double-Column Paper',
        details: `Export 300-DPI comparative charts, populate the BuildToCite IEEEtran LaTeX template, and rehearse panel viva questions.`,
        aiPrompts: [
          {
            platform: 'Claude / ChatGPT / Gemini',
            purpose: 'Draft IEEEtran Abstract & rehearse external viva questions',
            prompt: `Using IEEEtran conference style, draft the Abstract (180 words) and Section I contributions for "${row.title}" (Hardware/Stack = ${row.hardware_stack}; Novelty = ${row.novelty_angle}), followed by 5 challenging external viva questions and model answers.`,
          },
        ],
      },
    ],
    noveltyAngle: row.novelty_angle,
    targetVenues: [
      'IEEE International Conference (INDICON / TENCON / ICCCNT)',
      'IEEE Access / Domain Track',
    ],
    metrics: [
      `Baseline vs. Proposed performance comparison (${tags.join(', ')})`,
      'Latency, efficiency, or accuracy sensitivity across operating regimes',
    ],
    viva: [
      {
        q: 'What is the primary scientific contribution of this community blueprint?',
        a: row.novelty_angle,
      },
    ],
  };
}

export default function ProjectBlueprintPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const builtInProject = ALL_PROJECTS.find((p) => p.slug === slug) || null;
  const [project, setProject] = useState<ProjectBlueprint | null>(builtInProject);
  const [loadingProject, setLoadingProject] = useState(!builtInProject);

  const [tab, setTab] = useState<'overview' | 'phases' | 'paper'>('phases');
  const [user, setUser] = useState<User | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [phaseOutputs, setPhaseOutputs] = useState<Record<string, string>>({});
  const [draftOutputs, setDraftOutputs] = useState<Record<number, string>>({});
  const [phaseErrors, setPhaseErrors] = useState<Record<number, string>>({});
  const [verifyingStep, setVerifyingStep] = useState<number | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [openPromptStep, setOpenPromptStep] = useState<number | null>(1);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [authorName, setAuthorName] = useState('Bhavankumar D');
  const [department, setDepartment] = useState('Dept. of Electronics & Communication Engineering');
  const [organization, setOrganization] = useState('BuildToCite Research Workbench');
  const [cityCountry, setCityCountry] = useState('Erode, India');
  const [authorEmail, setAuthorEmail] = useState('buildtocite@gmail.com');
  const [coAuthors, setCoAuthors] = useState('');
  const [generatingDoc, setGeneratingDoc] = useState<string | null>(null);

  useEffect(() => {
    async function loadCommunityBlueprintIfNeeded() {
      if (builtInProject) {
        setProject(builtInProject);
        setLoadingProject(false);
        return;
      }
      if (slug?.startsWith('community-') && supabase) {
        const rawId = slug.replace(/^community-/, '');
        const { data } = await supabase
          .from('community_blueprints')
          .select('*')
          .eq('id', rawId)
          .maybeSingle();

        if (data) {
          setProject(buildCommunityProjectObject(data));
        }
      }
      setLoadingProject(false);
    }
    loadCommunityBlueprintIfNeeded();
  }, [slug, builtInProject]);

  useEffect(() => {
    async function loadUserProgress() {
      if (!supabase || !slug) return;
      const { data: authData } = await supabase.auth.getUser();
      const currentUser = authData.user ?? null;
      setUser(currentUser);

      if (currentUser) {
        if (currentUser.email) setAuthorEmail(currentUser.email);
        if (currentUser.user_metadata?.full_name) {
          setAuthorName(currentUser.user_metadata.full_name);
        }

        const { data } = await supabase
          .from('saved_projects')
          .select('completed_steps, phase_outputs')
          .eq('user_id', currentUser.id)
          .eq('project_slug', slug)
          .maybeSingle();

        if (data) {
          setIsSaved(true);
          const steps = Array.isArray(data.completed_steps) ? data.completed_steps : [];
          const outputs =
            data.phase_outputs && typeof data.phase_outputs === 'object'
              ? (data.phase_outputs as Record<string, string>)
              : {};
          setCompletedSteps(steps);
          setPhaseOutputs(outputs);

          const initialDrafts: Record<number, string> = {};
          Object.entries(outputs).forEach(([k, v]) => {
            initialDrafts[Number(k)] = v;
          });
          setDraftOutputs(initialDrafts);
        }
      }
    }
    loadUserProgress();
  }, [slug]);

  const handleToggleSave = async () => {
    if (!user) {
      router.push('/login');
      return;
    }
    if (!supabase) return;

    setSyncing(true);
    if (isSaved) {
      await supabase
        .from('saved_projects')
        .delete()
        .eq('user_id', user.id)
        .eq('project_slug', slug);
      setIsSaved(false);
      setCompletedSteps([]);
      setPhaseOutputs({});
      setDraftOutputs({});
    } else {
      await supabase.from('saved_projects').upsert({
        user_id: user.id,
        project_slug: slug,
        completed_steps: completedSteps,
        phase_outputs: phaseOutputs,
      });
      setIsSaved(true);
    }
    setSyncing(false);
  };

  const handleVerifyDeliverable = async (stepNumber: number) => {
    if (!user) {
      router.push('/login');
      return;
    }
    if (!supabase) return;

    const rawText = (draftOutputs[stepNumber] || '').trim();
    const rule = PHASE_VERIFICATION_RULES[stepNumber];

    if (rawText.length < 150) {
      setPhaseErrors((prev) => ({
        ...prev,
        [stepNumber]: `Result too short (${rawText.length}/150 characters minimum). Paste the full technical result acquired from the AI prompt above.`,
      }));
      return;
    }

    if (rule && !rule.keywords.test(rawText)) {
      setPhaseErrors((prev) => ({
        ...prev,
        [stepNumber]: rule.hint,
      }));
      return;
    }

    setPhaseErrors((prev) => {
      const next = { ...prev };
      delete next[stepNumber];
      return next;
    });

    setVerifyingStep(stepNumber);

    const nextSteps = completedSteps.includes(stepNumber)
      ? completedSteps
      : [...completedSteps, stepNumber].sort();

    const nextOutputs = {
      ...phaseOutputs,
      [String(stepNumber)]: rawText,
    };

    const { error } = await supabase.from('saved_projects').upsert(
      {
        user_id: user.id,
        project_slug: slug,
        completed_steps: nextSteps,
        phase_outputs: nextOutputs,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,project_slug' }
    );

    setVerifyingStep(null);

    if (!error) {
      setCompletedSteps(nextSteps);
      setPhaseOutputs(nextOutputs);
      setIsSaved(true);
      if (stepNumber < 4) {
        setOpenPromptStep(stepNumber + 1);
      } else if (nextSteps.length === 4) {
        setTab('paper');
      }
    }
  };

  const handleCopyPrompt = async (e: React.MouseEvent, id: string, promptText: string) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(promptText);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore
    }
  };

  if (loadingProject) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center text-sm text-stone-500">
        Loading blueprint...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-xl font-bold text-stone-900">Blueprint Not Found</h1>
        <Link href="/projects" className="mt-3 inline-block text-sm text-[#0F294A] hover:underline">
          ← Return to Project Explorer
        </Link>
      </div>
    );
  }

  const allFourPhasesDone = completedSteps.length >= 4;
  const authorMeta = {
    authorName,
    department,
    organization,
    cityCountry,
    email: authorEmail,
    coAuthors,
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10 animate-enter">
      <div className="flex items-center justify-between gap-4 mb-5">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-stone-900 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Project Directory
        </Link>

        <button
          onClick={handleToggleSave}
          disabled={syncing}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
            isSaved
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
              : 'bg-[#0F294A] text-white hover:bg-[#193d6b] shadow-xs'
          }`}
        >
          {isSaved ? (
            <>
              <BookmarkCheck className="h-4 w-4 text-emerald-600" />
              Saved ({completedSteps.length}/4 Verified)
            </>
          ) : (
            <>
              <Bookmark className="h-4 w-4" />
              {user ? 'Save Blueprint to Tracker' : 'Sign In to Save & Track'}
            </>
          )}
        </button>
      </div>

      {/* 3D Perspective Blueprint Hero Card with Live Rotating 3D Wireframe Polyhedron */}
      <Tilt3DCard
        maxTilt={4.5}
        glowColor="rgba(249, 115, 22, 0.22)"
        className="relative overflow-hidden rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 mb-6 shadow-md"
      >
        <Ambient3DOrbitalCanvas
          variant="blueprint"
          className="hidden sm:block absolute right-4 top-2 h-44 w-44 opacity-85"
        />

        <div className="relative z-10 flex items-start gap-4 pr-0 sm:pr-44">
          <div className="hidden xs:flex shrink-0 mt-1">
            <Icon3D type="blueprint-cube" size={48} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-3 font-mono text-xs">
              <span className="rounded-md bg-[#0F294A] px-2.5 py-0.5 text-white font-semibold">
                {STREAM_META[project.stream].short}
              </span>
              {project.slug.startsWith('community-') && (
                <span className="rounded-md bg-orange-100 border border-orange-200 px-2.5 py-0.5 text-[#C2410C] font-bold">
                  COMMUNITY BLUEPRINT
                </span>
              )}
              {project.branches.map((b) => (
                <span
                  key={b}
                  className="rounded-md border border-stone-200 bg-stone-50 px-2 py-0.5 text-stone-700"
                >
                  {b}
                </span>
              ))}
              <span className="text-stone-400">·</span>
              <span className="text-stone-600">{project.weeks} Weeks</span>
              <span className="text-stone-400">·</span>
              <span className="text-stone-600">
                {project.costInr > 0
                  ? `Est. BOM: ₹${project.costInr.toLocaleString('en-IN')}`
                  : 'Software / ₹0 Hardware'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-950">{project.title}</h1>
            <p className="mt-2 text-sm text-stone-600 leading-relaxed">{project.subtitle}</p>
          </div>
        </div>
      </Tilt3DCard>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {[
          { id: 'phases', label: `1. AI-Verified Build Tracker (${completedSteps.length}/4)` },
          { id: 'overview', label: '2. Overview, BOM & Viva' },
          {
            id: 'paper',
            label: allFourPhasesDone
              ? '3. AI IEEE Paper, Report & PPT Studio (Unlocked)'
              : '3. AI IEEE Paper, Report & PPT Studio',
          },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id as 'overview' | 'phases' | 'paper')}
            className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition whitespace-nowrap cursor-pointer ${
              tab === item.id
                ? 'bg-[#0F294A] text-white shadow-xs'
                : 'border border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:text-stone-900'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'phases' && (
        <div className="space-y-5 animate-enter">
          <div className="rounded-2xl border border-stone-200 bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-stone-700">
              Complete all 4 phases with your AI prompt outputs to unlock automated generation of your IEEE Paper (.docx), Branded A4 Report (.docx), and IEEE Presentation (.pptx).
            </span>
            <span className="font-mono font-bold text-[#0F294A] shrink-0">
              {Math.round((completedSteps.length / 4) * 100)}% Verified ({completedSteps.length}/4)
            </span>
          </div>

          {project.phases.map((p) => {
            const done = completedSteps.includes(p.step);
            const isPromptsOpen = openPromptStep === p.step;
            const rule = PHASE_VERIFICATION_RULES[p.step];
            const draftValue = draftOutputs[p.step] ?? '';
            const errorMsg = phaseErrors[p.step];
            const phaseIconType: Icon3DType = done
              ? 'shield-verify'
              : PHASE_3D_ICONS[p.step] || 'rocket-stage';

            const phaseSurface =
              PHASE_SURFACE_STYLES[p.step] || 'border-stone-200 bg-white';

            return (
              <div
                key={p.step}
                className={`rounded-2xl border p-6 transition-colors shadow-xs ${
                  done
                    ? 'border-emerald-300 bg-gradient-to-br from-emerald-500/[0.11] via-emerald-500/[0.04] to-teal-500/[0.07]'
                    : phaseSurface
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Icon3D type={phaseIconType} size={32} />
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#C2410C]">
                      {p.phase}
                    </span>
                    {done ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                        <CheckCircle2 className="h-3 w-3" /> Result Verified &amp; Completed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-stone-600">
                        <Lock className="h-3 w-3" /> Awaiting Prompt Output
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setOpenPromptStep(isPromptsOpen ? null : p.step)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-orange-200 bg-orange-50 px-2.5 py-1 text-[11px] font-bold text-[#C2410C] hover:bg-orange-100 transition cursor-pointer"
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>
                      {isPromptsOpen
                        ? 'Hide AI Prompts'
                        : `Show AI Prompts (${p.aiPrompts?.length || 0})`}
                    </span>
                    {isPromptsOpen ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <h3 className="text-lg font-extrabold mt-2 text-stone-950 dark:text-white">{p.title}</h3>
                <p className="mt-1.5 text-sm text-stone-700 dark:text-slate-300 leading-relaxed">{p.details}</p>

                {isPromptsOpen && p.aiPrompts && p.aiPrompts.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-stone-200/80 space-y-3">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-stone-500">
                      Step 1 · Copy &amp; Run Prompt in Recommended AI Tool
                    </p>
                    {p.aiPrompts.map((item, idx) => {
                      const promptId = `${p.step}-${idx}`;
                      const isCopied = copiedId === promptId;

                      return (
                        <div
                          key={promptId}
                          className="rounded-xl border border-stone-200 bg-[#FAF8F5] p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-md bg-[#0F294A] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                                {item.platform}
                              </span>
                              <span className="text-xs font-bold text-stone-800">
                                {item.purpose}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={(e) => handleCopyPrompt(e, promptId, item.prompt)}
                              className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1 text-[11px] font-bold text-stone-700 hover:border-[#0F294A] hover:text-[#0F294A] transition cursor-pointer"
                            >
                              {isCopied ? (
                                <>
                                  <Check className="h-3 w-3 text-emerald-600" />
                                  <span className="text-emerald-700">Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" />
                                  <span>Copy Prompt</span>
                                </>
                              )}
                            </button>
                          </div>

                          <pre className="whitespace-pre-wrap font-mono text-xs text-stone-700 leading-relaxed bg-white border border-stone-200/80 rounded-lg p-3">
                            {item.prompt}
                          </pre>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="mt-4 pt-4 border-t border-stone-200/80">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <label className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F294A]">
                      Step 2 · Paste Acquired Prompt Result to Complete Phase 0{p.step}
                    </label>
                    <span className="font-mono text-[10px] text-stone-400">
                      {draftValue.trim().length} / 150+ chars
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-500 mb-2">{rule?.requirementLabel}</p>

                  <textarea
                    rows={5}
                    value={draftValue}
                    onChange={(e) =>
                      setDraftOutputs((prev) => ({ ...prev, [p.step]: e.target.value }))
                    }
                    placeholder={rule?.placeholder}
                    className="w-full rounded-xl border border-stone-300 bg-stone-50/70 p-3 font-mono text-xs text-stone-900 placeholder-stone-400 focus:border-[#0F294A] focus:bg-white focus:outline-none transition"
                  />

                  {errorMsg && (
                    <div className="mt-2 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-600" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[11px] text-stone-500">
                      {done
                        ? 'Verified deliverable saved and ready for IEEE Paper/Report/PPT synthesis.'
                        : 'Phase unlocks automatically upon passing result verification.'}
                    </span>

                    <button
                      type="button"
                      disabled={verifyingStep === p.step}
                      onClick={() => handleVerifyDeliverable(p.step)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
                        done
                          ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                          : 'bg-[#0F294A] text-white hover:bg-[#193d6b]'
                      }`}
                    >
                      <FileCheck className="h-3.5 w-3.5" />
                      {verifyingStep === p.step
                        ? 'Verifying & Saving...'
                        : done
                        ? 'Update Verified Result'
                        : user
                        ? `Verify Result & Complete Phase 0${p.step}`
                        : 'Sign In to Verify & Save'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'overview' && (
        <div className="space-y-6 animate-enter">
          <section className="rounded-2xl border border-cyan-200/85 bg-gradient-to-br from-cyan-500/[0.04] via-white/95 dark:via-[#0F172A]/95 to-sky-500/[0.02] p-6 shadow-xs">
            <div className="flex items-center gap-2.5 mb-2">
              <Icon3D type="neural-core" size={30} />
              <h2 className="text-base font-bold text-stone-900">Engineering Problem Statement</h2>
            </div>
            <p className="text-sm text-stone-700 leading-relaxed">{project.problemStatement}</p>
          </section>

          <section className="rounded-2xl border border-stone-200 bg-white p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <Icon3D type="blueprint-cube" size={30} />
              <h2 className="text-base font-bold text-stone-900">
                Bill of Materials (BOM) &amp; Toolchain
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-stone-200 font-mono text-[11px] uppercase text-stone-500">
                    <th className="py-2.5 pr-4">Category</th>
                    <th className="py-2.5 pr-4">Component / Tool</th>
                    <th className="py-2.5 pr-4">Specification</th>
                    <th className="py-2.5 text-right">Est. Cost</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {project.bom.map((row, idx) => (
                    <tr key={idx}>
                      <td className="py-3 pr-4 font-mono text-xs text-stone-500">{row.category}</td>
                      <td className="py-3 pr-4 font-semibold text-stone-900">{row.item}</td>
                      <td className="py-3 pr-4 text-xs text-stone-600">{row.spec}</td>
                      <td className="py-3 text-right font-mono text-xs text-stone-800">
                        {row.costInr > 0 ? `₹${row.costInr.toLocaleString('en-IN')}` : 'Free'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-2xl border border-stone-200 bg-white p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <Icon3D type="trophy-badge" size={30} />
              <h2 className="text-base font-bold text-stone-900">
                Panel Review &amp; Viva Preparation
              </h2>
            </div>
            <div className="divide-y divide-stone-100">
              {project.viva.map((item, idx) => (
                <div key={idx} className="py-3.5 first:pt-0 last:pb-0">
                  <p className="font-semibold text-sm text-stone-900">
                    Q{idx + 1}. {item.q}
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {tab === 'paper' && (
        <div className="space-y-6 animate-enter">
          <div className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#C2410C]">
                <Icon3D type="spark-ai" size={26} /> AI Deliverable Synthesis Engine
              </span>
              {allFourPhasesDone ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 font-mono text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="h-3.5 w-3.5" /> All 4 Phases Verified · Exports Unlocked
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 font-mono text-xs font-bold text-amber-900">
                  <Lock className="h-3.5 w-3.5" /> {completedSteps.length}/4 Phases Verified — Complete All 4 to Unlock
                </span>
              )}
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-stone-950">
              Generate Standard IEEE Paper, Branded A4 Report &amp; Presentation Deck
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-stone-600 leading-relaxed">
              Synthesizes your pasted Phase 01 (Literature), Phase 02 (Architecture), Phase 03 (Ablation Metrics), and Phase 04 (Abstract &amp; Viva) deliverables directly into official IEEE-formatted documents.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-3 rounded-2xl border border-stone-200 bg-[#FAF8F5] p-4">
              <div>
                <label className="block font-mono text-[10px] font-bold uppercase text-stone-500 mb-1">
                  1st Author / Presenter Name
                </label>
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="w-full rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs text-stone-900"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] font-bold uppercase text-stone-500 mb-1">
                  Department
                </label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs text-stone-900"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] font-bold uppercase text-stone-500 mb-1">
                  Organization / College
                </label>
                <input
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className="w-full rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs text-stone-900"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] font-bold uppercase text-stone-500 mb-1">
                  City, Country
                </label>
                <input
                  type="text"
                  value={cityCountry}
                  onChange={(e) => setCityCountry(e.target.value)}
                  className="w-full rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs text-stone-900"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] font-bold uppercase text-stone-500 mb-1">
                  Author Email / ORCID
                </label>
                <input
                  type="text"
                  value={authorEmail}
                  onChange={(e) => setAuthorEmail(e.target.value)}
                  className="w-full rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs text-stone-900"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] font-bold uppercase text-stone-500 mb-1">
                  Co-Authors (Optional)
                </label>
                <input
                  type="text"
                  value={coAuthors}
                  onChange={(e) => setCoAuthors(e.target.value)}
                  placeholder="e.g., Krishnakumar A, Guide Name"
                  className="w-full rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs text-stone-900"
                />
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Tilt3DCard maxTilt={5} className="rounded-2xl border border-stone-200 p-5 flex flex-col justify-between bg-white">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[#0F294A] font-bold text-sm">
                      <FileText className="h-4 w-4" />
                      <span>IEEE Conference Paper (US Letter .DOCX)</span>
                    </div>
                    <Icon3D type="blueprint-cube" size={28} />
                  </div>
                  <p className="mt-1.5 text-xs text-stone-600 leading-relaxed">
                    Formatted to standard <code className="font-mono">conference-template-letter</code> specs: Times New Roman, centered author header, italic Abstract/Keywords, two-column sections, and numbered <code className="font-mono">[1]</code> IEEE citations.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={!allFourPhasesDone || generatingDoc === 'paper'}
                  onClick={async () => {
                    setGeneratingDoc('paper');
                    await downloadIeeeConferencePaperDocx(project, phaseOutputs, authorMeta);
                    setGeneratingDoc(null);
                  }}
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F294A] py-2.5 text-xs font-bold text-white hover:bg-[#193d6b] transition disabled:opacity-45 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  {allFourPhasesDone
                    ? generatingDoc === 'paper'
                      ? 'Building IEEE Paper...'
                      : 'Download IEEE Conference Paper (.docx)'
                    : 'Complete All 4 Phases to Unlock'}
                </button>
              </Tilt3DCard>

              <Tilt3DCard maxTilt={5} className="rounded-2xl border border-stone-200 p-5 flex flex-col justify-between bg-white">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[#006272] font-bold text-sm">
                      <BookOpen className="h-4 w-4" />
                      <span>IEEE Branded Technical Report (A4 .DOCX)</span>
                    </div>
                    <Icon3D type="shield-verify" size={28} />
                  </div>
                  <p className="mt-1.5 text-xs text-stone-600 leading-relaxed">
                    Formatted to <code className="font-mono">Branded_Report_Template_A4</code>: IEEE Navy header bar, presenter metadata, Table of Contents, INR BOM table, and complete 4-phase verified execution log.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={!allFourPhasesDone || generatingDoc === 'report'}
                  onClick={async () => {
                    setGeneratingDoc('report');
                    await downloadIeeeBrandedReportDocx(project, phaseOutputs, authorMeta);
                    setGeneratingDoc(null);
                  }}
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#006272] py-2.5 text-xs font-bold text-white hover:bg-[#004d59] transition disabled:opacity-45 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  {allFourPhasesDone
                    ? generatingDoc === 'report'
                      ? 'Building A4 Report...'
                      : 'Download IEEE Technical Report (.docx)'
                    : 'Complete All 4 Phases to Unlock'}
                </button>
              </Tilt3DCard>

              <Tilt3DCard maxTilt={5} className="rounded-2xl border border-stone-200 p-5 flex flex-col justify-between bg-white">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[#002855] font-bold text-sm">
                      <Presentation className="h-4 w-4" />
                      <span>IEEE Presentation Deck — Blue Version (.PPTX)</span>
                    </div>
                    <Icon3D type="neural-core" size={28} />
                  </div>
                  <p className="mt-1.5 text-xs text-stone-600 leading-relaxed">
                    16:9 widescreen PowerPoint matching <code className="font-mono">IEEE-Presentation-Template-Blue-Version</code> with IEEE Navy slides, tagline footer, BOM table, and ablation benchmarks.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={!allFourPhasesDone || generatingDoc === 'ppt-blue'}
                  onClick={async () => {
                    setGeneratingDoc('ppt-blue');
                    await downloadIeeePresentationPptx(project, phaseOutputs, authorMeta, 'blue');
                    setGeneratingDoc(null);
                  }}
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#002855] py-2.5 text-xs font-bold text-white hover:bg-[#001d3d] transition disabled:opacity-45 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  {allFourPhasesDone
                    ? generatingDoc === 'ppt-blue'
                      ? 'Building Blue PPTX...'
                      : 'Download IEEE Blue Presentation (.pptx)'
                    : 'Complete All 4 Phases to Unlock'}
                </button>
              </Tilt3DCard>

              <Tilt3DCard maxTilt={5} className="rounded-2xl border border-stone-200 p-5 flex flex-col justify-between bg-white">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[#006272] font-bold text-sm">
                      <Presentation className="h-4 w-4" />
                      <span>IEEE Presentation Deck — Teal Version (.PPTX)</span>
                    </div>
                    <Icon3D type="rocket-stage" size={28} />
                  </div>
                  <p className="mt-1.5 text-xs text-stone-600 leading-relaxed">
                    16:9 widescreen PowerPoint matching <code className="font-mono">IEEE-Presentation-Template-Teal-Version</code> with IEEE Teal master chrome and all 4 verified phase summaries.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={!allFourPhasesDone || generatingDoc === 'ppt-teal'}
                  onClick={async () => {
                    setGeneratingDoc('ppt-teal');
                    await downloadIeeePresentationPptx(project, phaseOutputs, authorMeta, 'teal');
                    setGeneratingDoc(null);
                  }}
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#C2410C] py-2.5 text-xs font-bold text-white hover:bg-[#9a3412] transition disabled:opacity-45 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  {allFourPhasesDone
                    ? generatingDoc === 'ppt-teal'
                      ? 'Building Teal PPTX...'
                      : 'Download IEEE Teal Presentation (.pptx)'
                    : 'Complete All 4 Phases to Unlock'}
                </button>
              </Tilt3DCard>
            </div>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-stone-900">
                IEEE Double-Column LaTeX Starter (.TEX)
              </h2>
              <p className="text-xs text-stone-600 mt-1">
                Ready for Overleaf (pdfLaTeX) with IEEEtran formatting, tables, and references.
              </p>
            </div>
            <a
              href="/templates/buildtocite-ieee-template.tex"
              download="buildtocite-ieee-template.tex"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-bold text-stone-800 hover:border-[#0F294A] transition shrink-0"
            >
              <Download className="h-4 w-4" /> Download Raw .TEX Starter
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
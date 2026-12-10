'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ALL_PROJECTS, STREAM_META } from '@/data/projects';
import { supabase } from '@/lib/supabase';
import type { User } from '@supabase/supabase-js';
import {
  ArrowLeft,
  Download,
  CheckCircle2,
  Bookmark,
  BookmarkCheck,
  Square,
  CheckSquare,
  Sparkles,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

export default function ProjectBlueprintPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const project = ALL_PROJECTS.find((p) => p.slug === slug);

  const [tab, setTab] = useState<'overview' | 'phases' | 'paper'>('overview');
  const [user, setUser] = useState<User | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [syncing, setSyncing] = useState(false);
  const [openPromptStep, setOpenPromptStep] = useState<number | null>(1);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    async function loadUserProgress() {
      if (!supabase || !slug) return;
      const { data: authData } = await supabase.auth.getUser();
      const currentUser = authData.user ?? null;
      setUser(currentUser);

      if (currentUser) {
        const { data } = await supabase
          .from('saved_projects')
          .select('completed_steps')
          .eq('user_id', currentUser.id)
          .eq('project_slug', slug)
          .maybeSingle();

        if (data) {
          setIsSaved(true);
          setCompletedSteps(Array.isArray(data.completed_steps) ? data.completed_steps : []);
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
    } else {
      await supabase.from('saved_projects').upsert({
        user_id: user.id,
        project_slug: slug,
        completed_steps: completedSteps,
      });
      setIsSaved(true);
    }
    setSyncing(false);
  };

  const handleToggleStep = async (stepNumber: number) => {
    if (!user) {
      router.push('/login');
      return;
    }
    if (!supabase) return;

    const nextSteps = completedSteps.includes(stepNumber)
      ? completedSteps.filter((s) => s !== stepNumber)
      : [...completedSteps, stepNumber].sort();

    setCompletedSteps(nextSteps);
    setIsSaved(true);

    await supabase.from('saved_projects').upsert(
      {
        user_id: user.id,
        project_slug: slug,
        completed_steps: nextSteps,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,project_slug' }
    );
  };

  const handleCopyPrompt = async (e: React.MouseEvent, id: string, promptText: string) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(promptText);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // fallback ignored
    }
  };

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-xl font-bold text-stone-900">Blueprint Not Found</h1>
        <Link href="/projects" className="mt-3 inline-block text-sm text-[#0F294A] hover:underline">
          ← Return to 125-Project Explorer
        </Link>
      </div>
    );
  }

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
              Saved to Workbench ({completedSteps.length}/4 Phases)
            </>
          ) : (
            <>
              <Bookmark className="h-4 w-4" />
              {user ? 'Save Blueprint to Tracker' : 'Sign In to Save & Track'}
            </>
          )}
        </button>
      </div>

      <div className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 mb-6 shadow-xs">
        <div className="flex flex-wrap items-center gap-2 mb-3 font-mono text-xs">
          <span className="rounded-md bg-[#0F294A] px-2.5 py-0.5 text-white font-semibold">
            {STREAM_META[project.stream].short}
          </span>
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

      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {[
          { id: 'overview', label: '1. Overview, BOM & Viva' },
          { id: 'phases', label: `2. 4-Phase Build Tracker & AI Prompts (${completedSteps.length}/4)` },
          { id: 'paper', label: '3. IEEE Publication Guide' },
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

      {tab === 'overview' && (
        <div className="space-y-6 animate-enter">
          <section className="rounded-2xl border border-stone-200 bg-white p-6">
            <h2 className="text-base font-bold text-stone-900 mb-2">Engineering Problem Statement</h2>
            <p className="text-sm text-stone-700 leading-relaxed">{project.problemStatement}</p>
          </section>

          <section className="rounded-2xl border border-stone-200 bg-white p-6">
            <h2 className="text-base font-bold text-stone-900 mb-4">
              Bill of Materials (BOM) &amp; Toolchain
            </h2>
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
            <h2 className="text-base font-bold text-stone-900 mb-4">
              Panel Review &amp; Viva Preparation
            </h2>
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

      {tab === 'phases' && (
        <div className="space-y-4 animate-enter">
          <div className="rounded-2xl border border-stone-200 bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-stone-700">
              {user
                ? 'Check off completed phases to sync to your account, or copy the AI prompts below each phase.'
                : 'Copy any ready-to-use AI prompt below to accelerate each build phase, or sign in to save progress.'}
            </span>
            <span className="font-mono font-bold text-[#0F294A] shrink-0">
              {Math.round((completedSteps.length / 4) * 100)}% Complete
            </span>
          </div>

          {project.phases.map((p) => {
            const done = completedSteps.includes(p.step);
            const isPromptsOpen = openPromptStep === p.step;

            return (
              <div
                key={p.step}
                className={`rounded-2xl border p-6 transition ${
                  done
                    ? 'border-emerald-300 bg-emerald-50/30'
                    : 'border-stone-200 bg-white'
                }`}
              >
                <div className="flex items-start gap-4">
                  <button
                    type="button"
                    onClick={() => handleToggleStep(p.step)}
                    title={done ? 'Mark phase incomplete' : 'Mark phase complete'}
                    className="mt-0.5 text-[#0F294A] cursor-pointer shrink-0"
                  >
                    {done ? (
                      <CheckSquare className="h-5 w-5 text-emerald-600" />
                    ) : (
                      <Square className="h-5 w-5 text-stone-400 hover:text-[#0F294A]" />
                    )}
                  </button>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#C2410C]">
                        {p.phase}
                      </span>
                      <button
                        type="button"
                        onClick={() => setOpenPromptStep(isPromptsOpen ? null : p.step)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-orange-200 bg-orange-50 px-2.5 py-1 text-[11px] font-bold text-[#C2410C] hover:bg-orange-100 transition cursor-pointer"
                      >
                        <Sparkles className="h-3 w-3" />
                        <span>AI Tool Prompts ({p.aiPrompts?.length || 0})</span>
                        {isPromptsOpen ? (
                          <ChevronUp className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>

                    <h3
                      className={`text-lg font-bold mt-1 ${
                        done ? 'line-through text-stone-500' : 'text-stone-950'
                      }`}
                    >
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm text-stone-600 leading-relaxed">{p.details}</p>

                    {isPromptsOpen && p.aiPrompts && p.aiPrompts.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-stone-200/80 space-y-3">
                        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-stone-500">
                          Ready-to-Paste Prompts for Recommended AI Tools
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
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'paper' && (
        <div className="space-y-5 animate-enter">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-stone-900">
                IEEE Double-Column LaTeX Starter
              </h2>
              <p className="text-xs text-stone-600 mt-1">
                Ready for Overleaf (pdfLaTeX) with IEEEtran formatting, tables, and references.
              </p>
            </div>
            <a
              href="/templates/buildtocite-ieee-template.tex"
              download="buildtocite-ieee-template.tex"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F294A] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#193d6b] transition shrink-0"
            >
              <Download className="h-4 w-4" /> Download .TEX Template
            </a>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-6">
            <h3 className="text-sm font-bold text-stone-900 mb-2">
              Framing Novelty for Peer Reviewers
            </h3>
            <p className="text-sm text-stone-700 leading-relaxed">{project.noveltyAngle}</p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-6">
            <h3 className="text-sm font-bold text-stone-900 mb-3">
              Required Experimental Plots &amp; Metrics
            </h3>
            <ul className="space-y-2">
              {project.metrics.map((m, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-stone-700">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-6">
            <h3 className="text-sm font-bold text-stone-900 mb-3">Recommended Venues</h3>
            <div className="flex flex-wrap gap-2">
              {project.targetVenues.map((v, idx) => (
                <span
                  key={idx}
                  className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-1 font-mono text-xs text-stone-700"
                >
                  {v}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

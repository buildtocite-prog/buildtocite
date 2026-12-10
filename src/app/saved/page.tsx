'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { ALL_PROJECTS, STREAM_META } from '@/data/projects';
import type { User } from '@supabase/supabase-js';
import { Bookmark, ArrowUpRight, Trash2, Compass } from 'lucide-react';

interface SavedRow {
  id: string;
  project_slug: string;
  completed_steps: number[];
  updated_at: string;
}

export default function SavedWorkbenchPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState<SavedRow[]>([]);

  useEffect(() => {
    async function loadSaved() {
      if (!supabase) {
        setLoading(false);
        return;
      }

      const { data: authData } = await supabase.auth.getUser();
      const currentUser = authData.user ?? null;
      setUser(currentUser);

      if (currentUser) {
        const { data } = await supabase
          .from('saved_projects')
          .select('*')
          .eq('user_id', currentUser.id)
          .order('updated_at', { ascending: false });

        if (data) setRows(data as SavedRow[]);
      }
      setLoading(false);
    }
    loadSaved();
  }, []);

  const handleRemove = async (slug: string) => {
    if (!supabase || !user) return;
    await supabase
      .from('saved_projects')
      .delete()
      .eq('user_id', user.id)
      .eq('project_slug', slug);
    setRows((prev) => prev.filter((r) => r.project_slug !== slug));
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-16 text-sm text-stone-500">
        Loading your saved workbench...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center animate-enter">
        <div className="rounded-3xl border border-stone-200 bg-white p-8 shadow-xs">
          <Bookmark className="h-8 w-8 text-[#0F294A] mx-auto mb-3" />
          <h1 className="text-xl font-extrabold text-stone-950">Sign in to view Saved Blueprints</h1>
          <p className="text-xs text-stone-600 mt-2 leading-relaxed">
            Create a free BuildToCite builder account to bookmark engineering projects and track your 4-phase IEEE build milestones.
          </p>
          <Link
            href="/login"
            className="mt-5 inline-flex items-center justify-center rounded-xl bg-[#0F294A] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#193d6b] transition"
          >
            Sign In or Create Account
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10 animate-enter">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#C2410C]">
            Personal Workbench · {user.email}
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-950 mt-1">
            Saved Blueprints &amp; Build Progress ({rows.length})
          </h1>
        </div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F294A] px-4 py-2 text-xs font-bold text-white hover:bg-[#193d6b] transition"
        >
          <Compass className="h-3.5 w-3.5" /> Browse More Blueprints
        </Link>
      </div>

      {rows.length === 0 ? (
        <div className="rounded-3xl border border-stone-200 bg-white p-12 text-center">
          <p className="text-base font-bold text-stone-900">Your workbench is empty</p>
          <p className="text-xs text-stone-500 mt-1 max-w-md mx-auto">
            Open any blueprint from the 125-project directory and click &ldquo;Save Blueprint to Tracker&rdquo; to monitor your progress here.
          </p>
          <Link
            href="/recommendations"
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-bold text-[#C2410C] hover:bg-orange-100 transition"
          >
            Find Recommended Projects →
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {rows.map((row) => {
            const project = ALL_PROJECTS.find((p) => p.slug === row.project_slug);
            if (!project) return null;
            const completed = row.completed_steps?.length || 0;
            const pct = Math.round((completed / 4) * 100);

            return (
              <div
                key={row.id}
                className="card-tactile rounded-2xl border border-stone-200 bg-white p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[11px] font-bold uppercase text-[#0F294A]">
                      {STREAM_META[project.stream].short}
                    </span>
                    <button
                      onClick={() => handleRemove(project.slug)}
                      title="Remove from saved"
                      className="text-stone-400 hover:text-red-600 transition cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-base font-bold text-stone-950 hover:text-[#0F294A] transition line-clamp-2"
                  >
                    {project.title}
                  </Link>

                  <div className="mt-4">
                    <div className="flex justify-between font-mono text-[11px] text-stone-600 mb-1">
                      <span>Phase Progress</span>
                      <span className="font-bold text-[#0F294A]">
                        {completed}/4 Phases ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-stone-100 overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between font-mono text-xs text-stone-500">
                  <span>
                    {project.costInr > 0 ? `~₹${project.costInr.toLocaleString('en-IN')}` : '₹0'} ·{' '}
                    {project.weeks}w
                  </span>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-0.5 font-sans font-bold text-[#C2410C]"
                  >
                    Continue Build <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

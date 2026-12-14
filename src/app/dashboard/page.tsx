'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { ALL_PROJECTS, ProjectBlueprint, STREAM_META, normalizeStreamCode } from '@/data/projects';
import { CAREER_ROADMAPS, CareerRoadmap } from '@/data/careers';
import {
  Play,
  FileText,
  Upload,
  Trash2,
  Download,
  CheckCircle2,
  Clock,
  FolderOpen,
  Award,
  Layers,
  GraduationCap,
  Briefcase,
  ArrowRight,
  Bookmark,
  Sparkles,
  RefreshCw,
  LogOut,
} from 'lucide-react';

interface ActiveProjectProgress {
  project: ProjectBlueprint;
  completedSteps: number;
  totalSteps: number;
  lastStepTitle: string;
}

interface ActiveCareerProgress {
  roadmap: CareerRoadmap;
  overallPercent: number;
  passedStages: number;
  bestScores: [number, number, number];
  capstoneSubmitted: boolean;
  nextStageNum: 1 | 2 | 3;
}

interface StoredFileItem {
  name: string;
  path: string;
  updatedAt: string;
  sizeKb: number;
  publicUrl?: string;
}

export default function DashboardPage() {
  const [avatarUrl, setAvatarUrl] = useState<string>('');
  const [userInitials, setUserInitials] = useState<string>('BD');

  useEffect(() => {
    try {
      const cached = JSON.parse(localStorage.getItem('btc_user_profile') || '{}');
      if (cached.avatar_url) setAvatarUrl(cached.avatar_url);
      if (cached.initials) setUserInitials(cached.initials);
    } catch {}
  }, []);
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [userName, setUserName] = useState<string>('Engineer');
  const [userEmail, setUserEmail] = useState<string>('');
  const [role, setRole] = useState<'student' | 'professional'>('student');
  const [streamLabel, setStreamLabel] = useState<string>('');
  const [designation, setDesignation] = useState<string>('');

  // Progress States
  const [activeProjects, setActiveProjects] = useState<ActiveProjectProgress[]>([]);
  const [savedProjects, setSavedProjects] = useState<ProjectBlueprint[]>([]);
  const [activeCareers, setActiveCareers] = useState<ActiveCareerProgress[]>([]);

  // Resume & File Vault States
  const [resumeFiles, setResumeFiles] = useState<StoredFileItem[]>([]);
  const [localResumeDraftExists, setLocalResumeDraftExists] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadMsg, setUploadMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    async function hydrateDashboard() {
      setLoading(true);
      let uid: string | null = null;

      if (supabase) {
        const { data } = await supabase.auth.getUser();
        const user = data.user;
        if (user) {
          uid = user.id;
          setUserId(user.id);
          setUserEmail(user.email || '');
          const meta = user.user_metadata || {};
        const meta = u.user_metadata || {};
        if (meta.avatar_url) setAvatarUrl(meta.avatar_url);
        const fName = (meta.first_name || (meta.full_name || '').trim().split(/\s+/)[0] || '').trim();
        const parts = (meta.full_name || '').trim().split(/\s+/);
        const lName = (meta.last_name || (parts.length > 1 ? parts[parts.length - 1] : '')).trim();
        const computedInit = (meta.initials || `${fName.charAt(0)}${lName.charAt(0)}`.toUpperCase() || fName.slice(0, 2).toUpperCase() || 'BT');
        setUserInitials(computedInit);
          if (meta.full_name) setUserName(meta.full_name);
          if (meta.role === 'professional') setRole('professional');
          if (meta.designation) setDesignation(meta.designation);
          const normStream = normalizeStreamCode(meta.stream);
          if (normStream && STREAM_META[normStream]) {
            setStreamLabel(STREAM_META[normStream].label);
          }

          // Load uploaded resumes from Supabase Storage bucket "resumes"
          await fetchUserResumes(user.id);
        }
      }

      // Scan localStorage for Student Project Progress & Saved Bookmarks
      const projList: ActiveProjectProgress[] = [];
      const bookmarkedSlugs = new Set<string>();

      try {
        const savedRaw = localStorage.getItem('btc_saved_projects');
        if (savedRaw) {
          const arr = JSON.parse(savedRaw);
          if (Array.isArray(arr)) arr.forEach((s: string) => bookmarkedSlugs.add(s));
        }

        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (!key) continue;

          // Match project phase tracker keys
          if (key.startsWith('btc_progress_') || key.startsWith('btc_project_')) {
            const slug = key.replace(/^btc_(progress|project)_/, '');
            const found = ALL_PROJECTS.find((p) => p.slug === slug || p.id === slug);
            if (found) {
              const rawVal = localStorage.getItem(key);
              const parsed = rawVal ? JSON.parse(rawVal) : {};
              const completedArr = Array.isArray(parsed)
                ? parsed
                : Array.isArray(parsed.completedSteps)
                ? parsed.completedSteps
                : Object.values(parsed).filter((v) => v === true);
              const count = Math.min(4, completedArr.length);
              const nextStep = found.phases[Math.min(count, 3)]?.phase || 'Phase 01 · Literature & Baseline';
              if (!projList.some((x) => x.project.id === found.id)) {
                projList.push({
                  project: found,
                  completedSteps: count,
                  totalSteps: 4,
                  lastStepTitle: nextStep,
                });
              }
            }
          }

          // Match Career Learning Studio progress keys
          if (key.startsWith('btc_career_learning_')) {
            const roleId = key.replace('btc_career_learning_', '');
            const roadmap = CAREER_ROADMAPS.find((r) => r.id === roleId);
            if (roadmap) {
              const rawVal = localStorage.getItem(key);
              if (rawVal) {
                const p = JSON.parse(rawVal);
                const s1 = p?.stages?.[1] || { bestScore: 0, passed: false };
                const s2 = p?.stages?.[2] || { bestScore: 0, passed: false };
                const s3 = p?.stages?.[3] || { bestScore: 0, passed: false };
                const passedCount = [s1.passed, s2.passed, s3.passed].filter(Boolean).length;
                const topicCount = Object.values(p?.completedTopics || {}).filter(Boolean).length;
                const capSub = Boolean(p?.capstoneSubmitted);
                const pct = Math.min(
                  100,
                  Math.round((topicCount / 15) * 30 + (passedCount / 3) * 55 + (capSub ? 15 : 0))
                );
                const nextStageNum: 1 | 2 | 3 = !s1.passed ? 1 : !s2.passed ? 2 : 3;

                if (pct > 0 || topicCount > 0 || s1.attempts > 0 || capSub) {
                  setActiveCareers((prev) =>
                    prev.some((x) => x.roadmap.id === roadmap.id)
                      ? prev
                      : [
                          ...prev,
                          {
                            roadmap,
                            overallPercent: pct,
                            passedStages: passedCount,
                            bestScores: [s1.bestScore || 0, s2.bestScore || 0, s3.bestScore || 0],
                            capstoneSubmitted: capSub,
                            nextStageNum,
                          },
                        ]
                  );
                }
              }
            }
          }
        }

        if (localStorage.getItem('btc_resume_draft') || localStorage.getItem('btc_ats_resume')) {
          setLocalResumeDraftExists(true);
        }
      } catch {
        // Ignore storage read issues
      }

      setActiveProjects(projList);
      setSavedProjects(
        ALL_PROJECTS.filter((p) => bookmarkedSlugs.has(p.slug) || bookmarkedSlugs.has(p.id))
      );
      setLoading(false);
    }

    hydrateDashboard();
  }, []);

  async function fetchUserResumes(uid: string) {
    if (!supabase) return;
    try {
      const { data, error } = await supabase.storage.from('resumes').list(uid, {
        limit: 20,
        sortBy: { column: 'updated_at', order: 'desc' },
      });
      if (!error && data) {
        const items: StoredFileItem[] = data
          .filter((f) => f.name && !f.name.startsWith('.'))
          .map((f) => {
            const fullPath = `${uid}/${f.name}`;
            const { data: urlData } = supabase!.storage.from('resumes').getPublicUrl(fullPath);
            return {
              name: f.name,
              path: fullPath,
              updatedAt: f.updated_at ? new Date(f.updated_at).toLocaleDateString() : 'Recent',
              sizeKb: Math.max(1, Math.round((f.metadata?.size || 12000) / 1024)),
              publicUrl: urlData?.publicUrl,
            };
          });
        setResumeFiles(items);
      }
    } catch {
      // Storage bucket fallback
    }
  }

  const handleUploadResume = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !supabase || !userId) return;

    setUploading(true);
    setUploadMsg(null);
    const cleanName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const filePath = `${userId}/${cleanName}`;

    const { error } = await supabase.storage.from('resumes').upload(filePath, file, {
      upsert: true,
    });

    if (error) {
      setUploadMsg(`Upload note: ${error.message}`);
    } else {
      setUploadMsg(`Uploaded "${file.name}" to your Resume Vault.`);
      await fetchUserResumes(userId);
    }
    setUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSignOut = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.push('/');
    router.refresh();
  };

  const handleDeleteResume = async (path: string) => {
    if (!supabase || !userId) return;
    await supabase.storage.from('resumes').remove([path]);
    await fetchUserResumes(userId);
  };

  // Determine primary "Continue Where You Stopped" target with explicit types
  const primaryCareer = activeCareers[0] || null;
  const primaryProjectProgress = activeProjects[0] || null;
  const primaryProjectBlueprint: ProjectBlueprint | null =
    primaryProjectProgress?.project || savedProjects[0] || null;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-10 space-y-8 animate-enter">
      {/* Top User Workspace Header */}
      <section className="rounded-3xl border border-slate-800 bg-gradient-to-br from-[#08172E] via-[#0F294A] to-[#163A66] p-6 sm:p-8 text-white shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/15 px-3 py-1 font-mono text-xs font-bold text-orange-300">
              {role === 'professional' ? (
                <>
                  <Briefcase className="h-3.5 w-3.5" /> PROFESSIONAL WORKSPACE DASHBOARD
                </>
              ) : (
                <>
                  <GraduationCap className="h-3.5 w-3.5" /> STUDENT ENGINEERING DASHBOARD
                </>
              )}
            </div>

                        <div className="flex items-center gap-4">
              {avatarUrl && !avatarUrl.startsWith('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAACg') ? (
                <img
                  src={avatarUrl}
                  alt="Profile Avatar"
                  className="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl object-cover border-2 border-orange-400/80 shadow-md shrink-0"
                />
              ) : (
                <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl bg-gradient-to-br from-[#EA580C] via-[#FF6B4A] to-[#2563EB] border-2 border-white/25 flex items-center justify-center text-white font-extrabold text-xl sm:text-2xl tracking-wider shadow-md shrink-0">
                  {userInitials}
                </div>
              )}
              <div>
                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              Welcome back, <span className="text-[#FF7A1A]">{userName}</span>
            </h1>
              </div>
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-400/40 bg-rose-500/15 px-3.5 py-1.5 text-xs font-bold text-rose-200 hover:bg-rose-500/25 transition cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" /> Sign Out
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-200">
              {userEmail} ·{' '}
              {role === 'professional'
                ? designation || 'Career Learning & ATS Resume Track'
                : streamLabel || '10 Engineering Streams · 250+ Blueprints'}
            </p>
          </div>

          {/* Continue Where You Stopped Quick-Resume Card */}
          <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xs p-4 sm:p-5 md:w-96 shrink-0 space-y-3">
            <div className="flex items-center justify-between font-mono text-[11px] font-bold text-orange-300">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" /> CONTINUE WHERE YOU STOPPED
              </span>
            </div>

            {role === 'professional' && primaryCareer ? (
              <>
                <div>
                  <div className="text-sm font-extrabold text-white">
                    {primaryCareer.roadmap.title}
                  </div>
                  <div className="text-xs text-slate-300 mt-0.5">
                    {primaryCareer.overallPercent}% Complete · Next: Stage 0
                    {primaryCareer.nextStageNum}
                  </div>
                </div>
                <Link
                  href={`/careers?track=${primaryCareer.roadmap.id}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#C2410C] transition"
                >
                  <Play className="h-3.5 w-3.5" /> Resume Career Roadmap →
                </Link>
              </>
            ) : role === 'student' && primaryProjectBlueprint ? (
              <>
                <div>
                  <div className="text-sm font-extrabold text-white line-clamp-1">
                    {primaryProjectBlueprint.title}
                  </div>
                  <div className="text-xs text-slate-300 mt-0.5">
                    {primaryProjectProgress
                      ? `${primaryProjectProgress.completedSteps}/4 Phases · ${primaryProjectProgress.lastStepTitle}`
                      : 'Bookmarked Capstone Blueprint'}
                  </div>
                </div>
                <Link
                  href={`/projects/${primaryProjectBlueprint.slug}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#C2410C] transition"
                >
                  <Play className="h-3.5 w-3.5" /> Continue Project Build →
                </Link>
              </>
            ) : (
              <>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {role === 'professional'
                    ? 'Pick any of the 20 engineering job roles to start your 3-stage AI learning path and assessment.'
                    : 'Choose a capstone blueprint across 10 engineering streams to launch your 4-phase IEEE build tracker.'}
                </p>
                <Link
                  href={role === 'professional' ? '/careers' : '/projects'}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#C2410C] transition"
                >
                  <Sparkles className="h-3.5 w-3.5" />{' '}
                  {role === 'professional' ? 'Start a Career Track →' : 'Explore 250+ Projects →'}
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Main 2-Column Dashboard Body: Progress Tracker (Left) + File & Resume Vault (Right) */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* LEFT 7 COLS: Active Learning / Project Progress */}
        <div className="lg:col-span-7 space-y-6">
          {role === 'professional' ? (
            <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase text-[#C2410C]">
                    Skill Verification Progress
                  </span>
                  <h2 className="text-xl font-extrabold text-stone-950">
                    Active Career Learning Tracks ({activeCareers.length})
                  </h2>
                </div>
                <Link
                  href="/careers"
                  className="text-xs font-bold text-[#0F294A] hover:underline inline-flex items-center gap-1"
                >
                  Browse All 20 Roles <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {loading ? (
                <div className="py-8 text-center text-xs text-stone-500">
                  Syncing your learning milestones...
                </div>
              ) : activeCareers.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-stone-300 bg-[#FAF8F5] p-6 text-center space-y-3">
                  <Layers className="h-7 w-7 text-[#0F294A] mx-auto" />
                  <h3 className="text-sm font-extrabold text-stone-950">
                    No active career roadmaps started yet
                  </h3>
                  <p className="text-xs text-stone-600 max-w-md mx-auto">
                    Select one of the 20 engineering roles (such as AI / ML Engineer or Data
                    Scientist) to unlock AI tutor prompts, 75 assessment questions, and capstone
                    verification.
                  </p>
                  <Link
                    href="/careers"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F294A] px-4 py-2 text-xs font-bold text-white hover:bg-[#193d6b]"
                  >
                    Open Career Roadmaps →
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {activeCareers.map((item) => (
                    <div
                      key={item.roadmap.id}
                      className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-4 sm:p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="font-mono text-[10px] font-bold text-[#C2410C]">
                            {item.roadmap.trackCode} · {item.roadmap.salaryRangeInr}
                          </span>
                          <h3 className="text-base font-extrabold text-stone-950">
                            {item.roadmap.title}
                          </h3>
                        </div>
                        {item.passedStages === 3 && item.capstoneSubmitted ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 font-mono text-[11px] font-bold text-emerald-800">
                            <Award className="h-3.5 w-3.5" /> Learning Completed
                          </span>
                        ) : (
                          <span className="rounded-full bg-blue-50 border border-blue-200 px-3 py-1 font-mono text-[11px] font-bold text-[#0F294A]">
                            {item.overallPercent}% Verified
                          </span>
                        )}
                      </div>

                      {/* Progress Bar */}
                      <div className="h-2 w-full rounded-full bg-stone-200 overflow-hidden">
                        <div
                          className="h-full bg-[#C2410C] transition-all"
                          style={{ width: `${item.overallPercent}%` }}
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600">
                        <span className="font-mono">
                          Scores: S1 {item.bestScores[0]}/25 · S2 {item.bestScores[1]}/25 · S3{' '}
                          {item.bestScores[2]}/25
                        </span>
                        <div className="flex items-center gap-3 font-bold">
                          <Link
                            href={`/resume?track=${item.roadmap.id}`}
                            className="text-[#0F294A] hover:underline"
                          >
                            ATS Resume
                          </Link>
                          <Link
                            href={`/careers?track=${item.roadmap.id}`}
                            className="text-[#C2410C] hover:underline inline-flex items-center gap-1"
                          >
                            Continue Stage 0{item.nextStageNum} →
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase text-[#C2410C]">
                    4-Phase Build &amp; IEEE Studio
                  </span>
                  <h2 className="text-xl font-extrabold text-stone-950">
                    In-Progress &amp; Saved Projects ({activeProjects.length + savedProjects.length})
                  </h2>
                </div>
                <Link
                  href="/projects"
                  className="text-xs font-bold text-[#0F294A] hover:underline inline-flex items-center gap-1"
                >
                  Explore 250+ Projects <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {activeProjects.length === 0 && savedProjects.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-stone-300 bg-[#FAF8F5] p-6 text-center space-y-3">
                  <Bookmark className="h-7 w-7 text-[#0F294A] mx-auto" />
                  <h3 className="text-sm font-extrabold text-stone-950">
                    No active or saved projects yet
                  </h3>
                  <p className="text-xs text-stone-600 max-w-md mx-auto">
                    Open any blueprint across our 10 engineering streams to track your 4 build
                    phases and generate your IEEE Paper, Report &amp; PPTX.
                  </p>
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F294A] px-4 py-2 text-xs font-bold text-white hover:bg-[#193d6b]"
                  >
                    Browse 10 Engineering Streams →
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {activeProjects.map((ap) => (
                    <div
                      key={ap.project.id}
                      className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-4 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-bold text-[#C2410C]">
                          {ap.project.id} · {ap.completedSteps}/4 Phases Completed
                        </span>
                        <span className="text-[11px] font-semibold text-stone-500">
                          {ap.lastStepTitle}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-extrabold text-stone-950">
                        {ap.project.title}
                      </h3>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-xs text-stone-500">
                          Est. BOM: ₹{ap.project.costInr.toLocaleString('en-IN')}
                        </span>
                        <Link
                          href={`/projects/${ap.project.slug}`}
                          className="text-xs font-bold text-[#0F294A] hover:underline"
                        >
                          Resume Build &amp; IEEE Export →
                        </Link>
                      </div>
                    </div>
                  ))}

                  {savedProjects.map((sp) => (
                    <div
                      key={sp.id}
                      className="rounded-2xl border border-stone-200 bg-white p-4 flex items-center justify-between gap-3"
                    >
                      <div>
                        <span className="font-mono text-[10px] font-bold text-[#0F294A]">
                          SAVED BLUEPRINT · {sp.id}
                        </span>
                        <h3 className="text-sm font-extrabold text-stone-950">{sp.title}</h3>
                      </div>
                      <Link
                        href={`/projects/${sp.slug}`}
                        className="shrink-0 rounded-xl bg-[#0F294A] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#193d6b]"
                      >
                        Open →
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* RIGHT 5 COLS: File & Resume Vault */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs space-y-5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase text-[#C2410C]">
                  Cloud Storage &amp; Drafts
                </span>
                <h2 className="text-xl font-extrabold text-stone-950">My Resumes &amp; Files</h2>
              </div>

              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx,.tex,.txt"
                  onChange={handleUploadResume}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F294A] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#193d6b] transition cursor-pointer disabled:opacity-50"
                >
                  {uploading ? (
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Upload className="h-3.5 w-3.5" />
                  )}
                  <span>{uploading ? 'Uploading...' : 'Upload Resume'}</span>
                </button>
              </div>
            </div>

            {uploadMsg && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-medium text-emerald-900">
                {uploadMsg}
              </div>
            )}

            {/* Active AI ATS Resume Studio Draft Card */}
            <div className="rounded-2xl border border-orange-200 bg-orange-50/50 p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#C2410C]">
                  <FileText className="h-3.5 w-3.5" /> AI ATS RESUME &amp; LATEX STUDIO
                </span>
                {localResumeDraftExists && (
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                    Draft Saved
                  </span>
                )}
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                Continue editing your ATS-scored resume, match keywords against all 20 job roles, or
                export an Overleaf-ready <code>.TEX</code> source file.
              </p>
              <Link
                href="/resume"
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#C2410C] py-2.5 text-xs font-bold text-white hover:bg-[#9a3412] transition"
              >
                Continue Editing ATS Resume →
              </Link>
            </div>

            {/* Uploaded Files List */}
            <div className="space-y-2.5">
              <div className="font-mono text-[11px] font-bold uppercase text-stone-500">
                Uploaded Resume Files ({resumeFiles.length})
              </div>

              {resumeFiles.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-stone-200 bg-[#FAF8F5] p-5 text-center space-y-1.5">
                  <FolderOpen className="h-6 w-6 text-stone-400 mx-auto" />
                  <p className="text-xs font-semibold text-stone-700">No uploaded files yet</p>
                  <p className="text-[11px] text-stone-500">
                    Upload your existing PDF, DOCX, or LaTeX (.TEX) resume above to store and
                    manage it here.
                  </p>
                </div>
              ) : (
                resumeFiles.map((file) => (
                  <div
                    key={file.path}
                    className="rounded-xl border border-stone-200 bg-[#FAF8F5] p-3 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-stone-900 truncate">{file.name}</div>
                      <div className="font-mono text-[10px] text-stone-500">
                        {file.sizeKb} KB · Updated {file.updatedAt}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {file.publicUrl && (
                        <a
                          href={file.publicUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Download / View"
                          className="rounded-lg border border-stone-200 bg-white p-1.5 text-stone-700 hover:border-[#0F294A] hover:text-[#0F294A]"
                        >
                          <Download className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <Link
                        href="/resume"
                        title="Open in ATS Studio"
                        className="rounded-lg border border-stone-200 bg-white px-2 py-1 text-[11px] font-bold text-[#0F294A] hover:border-[#0F294A]"
                      >
                        Edit
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDeleteResume(file.path)}
                        title="Delete file"
                        className="rounded-lg border border-stone-200 bg-white p-1.5 text-rose-600 hover:border-rose-400 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}




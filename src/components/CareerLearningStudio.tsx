'use client';

import { useEffect, useState, useRef } from 'react';
import { getRoleLearningProgram, StageAssessmentModule } from '@/data/careerAssessments';
import { Tilt3DCard, Ambient3DOrbitalCanvas, Icon3D, Icon3DType } from '@/components/ThreeDUIComponents';
import {
  Copy,
  Check,
  CheckCircle2,
  XCircle,
  Award,
  BookOpen,
  ClipboardCheck,
  RotateCcw,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';

interface StageAttemptRecord {
  bestScore: number;
  lastScore: number;
  passed: boolean;
  attempts: number;
  weakTopics: string[];
}

interface RoleProgressState {
  completedTopics: Record<string, boolean>;
  stages: Record<1 | 2 | 3, StageAttemptRecord>;
  capstoneEvidenceUrl: string;
  capstoneSummary: string;
  capstoneSubmitted: boolean;
}

const DEFAULT_PROGRESS: RoleProgressState = {
  completedTopics: {},
  stages: {
    1: { bestScore: 0, lastScore: 0, passed: false, attempts: 0, weakTopics: [] },
    2: { bestScore: 0, lastScore: 0, passed: false, attempts: 0, weakTopics: [] },
    3: { bestScore: 0, lastScore: 0, passed: false, attempts: 0, weakTopics: [] },
  },
  capstoneEvidenceUrl: '',
  capstoneSummary: '',
  capstoneSubmitted: false,
};

export default function CareerLearningStudio({ roleId }: { roleId: string }) {
  const program = getRoleLearningProgram(roleId);
  const storageKey = `btc_career_learning_${roleId}`;

  const [activeStageNum, setActiveStageNum] = useState<1 | 2 | 3>(1);
  const stageTopRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState<RoleProgressState>(DEFAULT_PROGRESS);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  // Quiz state for currently active stage
  const [quizOpen, setQuizOpen] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submittedQuiz, setSubmittedQuiz] = useState(false);
  const [evidenceInput, setEvidenceInput] = useState('');
  const [summaryInput, setSummaryInput] = useState('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as RoleProgressState;
        setProgress(parsed);
        setEvidenceInput(parsed.capstoneEvidenceUrl || '');
        setSummaryInput(parsed.capstoneSummary || '');
      } else {
        setProgress(DEFAULT_PROGRESS);
        setEvidenceInput('');
        setSummaryInput('');
      }
    } catch {
      setProgress(DEFAULT_PROGRESS);
    }
    setQuizOpen(false);
    setAnswers({});
    setSubmittedQuiz(false);
  }, [roleId, storageKey]);

  const saveProgress = (next: RoleProgressState) => {
    setProgress(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // ignore quota issues
    }
  };

  const activeStage: StageAssessmentModule =
    program.stages.find((s) => s.stageNumber === activeStageNum) || program.stages[0];

  const handleCopyPrompt = async () => {
    await navigator.clipboard.writeText(activeStage.aiTutorPrompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  const toggleActivity = (key: string) => {
    const next: RoleProgressState = {
      ...progress,
      completedTopics: {
        ...progress.completedTopics,
        [key]: !progress.completedTopics[key],
      },
    };
    saveProgress(next);
  };

  const handleGradeQuiz = () => {
    const qs = activeStage.questions;
    if (qs.length === 0) return;

    let score = 0;
    const weakSet = new Set<string>();
    qs.forEach((q) => {
      if (answers[q.id] === q.correctIndex) {
        score += q.marks;
      } else {
        weakSet.add(q.topic);
      }
    });

    const passed = score >= activeStage.passScore;
    const prevStage = progress.stages[activeStage.stageNumber];
    const next: RoleProgressState = {
      ...progress,
      stages: {
        ...progress.stages,
        [activeStage.stageNumber]: {
          bestScore: Math.max(prevStage.bestScore, score),
          lastScore: score,
          passed: prevStage.passed || passed,
          attempts: prevStage.attempts + 1,
          weakTopics: Array.from(weakSet),
        },
      },
    };
    saveProgress(next);
    setSubmittedQuiz(true);
  };

  const handleMoveToNextStage = () => {
    if (activeStageNum < 3) {
      const nextStage = (activeStageNum + 1) as 1 | 2 | 3;
      setActiveStageNum(nextStage);
      setQuizOpen(false);
      setSubmittedQuiz(false);
      setAnswers({});
      stageTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRetest = () => {
    setAnswers({});
    setSubmittedQuiz(false);
  };

  const handleSaveEvidence = (e: React.FormEvent) => {
    e.preventDefault();
    if (!evidenceInput.trim()) return;
    saveProgress({
      ...progress,
      capstoneEvidenceUrl: evidenceInput.trim(),
      capstoneSummary: summaryInput.trim(),
      capstoneSubmitted: true,
    });
  };

  // Compute completion dashboard metrics
  const totalActivities = program.stages.reduce((acc, s) => acc + s.activities.length, 0);
  const completedActivitiesCount = Object.values(progress.completedTopics).filter(Boolean).length;
  const passedStagesCount = ([1, 2, 3] as const).filter((n) => progress.stages[n].passed).length;

  const overallPercent = Math.round(
    ((completedActivitiesCount / Math.max(1, totalActivities)) * 30) +
      ((passedStagesCount / 3) * 55) +
      (progress.capstoneSubmitted ? 15 : 0)
  );

  const isLearningCompleted = passedStagesCount === 3 && progress.capstoneSubmitted;
  const stageRecord = progress.stages[activeStage.stageNumber];
  const answeredCount = activeStage.questions.filter((q) => answers[q.id] !== undefined).length;

  return (
    <div className="space-y-6 pt-2">
      {/* Skill Verification & Progress Dashboard */}
      <div className="relative overflow-hidden rounded-2xl border border-sky-400/20 bg-gradient-to-br from-[#08172E] to-[#112D54] p-5 sm:p-6 text-white shadow-md">        <Ambient3DOrbitalCanvas variant="career" className="hidden sm:block absolute -right-4 -top-4 h-36 w-36 opacity-55" />
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-orange-300">
              AI-Powered Career Learning &amp; Skill Verification
            </span>
            <div className="flex items-center gap-2.5 mt-1"><Icon3D type="spark-ai" size={32} /><h3 className="text-lg sm:text-xl font-extrabold text-white">
              {program.roleTitle} · Competency Dashboard
            </h3></div>
          </div>

          <div className="flex items-center gap-2">
            {isLearningCompleted ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-3 py-1 font-mono text-xs font-bold text-emerald-300">
                <Award className="h-3.5 w-3.5" /> Learning Completed (3/3 Stages + Capstone)
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 font-mono text-xs font-semibold text-slate-200">
                In Progress · {overallPercent}% Verified
              </span>
            )}
          </div>
        </div>

        {/* 4 Key Metrics with Interactive 3D Tilt & Isometric Icons */}
        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
          <Tilt3DCard maxTilt={8} glowColor="rgba(56, 189, 248, 0.28)" className="rounded-xl bg-gradient-to-br from-[#38BDF8]/12 via-white/[0.07] to-transparent border border-sky-300/20 p-3">
            <div className="flex items-center justify-between gap-1">
              <span className="font-mono text-[10px] uppercase text-slate-300">Stage Completion</span>
              <Icon3D type="rocket-stage" size={24} />
            </div>
            <div className="text-lg font-extrabold text-white mt-0.5">{overallPercent}%</div>
            <div className="text-[11px] text-slate-300">{passedStagesCount}/3 Assessments Passed</div>
          </Tilt3DCard>
          <Tilt3DCard maxTilt={8} glowColor="rgba(34, 211, 238, 0.28)" className="rounded-xl bg-gradient-to-br from-[#38BDF8]/12 via-white/[0.07] to-transparent border border-sky-300/20 p-3">
            <div className="flex items-center justify-between gap-1">
              <span className="font-mono text-[10px] uppercase text-slate-300">Topics Completed</span>
              <Icon3D type="blueprint-cube" size={24} />
            </div>
            <div className="text-lg font-extrabold text-white mt-0.5">
              {completedActivitiesCount}/{totalActivities}
            </div>
            <div className="text-[11px] text-slate-300">Syllabus Milestones</div>
          </Tilt3DCard>
          <Tilt3DCard maxTilt={8} glowColor="rgba(250, 204, 21, 0.28)" className="rounded-xl bg-gradient-to-br from-[#38BDF8]/12 via-white/[0.07] to-transparent border border-sky-300/20 p-3">
            <div className="flex items-center justify-between gap-1">
              <span className="font-mono text-[10px] uppercase text-slate-300">Assessment Scores</span>
              <Icon3D type="trophy-badge" size={24} />
            </div>
            <div className="text-sm font-extrabold text-orange-300 mt-1 font-mono">
              S1:{progress.stages[1].bestScore}/25 · S2:{progress.stages[2].bestScore}/25 · S3:
              {progress.stages[3].bestScore}/25
            </div>
            <div className="text-[11px] text-slate-300">Pass Threshold: 20/25 (80%)</div>
          </Tilt3DCard>
          <Tilt3DCard maxTilt={8} glowColor="rgba(52, 211, 153, 0.28)" className="rounded-xl bg-gradient-to-br from-[#38BDF8]/12 via-white/[0.07] to-transparent border border-sky-300/20 p-3">
            <div className="flex items-center justify-between gap-1">
              <span className="font-mono text-[10px] uppercase text-slate-300">Capstone Evidence</span>
              <Icon3D type="shield-verify" size={24} />
            </div>
            <div className="text-sm font-extrabold text-emerald-300 mt-1">
              {progress.capstoneSubmitted ? 'Submitted ✓' : 'Pending Repo/Report'}
            </div>
            <div className="text-[11px] text-slate-300">Required for Stage 03</div>
          </Tilt3DCard>
        </div>

        <p className="text-[11px] text-slate-300 leading-relaxed border-t border-white/10 pt-3">
          <strong className="text-white">Verification Distinction:</strong> Passing all 3 stage
          assessments (≥80%) and submitting capstone evidence awards{' '}
          <span className="text-emerald-300 font-semibold">Learning Completed</span> status. Full{' '}
          <span className="text-orange-300 font-semibold">Industry-Ready</span> readiness further
          depends on live production code quality, communication, and interview defense.
        </p>
      </div>

      {/* 3-Stage Selector Tabs */}
      <div ref={stageTopRef} />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {program.stages.map((st) => {
          const rec = progress.stages[st.stageNumber];
          const isActive = activeStageNum === st.stageNumber;
          const stageIcon: Icon3DType =
            st.stageNumber === 1
              ? 'neural-core'
              : st.stageNumber === 2
              ? 'blueprint-cube'
              : 'rocket-stage';
          const stageWash =
            st.stageNumber === 1
              ? 'border-amber-400/80 dark:border-amber-500/45 bg-gradient-to-br from-amber-100/90 via-yellow-50/80 to-sky-100/75 dark:from-amber-500/[0.20] dark:via-[#0F172A]/95 dark:to-sky-950/60 hover:border-amber-500'
              : st.stageNumber === 2
              ? 'border-emerald-400/80 dark:border-emerald-500/45 bg-gradient-to-br from-emerald-100/90 via-teal-50/80 to-sky-100/75 dark:from-emerald-500/[0.20] dark:via-[#0F172A]/95 dark:to-teal-950/60 hover:border-emerald-500'
              : 'border-rose-400/80 dark:border-orange-500/45 bg-gradient-to-br from-rose-100/90 via-orange-50/80 to-amber-100/75 dark:from-rose-500/[0.20] dark:via-[#0F172A]/95 dark:to-orange-950/60 hover:border-rose-500';
          return (
            <button
              key={st.stageNumber}
              type="button"
              onClick={() => {
                setActiveStageNum(st.stageNumber);
                setQuizOpen(false);
                setSubmittedQuiz(false);
                setAnswers({});
              }}
              className={`text-left rounded-2xl border p-4 transition-colors cursor-pointer ${
                isActive
                  ? 'border-amber-500 bg-gradient-to-br from-amber-200/80 via-yellow-100/70 to-emerald-100/75 dark:from-amber-500/30 dark:via-[#0F172A] dark:to-emerald-950/80 ring-2 ring-amber-400/40'
                  : stageWash
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold text-[#C2410C]">
                  <Icon3D type={stageIcon} size={24} />
                  STAGE 0{st.stageNumber} · {st.duration}
                </span>
                {rec.passed ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                    <CheckCircle2 className="h-3 w-3" /> {rec.bestScore}/25
                  </span>
                ) : (
                  <span className="font-mono text-[10px] font-semibold text-stone-500">
                    {rec.attempts > 0 ? `Best: ${rec.bestScore}/25` : 'Not Attempted'}
                  </span>
                )}
              </div>
              <div className="text-sm font-extrabold text-stone-950 dark:text-white">{st.title}</div>
              <div className="text-[11px] text-stone-500 mt-0.5">{st.subtitle}</div>
            </button>
          );
        })}
      </div>

      {/* Active Stage Syllabus + AI Tutor Prompt + Assessment Gate */}
      <div className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <span className="font-mono text-xs font-bold text-[#C2410C]">
              {activeStage.stageCode} ({activeStage.duration})
            </span>
            <h4 className="text-xl font-extrabold text-stone-950 mt-0.5">
              {activeStage.title} — {activeStage.subtitle}
            </h4>
          </div>
          <span className="rounded-lg bg-white border border-stone-200 px-3 py-1 font-mono text-xs font-bold text-[#0F294A]">
            Pass Requirement: {activeStage.passScore}/25 (80%)
          </span>
        </div>

        <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">{activeStage.overview}</p>

        {/* Interactive Syllabus Checklist */}
        <div className="space-y-2">
          <div className="font-mono text-[11px] font-bold uppercase text-stone-500">
            Learning Activities Checklist (Click to Mark Completed)
          </div>
          {activeStage.activities.map((act, idx) => {
            const actKey = `s${activeStage.stageNumber}-a${idx}`;
            const checked = Boolean(progress.completedTopics[actKey]);
            return (
              <button
                key={actKey}
                type="button"
                onClick={() => toggleActivity(actKey)}
                className={`w-full text-left flex items-start gap-2.5 rounded-xl border p-3 text-xs transition cursor-pointer ${
                  checked
                    ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950'
                    : 'border-stone-200 bg-white text-stone-800 hover:border-[#0F294A]'
                }`}
              >
                <CheckCircle2
                  className={`h-4 w-4 shrink-0 mt-0.5 ${
                    checked ? 'text-emerald-600' : 'text-stone-300'
                  }`}
                />
                <span className={checked ? 'line-through opacity-80' : ''}>{act}</span>
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-xs font-semibold text-emerald-950">
          <strong>Expected Deliverable:</strong> {activeStage.deliverable}
        </div>

        {/* AI Tutor Prompt Box */}
        <div className="rounded-2xl border border-slate-800 bg-[#08172E] p-4 sm:p-5 text-white space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-orange-300">
              <Sparkles className="h-4 w-4" />
              <span>
                Stage 0{activeStage.stageNumber} · {activeStage.aiTutorRole} Prompt
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopyPrompt}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#EA580C] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#C2410C] transition cursor-pointer"
            >
              {copiedPrompt ? (
                <>
                  <Check className="h-3.5 w-3.5" /> Copied Tutor Prompt
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" /> Copy AI Tutor Prompt
                </>
              )}
            </button>
          </div>
          <pre className="whitespace-pre-wrap font-mono text-[11px] text-slate-200 leading-relaxed max-h-48 overflow-y-auto bg-black/25 rounded-xl p-3 border border-white/10">
            {activeStage.aiTutorPrompt}
          </pre>
        </div>

        {/* Stage 03 Capstone Evidence Submission Gate */}
        {activeStage.stageNumber === 3 && (
          <form
            onSubmit={handleSaveEvidence}
            className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 sm:p-5 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#0F294A]">
                <ShieldCheck className="h-4 w-4 text-[#C2410C]" />
                <span>Stage 03 Mandatory Capstone Evidence Gate</span>
              </div>
              {progress.capstoneSubmitted && (
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                  Evidence Verified ✓
                </span>
              )}
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              A quiz score alone does not certify Stage 03 completion. Submit your GitHub repository,
              live deployment, or technical report URL along with your benchmark summary.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="url"
                required
                value={evidenceInput}
                onChange={(e) => setEvidenceInput(e.target.value)}
                placeholder="https://github.com/username/capstone-project"
                className="rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs text-stone-900 focus:border-[#0F294A] focus:outline-none"
              />
              <input
                type="text"
                required
                value={summaryInput}
                onChange={(e) => setSummaryInput(e.target.value)}
                placeholder="Quantified result (e.g., 96.2% F1, 95 ms p95 latency)"
                className="rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs text-stone-900 focus:border-[#0F294A] focus:outline-none"
              />
            </div>
            <div className="flex items-center justify-between gap-2">
              {progress.capstoneEvidenceUrl ? (
                <a
                  href={progress.capstoneEvidenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0F294A] hover:underline"
                >
                  View Submitted Evidence <ExternalLink className="h-3 w-3" />
                </a>
              ) : (
                <span />
              )}
              <button
                type="submit"
                className="rounded-xl bg-[#0F294A] px-4 py-2 text-xs font-bold text-white hover:bg-[#193d6b] transition cursor-pointer"
              >
                Save Capstone Evidence
              </button>
            </div>
          </form>
        )}

        {/* 25-Question Stage Assessment Section */}
        <div className="border-t border-stone-200 pt-4">
          {activeStage.questions.length === 0 ? (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
              <span>
                The 25-question verified assessment bank for <strong>{program.roleTitle}</strong>{' '}
                is queued in the next content batch. Use the customized Stage 0
                {activeStage.stageNumber} AI Tutor prompt above to practice now.
              </span>
            </div>
          ) : !quizOpen ? (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-stone-950">
                  <ClipboardCheck className="h-4 w-4 text-[#C2410C]" />
                  <span>
                    Stage 0{activeStage.stageNumber} Skill Verification Assessment (25 Questions)
                  </span>
                </div>
                <p className="text-xs text-stone-500 mt-0.5">
                  10 MCQ · 5 Technical · 5 Scenario · 5 Practical · Pass Mark: 20/25 (80%)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setQuizOpen(true)}
                className="rounded-xl bg-[#C2410C] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#9a3412] transition cursor-pointer"
              >
                {stageRecord.attempts > 0 ? 'Open / Retake 25-Question Assessment' : 'Start 25-Question Assessment'}
              </button>
            </div>
          ) : (
            <div className="space-y-4 rounded-2xl border border-stone-200 bg-white p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-100">
                <div>
                  <h5 className="text-base font-extrabold text-stone-950">
                    Stage 0{activeStage.stageNumber} Assessment ({answeredCount}/25 Answered)
                  </h5>
                  <p className="text-xs text-stone-500">
                    Minimum 20/25 (80%) required to pass this stage.
                  </p>
                </div>
                {submittedQuiz && (
                  <button
                    type="button"
                    onClick={handleRetest}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 px-3 py-1.5 text-xs font-bold text-stone-700 hover:border-[#0F294A] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Retake Assessment
                  </button>
                )}
              </div>

              {/* Result Banner after Grading */}
              {submittedQuiz && (
                <div
                  className={`rounded-2xl border p-4 space-y-2 ${
                    stageRecord.lastScore >= activeStage.passScore
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                      : 'border-rose-300 bg-rose-50 text-rose-950'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-extrabold">
                      Score: {stageRecord.lastScore} / 25 (
                      {Math.round((stageRecord.lastScore / 25) * 100)}%) —{' '}
                      {stageRecord.lastScore >= activeStage.passScore ? 'PASSED ✓' : 'NEEDS REVISION'}
                    </span>
                    <span className="font-mono text-xs font-bold">
                      Attempt #{stageRecord.attempts}
                    </span>
                  </div>
                  {stageRecord.weakTopics.length > 0 && (
                    <p className="text-xs">
                      <strong>Topics to Revise Before Retest:</strong>{' '}
                      {stageRecord.weakTopics.join(' · ')}
                    </p>
                  )}
                </div>
              )}

              {/* Questions List */}
              <div className="space-y-4 max-h-[620px] overflow-y-auto pr-1">
                {activeStage.questions.map((q, idx) => {
                  const chosen = answers[q.id];
                  const isCorrect = chosen === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className="rounded-xl border border-stone-200 bg-[#FAF8F5] p-4 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
                        <span className="font-bold text-[#0F294A]">
                          Q{idx + 1} · {q.type.toUpperCase()} · {q.topic}
                        </span>
                        <span className="rounded bg-white border border-stone-200 px-2 py-0.5 text-stone-600">
                          {q.difficulty} · 1 mark
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-stone-950">{q.question}</p>
                      <div className="grid gap-2">
                        {q.options.map((opt, oIdx) => {
                          const selected = chosen === oIdx;
                          let optStyle =
                            'border-stone-200 bg-white text-stone-800 hover:border-[#0F294A]';
                          if (submittedQuiz) {
                            if (oIdx === q.correctIndex) {
                              optStyle =
                                'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                            } else if (selected && oIdx !== q.correctIndex) {
                              optStyle = 'border-rose-400 bg-rose-50 text-rose-950';
                            }
                          } else if (selected) {
                            optStyle = 'border-[#0F294A] bg-blue-50 text-[#0F294A] font-semibold';
                          }

                          return (
                            <button
                              key={oIdx}
                              type="button"
                              disabled={submittedQuiz}
                              onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                              className={`w-full text-left rounded-lg border px-3 py-2 text-xs transition cursor-pointer ${optStyle}`}
                            >
                              <span className="font-mono font-bold mr-2">
                                {String.fromCharCode(65 + oIdx)}.
                              </span>
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {submittedQuiz && (
                        <div className="pt-1 text-xs flex items-start gap-2 text-stone-700">
                          {isCorrect ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                          )}
                          <span>
                            <strong>Explanation:</strong> {q.explanation}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {!submittedQuiz ? (
                <button
                  type="button"
                  disabled={answeredCount < 25}
                  onClick={handleGradeQuiz}
                  className="w-full rounded-xl bg-[#0F294A] py-3 text-xs sm:text-sm font-bold text-white hover:bg-[#193d6b] disabled:opacity-40 transition cursor-pointer"
                >
                  {answeredCount < 25
                    ? `Answer All 25 Questions to Submit (${answeredCount}/25 Completed)`
                    : 'Submit & Grade Stage Assessment (Pass Threshold: 20/25)'}
                </button>
              ) : (
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleRetest}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-bold text-stone-700 hover:border-[#0F294A] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Retake Stage 0{activeStage.stageNumber}
                  </button>

                  {stageRecord.passed && activeStage.stageNumber < 3 && (
                    <button
                      type="button"
                      onClick={handleMoveToNextStage}
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-emerald-700 transition shadow-sm cursor-pointer"
                    >
                      <span>Move to Stage {activeStage.stageNumber + 1}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}

                  {stageRecord.passed && activeStage.stageNumber === 3 && (
                    <a
                      href="/dashboard"
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-emerald-700 transition shadow-sm"
                    >
                      <span>View Verified Progress on Dashboard</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Also show Move to Next Stage button at bottom when returning to an already-passed stage */}
          {!quizOpen && stageRecord.passed && activeStage.stageNumber < 3 && (
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={handleMoveToNextStage}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 transition shadow-xs cursor-pointer"
              >
                <span>Stage 0{activeStage.stageNumber} Passed · Move to Stage {activeStage.stageNumber + 1}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


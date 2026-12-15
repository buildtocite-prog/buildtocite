'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import FolderReveal from '@/components/ui/folder-reveal';
import { ALL_PROJECTS, STREAM_META, StreamCode } from '@/data/projects';
import { supabase } from '@/lib/supabase';
import { Search, ArrowUpRight, SlidersHorizontal, Plus, Users, X } from 'lucide-react';

const DIFFICULTY_LABELS: Record<string, string> = {
  ALL: 'All Levels',
  mini_project: 'Mini Project',
  capstone: 'Final-Year Capstone',
  research_grade: 'Research Grade',
};

interface CommunityBlueprintRow {
  id: string;
  author_name: string;
  author_role: string;
  stream: StreamCode;
  title: string;
  subtitle: string;
  hardware_stack: string;
  novelty_angle: string;
  cost_inr: number;
  weeks: number;
  tags: string[];
}

function ExplorerInner() {
  const searchParams = useSearchParams();
  const [selectedStream, setSelectedStream] = useState<string>(
    searchParams.get('stream') || 'ALL'
  );
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('ALL');
  const [maxBudget, setMaxBudget] = useState<number>(15000);
  const [searchQuery, setSearchQuery] = useState<string>(searchParams.get('q') || '');

  const [communityProjects, setCommunityProjects] = useState<CommunityBlueprintRow[]>([]);
  const [showSubmitForm, setShowSubmitForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newSubtitle, setNewSubtitle] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newStream, setNewStream] = useState<StreamCode>('ECE');
  const [newStack, setNewStack] = useState('');
  const [newNovelty, setNewNovelty] = useState('');
  const [newCost, setNewCost] = useState<number>(2500);
  const [newWeeks, setNewWeeks] = useState<number>(8);
  const [newTags, setNewTags] = useState('');

  useEffect(() => {
    const s = searchParams.get('stream');
    const q = searchParams.get('q');
    if (s) setSelectedStream(s);
    if (q !== null) setSearchQuery(q);
  }, [searchParams]);

  useEffect(() => {
    async function loadCommunityBlueprints() {
      if (!supabase) return;
      const { data, error } = await supabase
        .from('community_blueprints')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) {
        setCommunityProjects(data as CommunityBlueprintRow[]);
      }
    }
    loadCommunityBlueprints();
  }, []);

  const handleCreateBlueprint = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setSubmitting(true);

    const parsedTags = newTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const { data, error } = await supabase
      .from('community_blueprints')
      .insert({
        author_name: newAuthor.trim() || 'Student Builder',
        author_role: newRole.trim() || 'Engineering Member',
        stream: newStream,
        title: newTitle.trim(),
        subtitle: newSubtitle.trim(),
        hardware_stack: newStack.trim(),
        novelty_angle: newNovelty.trim(),
        cost_inr: Number(newCost) || 0,
        weeks: Number(newWeeks) || 8,
        tags: parsedTags.length > 0 ? parsedTags : ['Community'],
      })
      .select()
      .single();

    setSubmitting(false);

    if (!error && data) {
      setCommunityProjects((prev) => [data as CommunityBlueprintRow, ...prev]);
      setNewTitle('');
      setNewSubtitle('');
      setNewAuthor('');
      setNewRole('');
      setNewStack('');
      setNewNovelty('');
      setNewTags('');
      setShowSubmitForm(false);
      setSelectedStream('COMMUNITY');
    }
  };

  const q = searchQuery.trim().toLowerCase();

  const filteredCore =
    selectedStream === 'COMMUNITY'
      ? []
      : ALL_PROJECTS.filter((p) => {
          const matchesStream = selectedStream === 'ALL' || p.stream === selectedStream;
          const matchesDiff = selectedDifficulty === 'ALL' || p.difficulty === selectedDifficulty;
          const matchesBudget = p.costInr <= maxBudget;
          const matchesQuery =
            !q ||
            p.title.toLowerCase().includes(q) ||
            p.subtitle.toLowerCase().includes(q) ||
            p.tags.some((t) => t.toLowerCase().includes(q)) ||
            p.branches.some((b) => b.toLowerCase().includes(q));

          return matchesStream && matchesDiff && matchesBudget && matchesQuery;
        });

  const filteredCommunity = communityProjects.filter((cp) => {
    const matchesStream =
      selectedStream === 'ALL' || selectedStream === 'COMMUNITY' || cp.stream === selectedStream;
    const matchesBudget = (cp.cost_inr || 0) <= maxBudget;
    const matchesQuery =
      !q ||
      cp.title.toLowerCase().includes(q) ||
      cp.subtitle.toLowerCase().includes(q) ||
      cp.hardware_stack.toLowerCase().includes(q) ||
      (cp.tags || []).some((t) => t.toLowerCase().includes(q));

    return matchesStream && matchesBudget && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 animate-enter">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[#C2410C] font-bold">
            Complete Engineering Index
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-950 mt-1">
            Project Explorer ({filteredCore.length + filteredCommunity.length} Blueprints)
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowSubmitForm(!showSubmitForm)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F294A] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#193d6b] transition cursor-pointer"
          >
            {showSubmitForm ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
            {showSubmitForm ? 'Close Form' : 'Post New Community Project'}
          </button>

          <Link
            href="/recommendations"
            className="inline-flex items-center gap-1.5 rounded-xl border border-orange-200 bg-orange-50 px-3.5 py-2 text-xs font-bold text-[#C2410C] hover:bg-orange-100 transition"
          >
            Match by Interests →
          </Link>
        </div>
      </div>

      {showSubmitForm && (
        <form
          onSubmit={handleCreateBlueprint}
          className="mb-7 rounded-2xl border border-orange-200 bg-white p-6 shadow-sm space-y-4 animate-enter"
        >
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase text-[#C2410C]">
                Community Blueprint Submission
              </span>
              <h2 className="text-base font-extrabold text-stone-950">
                Add a New Engineering Project to the Directory
              </h2>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <input
              type="text"
              required
              value={newAuthor}
              onChange={(e) => setNewAuthor(e.target.value)}
              placeholder="Your Name (e.g., Bhavankumar D)"
              className="rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-stone-900"
            />
            <input
              type="text"
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              placeholder="Branch / College (e.g., B.E. ECE)"
              className="rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-stone-900"
            />
            <select
              value={newStream}
              onChange={(e) => setNewStream(e.target.value as StreamCode)}
              className="rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-sm text-stone-900"
            >
              {(Object.entries(STREAM_META) as [StreamCode, (typeof STREAM_META)[StreamCode]][]).map(
                ([code, meta]) => (
                  <option key={code} value={code}>
                    {meta.label}
                  </option>
                )
              )}
            </select>
          </div>

          <input
            type="text"
            required
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Project Title (e.g., LoRaWAN + TinyML Wild Elephant Intrusion Alert Node)"
            className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-stone-900"
          />

          <input
            type="text"
            required
            value={newSubtitle}
            onChange={(e) => setNewSubtitle(e.target.value)}
            placeholder="One-line engineering summary of what the system builds and measures..."
            className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-stone-900"
          />

          <div className="grid gap-3 sm:grid-cols-3">
            <input
              type="text"
              required
              value={newStack}
              onChange={(e) => setNewStack(e.target.value)}
              placeholder="Hardware / Stack (e.g., ESP32-S3, SX1276, Edge Impulse)"
              className="rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-stone-900"
            />
            <input
              type="number"
              min={0}
              value={newCost}
              onChange={(e) => setNewCost(Number(e.target.value))}
              placeholder="Est. Cost in INR (0 for software)"
              className="rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-stone-900"
            />
            <input
              type="text"
              value={newTags}
              onChange={(e) => setNewTags(e.target.value)}
              placeholder="Tags (comma separated: LoRa, TinyML, ESP32)"
              className="rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-stone-900"
            />
          </div>

          <textarea
            required
            rows={2}
            value={newNovelty}
            onChange={(e) => setNewNovelty(e.target.value)}
            placeholder="Core technical novelty or improvement over existing work (used to generate Phase 01–04 AI prompts)..."
            className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-stone-900"
          />

          <button
            type="submit"
            disabled={submitting}
            className="rounded-xl bg-[#C2410C] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#9a3412] transition cursor-pointer"
          >
            {submitting ? 'Publishing Blueprint...' : 'Publish to Community Directory'}
          </button>
        </form>
      )}

      {/* Filter Toolbar */}
      <div className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-5 mb-7 shadow-xs space-y-4">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search keyword, branch (ECE, CSE, Mech), or tool..."
              className="w-full rounded-xl border border-stone-300 bg-stone-50 pl-10 pr-3 py-2 text-sm text-stone-900 placeholder-stone-400 focus:border-[#0F294A] focus:bg-white focus:outline-none transition"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3 py-2 text-sm text-stone-800 focus:border-[#0F294A] focus:bg-white focus:outline-none transition"
            >
              {Object.entries(DIFFICULTY_LABELS).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3 flex items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5">
            <SlidersHorizontal className="h-3.5 w-3.5 text-stone-500 shrink-0" />
            <div className="flex-1">
              <div className="flex justify-between font-mono text-[10px] text-stone-600">
                <span>Max BOM</span>
                <span>{maxBudget === 0 ? '₹0 Only' : `₹${maxBudget.toLocaleString('en-IN')}`}</span>
              </div>
              <input
                type="range"
                min={0}
                max={15000}
                step={500}
                value={maxBudget}
                onChange={(e) => setMaxBudget(Number(e.target.value))}
                className="w-full accent-[#0F294A] cursor-pointer"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          <button
            onClick={() => setSelectedStream('ALL')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              selectedStream === 'ALL'
                ? 'bg-[#0F294A] text-white'
                : 'border border-stone-200 bg-stone-50 text-stone-600 hover:border-stone-300 hover:text-stone-900'
            }`}
          >
            All ({ALL_PROJECTS.length + communityProjects.length})
          </button>

          {(Object.entries(STREAM_META) as [StreamCode, (typeof STREAM_META)[StreamCode]][]).map(
            ([code, meta]) => (
              <button
                key={code}
                onClick={() => setSelectedStream(code)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  selectedStream === code
                    ? 'bg-[#0F294A] text-white'
                    : 'border border-stone-200 bg-stone-50 text-stone-600 hover:border-stone-300 hover:text-stone-900'
                }`}
              >
                {meta.short} (25)
              </button>
            )
          )}

          <button
            onClick={() => setSelectedStream('COMMUNITY')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              selectedStream === 'COMMUNITY'
                ? 'bg-[#C2410C] text-white'
                : 'border border-orange-200 bg-orange-50 text-[#C2410C] hover:bg-orange-100'
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            Community ({communityProjects.length})
          </button>
        </div>
      </div>

      {/* Dedicated Community Projects Section with 3D FolderReveal */}
      {filteredCommunity.length > 0 && (
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-orange-100 text-[#C2410C]">
                <Users className="h-3.5 w-3.5" />
              </span>
              <h2 className="text-lg font-extrabold text-stone-950">
                Community-Submitted Blueprints ({filteredCommunity.length})
              </h2>
            </div>
            <span className="font-mono text-[11px] text-stone-500">
              Hover folder to fan blueprint docs · Click to open
            </span>
          </div>

          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 pt-4">
            {filteredCommunity.map((cp) => (
              <Link
                key={cp.id}
                href={`/projects/community-${cp.id}`}
                className="group block focus:outline-none"
              >
                <FolderReveal
                  color="brand"
                  size={300}
                  spread={56}
                  rotation={7}
                  label={STREAM_META[cp.stream]?.short || 'COMMUNITY'}
                  items={[
                    {
                      id: `${cp.id}-stack`,
                      color: '#fff7ed',
                      content: (
                        <div className="p-2.5 text-[10px] text-stone-800">
                          <div className="font-mono font-bold text-[#C2410C] uppercase">Hardware Stack</div>
                          <div className="mt-1 line-clamp-3 font-medium">{cp.hardware_stack}</div>
                        </div>
                      ),
                    },
                    {
                      id: `${cp.id}-phases`,
                      color: '#f8fafc',
                      content: (
                        <div className="p-2.5 text-[10px] text-stone-800">
                          <div className="font-mono font-bold text-[#0F294A] uppercase">4-Phase AI Tracker</div>
                          <div className="mt-1 text-stone-600">Literature · Build · Ablation · IEEE</div>
                        </div>
                      ),
                    },
                    {
                      id: `${cp.id}-meta`,
                      color: '#ffffff',
                      content: (
                        <div className="p-2.5 text-[10px] text-stone-800">
                          <div className="font-mono font-bold text-emerald-700 uppercase">By {cp.author_name}</div>
                          <div className="mt-1 line-clamp-2 text-stone-600">{cp.subtitle}</div>
                        </div>
                      ),
                    },
                  ]}
                  footer={
                    <div className="flex h-full flex-col justify-between text-white">
                      <div className="flex items-center justify-between gap-1">
                        <span className="rounded bg-black/20 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase">
                          By {cp.author_name}
                        </span>
                        <span className="font-mono text-[10px] font-semibold text-white/90">
                          {cp.cost_inr > 0 ? `~₹${cp.cost_inr.toLocaleString('en-IN')}` : '₹0'} · {cp.weeks || 8}w
                        </span>
                      </div>
                      <h3 className="text-sm font-extrabold leading-snug line-clamp-2 drop-shadow-xs">
                        {cp.title}
                      </h3>
                      <div className="flex items-center justify-between text-[11px] font-bold text-white/95">
                        <span className="truncate max-w-[170px] font-mono text-[10px]">
                          {(cp.tags || []).slice(0, 2).join(' · ')}
                        </span>
                        <span className="inline-flex items-center gap-0.5 shrink-0">
                          Open <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  }
                />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Core 125 Curated Blueprints Section with 3D FolderReveal */}
      {selectedStream !== 'COMMUNITY' && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-extrabold text-stone-950">
              Curated Engineering Blueprints ({filteredCore.length})
            </h2>
            <span className="hidden sm:inline font-mono text-[11px] text-stone-500">
              Hover folder to fan blueprint files · Click to launch
            </span>
          </div>

          {filteredCore.length === 0 ? (
            <div className="rounded-2xl border border-stone-200 bg-white p-12 text-center">
              <p className="text-sm font-semibold text-stone-800">
                No curated blueprints matched your active filters.
              </p>
              <button
                onClick={() => {
                  setSelectedStream('ALL');
                  setSelectedDifficulty('ALL');
                  setMaxBudget(15000);
                  setSearchQuery('');
                }}
                className="mt-3 rounded-lg border border-stone-300 px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 pt-4">
              {filteredCore.map((project) => {
                const folderColor =
                  project.difficulty === 'research_grade'
                    ? 'brand'
                    : project.difficulty === 'capstone'
                    ? 'blue'
                    : 'green';

                return (
                  <Link
                    key={project.id}
                    href={`/projects/${project.slug}`}
                    className="group block focus:outline-none"
                  >
                    <FolderReveal
                      color={folderColor}
                      size={300}
                      spread={56}
                      rotation={7}
                      label={STREAM_META[project.stream].short}
                      items={[
                        {
                          id: `${project.id}-ieee`,
                          color: '#f8fafc',
                          content: (
                            <div className="p-2.5 text-[10px] text-stone-800">
                              <div className="font-mono font-bold text-[#0F294A] uppercase">
                                IEEE Paper &amp; PPT
                              </div>
                              <div className="mt-1 line-clamp-3 text-stone-600">
                                Auto-exports .docx Conference Paper, A4 Report &amp; .pptx Deck
                              </div>
                            </div>
                          ),
                        },
                        {
                          id: `${project.id}-phases`,
                          color: '#fff7ed',
                          content: (
                            <div className="p-2.5 text-[10px] text-stone-800">
                              <div className="font-mono font-bold text-[#C2410C] uppercase">
                                4-Phase AI Tracker
                              </div>
                              <div className="mt-1 line-clamp-3 text-stone-600">
                                {project.phases.map((ph) => ph.title).slice(0, 2).join(' · ')}
                              </div>
                            </div>
                          ),
                        },
                        {
                          id: `${project.id}-summary`,
                          color: '#ffffff',
                          content: (
                            <div className="p-2.5 text-[10px] text-stone-800">
                              <div className="font-mono font-bold text-emerald-700 uppercase">
                                {DIFFICULTY_LABELS[project.difficulty]}
                              </div>
                              <div className="mt-1 line-clamp-3 text-stone-600">
                                {project.subtitle}
                              </div>
                            </div>
                          ),
                        },
                      ]}
                      footer={
                        <div className="flex h-full flex-col justify-between text-white">
                          <div className="flex items-center justify-between gap-1">
                            <span className="rounded bg-black/25 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase">
                              {DIFFICULTY_LABELS[project.difficulty]}
                            </span>
                            <span className="font-mono text-[10px] font-semibold text-white/95">
                              {project.costInr > 0
                                ? `~₹${project.costInr.toLocaleString('en-IN')}`
                                : '₹0'}{' '}
                              · {project.weeks}w
                            </span>
                          </div>

                          <h3 className="text-sm font-extrabold leading-snug line-clamp-2 drop-shadow-xs">
                            {project.title}
                          </h3>

                          <div className="flex items-center justify-between text-[11px] font-bold text-white/95">
                            <span className="truncate max-w-[180px] font-mono text-[10px]">
                              {project.tags.slice(0, 3).join(' · ')}
                            </span>
                            <span className="inline-flex items-center gap-0.5 shrink-0">
                              Blueprint <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </span>
                          </div>
                        </div>
                      }
                    />
                  </Link>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-12 text-sm text-stone-500">Loading directory...</div>}>
      <ExplorerInner />
    </Suspense>
  );
}
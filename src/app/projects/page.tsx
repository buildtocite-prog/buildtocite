'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import FolderReveal, { FolderRevealColor } from '@/components/ui/folder-reveal';
import { CardDeck3DUnfold, DeckCardItem } from '@/components/Workspace3DCanvas';
import { ALL_PROJECTS, STREAM_META, StreamCode } from '@/data/projects';
import { supabase } from '@/lib/supabase';
import { Search, ArrowUpRight, SlidersHorizontal, Plus, Users, X, FolderOpen } from 'lucide-react';

const DIFFICULTY_LABELS: Record<string, string> = {
  ALL: 'All Levels',
  mini_project: 'Mini Project',
  capstone: 'Final-Year Capstone',
  research_grade: 'Research Grade',
};

const FOLDER_COLORS: FolderRevealColor[] = [
  'blue',
  'brand',
  'green',
  'slate',
  'manila',
  'blue',
  'brand',
  'green',
  'slate',
  'manila',
];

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

  // Show the 10-Folder 3D Reveal grid when "All (250)" is active and no search/filter narrows it
  const showTenStreamFolders =
    selectedStream === 'ALL' &&
    selectedDifficulty === 'ALL' &&
    maxBudget === 15000 &&
    !q;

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

  const streamEntries = Object.entries(STREAM_META) as [
    StreamCode,
    (typeof STREAM_META)[StreamCode],
  ][];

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
              {streamEntries.map(([code, meta]) => (
                <option key={code} value={code}>
                  {meta.label}
                </option>
              ))}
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

          {streamEntries.map(([code, meta]) => (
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
          ))}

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

      {/* VIEW A: 10 Stream Folders (when "All (250)" is active) */}
      {showTenStreamFolders ? (
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold text-stone-950">
                10 Engineering Stream Folders ({ALL_PROJECTS.length} Blueprints)
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">
                Hover a folder to preview sample blueprints, or tap <strong className="text-[#0F294A]">Tap to Reveal</strong> to unfold all 25 blueprints in that stream.
              </p>
            </div>
          </div>

          <div className="grid gap-x-6 gap-y-11 sm:grid-cols-2 lg:grid-cols-3 pt-4">
            {streamEntries.map(([code, meta], idx) => {
              const streamProjects = ALL_PROJECTS.filter((p) => p.stream === code);
              const sampleCards = streamProjects.slice(0, 3);
              const folderColor = FOLDER_COLORS[idx % FOLDER_COLORS.length];

              return (
                <div
                  key={code}
                  onClick={() => setSelectedStream(code)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedStream(code);
                    }
                  }}
                  className="group cursor-pointer focus:outline-none"
                >
                  <FolderReveal
                    color={folderColor}
                    size={305}
                    spread={56}
                    rotation={7}
                    label={`${meta.short} · ${streamProjects.length}`}
                    items={sampleCards.map((proj, cIdx) => ({
                      id: proj.id,
                      color: cIdx === 2 ? '#ffffff' : cIdx === 1 ? '#f8fafc' : '#fff7ed',
                      content: (
                        <div className="p-2.5 text-[10px] text-stone-800">
                          <div className="font-mono font-bold text-[#0F294A] uppercase truncate">
                            {proj.tags[0] || meta.short}
                          </div>
                          <div className="mt-1 font-bold text-stone-950 line-clamp-2 leading-tight">
                            {proj.title}
                          </div>
                          <div className="mt-1 font-mono text-[9px] text-stone-500">
                            {proj.costInr > 0 ? `₹${proj.costInr.toLocaleString('en-IN')}` : '₹0'} · {proj.weeks}w
                          </div>
                        </div>
                      ),
                    }))}
                    footer={
                      <div className="flex h-full flex-col justify-between text-white">
                        <div className="flex items-center justify-between gap-1">
                          <span className="rounded bg-black/25 px-2 py-0.5 font-mono text-[10px] font-bold uppercase">
                            {streamProjects.length} Blueprints
                          </span>
                          <span className="font-mono text-[10px] font-semibold text-white/90">
                            4-Phase AI + IEEE
                          </span>
                        </div>

                        <div>
                          <h3 className="text-base font-extrabold leading-snug drop-shadow-xs">
                            {meta.label}
                          </h3>
                          <p className="mt-0.5 text-[11px] text-white/85 line-clamp-1">
                            {sampleCards.map((s) => s.tags[0]).filter(Boolean).join(' · ')}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-1 border-t border-white/20 text-xs font-extrabold">
                          <span className="inline-flex items-center gap-1.5">
                            <FolderOpen className="h-3.5 w-3.5" /> Tap to Reveal
                          </span>
                          <span className="inline-flex items-center gap-0.5 font-mono text-[11px]">
                            25 <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </div>
                    }
                  />
                </div>
              );
            })}
          </div>

          {/* Also keep direct blueprint links accessible for quick scanning/SEO */}
          <div className="sr-only">
            {ALL_PROJECTS.slice(0, 5).map((p) => (
              <Link key={p.id} href={`/projects/${p.slug}`}>
                {p.title}
              </Link>
            ))}
          </div>
        </section>
      ) : (
        <>
          {/* VIEW B: Expanded 25 Blueprints in Selected Stream with Mild 3D Card Animation */}
          {filteredCommunity.length > 0 && (
            <section className="mb-10">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-orange-100 text-[#C2410C]">
                    <Users className="h-3.5 w-3.5" />
                  </span>
                  <h2 className="text-lg font-extrabold text-stone-950">
                    Community-Submitted Blueprints ({filteredCommunity.length})
                  </h2>
                </div>
                <span className="font-mono text-[11px] text-stone-500">
                  Includes AI-Verified 4-Phase Tracker
                </span>
              </div>

              <CardDeck3DUnfold className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredCommunity.map((cp, pIdx) => (
                  <DeckCardItem key={cp.id || pIdx} index={pIdx}>
                    <Link
                      key={cp.id}
                      href={`/projects/community-${cp.id}`}
                      className="card-tactile group flex flex-col justify-between rounded-2xl border border-orange-200/90 bg-gradient-to-b from-orange-50/40 to-white p-5 hover:border-[#C2410C]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="font-mono text-[11px] font-bold uppercase text-[#C2410C]">
                            COMMUNITY · {STREAM_META[cp.stream]?.short || 'ECE & EEE'}
                          </span>
                          <span className="rounded-md bg-orange-100 px-2 py-0.5 font-mono text-[10px] font-bold text-[#C2410C]">
                            By {cp.author_name}
                          </span>
                        </div>

                        <h3 className="text-base font-bold text-stone-950 group-hover:text-[#C2410C] transition line-clamp-2">
                          {cp.title}
                        </h3>
                        <p className="mt-2 text-xs text-stone-600 leading-relaxed line-clamp-3">
                          {cp.subtitle}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {(cp.tags || []).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-orange-200/80 bg-white px-2 py-0.5 font-mono text-[10px] text-stone-700"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 pt-3 border-t border-stone-100 flex items-center justify-between font-mono text-xs text-stone-500">
                        <span>
                          {cp.cost_inr > 0 ? `~₹${cp.cost_inr.toLocaleString('en-IN')}` : '₹0 (Software)'} ·{' '}
                          {cp.weeks || 8}w
                        </span>
                        <span className="inline-flex items-center gap-0.5 font-sans font-bold text-[#C2410C]">
                          Open Tracker <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </Link>
                  </DeckCardItem>
                ))}
              </CardDeck3DUnfold>
            </section>
          )}

          {selectedStream !== 'COMMUNITY' && (
            <section>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h2 className="text-lg font-extrabold text-stone-950">
                  {selectedStream !== 'ALL' && STREAM_META[selectedStream as StreamCode]
                    ? `${STREAM_META[selectedStream as StreamCode].label} (${filteredCore.length} Blueprints)`
                    : `Curated Engineering Blueprints (${filteredCore.length})`}
                </h2>

                {selectedStream !== 'ALL' && (
                  <button
                    type="button"
                    onClick={() => setSelectedStream('ALL')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-bold text-stone-700 hover:border-[#0F294A] hover:text-[#0F294A] transition cursor-pointer"
                  >
                    ← Back to All 10 Folders
                  </button>
                )}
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
                <CardDeck3DUnfold className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {filteredCore.map((project, pIdx) => (
                    <DeckCardItem key={project.slug || project.id || pIdx} index={pIdx}>
                      <Link
                        key={project.id}
                        href={`/projects/${project.slug}`}
                        className="card-tactile group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 hover:border-[#0F294A]"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="font-mono text-[11px] font-bold uppercase text-[#0F294A]">
                              {STREAM_META[project.stream].short}
                            </span>
                            <span
                              className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${
                                project.difficulty === 'research_grade'
                                  ? 'bg-orange-50 text-[#C2410C] border border-orange-200'
                                  : project.difficulty === 'capstone'
                                  ? 'bg-blue-50 text-[#0F294A] border border-blue-200'
                                  : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              }`}
                            >
                              {DIFFICULTY_LABELS[project.difficulty]}
                            </span>
                          </div>

                          <h3 className="text-base font-bold text-stone-950 group-hover:text-[#0F294A] transition line-clamp-2">
                            {project.title}
                          </h3>
                          <p className="mt-2 text-xs text-stone-600 leading-relaxed line-clamp-3">
                            {project.subtitle}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md border border-stone-200 bg-stone-50 px-2 py-0.5 font-mono text-[10px] text-stone-600"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-5 pt-3 border-t border-stone-100 flex items-center justify-between font-mono text-xs text-stone-500">
                          <span>
                            {project.costInr > 0
                              ? `~₹${project.costInr.toLocaleString('en-IN')}`
                              : '₹0 (Software)'}{' '}
                            · {project.weeks}w
                          </span>
                          <span className="inline-flex items-center gap-0.5 font-sans font-bold text-[#0F294A]">
                            Blueprint <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </Link>
                    </DeckCardItem>
                  ))}
                </CardDeck3DUnfold>
              )}
            </section>
          )}
        </>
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
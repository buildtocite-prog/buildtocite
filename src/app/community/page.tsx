'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { ChevronUp, Plus, ShieldCheck, ExternalLink } from 'lucide-react';

interface ShowcasePost {
  id: string;
  category: string;
  title: string;
  author_name: string;
  author_role: string;
  body: string;
  tags: string[];
  upvotes: number;
  is_verified: boolean;
  repo_url?: string;
}

const FALLBACK_POSTS: ShowcasePost[] = [
  {
    id: 'p1',
    category: 'Published Paper',
    title: 'Accepted our STM32 Sensorless FOC BLDC Motor Paper at IEEE INDICON',
    author_name: 'Karthik R.',
    author_role: 'B.E. EEE · Anna University',
    body: 'Used the BuildToCite Phase 03 ablation guide to benchmark sliding-mode observer torque ripple against Hall-sensor baselines across 500–3000 RPM.',
    tags: ['STM32', 'FOC', 'IEEE'],
    upvotes: 28,
    is_verified: true,
    repo_url: 'https://github.com',
  },
  {
    id: 'p2',
    category: 'Working Build',
    title: 'ESP32-S3 Edge-AI Bearing Fault Classifier Running at 9.4 ms Inference',
    author_name: 'Priya S.',
    author_role: 'B.E. ECE · Coimbatore',
    body: 'Quantized our 1D-CNN model to INT8 using ESP-NN and mounted the ADXL345 accelerometer on a 0.5 HP induction motor test rig.',
    tags: ['ESP32-S3', 'TinyML', 'Embedded C'],
    upvotes: 19,
    is_verified: true,
  },
];

export default function CommunityPage() {
  const [posts, setPosts] = useState<ShowcasePost[]>(FALLBACK_POSTS);
  const [upvoted, setUpvoted] = useState<Set<string>>(new Set());
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [role, setRole] = useState('');
  const [body, setBody] = useState('');
  const [tags, setTags] = useState('');

  useEffect(() => {
    async function loadPosts() {
      if (!supabase) return;
      const { data, error } = await supabase
        .from('community_posts')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data && data.length > 0) {
        setPosts(data as ShowcasePost[]);
      }
    }
    loadPosts();
  }, []);

  const handleUpvote = async (post: ShowcasePost) => {
    const has = upvoted.has(post.id);
    const nextCount = post.upvotes + (has ? -1 : 1);

    setUpvoted((prev) => {
      const next = new Set(prev);
      if (has) next.delete(post.id);
      else next.add(post.id);
      return next;
    });

    setPosts((list) =>
      list.map((p) => (p.id === post.id ? { ...p, upvotes: nextCount } : p))
    );

    if (supabase && !post.id.startsWith('p') && !post.id.startsWith('local-')) {
      await supabase
        .from('community_posts')
        .update({ upvotes: nextCount })
        .eq('id', post.id);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const parsedTags = tags.split(',').map((t) => t.trim()).filter(Boolean);

    if (supabase) {
      const { data, error } = await supabase
        .from('community_posts')
        .insert({
          author_name: author || 'Student Builder',
          author_role: role || 'Engineering Member',
          category: 'Project Showcase',
          title,
          body,
          tags: parsedTags,
          upvotes: 1,
        })
        .select()
        .single();

      if (!error && data) {
        setPosts([data as ShowcasePost, ...posts]);
        setSaving(false);
        setTitle('');
        setAuthor('');
        setRole('');
        setBody('');
        setTags('');
        setShowForm(false);
        return;
      }
    }

    const localPost: ShowcasePost = {
      id: `local-${Date.now()}`,
      category: 'Project Showcase',
      title,
      author_name: author || 'Student Builder',
      author_role: role || 'Engineering Member',
      body,
      tags: parsedTags,
      upvotes: 1,
      is_verified: false,
    };
    setPosts([localPost, ...posts]);
    setSaving(false);
    setTitle('');
    setAuthor('');
    setRole('');
    setBody('');
    setTags('');
    setShowForm(false);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10 animate-enter">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[#C2410C] font-semibold">
            Builder Showcase
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
            Community Prototypes &amp; Paper Milestones
          </h1>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E3A5F] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#162c49] transition cursor-pointer"
        >
          <Plus className="h-4 w-4" /> {showForm ? 'Close' : 'Share Your Build'}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleCreate}
          className="mb-6 rounded-2xl border border-stone-300 bg-white p-6 space-y-4 shadow-xs animate-enter"
        >
          <h2 className="text-base font-bold text-stone-900">Post a Milestone or Question</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <input
              type="text"
              required
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Your Name (e.g., Bhavankumar D)"
              className="rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-stone-900"
            />
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Branch / College (e.g., B.E. ECE)"
              className="rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-stone-900"
            />
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="Tags (e.g., STM32, IEEE, RAG)"
              className="rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-stone-900"
            />
          </div>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title of your prototype, experiment, or paper acceptance..."
            className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-stone-900"
          />
          <textarea
            required
            rows={3}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Share benchmark numbers, hardware setup, or debugging notes..."
            className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-stone-900"
          />
          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-[#1E3A5F] px-5 py-2 text-xs font-semibold text-white hover:bg-[#162c49] cursor-pointer"
          >
            {saving ? 'Publishing...' : 'Publish to Showcase'}
          </button>
        </form>
      )}

      <div className="space-y-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="card-tactile rounded-2xl border border-stone-200 bg-white p-5 flex gap-4"
          >
            <button
              onClick={() => handleUpvote(post)}
              className={`flex flex-col items-center justify-center h-14 w-12 rounded-xl border shrink-0 transition cursor-pointer ${
                upvoted.has(post.id)
                  ? 'border-[#1E3A5F] bg-[#1E3A5F]/10 text-[#1E3A5F]'
                  : 'border-stone-200 bg-stone-50 text-stone-600 hover:border-stone-300'
              }`}
            >
              <ChevronUp className="h-4 w-4" />
              <span className="font-mono text-xs font-bold">{post.upvotes}</span>
            </button>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 text-xs mb-1">
                <span className="rounded-md bg-stone-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-stone-700">
                  {post.category}
                </span>
                {post.is_verified && (
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                    <ShieldCheck className="h-3.5 w-3.5" /> Verified Build
                  </span>
                )}
                <span className="text-stone-500">
                  by <strong className="text-stone-800">{post.author_name}</strong> · {post.author_role}
                </span>
              </div>
              <h3 className="text-base font-bold text-stone-900">{post.title}</h3>
              <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">{post.body}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {post.repo_url && (
                  <a
                    href={post.repo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs font-medium text-[#1E3A5F]"
                  >
                    <ExternalLink className="h-3 w-3" /> Source
                  </a>
                )}
                {post.tags?.map((t) => (
                  <span key={t} className="font-mono text-[11px] text-stone-500">
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

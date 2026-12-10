'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import type { User } from '@supabase/supabase-js';
import { MessageSquarePlus, Sparkles, Lock } from 'lucide-react';

interface CommunityPost {
  id: string;
  author_name: string;
  author_role: string;
  stream: string;
  title: string;
  summary: string;
  github_or_doi: string;
}

const SEED_POSTS: CommunityPost[] = [
  {
    id: 'seed-1',
    author_name: 'Karthik R.',
    author_role: 'Final Year ECE · Anna University',
    stream: 'ECE & EEE',
    title: 'ESP32-S3 Bearing Fault Detector Deployed on Induction Motor Rig',
    summary:
      'Used the BuildToCite INT8 1D-CNN blueprint. Achieved 9.4 ms inference and 96.8% accuracy across inner/outer race faults. Accepted at IEEE INDICON.',
    github_or_doi: 'https://github.com/buildtocite-prog/buildtocite',
  },
  {
    id: 'seed-2',
    author_name: 'Priya S.',
    author_role: 'M.Tech CSE · NIT Trichy',
    stream: 'CS & IT',
    title: 'Hybrid BM25 + ColBERT RAG for Indian Patent Search',
    summary:
      'Built with ₹0 hardware cost using Qdrant + BGE-M3. Cut hallucination rate by 41% on 5,000 IPO patent abstracts.',
    github_or_doi: '10.1109/ACCESS.2025.00142',
  },
];

function CommunityInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [user, setUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<CommunityPost[]>(SEED_POSTS);
  const [showForm, setShowForm] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [authorRole, setAuthorRole] = useState('');
  const [stream, setStream] = useState('ECE & EEE');
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [link, setLink] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function init() {
      if (!supabase) return;
      const { data: authData } = await supabase.auth.getUser();
      const currentUser = authData.user ?? null;
      setUser(currentUser);

      if (searchParams.get('share') === '1' && currentUser) {
        setShowForm(true);
      }

      const { data, error } = await supabase
        .from('community_posts')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data && data.length > 0) {
        setPosts(data as CommunityPost[]);
      }
    }
    init();
  }, [searchParams]);

  const handleShareClick = () => {
    if (!user) {
      router.push('/login?next=%2Fcommunity%3Fshare%3D1');
      return;
    }
    setShowForm(!showForm);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      router.push('/login?next=%2Fcommunity%3Fshare%3D1');
      return;
    }
    setSubmitting(true);

    const newEntry = {
      author_name: authorName.trim() || user.email?.split('@')[0] || 'Engineering Builder',
      author_role: authorRole.trim() || 'BuildToCite Member',
      stream,
      title: title.trim(),
      summary: summary.trim(),
      github_or_doi: link.trim(),
    };

    if (supabase) {
      const { data, error } = await supabase
        .from('community_posts')
        .insert(newEntry)
        .select()
        .single();

      if (!error && data) {
        setPosts((prev) => [data as CommunityPost, ...prev]);
        setSubmitting(false);
        setShowForm(false);
        setTitle('');
        setSummary('');
        setLink('');
        return;
      }
    }

    setPosts((prev) => [{ id: `local-${Date.now()}`, ...newEntry }, ...prev]);
    setSubmitting(false);
    setShowForm(false);
    setTitle('');
    setSummary('');
    setLink('');
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10 animate-enter">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[#C2410C] font-bold">
            Builder Showcase &amp; Publication Feed
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-950 mt-1">
            Community Prototypes &amp; Accepted Papers
          </h1>
        </div>
        <button
          onClick={handleShareClick}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0F294A] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#193d6b] transition cursor-pointer"
        >
          {user ? (
            <MessageSquarePlus className="h-4 w-4" />
          ) : (
            <Lock className="h-3.5 w-3.5 text-orange-300" />
          )}
          {showForm ? 'Close Form' : user ? 'Share Your Build' : 'Sign In to Share Your Build'}
        </button>
      </div>

      {showForm && user && (
        <form
          onSubmit={handleSubmit}
          className="mb-8 rounded-2xl border border-stone-200 bg-white p-6 space-y-4 shadow-xs animate-enter"
        >
          <h2 className="text-sm font-bold text-stone-900">Post Prototype or Paper Update</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            <input
              type="text"
              required
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="Your Name"
              className="rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-stone-900"
            />
            <input
              type="text"
              value={authorRole}
              onChange={(e) => setAuthorRole(e.target.value)}
              placeholder="Role / College (e.g., B.E. ECE)"
              className="rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-stone-900"
            />
            <select
              value={stream}
              onChange={(e) => setStream(e.target.value)}
              className="rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-sm text-stone-900"
            >
              <option>CS &amp; IT</option>
              <option>ECE &amp; EEE</option>
              <option>Mech &amp; Aero</option>
              <option>Civil &amp; Env</option>
              <option>Chem, Bio &amp; Textile</option>
            </select>
          </div>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Project or Paper Title"
            className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-stone-900"
          />
          <textarea
            required
            rows={3}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Share your hardware results, benchmark metrics, or conference acceptance..."
            className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-stone-900"
          />
          <input
            type="text"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="GitHub Repo URL or IEEE DOI (optional)"
            className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-stone-900"
          />
          <button
            type="submit"
            disabled={submitting}
            className="rounded-xl bg-[#C2410C] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#9a3412] transition cursor-pointer"
          >
            {submitting ? 'Publishing...' : 'Publish to Showcase'}
          </button>
        </form>
      )}

      <div className="space-y-4">
        {posts.map((post) => (
          <article key={post.id} className="rounded-2xl border border-stone-200 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#0F294A]">
                <Sparkles className="h-3.5 w-3.5 text-[#C2410C]" /> {post.stream}
              </span>
              <span className="text-xs text-stone-500">
                <strong className="text-stone-800">{post.author_name}</strong> · {post.author_role}
              </span>
            </div>
            <h2 className="text-lg font-bold text-stone-950">{post.title}</h2>
            <p className="mt-2 text-sm text-stone-600 leading-relaxed">{post.summary}</p>
            {post.github_or_doi && (
              <p className="mt-3 font-mono text-xs text-[#C2410C] break-all">
                Ref: {post.github_or_doi}
              </p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

export default function CommunityPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-5xl px-4 py-12 text-xs text-stone-500">Loading community...</div>}>
      <CommunityInner />
    </Suspense>
  );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('b2c_user', JSON.stringify({ name, email }));
    router.push('/recommendations');
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16 animate-enter">
      <div className="rounded-2xl border border-stone-200 bg-white p-7 shadow-xs">
        <p className="font-mono text-xs uppercase tracking-wider text-[#C2410C] font-semibold">
          Builder Profile
        </p>
        <h1 className="text-xl font-bold text-stone-900 mt-1">Sign in to BuildToCite</h1>
        <p className="text-xs text-stone-500 mt-1">
          Save your engineering stream, interest tags, and shortlisted IEEE blueprints.
        </p>

        <form onSubmit={handleContinue} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Bhavankumar D"
              className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-stone-900"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@college.edu.in"
              className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-stone-900"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-[#1E3A5F] py-2.5 text-sm font-semibold text-white hover:bg-[#162c49] transition cursor-pointer"
          >
            Continue to Personalized Recommendations
          </button>
        </form>
      </div>
    </div>
  );
}

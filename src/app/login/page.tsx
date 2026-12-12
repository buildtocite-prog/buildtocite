'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { STREAM_META, StreamCode } from '@/data/projects';
import {
  KeyRound,
  Mail,
  Sparkles,
  ShieldCheck,
  GraduationCap,
  Briefcase,
  Upload,
} from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [userType, setUserType] = useState<'student' | 'professional'>('student');

  const [firstName, setFirstName] = useState('');
  const [middleName, setMiddleName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [education, setEducation] = useState('B.E. / B.Tech');
  const [college, setCollege] = useState('');
  const [studyYear, setStudyYear] = useState('Final Year');
  const [stream, setStream] = useState<StreamCode>('ECE_EEE');

  const [designation, setDesignation] = useState('');
  const [experienceYears, setExperienceYears] = useState('2');
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      setMessage({ type: 'error', text: 'Supabase client is not configured.' });
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();
    setLoading(true);
    setMessage(null);

    if (mode === 'signin') {
      const { error } = await supabase.auth.signInWithPassword({
        email: normalizedEmail,
        password,
      });
      setLoading(false);
      if (error) {
        setMessage({ type: 'error', text: error.message });
      } else {
        router.replace('/');
        router.refresh();
      }
      return;
    }

    // Check if Mail ID is already registered under Student or Professional
    const { data: existingProfile } = await supabase
      .from('profiles')
      .select('role')
      .ilike('email', normalizedEmail)
      .maybeSingle();

    if (existingProfile) {
      setLoading(false);
      const registeredRole =
        existingProfile.role === 'professional' ? 'Professional' : 'Student';
      setMessage({
        type: 'error',
        text: `This Mail ID (${normalizedEmail}) is already registered as a ${registeredRole} account. One Mail ID cannot be used for both Student and Professional roles. Please switch to Login or use a different Mail ID.`,
      });
      return;
    }

    const fullName = [firstName.trim(), middleName.trim(), lastName.trim()]
      .filter(Boolean)
      .join(' ');

    let uploadedResumeUrl = '';
    let uploadedResumeName = '';

    if (userType === 'professional' && resumeFile) {
      uploadedResumeName = resumeFile.name;
      const safeName = `${Date.now()}-${resumeFile.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
      const { data: uploadData } = await supabase.storage
        .from('resumes')
        .upload(safeName, resumeFile, { upsert: true });

      if (uploadData?.path) {
        const { data: pubUrl } = supabase.storage.from('resumes').getPublicUrl(uploadData.path);
        uploadedResumeUrl = pubUrl.publicUrl;
      }
    }

    const metadataPayload =
      userType === 'student'
        ? {
            role: 'student',
            full_name: fullName,
            first_name: firstName.trim(),
            middle_name: middleName.trim(),
            last_name: lastName.trim(),
            education: education.trim(),
            college: college.trim(),
            study_year: studyYear,
            stream,
          }
        : {
            role: 'professional',
            full_name: fullName,
            first_name: firstName.trim(),
            middle_name: middleName.trim(),
            last_name: lastName.trim(),
            designation: designation.trim(),
            experience_years: Number(experienceYears) || 0,
            resume_url: uploadedResumeUrl,
            resume_filename: uploadedResumeName,
          };

    const { data, error } = await supabase.auth.signUp({
      email: normalizedEmail,
      password,
      options: { data: metadataPayload },
    });

    if (error) {
      setLoading(false);
      if (error.message.toLowerCase().includes('already registered')) {
        setMessage({
          type: 'error',
          text: `This Mail ID (${normalizedEmail}) is already registered. Each Mail ID can only belong to one role (Student or Professional). Please sign in via Login.`,
        });
      } else {
        setMessage({ type: 'error', text: error.message });
      }
      return;
    }

    if (data.user) {
      const { error: profileErr } = await supabase.from('profiles').upsert({
        id: data.user.id,
        email: normalizedEmail,
        ...metadataPayload,
      });

      if (profileErr && profileErr.code === '23505') {
        await supabase.auth.signOut();
        setLoading(false);
        setMessage({
          type: 'error',
          text: `This Mail ID (${normalizedEmail}) is already bound to another account role. Use a separate Mail ID for Student vs. Professional accounts.`,
        });
        return;
      }
    }

    setLoading(false);

    if (data.session) {
      router.replace('/');
      router.refresh();
    } else {
      const { error: signInErr } = await supabase.auth.signInWithPassword({
        email: normalizedEmail,
        password,
      });
      if (!signInErr) {
        router.replace('/');
        router.refresh();
      } else {
        setMessage({
          type: 'success',
          text: 'Account created! Switch to Login and sign in with your Mail ID & Password.',
        });
        setMode('signin');
      }
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 sm:py-12 animate-enter">
      <div className="grid overflow-hidden rounded-3xl border border-stone-200/90 bg-white shadow-xl lg:grid-cols-12">
        <div className="relative flex flex-col justify-between bg-[#08172E] p-7 sm:p-10 text-white lg:col-span-5 overflow-hidden">
          <img
            src="/images/login-banner.jpg"
            alt="BuildToCite Engineering & Career Workbench"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071428]/95 via-[#071428]/60 to-[#071428]/75" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/30 bg-orange-500/15 px-3 py-1 font-mono text-[11px] font-bold text-orange-300 backdrop-blur-xs">
              <ShieldCheck className="h-3.5 w-3.5" /> ROLE-VERIFIED ACCESS
            </span>
            <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold leading-tight text-white">
              Dedicated Workspaces for <span className="text-[#FF7A1A]">Students</span> &amp;{' '}
              <span className="text-sky-300">Professionals.</span>
            </h2>
          </div>

          <div className="relative z-10 mt-10 space-y-3 rounded-2xl border border-white/15 bg-[#071428]/80 p-4 backdrop-blur-md text-xs text-slate-200">
            <div>
              <p className="font-bold text-orange-300 mb-1">Student Track (1 Mail ID):</p>
              <p className="text-[11px] leading-relaxed">
                Stream Explorer → Project Blueprint → 4-Phase Builder → AI IEEE Report, Presentation &amp; Paper.
              </p>
            </div>
            <div className="border-t border-white/10 pt-2.5">
              <p className="font-bold text-sky-300 mb-1">Professional Track (Separate Mail ID):</p>
              <p className="text-[11px] leading-relaxed">
                Browse by Job Role → Career Learning Path → AI ATS Resume Builder with Resume Upload.
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-9 lg:col-span-7 flex flex-col justify-center">
          <div className="flex items-center justify-between gap-3 mb-4">
            <img src="/images/logo.png" alt="BuildToCite" className="h-11 w-auto object-contain" />
            <div className="grid grid-cols-2 gap-1 rounded-xl bg-stone-100 p-1 text-xs font-bold">
              <button
                type="button"
                onClick={() => { setMode('signin'); setMessage(null); }}
                className={`rounded-lg px-3.5 py-1.5 transition cursor-pointer ${
                  mode === 'signin' ? 'bg-white text-stone-950 shadow-xs' : 'text-stone-500'
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => { setMode('signup'); setMessage(null); }}
                className={`rounded-lg px-3.5 py-1.5 transition cursor-pointer ${
                  mode === 'signup' ? 'bg-white text-stone-950 shadow-xs' : 'text-stone-500'
                }`}
              >
                Sign Up
              </button>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#C2410C]">
            <KeyRound className="h-3.5 w-3.5" />
            {mode === 'signin' ? 'Member Login' : 'Create Role-Locked Account'}
          </div>
          <h1 className="text-2xl font-extrabold text-stone-950 mt-0.5">
            {mode === 'signin' ? 'Sign in with Mail ID & Password' : 'Register as Student or Professional'}
          </h1>

          <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
            {mode === 'signup' && (
              <>
                <div className="grid gap-2.5 sm:grid-cols-3">
                  <div>
                    <label className="block text-[11px] font-bold text-stone-700 mb-1">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Bhavankumar"
                      className="w-full rounded-xl border border-stone-300 px-3 py-2 text-xs text-stone-900 focus:border-[#0F294A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-stone-700 mb-1">
                      Middle Name <span className="text-stone-400 font-normal">(Opt)</span>
                    </label>
                    <input
                      type="text"
                      value={middleName}
                      onChange={(e) => setMiddleName(e.target.value)}
                      placeholder="Optional"
                      className="w-full rounded-xl border border-stone-300 px-3 py-2 text-xs text-stone-900 focus:border-[#0F294A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-stone-700 mb-1">
                      Last Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="D"
                      className="w-full rounded-xl border border-stone-300 px-3 py-2 text-xs text-stone-900 focus:border-[#0F294A] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-700 mb-1.5">
                    Select Your Profile Track <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setUserType('student')}
                      className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-bold transition cursor-pointer ${
                        userType === 'student'
                          ? 'border-[#0F294A] bg-[#0F294A] text-white shadow-xs'
                          : 'border-stone-300 bg-stone-50 text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      <GraduationCap className="h-4 w-4" /> Student
                    </button>
                    <button
                      type="button"
                      onClick={() => setUserType('professional')}
                      className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-bold transition cursor-pointer ${
                        userType === 'professional'
                          ? 'border-[#C2410C] bg-[#C2410C] text-white shadow-xs'
                          : 'border-stone-300 bg-stone-50 text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      <Briefcase className="h-4 w-4" /> Professional
                    </button>
                  </div>
                </div>

                {userType === 'student' ? (
                  <div className="rounded-2xl border border-blue-200/80 bg-blue-50/40 p-3.5 space-y-2.5">
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      <div>
                        <label className="block text-[11px] font-bold text-stone-700 mb-1">
                          Education / Degree <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={education}
                          onChange={(e) => setEducation(e.target.value)}
                          placeholder="e.g., B.E. / B.Tech / M.E."
                          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs text-stone-900"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-stone-700 mb-1">
                          College / University <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={college}
                          onChange={(e) => setCollege(e.target.value)}
                          placeholder="Enter College Name"
                          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs text-stone-900"
                        />
                      </div>
                    </div>

                    <div className="grid gap-2.5 sm:grid-cols-2">
                      <div>
                        <label className="block text-[11px] font-bold text-stone-700 mb-1">
                          Year of Study <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={studyYear}
                          onChange={(e) => setStudyYear(e.target.value)}
                          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-900"
                        >
                          <option value="1st Year">1st Year</option>
                          <option value="2nd Year">2nd Year</option>
                          <option value="3rd Year">3rd Year</option>
                          <option value="Final Year">Final Year</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-stone-700 mb-1">
                          Education Stream <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={stream}
                          onChange={(e) => setStream(e.target.value as StreamCode)}
                          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-900"
                        >
                          {(
                            Object.entries(STREAM_META) as [
                              StreamCode,
                              (typeof STREAM_META)[StreamCode],
                            ][]
                          ).map(([code, meta]) => (
                            <option key={code} value={code}>
                              {meta.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-orange-200/80 bg-orange-50/40 p-3.5 space-y-2.5">
                    <div className="grid gap-2.5 sm:grid-cols-3">
                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-bold text-stone-700 mb-1">
                          Current Designation <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={designation}
                          onChange={(e) => setDesignation(e.target.value)}
                          placeholder="e.g., Embedded Systems Engineer"
                          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs text-stone-900"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-stone-700 mb-1">
                          Experience (Years) <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="number"
                          min={0}
                          max={45}
                          step="0.5"
                          required
                          value={experienceYears}
                          onChange={(e) => setExperienceYears(e.target.value)}
                          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs text-stone-900"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-stone-700 mb-1">
                        Upload Resume (PDF, DOCX, or .TEX)
                      </label>
                      <label className="flex items-center justify-between gap-2 rounded-xl border border-dashed border-stone-400 bg-white px-3.5 py-2 text-xs text-stone-700 hover:border-[#C2410C] cursor-pointer transition">
                        <span className="truncate font-medium">
                          {resumeFile ? resumeFile.name : 'Choose resume file to auto-sync with ATS Builder...'}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-lg bg-stone-100 px-2.5 py-1 font-bold text-[#0F294A] shrink-0">
                          <Upload className="h-3.5 w-3.5" /> Browse
                        </span>
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx,.tex,.txt"
                          onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                )}
              </>
            )}

            <div className="grid gap-2.5 sm:grid-cols-2">
              <div>
                <label className="block text-[11px] font-bold text-stone-700 mb-1">
                  Mail ID <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 h-3.5 w-3.5 text-stone-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full rounded-xl border border-stone-300 pl-9 pr-3 py-2 text-xs text-stone-900 focus:border-[#0F294A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-700 mb-1">
                  {mode === 'signin' ? 'Password' : 'Set Password'} <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 6 characters"
                  className="w-full rounded-xl border border-stone-300 px-3 py-2 text-xs text-stone-900 focus:border-[#0F294A] focus:outline-none"
                />
              </div>
            </div>

            {message && (
              <div
                className={`rounded-xl border px-3.5 py-2 text-xs leading-relaxed ${
                  message.type === 'error'
                    ? 'border-red-200 bg-red-50 text-red-800'
                    : 'border-emerald-200 bg-emerald-50 text-emerald-800'
                }`}
              >
                {message.text}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F294A] py-3 text-sm font-bold text-white hover:bg-[#193d6b] transition shadow-sm cursor-pointer disabled:opacity-60"
            >
              <Sparkles className="h-4 w-4 text-orange-300" />
              {loading
                ? 'Verifying & setting up workspace...'
                : mode === 'signin'
                ? 'Login & Enter Homepage'
                : 'Complete Sign Up & Enter Homepage'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

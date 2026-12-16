'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { TiltCard3D } from '@/components/TiltCard3D';
import {
  INDIAN_COLLEGES_AND_UNIVERSITIES,
  TOP_COMPANIES_AND_MNCS,
} from '@/data/jobs';
import {
  ArrowLeft,
  Mail,
  Lock,
  User,
  Briefcase,
  GraduationCap,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Sun,
  Moon,
  Camera,
  X,
  Award,
  Calendar,
  Building2,
  FileUp,
  FileText,
  ChevronDown,
  PlusCircle,
} from 'lucide-react';

function createInitialsBadgeDataUrl(initials: string, isProfessional: boolean): string {
  if (typeof document === 'undefined') return '';
  const canvas = document.createElement('canvas');
  canvas.width = 160;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const grad = ctx.createLinearGradient(0, 0, 160, 160);
  if (isProfessional) {
    grad.addColorStop(0, '#C2410C');
    grad.addColorStop(1, '#FF6B4A');
  } else {
    grad.addColorStop(0, '#0F294A');
    grad.addColorStop(1, '#2563EB');
  }

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(80, 80, 80, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 62px system-ui, -apple-system, Segoe UI, Roboto, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(initials || 'BT', 80, 84);

  return canvas.toDataURL('image/png');
}

async function compressImageToAvatar(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 160;
        canvas.height = 160;
        const ctx = canvas.getContext('2d');
        if (!ctx) return resolve(String(reader.result || ''));

        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, 160, 160);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => reject(new Error('Invalid image file'));
      img.src = String(reader.result || '');
    };
    reader.onerror = () => reject(new Error('Could not read photo'));
    reader.readAsDataURL(file);
  });
}

async function parseUploadedResumeFile(file: File): Promise<{
  name: string;
  mimeType: string;
  sizeKb: number;
  textContent: string;
  dataUrl: string;
  uploadedAt: string;
}> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read resume file'));
    reader.readAsDataURL(file);
  });

  let textContent = '';
  const lower = file.name.toLowerCase();
  if (lower.endsWith('.txt') || lower.endsWith('.tex') || lower.endsWith('.md')) {
    textContent = await file.text();
  } else {
    const raw = await file.text();
    const cleaned = raw
      .replace(/[^\x20-\x7E\r\n\t]/g, ' ')
      .replace(/\s{3,}/g, '\n')
      .trim();
    textContent =
      cleaned.length > 80
        ? cleaned.slice(0, 8000)
        : `Uploaded Resume Document: ${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`;
  }

  return {
    name: file.name,
    mimeType: file.type || 'application/octet-stream',
    sizeKb: Math.max(1, Math.round(file.size / 1024)),
    textContent,
    dataUrl,
    uploadedAt: new Date().toISOString(),
  };
}

function AuthFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialMode = searchParams.get('mode') === 'signup' ? 'signup' : 'login';
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const resumeInputRef = useRef<HTMLInputElement | null>(null);
  const customCollegeRef = useRef<HTMLInputElement | null>(null);
  const customCompanyRef = useRef<HTMLInputElement | null>(null);

  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);

  // Structured Name & Avatar State
  const [firstName, setFirstName] = useState('');
  const [middleName, setMiddleName] = useState('');
  const [lastName, setLastName] = useState('');
  const [photoPreview, setPhotoPreview] = useState<string>('');

  // Track & Role-Specific Fields (with Searchable Autocomplete + Others)
  const [persona, setPersona] = useState<'student' | 'professional'>('student');
  const [collegeName, setCollegeName] = useState('');
  const [collegeDropdownOpen, setCollegeDropdownOpen] = useState(false);
  const [collegeIsOther, setCollegeIsOther] = useState(false);
  const [degree, setDegree] = useState('B.E. / B.Tech');
  const [studyYear, setStudyYear] = useState('4th Year (Final Year)');

  const [organisationName, setOrganisationName] = useState('');
  const [companyDropdownOpen, setCompanyDropdownOpen] = useState(false);
  const [companyIsOther, setCompanyIsOther] = useState(false);
  const [profession, setProfession] = useState('');
  const [experienceYears, setExperienceYears] = useState('1–3 Years');

  // Existing Resume Upload State (for Professionals)
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [parsedResume, setParsedResume] = useState<{
    name: string;
    mimeType: string;
    sizeKb: number;
    textContent: string;
    dataUrl: string;
    uploadedAt: string;
  } | null>(null);

  // Credentials
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  const filteredColleges = useMemo(() => {
    const q = collegeName.trim().toLowerCase();
    if (!q) return INDIAN_COLLEGES_AND_UNIVERSITIES.slice(0, 12);
    return INDIAN_COLLEGES_AND_UNIVERSITIES.filter((c) => c.toLowerCase().includes(q)).slice(0, 12);
  }, [collegeName]);

  const filteredCompanies = useMemo(() => {
    const q = organisationName.trim().toLowerCase();
    if (!q) return TOP_COMPANIES_AND_MNCS.slice(0, 12);
    return TOP_COMPANIES_AND_MNCS.filter((c) => c.toLowerCase().includes(q)).slice(0, 12);
  }, [organisationName]);

  useEffect(() => {
    const saved = localStorage.getItem('btc_theme');
    if (saved === 'dark') {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    } else {
      setTheme('light');
      document.documentElement.classList.remove('dark');
    }
  }, []);

  useEffect(() => {
    const paramMode = searchParams.get('mode');
    if (paramMode === 'signup') setMode('signup');
    if (paramMode === 'login') setMode('login');
  }, [searchParams]);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    localStorage.setItem('btc_theme', next);
    if (next === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const initials = useMemo(() => {
    const f = firstName.trim().charAt(0).toUpperCase();
    const l = lastName.trim().charAt(0).toUpperCase();
    if (f && l) return `${f}${l}`;
    if (f) return f;
    if (l) return l;
    return 'BT';
  }, [firstName, lastName]);

  const fullName = useMemo(() => {
    return [firstName.trim(), middleName.trim(), lastName.trim()].filter(Boolean).join(' ');
  }, [firstName, middleName, lastName]);

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageToAvatar(file);
      setPhotoPreview(compressed);
      setErrorMsg('');
    } catch {
      setErrorMsg('Could not process selected photo. Please choose a valid PNG or JPG image.');
    }
  };

  const handleResumeChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setResumeFile(file);
      const parsed = await parseUploadedResumeFile(file);
      setParsedResume(parsed);
      setErrorMsg('');
    } catch {
      setErrorMsg('Could not read the uploaded resume file. Please try a PDF, DOCX, TEX, or TXT file.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setInfoMsg('');

    if (mode === 'signup') {
      if (!firstName.trim() || !lastName.trim()) {
        setErrorMsg('Please enter both your First Name and Last Name.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('Set Password and Confirm Password do not match.');
        return;
      }
      if (persona === 'student' && !collegeName.trim()) {
        setErrorMsg('Please select or enter your College / University / Autonomous Institution Name.');
        return;
      }
      if (persona === 'professional' && (!organisationName.trim() || !profession.trim())) {
        setErrorMsg('Please select or enter your Organisation / Company Name and Profession.');
        return;
      }
    }

    const finalAvatar =
      photoPreview || createInitialsBadgeDataUrl(initials, persona === 'professional');

    const profileMetadata = {
      full_name: fullName || email.split('@')[0],
      first_name: firstName.trim(),
      middle_name: middleName.trim(),
      last_name: lastName.trim(),
      initials,
      avatar_url: finalAvatar,
      role: persona,
      persona,
      ...(persona === 'student'
        ? {
            college: collegeName.trim(),
            organization: collegeName.trim(),
            degree: degree.trim(),
            study_year: studyYear,
            designation: `${degree.trim()} · ${studyYear} (${collegeName.trim()})`,
          }
        : {
            organisation: organisationName.trim(),
            organization: organisationName.trim(),
            profession: profession.trim(),
            experience_years: experienceYears,
            designation: `${profession.trim()} at ${organisationName.trim()} (${experienceYears})`,
            existing_resume_name: parsedResume?.name || '',
            existing_resume_text: parsedResume?.textContent?.slice(0, 4000) || '',
          }),
    };

    if (parsedResume) {
      try {
        localStorage.setItem(
          'btc_existing_resume',
          JSON.stringify({ ...parsedResume, textContent: parsedResume.textContent.slice(0, 8000), dataUrl: '' })
        );
      } catch {}
    }

    if (!supabase) {
      localStorage.setItem('btc_user_profile', JSON.stringify(profileMetadata));
      router.push('/workspace');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'signup') {
        localStorage.setItem('btc_user_profile', JSON.stringify(profileMetadata));
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: profileMetadata,
          },
        });
        if (error) throw error;

        if (data.session?.user && resumeFile) {
          const path = `${data.session.user.id}/${Date.now()}-${resumeFile.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
          await supabase.storage.from('resumes').upload(path, resumeFile, { upsert: true });
        }

        if (data.session) {
          router.push('/workspace');
        } else {
          setInfoMsg(
            `Profile created for ${profileMetadata.full_name} (${initials})! Check your email to confirm, or sign in right away.`
          );
          setMode('login');
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) throw error;
        router.push('/workspace');
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-transparent flex items-start sm:items-center justify-center py-8 sm:py-12 px-3.5 sm:px-6 transition-colors duration-300">
      <div
        className={`relative z-10 my-auto mx-auto w-full ${
          mode === 'signup' ? 'max-w-lg' : 'max-w-md'
        } space-y-4 transition-all duration-300`}
      >
        <div className="flex items-center justify-between gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200/95 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 px-3 py-1.5 text-xs font-bold text-slate-800 dark:text-slate-100 hover:border-[#0F294A] dark:hover:border-sky-400 backdrop-blur-md transition shadow-xs"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to About
          </Link>

          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-amber-100/95 dark:bg-amber-950/85 border border-amber-300 dark:border-amber-600/60 px-2.5 py-1 font-arcade text-[11px] font-bold text-[#B91C1C] dark:text-amber-300 shadow-xs">
              PLAYER SELECT
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Light and Dark Mode"
              className="inline-flex items-center justify-center rounded-xl border border-stone-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 p-2 text-slate-800 dark:text-amber-300 hover:border-sky-500 backdrop-blur-md transition cursor-pointer shadow-xs"
            >
              {theme === 'light' ? (
                <Moon className="h-3.5 w-3.5 text-[#0F294A]" />
              ) : (
                <Sun className="h-3.5 w-3.5 text-amber-400" />
              )}
            </button>
          </div>
        </div>

        <TiltCard3D
          lightGlow="rgba(67, 56, 202, 0.14)"
          darkGlow="rgba(56, 189, 248, 0.20)"
          className="rounded-3xl border-2 border-slate-200/95 dark:border-slate-700/90 bg-white/95 dark:bg-[#0B1426]/95 p-5 sm:p-7 shadow-xl backdrop-blur-md"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={theme === 'dark' ? '/images/icon-dark.png' : '/icon.png'}
                alt="BuildToCite Logo"
                className="h-11 w-11 rounded-xl object-contain shrink-0"
              />
              <div>
                <h1 className="text-lg sm:text-xl font-extrabold text-slate-950 dark:text-white">
                  {mode === 'signup' ? 'Create Your Engineering Profile' : 'Welcome Back to BuildToCite'}
                </h1>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  {mode === 'signup'
                    ? 'Complete your student or professional profile to enter the studio'
                    : 'Existing user login to continue your projects & assessments'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 rounded-xl bg-slate-100 dark:bg-slate-900 p-1 border border-slate-200/80 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setErrorMsg('');
                  setInfoMsg('');
                }}
                className={`rounded-lg py-2 text-xs font-bold transition cursor-pointer ${
                  mode === 'login'
                    ? 'bg-white dark:bg-sky-600 text-[#0F294A] dark:text-white shadow-xs'
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                Existing User · Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setErrorMsg('');
                  setInfoMsg('');
                }}
                className={`rounded-lg py-2 text-xs font-bold transition cursor-pointer ${
                  mode === 'signup'
                    ? 'bg-gradient-to-r from-[#EA580C] to-[#FF6B4A] text-white shadow-xs'
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                New User · Sign Up
              </button>
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/60 p-3 text-xs text-rose-800 dark:text-rose-200 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {infoMsg && (
              <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 p-3 text-xs text-emerald-800 dark:text-emerald-200 flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-teal-400 shrink-0 mt-0.5" />
                <span>{infoMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              {mode === 'signup' && (
                <>
                  {/* Role Track Toggle: Student vs Professional */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
                      Select Your Primary Track
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setPersona('student')}
                        className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-bold transition cursor-pointer ${
                          persona === 'student'
                            ? 'border-[#0F294A] dark:border-sky-500 bg-[#0F294A] dark:bg-sky-600 text-white shadow-xs'
                            : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        <GraduationCap className="h-4 w-4" /> Student
                      </button>
                      <button
                        type="button"
                        onClick={() => setPersona('professional')}
                        className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-bold transition cursor-pointer ${
                          persona === 'professional'
                            ? 'border-[#C2410C] bg-[#C2410C] text-white shadow-xs'
                            : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        <Briefcase className="h-4 w-4" /> Professional
                      </button>
                    </div>
                  </div>

                  {/* Profile Photo Upload OR Auto-Generated First+Last Initials Badge */}
                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/85 p-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {photoPreview ? (
                        <img
                          src={photoPreview}
                          alt="Profile preview"
                          className="h-13 w-13 rounded-full object-cover border-2 border-[#0F294A] dark:border-sky-400 shrink-0 shadow-xs"
                        />
                      ) : (
                        <div
                          className={`h-13 w-13 rounded-full flex items-center justify-center text-white font-extrabold text-lg tracking-wider shrink-0 shadow-xs ${
                            persona === 'professional'
                              ? 'bg-gradient-to-br from-[#C2410C] to-[#FF6B4A]'
                              : 'bg-gradient-to-br from-[#0F294A] to-[#2563EB]'
                          }`}
                        >
                          {initials}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-slate-950 dark:text-white truncate">
                          {fullName || 'Your Profile Badge'}
                        </p>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-tight mt-0.5">
                          {photoPreview
                            ? 'Custom profile photo attached'
                            : `Auto badge "${initials}" from First & Last name`}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoChange}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-[11px] font-bold text-slate-800 dark:text-slate-100 hover:border-[#0F294A] dark:hover:border-sky-400 transition cursor-pointer"
                      >
                        <Camera className="h-3.5 w-3.5 text-[#C2410C] dark:text-amber-400" />
                        <span>{photoPreview ? 'Change' : 'Add Photo'}</span>
                      </button>
                      {photoPreview && (
                        <button
                          type="button"
                          onClick={() => {
                            setPhotoPreview('');
                            if (fileInputRef.current) fileInputRef.current.value = '';
                          }}
                          title="Use initials badge instead"
                          className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-1.5 text-slate-600 hover:text-rose-600 transition cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* First Name, Middle Name, Last Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold text-slate-800 dark:text-slate-200">
                        First Name <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <User className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-3" />
                        <input
                          type="text"
                          required
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="First"
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-8 pr-2.5 py-2 text-xs sm:text-sm text-slate-950 dark:text-white placeholder-slate-400 focus:border-[#0F294A] dark:focus:border-sky-400 focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold text-slate-800 dark:text-slate-200">
                        Middle Name
                      </label>
                      <input
                        type="text"
                        value={middleName}
                        onChange={(e) => setMiddleName(e.target.value)}
                        placeholder="Optional"
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs sm:text-sm text-slate-950 dark:text-white placeholder-slate-400 focus:border-[#0F294A] dark:focus:border-sky-400 focus:outline-hidden"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold text-slate-800 dark:text-slate-200">
                        Last Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Last"
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs sm:text-sm text-slate-950 dark:text-white placeholder-slate-400 focus:border-[#0F294A] dark:focus:border-sky-400 focus:outline-hidden"
                      />
                    </div>
                  </div>

                  {/* Role-Specific Fields with Searchable University/Autonomous College & Company Autocomplete + "Others" */}
                  {persona === 'student' ? (
                    <div className="space-y-2.5">
                      <div className="space-y-1 relative">
                        <div className="flex items-center justify-between">
                          <label className="block text-[11px] font-bold text-slate-800 dark:text-slate-200">
                            College / University / Autonomous Institution <span className="text-rose-500">*</span>
                          </label>
                          {collegeIsOther && (
                            <button
                              type="button"
                              onClick={() => {
                                setCollegeIsOther(false);
                                setCollegeName('');
                                setCollegeDropdownOpen(true);
                              }}
                              className="text-[10px] font-bold text-[#0F294A] dark:text-sky-300 underline cursor-pointer"
                            >
                              Back to Institution List
                            </button>
                          )}
                        </div>

                        {collegeIsOther ? (
                          <div className="relative">
                            <Building2 className="h-3.5 w-3.5 text-[#C2410C] absolute left-3 top-3" />
                            <input
                              ref={customCollegeRef}
                              type="text"
                              required
                              value={collegeName}
                              onChange={(e) => setCollegeName(e.target.value)}
                              placeholder="Type your College / University / Autonomous name..."
                              className="w-full rounded-xl border-2 border-amber-400 dark:border-amber-500 bg-white dark:bg-slate-900 pl-8 pr-3 py-2 text-xs sm:text-sm text-slate-950 dark:text-white placeholder-slate-400 focus:outline-hidden"
                            />
                          </div>
                        ) : (
                          <div className="relative">
                            <Building2 className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-3" />
                            <input
                              type="text"
                              required
                              value={collegeName}
                              onFocus={() => setCollegeDropdownOpen(true)}
                              onBlur={() => setTimeout(() => setCollegeDropdownOpen(false), 180)}
                              onChange={(e) => {
                                setCollegeName(e.target.value);
                                setCollegeDropdownOpen(true);
                              }}
                              placeholder="Search University / Autonomous College (e.g. Anna University, Kongu, PSG)..."
                              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-8 pr-8 py-2 text-xs sm:text-sm text-slate-950 dark:text-white placeholder-slate-400 focus:border-[#0F294A] dark:focus:border-sky-400 focus:outline-hidden"
                            />
                            <ChevronDown className="h-3.5 w-3.5 text-slate-500 absolute right-3 top-3 pointer-events-none" />

                            {collegeDropdownOpen && (
                              <div
                                role="listbox"
                                aria-label="University and Autonomous College suggestions"
                                className="absolute z-30 mt-1 w-full max-h-52 overflow-y-auto rounded-2xl border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl divide-y divide-slate-100 dark:divide-slate-800"
                              >
                                {filteredColleges.map((item) => (
                                  <button
                                    key={item}
                                    type="button"
                                    onMouseDown={(e) => {
                                      e.preventDefault();
                                      setCollegeName(item);
                                      setCollegeDropdownOpen(false);
                                    }}
                                    className="w-full text-left px-3.5 py-2 text-xs font-semibold text-slate-900 dark:text-slate-100 hover:bg-sky-50 dark:hover:bg-sky-950/70 transition cursor-pointer"
                                  >
                                    {item}
                                  </button>
                                ))}
                                <button
                                  type="button"
                                  onMouseDown={(e) => {
                                    e.preventDefault();
                                    setCollegeIsOther(true);
                                    setCollegeName('');
                                    setCollegeDropdownOpen(false);
                                    setTimeout(() => customCollegeRef.current?.focus(), 30);
                                  }}
                                  className="w-full text-left px-3.5 py-2.5 text-xs font-extrabold text-[#C2410C] dark:text-amber-300 bg-amber-50/80 dark:bg-amber-950/50 hover:bg-amber-100 dark:hover:bg-amber-950/80 flex items-center gap-1.5 cursor-pointer"
                                >
                                  <PlusCircle className="h-3.5 w-3.5 shrink-0" />
                                  <span>Others — Type custom University / Autonomous College name</span>
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div className="space-y-1">
                          <label className="block text-[11px] font-bold text-slate-800 dark:text-slate-200">
                            Degree &amp; Branch <span className="text-rose-500">*</span>
                          </label>
                          <div className="relative">
                            <Award className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-3" />
                            <input
                              type="text"
                              required
                              value={degree}
                              onChange={(e) => setDegree(e.target.value)}
                              placeholder="e.g. B.E. ECE / B.Tech CSE"
                              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-8 pr-3 py-2 text-xs sm:text-sm text-slate-950 dark:text-white placeholder-slate-400 focus:border-[#0F294A] dark:focus:border-sky-400 focus:outline-hidden"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[11px] font-bold text-slate-800 dark:text-slate-200">
                            Year of Study <span className="text-rose-500">*</span>
                          </label>
                          <div className="relative">
                            <Calendar className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-3 pointer-events-none" />
                            <select
                              value={studyYear}
                              onChange={(e) => setStudyYear(e.target.value)}
                              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-8 pr-3 py-2 text-xs sm:text-sm text-slate-950 dark:text-white focus:border-[#0F294A] dark:focus:border-sky-400 focus:outline-hidden"
                            >
                              <option>1st Year</option>
                              <option>2nd Year</option>
                              <option>3rd Year</option>
                              <option>4th Year (Final Year)</option>
                              <option>5th Year (Dual Degree)</option>
                              <option>Postgraduate (M.E. / M.Tech / M.S.)</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      <div className="space-y-1 relative">
                        <div className="flex items-center justify-between">
                          <label className="block text-[11px] font-bold text-slate-800 dark:text-slate-200">
                            Organisation / Company Name <span className="text-rose-500">*</span>
                          </label>
                          {companyIsOther && (
                            <button
                              type="button"
                              onClick={() => {
                                setCompanyIsOther(false);
                                setOrganisationName('');
                                setCompanyDropdownOpen(true);
                              }}
                              className="text-[10px] font-bold text-[#0F294A] dark:text-sky-300 underline cursor-pointer"
                            >
                              Back to Company List
                            </button>
                          )}
                        </div>

                        {companyIsOther ? (
                          <div className="relative">
                            <Building2 className="h-3.5 w-3.5 text-[#C2410C] absolute left-3 top-3" />
                            <input
                              ref={customCompanyRef}
                              type="text"
                              required
                              value={organisationName}
                              onChange={(e) => setOrganisationName(e.target.value)}
                              placeholder="Type your Company / Organisation name..."
                              className="w-full rounded-xl border-2 border-amber-400 dark:border-amber-500 bg-white dark:bg-slate-900 pl-8 pr-3 py-2 text-xs sm:text-sm text-slate-950 dark:text-white placeholder-slate-400 focus:outline-hidden"
                            />
                          </div>
                        ) : (
                          <div className="relative">
                            <Building2 className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-3" />
                            <input
                              type="text"
                              required
                              value={organisationName}
                              onFocus={() => setCompanyDropdownOpen(true)}
                              onBlur={() => setTimeout(() => setCompanyDropdownOpen(false), 180)}
                              onChange={(e) => {
                                setOrganisationName(e.target.value);
                                setCompanyDropdownOpen(true);
                              }}
                              placeholder="Search Top MNC / Startup (e.g. TCS, Zoho, Qualcomm, Bosch)..."
                              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-8 pr-8 py-2 text-xs sm:text-sm text-slate-950 dark:text-white placeholder-slate-400 focus:border-[#0F294A] dark:focus:border-sky-400 focus:outline-hidden"
                            />
                            <ChevronDown className="h-3.5 w-3.5 text-slate-500 absolute right-3 top-3 pointer-events-none" />

                            {companyDropdownOpen && (
                              <div
                                role="listbox"
                                aria-label="Company and Organisation suggestions"
                                className="absolute z-30 mt-1 w-full max-h-52 overflow-y-auto rounded-2xl border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl divide-y divide-slate-100 dark:divide-slate-800"
                              >
                                {filteredCompanies.map((item) => (
                                  <button
                                    key={item}
                                    type="button"
                                    onMouseDown={(e) => {
                                      e.preventDefault();
                                      setOrganisationName(item);
                                      setCompanyDropdownOpen(false);
                                    }}
                                    className="w-full text-left px-3.5 py-2 text-xs font-semibold text-slate-900 dark:text-slate-100 hover:bg-sky-50 dark:hover:bg-sky-950/70 transition cursor-pointer"
                                  >
                                    {item}
                                  </button>
                                ))}
                                <button
                                  type="button"
                                  onMouseDown={(e) => {
                                    e.preventDefault();
                                    setCompanyIsOther(true);
                                    setOrganisationName('');
                                    setCompanyDropdownOpen(false);
                                    setTimeout(() => customCompanyRef.current?.focus(), 30);
                                  }}
                                  className="w-full text-left px-3.5 py-2.5 text-xs font-extrabold text-[#C2410C] dark:text-amber-300 bg-amber-50/80 dark:bg-amber-950/50 hover:bg-amber-100 dark:hover:bg-amber-950/80 flex items-center gap-1.5 cursor-pointer"
                                >
                                  <PlusCircle className="h-3.5 w-3.5 shrink-0" />
                                  <span>Others — Type custom Company / Organisation name</span>
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div className="space-y-1">
                          <label className="block text-[11px] font-bold text-slate-800 dark:text-slate-200">
                            Profession / Job Title <span className="text-rose-500">*</span>
                          </label>
                          <div className="relative">
                            <Briefcase className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-3" />
                            <input
                              type="text"
                              required
                              value={profession}
                              onChange={(e) => setProfession(e.target.value)}
                              placeholder="e.g. Embedded Systems Engineer"
                              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-8 pr-3 py-2 text-xs sm:text-sm text-slate-950 dark:text-white placeholder-slate-400 focus:border-[#0F294A] dark:focus:border-sky-400 focus:outline-hidden"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[11px] font-bold text-slate-800 dark:text-slate-200">
                            Years of Experience <span className="text-rose-500">*</span>
                          </label>
                          <div className="relative">
                            <Calendar className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-3 pointer-events-none" />
                            <select
                              value={experienceYears}
                              onChange={(e) => setExperienceYears(e.target.value)}
                              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-8 pr-3 py-2 text-xs sm:text-sm text-slate-950 dark:text-white focus:border-[#0F294A] dark:focus:border-sky-400 focus:outline-hidden"
                            >
                              <option>0–1 Years (Fresher / Intern)</option>
                              <option>1–3 Years</option>
                              <option>3–5 Years</option>
                              <option>5–8 Years</option>
                              <option>8–12 Years</option>
                              <option>12+ Years</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      {/* Upload Existing Resume Option for Professionals */}
                      <div className="space-y-1">
                        <label className="block text-[11px] font-bold text-slate-800 dark:text-slate-200">
                          Upload Existing Resume (Optional · PDF, DOCX, TEX, TXT)
                        </label>
                        <input
                          ref={resumeInputRef}
                          type="file"
                          accept=".pdf,.doc,.docx,.tex,.txt,.md"
                          onChange={handleResumeChange}
                          className="hidden"
                        />
                        {parsedResume ? (
                          <div className="flex items-center justify-between gap-2 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/80 dark:bg-emerald-950/60 px-3 py-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <FileText className="h-4 w-4 text-emerald-700 dark:text-teal-300 shrink-0" />
                              <div className="min-w-0">
                                <p className="text-xs font-bold text-slate-950 dark:text-white truncate">
                                  {parsedResume.name}
                                </p>
                                <p className="text-[10px] text-slate-600 dark:text-slate-300">
                                  {parsedResume.sizeKb} KB · Ready to view &amp; upgrade in AI Resume Studio
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => resumeInputRef.current?.click()}
                                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2 py-1 text-[10px] font-bold text-slate-800 dark:text-slate-200 cursor-pointer"
                              >
                                Replace
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setResumeFile(null);
                                  setParsedResume(null);
                                  if (resumeInputRef.current) resumeInputRef.current.value = '';
                                }}
                                className="rounded-lg p-1 text-slate-500 hover:text-rose-600 cursor-pointer"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => resumeInputRef.current?.click()}
                            className="w-full flex items-center justify-center gap-2 rounded-xl border border-dashed border-orange-300 dark:border-orange-700/80 bg-orange-50/60 dark:bg-orange-950/35 py-2.5 px-3 text-xs font-bold text-[#C2410C] dark:text-amber-300 hover:bg-orange-50 dark:hover:bg-orange-950/55 transition cursor-pointer"
                          >
                            <FileUp className="h-4 w-4" />
                            <span>Attach Existing Resume to Display &amp; Upgrade Later</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* Email Address */}
              <div className="space-y-1">
                <label className="block text-[11px] font-bold text-slate-800 dark:text-slate-200">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="h-4 w-4 text-slate-500 absolute left-3.5 top-2.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="engineer@example.com"
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-10 pr-3.5 py-2 text-xs sm:text-sm text-slate-950 dark:text-white placeholder-slate-400 focus:border-[#0F294A] dark:focus:border-sky-400 focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Password & Confirm Password (for Sign Up) */}
              {mode === 'signup' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="space-y-1">
                    <label className="block text-[11px] font-bold text-slate-800 dark:text-slate-200">
                      Set Password <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Lock className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-3" />
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Min 6 chars"
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-8 pr-3 py-2 text-xs sm:text-sm text-slate-950 dark:text-white placeholder-slate-400 focus:border-[#0F294A] dark:focus:border-sky-400 focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[11px] font-bold text-slate-800 dark:text-slate-200">
                      Confirm Password <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Lock className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-3" />
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter password"
                        className={`w-full rounded-xl border bg-white dark:bg-slate-900 pl-8 pr-3 py-2 text-xs sm:text-sm text-slate-950 dark:text-white placeholder-slate-400 focus:outline-hidden ${
                          confirmPassword && confirmPassword !== password
                            ? 'border-rose-400 focus:border-rose-500'
                            : 'border-slate-300 dark:border-slate-700 focus:border-[#0F294A] dark:focus:border-sky-400'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-800 dark:text-slate-200">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="h-4 w-4 text-slate-500 absolute left-3.5 top-2.5" />
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-10 pr-3.5 py-2 text-xs sm:text-sm text-slate-950 dark:text-white placeholder-slate-400 focus:border-[#0F294A] dark:focus:border-sky-400 focus:outline-hidden"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="retro-stage-btn w-full rounded-xl bg-gradient-to-r from-[#0F294A] to-[#1E3A8A] dark:from-sky-500 dark:to-indigo-600 py-3 text-sm font-bold text-white hover:opacity-95 disabled:opacity-50 transition flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>
                  {mode === 'signup'
                    ? 'Create Profile & Enter Homepage →'
                    : 'Login & Enter Homepage →'}
                </span>
              </button>
            </form>
          </div>
        </TiltCard3D>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-transparent" />}>
      <AuthFormContent />
    </Suspense>
  );
}
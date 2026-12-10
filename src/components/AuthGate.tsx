'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    let active = true;

    async function checkSession() {
      if (!supabase) {
        if (active) setAuthorized(true);
        return;
      }

      const { data } = await supabase.auth.getSession();
      if (!active) return;

      if (data.session?.user) {
        setAuthorized(true);
      } else {
        const qs = searchParams.toString();
        const target = qs ? `${pathname}?${qs}` : pathname;
        router.replace(`/login?next=${encodeURIComponent(target)}`);
      }
    }

    checkSession();

    const sub = supabase?.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      if (session?.user) {
        setAuthorized(true);
      } else {
        router.replace('/login');
      }
    });

    return () => {
      active = false;
      sub?.data.subscription.unsubscribe();
    };
  }, [pathname, searchParams, router]);

  if (!authorized) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 font-mono text-xs text-stone-600 shadow-2xs">
          <span className="h-2 w-2 rounded-full bg-[#C2410C] animate-pulse" />
          Checking builder session...
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

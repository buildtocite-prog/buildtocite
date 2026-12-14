'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [status, setStatus] = useState<'checking' | 'authed' | 'guest'>('checking');

  const isPublicRoute = pathname === '/' || pathname === '/login';

  useEffect(() => {
    let active = true;

    async function checkAuth() {
      if (!supabase) {
        if (active) setStatus('authed');
        return;
      }
      const { data } = await supabase.auth.getSession();
      if (!active) return;

      if (data.session?.user) {
        setStatus('authed');
        if (pathname === '/login') {
          router.replace('/workspace');
        }
      } else {
        setStatus('guest');
        if (!isPublicRoute) {
          router.replace('/login');
        }
      }
    }

    checkAuth();

    const sub = supabase?.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      if (session?.user) {
        setStatus('authed');
        if (pathname === '/login') {
          router.replace('/workspace');
        }
      } else {
        setStatus('guest');
        if (!isPublicRoute) {
          router.replace('/login');
        }
      }
    });

    return () => {
      active = false;
      sub?.data.subscription.unsubscribe();
    };
  }, [pathname, isPublicRoute, router]);

  // Never block rendering of the public About page ('/')
  if (pathname === '/') {
    return <>{children}</>;
  }

  if (status === 'checking') {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 font-mono text-xs text-stone-600 shadow-2xs">
          <span className="h-2 w-2 rounded-full bg-[#C2410C] animate-pulse" />
          Loading BuildToCite...
        </div>
      </div>
    );
  }

  if ((status === 'guest' && !isPublicRoute) || (status === 'authed' && pathname === '/login')) {
    return null;
  }

  return <>{children}</>;
}

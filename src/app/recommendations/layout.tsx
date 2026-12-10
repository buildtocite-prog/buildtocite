import { Suspense } from 'react';
import AuthGate from '@/components/AuthGate';

export default function RecommendationsLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-stone-500">Loading...</div>}>
      <AuthGate>{children}</AuthGate>
    </Suspense>
  );
}

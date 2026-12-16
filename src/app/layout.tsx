import { RetroArcadeBackground } from '@/components/RetroArcadeBackground';
import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import Navbar from '@/components/Navbar';
import LiveBlueprintBackground from '@/components/LiveBlueprintBackground';
import AuthGate from '@/components/AuthGate';
import './globals.css';

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'BuildToCite — Engineering Blueprints & IEEE Publication Workbench',
  description:
    '125 structured B.E. & B.Tech engineering projects across 5 streams, career roadmaps, INR BOMs, and AI IEEE paper/report/presentation studio.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen flex flex-col font-sans text-stone-900 bg-[#FAF8F5]/75 antialiased selection:bg-[#0F294A] selection:text-white">
        <LiveBlueprintBackground />
        <RetroArcadeBackground />
        <Navbar />
        <main className="flex-1">
          <AuthGate>{children}</AuthGate>
        </main>
        <footer className="border-t border-stone-200/90 bg-white/90 backdrop-blur-md py-8 mt-16">
          <div className="mx-auto flex max-w-6xl flex-col md:flex-row items-center justify-between gap-4 px-4 sm:px-6 text-xs text-stone-500">
            <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
              <div className="flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
                <span className="font-bold text-stone-900">BuildToCite</span>
              </div>
              <span className="hidden sm:inline">·</span>
              <span>125 Engineering Blueprints across 5 Core Streams</span>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 rounded-2xl border border-stone-200/80 bg-[#FAF8F5] px-4 py-2.5 text-center sm:text-left">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#C2410C] block">
                  Designed By
                </span>
                <span className="font-bold text-stone-900">Bhavankumar D</span>{' '}
                <span className="font-mono text-[11px] font-semibold text-[#0F294A]">BE-ECE</span>
                <span className="mx-1.5 text-stone-300">|</span>
                <span className="text-stone-600 font-medium">Freelance Technical Consultant</span>
              </div>
              <span className="hidden sm:inline text-stone-300">·</span>
              <a
                href="mailto:buildtocite@gmail.com"
                className="font-mono text-[11px] font-semibold text-[#0F294A] hover:text-[#C2410C] underline-offset-2 hover:underline transition"
              >
                buildtocite@gmail.com
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}


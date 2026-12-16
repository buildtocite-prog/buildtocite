import { RetroArcadeBackground } from '@/components/RetroArcadeBackground';
import type { Metadata } from 'next';
import {
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  Press_Start_2P,
  Silkscreen,
  Chakra_Petch,
} from 'next/font/google';
import Navbar from '@/components/Navbar';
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

const pixel = Press_Start_2P({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-pixel',
  display: 'swap',
});

const arcade = Silkscreen({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-arcade',
  display: 'swap',
});

const display = Chakra_Petch({
  weight: ['600', '700'],
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'BuildToCite — Engineering Blueprints & IEEE Publication Workbench',
  description:
    '250 structured B.E. & B.Tech engineering projects across 10 streams, career roadmaps, INR BOMs, and AI IEEE paper/report/presentation studio.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable} ${pixel.variable} ${arcade.variable} ${display.variable}`}
    >
      <body className="min-h-screen flex flex-col font-sans text-slate-950 dark:text-slate-100 bg-transparent antialiased selection:bg-[#0F294A] selection:text-white">
        <RetroArcadeBackground />
        <Navbar />
        <main className="relative z-10 flex-1">
          <AuthGate>{children}</AuthGate>
        </main>
        <footer className="relative z-10 border-t-2 border-slate-300/90 dark:border-sky-500/30 bg-white/95 dark:bg-[#081021]/95 backdrop-blur-md py-8 mt-16">
          <div className="mx-auto flex max-w-6xl flex-col md:flex-row items-center justify-between gap-4 px-4 sm:px-6 text-xs text-slate-700 dark:text-slate-200">
            <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
              <div className="flex items-center gap-2">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10B981]" />
                <span className="font-arcade font-bold text-slate-950 dark:text-amber-300 tracking-wide">
                  BUILDTOCITE
                </span>
              </div>
              <span className="hidden sm:inline text-slate-400">·</span>
              <span className="font-medium text-slate-800 dark:text-slate-200">
                250 Engineering Blueprints across 10 Core Streams
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 rounded-2xl border border-slate-300/90 dark:border-slate-700 bg-slate-50/95 dark:bg-slate-900/95 px-4 py-2.5 text-center sm:text-left">
              <div>
                <span className="font-arcade text-[10px] font-bold uppercase tracking-wider text-[#B91C1C] dark:text-amber-300 block">
                  Designed By
                </span>
                <span className="font-bold text-slate-950 dark:text-white">Bhavankumar D</span>{' '}
                <span className="font-mono text-[11px] font-bold text-[#0F294A] dark:text-sky-300">BE-ECE</span>
                <span className="mx-1.5 text-slate-400">|</span>
                <span className="text-slate-700 dark:text-slate-200 font-medium">
                  Freelance Technical Consultant
                </span>
              </div>
              <span className="hidden sm:inline text-slate-400">·</span>
              <a
                href="mailto:buildtocite@gmail.com"
                className="font-mono text-[11px] font-bold text-[#0F294A] dark:text-emerald-300 hover:text-[#C2410C] dark:hover:text-amber-300 underline-offset-2 hover:underline transition"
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
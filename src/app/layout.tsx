import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import Link from 'next/link';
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
    '125 structured B.E. & B.Tech engineering projects across 5 streams, personalized recommendations, INR BOMs, and IEEE paper templates.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen flex flex-col font-sans text-stone-900 antialiased selection:bg-[#0F294A] selection:text-white">
        <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-[#FAF8F5]/85 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 h-16">
            <Link href="/" className="group flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F294A] to-[#1E467A] font-mono text-xs font-bold text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
                B2C
              </span>
              <div>
                <span className="block text-base font-extrabold tracking-tight text-stone-950 leading-none">
                  BuildToCite
                </span>
                <span className="block font-mono text-[10px] tracking-wide text-stone-500 mt-1">
                  WORKBENCH &amp; PAPER INDEX
                </span>
              </div>
            </Link>

            <nav className="flex items-center gap-1 sm:gap-2 text-sm font-semibold text-stone-600">
              <Link
                href="/projects"
                className="rounded-xl px-3.5 py-2 hover:bg-stone-200/70 hover:text-stone-950 transition"
              >
                Explore <span className="font-mono text-xs text-stone-400 ml-0.5">(125)</span>
              </Link>
              <Link
                href="/recommendations"
                className="rounded-xl px-3.5 py-2 text-[#C2410C] bg-orange-500/10 hover:bg-orange-500/15 transition"
              >
                For You
              </Link>
              <Link
                href="/community"
                className="hidden sm:inline-block rounded-xl px-3.5 py-2 hover:bg-stone-200/70 hover:text-stone-950 transition"
              >
                Community
              </Link>
              <Link
                href="/login"
                className="ml-1.5 rounded-xl bg-[#0F294A] px-4 py-2 text-xs font-bold text-white hover:bg-[#193d6b] transition shadow-sm"
              >
                Sign In
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-stone-200/90 bg-white/90 py-8 mt-16">
          <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6 text-xs text-stone-500">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
              <span className="font-bold text-stone-800">BuildToCite</span>
              <span>·</span>
              <span>125 Engineering Blueprints across 5 Core Streams</span>
            </div>
            <p className="font-mono text-[11px] text-stone-400">
              B.E. / B.Tech Prototypes → IEEE Publications
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}

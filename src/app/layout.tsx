import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'BuildToCite — Human-Crafted Engineering Blueprints & IEEE Guides',
  description:
    '125 structured B.E. & B.Tech engineering projects across 5 streams, personalized recommendations, BOMs, and IEEE paper templates.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#FBF9F5] text-stone-900 antialiased selection:bg-[#1E3A5F] selection:text-white">
        <header className="sticky top-0 z-50 border-b border-stone-200/90 bg-[#FBF9F5]/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 h-16">
            <Link href="/" className="group flex items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#1E3A5F] font-mono text-xs font-bold text-white transition-transform duration-200 group-hover:scale-105">
                B2C
              </span>
              <div>
                <span className="block text-base font-bold tracking-tight text-stone-900 leading-none">
                  BuildToCite
                </span>
                <span className="block font-mono text-[10px] text-stone-500 mt-0.5">
                  Workbench &amp; Paper Index
                </span>
              </div>
            </Link>

            <nav className="flex items-center gap-1 sm:gap-2 text-sm font-medium text-stone-600">
              <Link
                href="/projects"
                className="rounded-lg px-3 py-1.5 hover:bg-stone-200/60 hover:text-stone-950 transition"
              >
                Explore (125)
              </Link>
              <Link
                href="/recommendations"
                className="rounded-lg px-3 py-1.5 text-[#C2410C] font-semibold hover:bg-orange-100/60 transition"
              >
                For You
              </Link>
              <Link
                href="/community"
                className="hidden sm:inline-block rounded-lg px-3 py-1.5 hover:bg-stone-200/60 hover:text-stone-950 transition"
              >
                Community
              </Link>
              <Link
                href="/login"
                className="ml-1 rounded-lg bg-[#1E3A5F] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#162c49] transition shadow-xs"
              >
                Sign In
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-stone-200 bg-white py-8 mt-12">
          <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6 text-xs text-stone-500">
            <div className="flex items-center gap-2">
              <span className="font-bold text-stone-800">BuildToCite</span>
              <span>·</span>
              <span>125 Engineering Blueprints across 5 Core Streams</span>
            </div>
            <p className="font-mono text-[11px]">Built for B.E. / B.Tech Builders &amp; Researchers</p>
          </div>
        </footer>
      </body>
    </html>
  );
}

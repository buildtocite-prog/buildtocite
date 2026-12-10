import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import Navbar from '@/components/Navbar';
import LiveBlueprintBackground from '@/components/LiveBlueprintBackground';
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
      <body className="min-h-screen flex flex-col font-sans text-stone-900 bg-[#FAF8F5]/75 antialiased selection:bg-[#0F294A] selection:text-white">
        <LiveBlueprintBackground />
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-stone-200/90 bg-white/85 backdrop-blur-md py-8 mt-16">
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

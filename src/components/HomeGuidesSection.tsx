import React from 'react';
import { BookOpen } from 'lucide-react';
import { GUIDE_NAV_LABELS, ALL_GUIDE_PATHS } from '../content/howToGuidesData';

export const HomeGuidesSection: React.FC = () => {
  return (
    <section
      className="max-w-3xl mx-auto rounded-2xl border border-zinc-200/80 dark:border-white/10 bg-white/70 dark:bg-[#0A0A0C]/70 p-6 sm:p-8 space-y-4"
      aria-labelledby="home-guides-title"
    >
      <div className="flex items-start gap-3">
        <BookOpen className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" aria-hidden />
        <div className="space-y-2 min-w-0">
          <h2 id="home-guides-title" className="text-xl font-bold text-zinc-950 dark:text-white">
            Guides
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Step-by-step help for iPhone HEIC photos on Windows, changing camera format, bulk conversion, and
            browser-only workflows.
          </p>
        </div>
      </div>
      <ul className="grid sm:grid-cols-2 gap-2 text-sm font-semibold">
        {ALL_GUIDE_PATHS.map((path) => (
          <li key={path}>
            <a
              href={path}
              className="block rounded-lg px-3 py-2 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/10 transition-colors"
            >
              {GUIDE_NAV_LABELS[path] ?? path}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};
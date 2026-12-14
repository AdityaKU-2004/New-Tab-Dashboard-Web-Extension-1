import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Compass } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-6">
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl border border-slate-200 dark:border-cyan-500/30 bg-white dark:bg-[#091226] text-blue-600 dark:text-cyan-400 mx-auto">
        <Compass className="w-7 h-7" />
      </div>

      <div className="space-y-2">
        <p className="text-xs font-mono font-semibold text-blue-600 dark:text-cyan-400">
          404 — Route Not Found
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Documentation page not found
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
          The requested documentation route does not exist or may have moved. Use the links below or press Ctrl+K to search all 23 documentation pages.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-slate-950 font-semibold text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/docs/introduction"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-cyan-500/30 bg-white dark:bg-[#081022] text-slate-800 dark:text-slate-100 font-semibold text-sm hover:border-blue-500 dark:hover:border-cyan-400 transition-colors"
        >
          <BookOpen className="w-4 h-4" />
          <span>Read Introduction</span>
        </Link>
      </div>
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { REPO_INFO } from '../data/navigation';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#040712]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
        <div>
          <span className="font-semibold text-slate-800 dark:text-slate-200">
            {REPO_INFO.name}
          </span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>Version {REPO_INFO.version}</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>{REPO_INFO.license} License</span>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-5">
          <Link to="/docs/introduction" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            Documentation
          </Link>
          <Link to="/docs/privacy-and-data-storage" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            Privacy
          </Link>
          <Link to="/docs/browser-permissions" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            Permissions
          </Link>
          <Link to="/docs/license" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            License
          </Link>
          <a
            href={REPO_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
};

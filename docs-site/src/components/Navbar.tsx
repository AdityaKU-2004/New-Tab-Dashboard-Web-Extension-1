import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Moon, Search, Sun } from 'lucide-react';
import { useThemeMode } from '../context/ThemeContext';
import { REPO_INFO } from '../data/navigation';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenMobileNav: () => void;
  showMobileMenuButton?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenSearch,
  onOpenMobileNav,
  showMobileMenuButton = true,
}) => {
  const { theme, toggleTheme } = useThemeMode();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 dark:border-cyan-500/15 bg-white/90 dark:bg-[#050814]/85 backdrop-blur-xl">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <div className="flex items-center gap-3 min-w-0">
          {showMobileMenuButton && (
            <button
              type="button"
              onClick={onOpenMobileNav}
              aria-label="Open documentation menu"
              className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}
          <Link
            to="/"
            className="flex items-center gap-2.5 text-base font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            <img
              src="assets/icons/icon32.png"
              alt="Cyberpunk Pro New Tab Dashboard"
              className="w-6 h-6 rounded"
            />
            <span className="truncate">{REPO_INFO.name}</span>
          </Link>
        </div>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-6 text-sm font-medium">
          <NavLink
            to="/docs/introduction"
            className={({ isActive }) =>
              `whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? 'text-blue-600 dark:text-cyan-400 font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`
            }
          >
            Docs
          </NavLink>
          <NavLink
            to="/docs/features"
            className={({ isActive }) =>
              `whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? 'text-blue-600 dark:text-cyan-400 font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`
            }
          >
            Features
          </NavLink>
          <NavLink
            to="/docs/installation"
            className={({ isActive }) =>
              `whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? 'text-blue-600 dark:text-cyan-400 font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`
            }
          >
            Install
          </NavLink>
          <NavLink
            to="/docs/development"
            className={({ isActive }) =>
              `whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? 'text-blue-600 dark:text-cyan-400 font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`
            }
          >
            Development
          </NavLink>
          <a
            href={REPO_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap shrink-0 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            GitHub
          </a>
        </nav>

        {/* Zone 3: Search & Theme Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1224] text-xs text-slate-500 dark:text-slate-400 hover:border-blue-400 dark:hover:border-cyan-500/40 hover:text-slate-900 dark:hover:text-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Search docs...</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1224] text-slate-700 dark:text-cyan-300 hover:border-blue-400 dark:hover:border-cyan-500/40 transition-colors cursor-pointer shrink-0"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};

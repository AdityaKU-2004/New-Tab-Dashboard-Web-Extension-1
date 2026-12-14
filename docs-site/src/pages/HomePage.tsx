import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  CheckSquare,
  Code2,
  Compass,
  ExternalLink,
  Gauge,
  Globe,
  Layers,
  Lock,
  Palette,
  Plane,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { NAV_GROUPS, REPO_INFO } from '../data/navigation';

type PreviewTab = 'live-svg' | 'samurai' | 'cockpit';
type BrowserTab = 'chrome' | 'edge' | 'brave' | 'opera' | 'firefox';

const BROWSER_GUIDES: Record<
  BrowserTab,
  { name: string; pageUrl: string; distFolder: string; note: string }
> = {
  chrome: {
    name: 'Google Chrome',
    pageUrl: 'chrome://extensions',
    distFolder: 'dist/chrome-dist',
    note: 'Enable Developer mode, click Load unpacked, and select dist/chrome-dist.',
  },
  edge: {
    name: 'Microsoft Edge',
    pageUrl: 'edge://extensions',
    distFolder: 'dist/chrome-dist',
    note: 'Toggle Developer mode on, click Load unpacked, and point to dist/chrome-dist.',
  },
  brave: {
    name: 'Brave Browser',
    pageUrl: 'brave://extensions',
    distFolder: 'dist/chrome-dist',
    note: 'Enable Developer mode, choose Load unpacked, and load dist/chrome-dist.',
  },
  opera: {
    name: 'Opera / Opera GX',
    pageUrl: 'opera://extensions',
    distFolder: 'dist/chrome-dist',
    note: 'Activate Developer mode, click Load unpacked, and select dist/chrome-dist.',
  },
  firefox: {
    name: 'Mozilla Firefox',
    pageUrl: 'about:debugging#/runtime/this-firefox',
    distFolder: 'dist/firefox-dist/manifest.json (or .xpi)',
    note: 'Click Load Temporary Add-on... and select manifest.json or dist/cyberpunk-pro-firefox.xpi.',
  },
};

export const HomePage: React.FC = () => {
  const [activePreview, setActivePreview] = useState<PreviewTab>('live-svg');
  const [activeBrowser, setActiveBrowser] = useState<BrowserTab>('chrome');

  useEffect(() => {
    document.title = `${REPO_INFO.name} — Documentation`;
    window.scrollTo(0, 0);
  }, []);

  const currentBrowser = BROWSER_GUIDES[activeBrowser];

  return (
    <div className="bg-cyber-grid">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-cyan-500/15">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-3xl space-y-6">
            <div className="text-xs font-mono font-medium text-blue-600 dark:text-cyan-400">
              {REPO_INFO.name}
              <span className="mx-2 text-slate-400" aria-hidden="true">·</span>
              Manifest V3
              <span className="mx-2 text-slate-400" aria-hidden="true">·</span>
              Version {REPO_INFO.version}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08] text-balance">
              Your Browser.{' '}
              <span className="bg-gradient-to-r from-blue-600 to-emerald-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent">
                Your Workspace.
              </span>
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
              Transform your new tab into a personalized productivity workspace with powerful tools,
              smart organization, and customizable experiences.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/docs/getting-started"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-slate-950 font-semibold text-sm transition-colors shadow-sm whitespace-nowrap shrink-0"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/docs/features"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 dark:border-cyan-500/35 bg-white dark:bg-[#0A1226]/90 hover:border-blue-500 dark:hover:border-cyan-400 text-slate-800 dark:text-slate-100 font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Features</span>
              </Link>

              <a
                href={REPO_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/70 hover:bg-slate-200/70 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span>View on GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DASHBOARD PREVIEW */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Dashboard Preview
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Inspect the animated cockpit simulation alongside bundled Cyberpunk Samurai and Fighter Jet Cockpit assets.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Dashboard visual preview modes"
            className="inline-flex items-center p-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#091022] self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activePreview === 'live-svg'}
              onClick={() => setActivePreview('live-svg')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activePreview === 'live-svg'
                  ? 'bg-white dark:bg-cyan-500/20 text-slate-900 dark:text-cyan-300 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Live HUD SVG
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activePreview === 'samurai'}
              onClick={() => setActivePreview('samurai')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activePreview === 'samurai'
                  ? 'bg-white dark:bg-cyan-500/20 text-slate-900 dark:text-cyan-300 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Samurai Wallpaper
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activePreview === 'cockpit'}
              onClick={() => setActivePreview('cockpit')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activePreview === 'cockpit'
                  ? 'bg-white dark:bg-cyan-500/20 text-slate-900 dark:text-cyan-300 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Cockpit Wallpaper
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-white dark:bg-[#070D1D] shadow-xl">
          {activePreview === 'live-svg' && (
            <img
              src="assets/svg/live-hud-demo.svg"
              alt="Animated Cyberpunk Pro New Tab Dashboard preview"
              className="w-full h-auto block"
            />
          )}
          {activePreview === 'samurai' && (
            <img
              src="assets/images/cyberpunk_samurai_1786112527505.jpg"
              alt="Cyberpunk Samurai HUD bundled wallpaper"
              className="w-full max-h-[540px] object-cover block"
            />
          )}
          {activePreview === 'cockpit' && (
            <img
              src="assets/images/cyberpunk_cockpit_wallpaper_1786628911452.jpg"
              alt="Fighter Jet Cockpit Sky bundled wallpaper"
              className="w-full max-h-[540px] object-cover block"
            />
          )}
        </div>
      </section>

      {/* 3. FEATURE HIGHLIGHTS */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-200 dark:border-slate-800/80">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Feature Highlights
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Implemented modules verified directly from the extension codebase.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              icon: Layers,
              title: 'Live Browser Tab Switchboard',
              desc: 'Queries open tabs via chrome.tabs and browser.tabs, filters internal URLs, switches window focus, and closes background tabs.',
              to: '/docs/tab-management',
            },
            {
              icon: Bookmark,
              title: 'Smart Link Manager',
              desc: 'Organize bookmarks into nested folders and subfolders with #tags, Favorites, Recently Used, Most Visited, and Quick Links.',
              to: '/docs/smart-link-manager',
            },
            {
              icon: Code2,
              title: 'Developer Mode & Daily Brief',
              desc: 'GitHub Dark (#0D1117) workspace featuring Daily Brief, Upcoming Events, Ctrl+K Command Palette, and optional GitHub PAT stats.',
              to: '/docs/daily-brief',
            },
            {
              icon: Gauge,
              title: 'Futuristic HUD Overlays',
              desc: 'Switch between Sports Car Speedometer telemetry and Fighter Jet Cockpit Primary Flight Display with tactical radar.',
              to: '/docs/themes-and-customization',
            },
            {
              icon: CheckSquare,
              title: 'Tasks, Notes & Focus Timer',
              desc: 'Manage due-dated todos, recurring daily study links, auto-saving Developer Notes, and 25/5 Pomodoro focus intervals.',
              to: '/docs/task-management',
            },
            {
              icon: Compass,
              title: 'Clock, Calendar & Multi-Search',
              desc: 'Digital and analog speedometer clocks, monthly calendar grid, daily quotes, and 8 selectable search engines with "/" focus.',
              to: '/docs/dashboard',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={item.to}
                className="group rounded-xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#081022]/75 p-5 hover:border-blue-400 dark:hover:border-cyan-400/50 transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <Icon className="w-5 h-5 text-blue-600 dark:text-cyan-400" />
                  <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-cyan-400">
                  Read guide <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. THEME SHOWCASE */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-200 dark:border-slate-800/80">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Theme Showcase
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Five theme modes, seven accent palettes, five HTML5 Live Canvas engines, and two interactive HUDs.
            </p>
          </div>
          <Link
            to="/docs/themes-and-customization"
            className="text-sm font-semibold text-blue-600 dark:text-cyan-400 hover:underline whitespace-nowrap"
          >
            Explore all themes
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-xl border border-slate-200 dark:border-cyan-500/25 bg-white dark:bg-[#081022]/80 p-5 space-y-3">
            <div className="flex items-center gap-2.5 text-sm font-bold text-slate-900 dark:text-white">
              <Gauge className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
              <span>Sports Car Speedometer HUD</span>
            </div>
            <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
              Interactive tachometer and MPH/KMH speedometer featuring PRND gear selection, turbo PSI, nitro bar, and ECO/NORMAL/BOOST/SPORT drive modes.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-cyan-500/25 bg-white dark:bg-[#081022]/80 p-5 space-y-3">
            <div className="flex items-center gap-2.5 text-sm font-bold text-slate-900 dark:text-white">
              <Plane className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
              <span>Fighter Jet Cockpit HUD</span>
            </div>
            <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
              Primary Flight Display artificial horizon, pitch/roll ladder, airspeed & altitude tapes, 3D tactical radar grid, target lock, and ordnance panel.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#081022]/80 p-5 space-y-3">
            <div className="flex items-center gap-2.5 text-sm font-bold text-slate-900 dark:text-white">
              <Terminal className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Developer Mode (#0D1117)</span>
            </div>
            <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
              Distraction-free monospace sidebar environment with Daily Brief, Smart Link Manager, Notes, Pomodoro Focus Timer, and optional GitHub metrics.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#081022]/80 p-5 space-y-3">
            <div className="flex items-center gap-2.5 text-sm font-bold text-slate-900 dark:text-white">
              <Palette className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
              <span>Dark, Light & Live Canvas Modes</span>
            </div>
            <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
              Switch between Dark Glassmorphism, Light Mode, or OS System sync, backed by Matrix Rain, Synth Grid, Particles, Starfield, or Neon Rain canvases.
            </p>
          </div>
        </div>
      </section>

      {/* 5. INSTALLATION PREVIEW & SUPPORTED BROWSERS */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-200 dark:border-slate-800/80">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Supported Browsers & Installation
            </h2>
            <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
              Compile both Manifest V3 distributions in one step using npm run build, then load unpacked in Chromium browsers or load the .xpi / manifest in Firefox.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/docs/installation"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-cyan-400 hover:underline"
              >
                Full installation guide <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-cyan-500/20 bg-white dark:bg-[#081022]/90 overflow-hidden">
            <div className="flex items-center gap-1 overflow-x-auto p-2 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1326]">
              {(Object.keys(BROWSER_GUIDES) as BrowserTab[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveBrowser(key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    activeBrowser === key
                      ? 'bg-blue-600 dark:bg-cyan-500/20 text-white dark:text-cyan-300'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {BROWSER_GUIDES[key].name}
                </button>
              ))}
            </div>

            <div className="p-5 space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
                <span>Extensions URL: {currentBrowser.pageUrl}</span>
                <span>Target: {currentBrowser.distFolder}</span>
              </div>
              <p className="text-sm leading-6 text-slate-700 dark:text-slate-200">
                {currentBrowser.note}
              </p>
              <pre className="p-3.5 rounded-lg bg-slate-900 dark:bg-[#050814] border border-slate-800 text-xs text-cyan-200 font-mono overflow-x-auto">
                <code>{`npm install\nnpm run build`}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PRIVACY HIGHLIGHTS */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-200 dark:border-slate-800/80">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Privacy & Permission Transparency
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Designed for local browser operation with minimal Manifest V3 permissions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#081022]/80 p-5 space-y-2">
            <Lock className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Local Browser Storage
            </h3>
            <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
              Settings, notes, tasks, bookmarks, and optional GitHub PAT tokens are persisted locally in chrome.storage.local and localStorage.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#081022]/80 p-5 space-y-2">
            <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-cyan-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Three Minimal Permissions
            </h3>
            <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
              Manifest files request only storage, bookmarks, and tabs alongside chrome_url_overrides.newtab. No Google Sign-In or analytics trackers.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#081022]/80 p-5 space-y-2">
            <Globe className="w-5 h-5 text-blue-600 dark:text-cyan-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Explicit External Calls Only
            </h3>
            <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
              External requests occur only for site favicons, optional GitHub API calls when PAT is added, optional remote wallpapers, or search navigation.
            </p>
          </div>
        </div>
      </section>

      {/* 7. QUICK NAVIGATION TO DOCUMENTATION SECTIONS */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-slate-200 dark:border-slate-800/80">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Explore Documentation
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Jump directly into any section of the {REPO_INFO.name} manual.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {NAV_GROUPS.map((group) => (
            <div
              key={group.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#081022]/75 p-5 space-y-3"
            >
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-cyan-300">
                <span>{group.label}</span>
              </div>
              <ul className="space-y-1.5">
                {group.items.map((item) => (
                  <li key={item.slug}>
                    <Link
                      to={`/docs/${item.slug}`}
                      className="text-sm text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-300 hover:underline transition-colors"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

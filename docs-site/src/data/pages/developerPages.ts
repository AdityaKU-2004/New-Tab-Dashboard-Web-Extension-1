import { DocPage } from '../../types/docs';
import { REPO_INFO } from '../navigation';

export const DEVELOPER_PAGES: DocPage[] = [
  {
    slug: 'development',
    title: 'Development Guide',
    category: 'developers',
    categoryLabel: 'Developers & Project',
    summary:
      'Prerequisites, technology stack, NPM scripts from package.json, building Chrome & Firefox targets, creating .xpi archives, and debugging.',
    keywords: ['development', 'npm', 'vite', 'esbuild', 'build', 'chrome-dist', 'firefox-dist', 'xpi'],
    sections: [
      {
        id: 'prerequisites-and-stack',
        title: 'Prerequisites & Technology Stack',
        blocks: [
          {
            type: 'paragraph',
            content:
              'Requires Node.js v18+ and npm (or Bun). The extension codebase is built with React 19, TypeScript 5.8, Tailwind CSS 4, Vite 6, Zustand 5, Motion, Recharts, Lucide React, esbuild, and adm-zip.',
          },
          {
            type: 'image',
            image: {
              src: 'assets/svg/testing-workflow.svg',
              alt: 'Build, package, and browser testing workflow diagram',
              caption: 'End-to-end build, .xpi/.zip packaging, and Chrome/Firefox testing workflow.',
            },
          },
        ],
      },
      {
        id: 'npm-scripts-reference',
        title: 'NPM Scripts (Root package.json)',
        blocks: [
          {
            type: 'table',
            table: {
              headers: ['Command', 'Executes', 'Description'],
              rows: [
                ['npm install', 'npm install', 'Installs extension build and runtime dependencies'],
                ['npm run dev', 'vite --port=3000 --host=0.0.0.0', 'Starts local Vite dev server on port 3000'],
                ['npm run build', 'node scripts/build-extension.mjs', 'Generates icons, compiles app & service worker, validates, and packages .zip/.xpi'],
                ['npm run build:extension', 'node scripts/build-extension.mjs', 'Builds dist/chrome-dist and dist/firefox-dist and packages archives'],
                ['npm run build:web', 'vite build', 'Standard Vite web build without extension manifest assembly'],
                ['npm run package', 'node scripts/package-extension.mjs', 'Creates cyberpunk-pro-firefox.xpi, cyberpunk-pro-firefox.zip, and cyberpunk-pro-chrome.zip'],
                ['npm run lint', 'tsc --noEmit', 'Runs strict TypeScript type-checking'],
                ['npm run clean', 'rm -rf dist', 'Removes generated dist/ outputs'],
              ],
            },
          },
        ],
      },
      {
        id: 'building-chrome-and-firefox',
        title: 'Chrome & Firefox Production Builds',
        blocks: [
          {
            type: 'code',
            codeBlock: {
              language: 'bash',
              filename: 'Build & Package Extension',
              code: 'npm install\nnpm run lint\nnpm run build',
            },
          },
          {
            type: 'paragraph',
            content:
              'scripts/build-extension.mjs generates PNG icons (16, 32, 48, 128), runs Vite with base: "./" into dist/.tmp-build, bundles extension/background/service-worker.ts via esbuild (ESM, ES2020, minified), assembles dist/chrome-dist and dist/firefox-dist with browser-specific manifest.json files, validates JSON schemas, and invokes scripts/package-extension.mjs via adm-zip.',
          },
        ],
      },
      {
        id: 'debugging-extensions',
        title: 'Testing & Debugging',
        blocks: [
          {
            type: 'list',
            items: [
              'Chrome Service Worker Inspection: Open chrome://extensions, locate Cyberpunk Pro New Tab Dashboard, and click "service worker" under Inspect views.',
              'Firefox WebExtensions Toolbox: Open about:debugging#/runtime/this-firefox and click Inspect next to the temporary add-on.',
              'Automated Firefox Profile Run: Execute npx web-ext run --source-dir dist/firefox-dist to launch an isolated Firefox profile with auto-reload.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'architecture',
    title: 'Project Architecture',
    category: 'developers',
    categoryLabel: 'Developers & Project',
    summary:
      'Repository layout, unified browserApi.ts abstraction, Manifest V3 background service worker, and Zustand state architecture.',
    keywords: ['architecture', 'browserApi', 'service worker', 'zustand', 'directory structure'],
    sections: [
      {
        id: 'data-flow-diagram',
        title: 'Manifest V3 Data Flow',
        blocks: [
          {
            type: 'image',
            image: {
              src: 'assets/svg/architecture-flow.svg',
              alt: 'Unified Manifest V3 architecture data flow SVG',
              caption: 'Unified React UI -> browserApi.ts -> Chrome & Firefox MV3 targets.',
            },
          },
        ],
      },
      {
        id: 'repository-structure',
        title: 'Repository Structure',
        blocks: [
          {
            type: 'code',
            codeBlock: {
              language: 'text',
              filename: 'Project Directory Tree',
              code: `.
├── extension/
│   ├── background/service-worker.ts  # MV3 lifecycle & message bus
│   ├── shared/browser-api.ts         # Background worker helper
│   ├── manifest.chrome.json          # Chrome MV3 manifest
│   └── manifest.firefox.json         # Firefox MV3 manifest (Gecko ID)
├── scripts/
│   ├── build-extension.mjs           # Dual-browser build & validation
│   ├── package-extension.mjs         # .xpi & .zip archiver (adm-zip)
│   └── generate-icons.mjs            # PNG icon generator (16/32/48/128)
├── src/
│   ├── assets/images/                # Bundled Cyberpunk & Cockpit JPGs
│   ├── components/                   # Dashboard, Cyberpunk HUDs, Developer Suite
│   ├── hooks/                        # useClock, useTheme, useKeyboardShortcut
│   ├── services/                     # browserApi, tabService, bookmarkService, githubService
│   ├── store/                        # useDashboardStore, useGitHubStore
│   └── types/                        # Shared TypeScript definitions
├── docs/svg/                         # Animated & static README SVGs
└── docs-site/                        # Standalone GitHub Pages documentation website`,
            },
          },
        ],
      },
      {
        id: 'browser-abstraction-layer',
        title: 'Unified Browser Abstraction & Service Worker',
        blocks: [
          {
            type: 'paragraph',
            content:
              'UI modules call browserApi.ts instead of referencing chrome.* or browser.* directly. The abstraction automatically prefers Firefox browser.* or Chromium chrome.* APIs when inside an extension and falls back safely to localStorage in web development mode. Meanwhile, extension/background/service-worker.ts handles onInstalled, onStartup, and runtime message routing (PING, GET_BOOKMARKS, CREATE_BOOKMARK, GET_ACTIVE_TABS, CLOSE_TAB, GET_STORAGE, SET_STORAGE).',
          },
        ],
      },
    ],
  },
  {
    slug: 'contributing',
    title: 'Contributing Guide',
    category: 'developers',
    categoryLabel: 'Developers & Project',
    summary:
      'Guidelines for contributing code, running TypeScript checks, maintaining Chrome/Firefox parity, and updating documentation.',
    keywords: ['contributing', 'pull request', 'guidelines', 'typescript', 'testing'],
    sections: [
      {
        id: 'contribution-workflow',
        title: 'Contribution Workflow',
        blocks: [
          {
            type: 'steps',
            steps: [
              {
                title: 'Fork & Create a Feature Branch',
                detail: 'Branch from main with a clear descriptive branch name.',
                code: 'git checkout -b feat/your-feature-name',
              },
              {
                title: 'Maintain Dual-Browser API Compatibility',
                detail:
                  'Route all extension API calls through src/services/browser/browserApi.ts with graceful fallbacks for web dev mode.',
              },
              {
                title: 'Run Type Checks & Extension Build',
                detail:
                  'Verify zero TypeScript errors and confirm both dist/chrome-dist and dist/firefox-dist validate cleanly.',
                code: 'npm run lint && npm run build',
              },
              {
                title: 'Verify Documentation Website (If Docs Changed)',
                detail: 'Navigate to docs-site/ and run npm run build to confirm clean compilation.',
                code: 'cd docs-site && npm run build',
              },
            ],
          },
        ],
      },
      {
        id: 'code-standards',
        title: 'Code Standards',
        blocks: [
          {
            type: 'list',
            items: [
              'Keep all JavaScript, CSS, and assets self-contained in the bundle so Manifest V3 CSP rules remain intact.',
              'Avoid committing generated dist/, chrome-dist/, or firefox-dist/ outputs (ignored via .gitignore).',
              'Never commit secrets, API keys, or personal GitHub tokens.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'changelog',
    title: 'Changelog',
    category: 'developers',
    categoryLabel: 'Developers & Project',
    summary:
      'Recorded implementation milestones and structural improvements across Cyberpunk Pro New Tab Dashboard.',
    keywords: ['changelog', 'releases', 'version', '1.0.0', 'updates'],
    sections: [
      {
        id: 'v1-0-0',
        title: 'Version 1.0.0 (Manifest V3 Dual-Browser Release)',
        blocks: [
          {
            type: 'list',
            items: [
              'Manifest V3 Build Pipeline: Automated icon generation, Vite app compilation, esbuild background service worker bundling, and dual Chrome/Firefox validation.',
              'Distribution Packaging: Added scripts/package-extension.mjs generating cyberpunk-pro-firefox.xpi, cyberpunk-pro-firefox.zip, and cyberpunk-pro-chrome.zip.',
              'Live Browser Tabs Integration: Replaced static mock tabs with real chrome.tabs and browser.tabs queries, live event listeners, tab switching, and tab closing.',
              'Mock Data & Legacy Auth Cleanup: Removed Google Sign-In / Gmail components and cleared mock initial todos and recent tabs.',
              'Developer Mode Workspace: Added Daily Brief, Smart Link Manager (folders, subfolders, tags, favorites, quick links), Developer Notes, Focus Timer, Command Palette, and PAT-authenticated GitHub Dashboard.',
              'Cyberpunk HUD Engines: Implemented Sports Car Speedometer HUD, Fighter Jet Cockpit PFD/Radar HUD, System Monitor, Audio Player, and 5 local HTML5 Live Canvas wallpapers.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'license',
    title: 'License',
    category: 'developers',
    categoryLabel: 'Developers & Project',
    summary:
      'MIT License text governing Cyberpunk Pro New Tab Dashboard.',
    keywords: ['license', 'mit', 'open source', 'copyright'],
    sections: [
      {
        id: 'mit-license',
        title: 'MIT License',
        blocks: [
          {
            type: 'paragraph',
            content:
              `Cyberpunk Pro New Tab Dashboard (${REPO_INFO.version}) is open-source software licensed under the MIT License.`,
          },
          {
            type: 'code',
            codeBlock: {
              language: 'text',
              filename: 'LICENSE',
              code: `MIT License

Copyright (c) 2026 Cyberpunk Pro New Tab & HUD Dashboard Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`,
            },
          },
        ],
      },
    ],
  },
];

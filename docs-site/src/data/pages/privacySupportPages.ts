import { DocPage } from '../../types/docs';
import { REPO_INFO } from '../navigation';

export const PRIVACY_SUPPORT_PAGES: DocPage[] = [
  {
    slug: 'privacy-and-data-storage',
    title: 'Privacy & Data Storage',
    category: 'privacy-security',
    categoryLabel: 'Privacy & Support',
    summary:
      'Transparent, code-verified breakdown of browser storage mechanisms, local keys, and external network requests.',
    keywords: ['privacy', 'storage', 'localStorage', 'chrome.storage', 'github pat', 'favicons', 'csp'],
    sections: [
      {
        id: 'storage-architecture',
        title: 'How Your Data Is Stored',
        blocks: [
          {
            type: 'paragraph',
            content:
              'Cyberpunk Pro New Tab Dashboard stores user state locally on your device using browserApi.storage (chrome.storage.local / browser.storage.local) and browser localStorage. No proprietary backend server or user account database is operated by the extension.',
          },
          {
            type: 'table',
            table: {
              headers: ['Storage Key', 'Mechanism', 'Data Stored'],
              rows: [
                [
                  'ntd-dashboard-storage',
                  'localStorage (Zustand persist)',
                  'Settings, theme, accent color, selected wallpaper, folders, bookmarks, todos, and favorite quote IDs.',
                ],
                [
                  'ntd_recent_tabs',
                  'chrome.storage.local / localStorage',
                  'Cached list of queried active browser tabs (title, URL, favicon, lastAccessed).',
                ],
                [
                  'ntd_bookmarks',
                  'chrome.storage.local / localStorage',
                  'Fallback bookmark mirror synced alongside chrome.bookmarks.',
                ],
                [
                  'github_pat_token',
                  'chrome.storage.local / localStorage',
                  'Optional GitHub Personal Access Token entered by the user in Settings.',
                ],
                [
                  'github_custom_events',
                  'chrome.storage.local / localStorage',
                  'User-added custom contribution events in the GitHub Heatmap.',
                ],
                [
                  'developer_daily_tasks_links',
                  'chrome.storage.local / localStorage',
                  'Daily Tasks & Study Links entries.',
                ],
                [
                  'developer_theme_notes_v1',
                  'localStorage',
                  'Notes created inside DeveloperNotes.',
                ],
                [
                  'developer_upcoming_events_v1',
                  'chrome.storage.local / localStorage',
                  'Upcoming events and reminders added in Daily Brief.',
                ],
              ],
            },
          },
        ],
      },
      {
        id: 'external-requests',
        title: 'External Network Requests',
        blocks: [
          {
            type: 'paragraph',
            content:
              'Inspecting the source code confirms there are no Google Analytics scripts, ad trackers, or telemetry beacons. External network requests occur only in the following explicit cases:',
          },
          {
            type: 'list',
            items: [
              'Favicon Fetching: tabService.ts, bookmarkService.ts, and useDashboardStore request site icons from https://www.google.com/s2/favicons?domain=<hostname> when rendering bookmarks and live tabs.',
              'Optional GitHub API Calls: githubService.ts sends authenticated requests directly to https://api.github.com only if you explicitly save a GitHub Personal Access Token.',
              'Optional Remote Wallpapers: Standard/live video preset entries in src/mock/wallpapers.ts reference external media URLs on images.unsplash.com and assets.mixkit.co when selected. Bundled Cyberpunk Samurai, Fighter Jet Cockpit, gradients, and all 5 HTML5 Live Canvas wallpapers run locally without external media requests.',
              'Search Submission: Submitting the SearchBar navigates your tab to your chosen search engine (Google, DuckDuckGo, Bing, Brave, Ecosia, Yahoo, YouTube, or Gemini).',
            ],
          },
        ],
      },
      {
        id: 'quota-and-cleanup',
        title: 'Storage Quota Safety & Data Removal',
        blocks: [
          {
            type: 'callout',
            callout: {
              tone: 'security',
              title: 'Safe Quota Fallback',
              body: 'useDashboardStore wraps localStorage writes in safeLocalStorage, automatically stripping heavy custom base64 wallpaper strings if QuotaExceededError occurs so settings and bookmarks are preserved. Clearing browser extension storage or uninstalling the extension removes all stored data.',
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'browser-permissions',
    title: 'Browser Permissions',
    category: 'privacy-security',
    categoryLabel: 'Privacy & Support',
    summary:
      'Exact Manifest V3 permissions declared in manifest.chrome.json and manifest.firefox.json and why each permission is required.',
    keywords: ['permissions', 'manifest', 'storage', 'bookmarks', 'tabs', 'newtab', 'gecko'],
    sections: [
      {
        id: 'declared-permissions',
        title: 'Declared Manifest V3 Permissions',
        blocks: [
          {
            type: 'paragraph',
            content:
              'Both extension/manifest.chrome.json and extension/manifest.firefox.json declare the exact same minimal set of three permissions plus the newtab URL override:',
          },
          {
            type: 'table',
            table: {
              headers: ['Manifest Field', 'Purpose in Codebase', 'Source Files'],
              rows: [
                [
                  'storage',
                  'Persists tabs cache, custom GitHub events, daily tasks, and optional PAT using chrome.storage.local / browser.storage.local.',
                  'src/services/browser/browserApi.ts, extension/background/service-worker.ts',
                ],
                [
                  'bookmarks',
                  'Reads the native browser bookmark tree (bookmarks.getTree) and mirrors bookmark additions/deletions.',
                  'src/services/bookmarkService.ts, src/services/browser/browserApi.ts',
                ],
                [
                  'tabs',
                  'Queries open tabs across windows (tabs.query), focuses existing tabs (tabs.update), and closes tabs (tabs.remove).',
                  'src/services/tabService.ts, src/components/recentTabs/RecentTabsList.tsx',
                ],
                [
                  'chrome_url_overrides.newtab',
                  'Replaces the browser’s default New Tab page with the bundled index.html dashboard.',
                  'extension/manifest.chrome.json, extension/manifest.firefox.json',
                ],
              ],
            },
          },
        ],
      },
      {
        id: 'manifest-comparison',
        title: 'Chrome vs. Firefox Manifest Differences',
        blocks: [
          {
            type: 'code',
            codeBlock: {
              language: 'json',
              filename: 'extension/manifest.firefox.json (Gecko settings)',
              code: `"browser_specific_settings": {\n  "gecko": {\n    "id": "${REPO_INFO.geckoId}",\n    "strict_min_version": "${REPO_INFO.minFirefoxVersion}"\n  }\n}`,
            },
          },
          {
            type: 'paragraph',
            content:
              'Chrome uses background.service_worker ("service-worker.js" with "type": "module") and a fixed extension public "key", whereas Firefox uses background.scripts (["service-worker.js"]) alongside browser_specific_settings.gecko.',
          },
        ],
      },
    ],
  },
  {
    slug: 'troubleshooting',
    title: 'Troubleshooting',
    category: 'privacy-security',
    categoryLabel: 'Privacy & Support',
    summary:
      'Solutions for common Chrome unpacked loading errors, Firefox unsigned .xpi blocks, GitHub PAT rate limits, and storage issues.',
    keywords: ['troubleshooting', 'errors', 'manifest missing', 'unsigned xpi', 'firefox', 'chrome'],
    sections: [
      {
        id: 'common-issues',
        title: 'Common Installation & Runtime Issues',
        blocks: [
          {
            type: 'table',
            table: {
              headers: ['Issue / Error Message', 'Root Cause', 'Resolution'],
              rows: [
                [
                  'Chrome: "Manifest file is missing or unreadable"',
                  'Loaded the repository root folder instead of the compiled Chrome output.',
                  'Run npm run build and select dist/chrome-dist/ in Load unpacked.',
                ],
                [
                  'Firefox: "This add-on could not be installed because it has not been verified"',
                  'Standard release Firefox blocks permanent installation of unsigned .xpi packages.',
                  'Load dist/firefox-dist/manifest.json or .xpi via about:debugging#/runtime/this-firefox, or use Firefox Developer Edition / Nightly with xpinstall.signatures.required = false.',
                ],
                [
                  'Recent Tabs panel is empty during npm run dev',
                  'chrome.tabs and browser.tabs APIs are unavailable outside an installed browser extension context.',
                  'Build with npm run build and test inside Chrome or Firefox as an unpacked/temporary extension.',
                ],
                [
                  'GitHub API 401 or 403 error',
                  'Expired/invalid Personal Access Token or GitHub API rate limit exhausted.',
                  'Generate a fresh token with repo/read:user scopes in GitHub Developer Settings and update it in Settings.',
                ],
                [
                  'Custom uploaded image wallpaper did not save',
                  'Image exceeded browser localStorage quota (~5MB).',
                  'safeLocalStorage falls back gracefully; use a smaller image or select a built-in wallpaper / URL.',
                ],
              ],
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'faq',
    title: 'Frequently Asked Questions',
    category: 'privacy-security',
    categoryLabel: 'Privacy & Support',
    summary:
      'Answers to common questions about browser support, offline capability, mock data removal, and customization.',
    keywords: ['faq', 'questions', 'offline', 'google sign in', 'mock data', 'browsers'],
    sections: [
      {
        id: 'faq-list',
        title: 'Questions & Answers',
        blocks: [
          {
            type: 'steps',
            steps: [
              {
                title: 'Does the extension require a Google account or sign-in?',
                detail:
                  'No. Google Sign-In and Gmail integration have been completely removed. The extension works immediately with zero account sign-in required.',
              },
              {
                title: 'Are any dummy/mock tabs or tasks shown?',
                detail:
                  'No. Mock tabs (t1–t5) and mock todos (todo-1–todo-4) were purged. Recent Tabs displays live open browser tabs via chrome.tabs/browser.tabs, and your tasks and notes begin clean.',
              },
              {
                title: 'Can I switch between the Glassmorphism Dashboard and Developer Mode anytime?',
                detail:
                  'Yes. Open Settings and click any Theme button (Dark, Light, Cyberpunk, Developer, or System). Your bookmarks, tasks, and preferences remain shared.',
              },
              {
                title: 'Does Cyberpunk Pro work offline?',
                detail:
                  'All core JavaScript, CSS, React components, icons, bundled cyberpunk images, and HTML5 Live Canvas wallpapers are packaged locally. Only external web search, optional GitHub PAT API queries, remote wallpaper URLs, and remote favicon lookups require internet access.',
              },
              {
                title: 'Does this documentation site alter the extension build?',
                detail:
                  'No. The documentation website lives entirely inside docs-site/ with its own package.json and build pipeline.',
              },
            ],
          },
        ],
      },
    ],
  },
];

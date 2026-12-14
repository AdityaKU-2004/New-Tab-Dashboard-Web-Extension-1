import { DocPage } from '../../types/docs';
import { REPO_INFO } from '../navigation';

export const GETTING_STARTED_PAGES: DocPage[] = [
  {
    slug: 'introduction',
    title: 'Introduction & Overview',
    category: 'getting-started',
    categoryLabel: 'Getting Started',
    summary:
      'Overview of Cyberpunk Pro New Tab Dashboard, a Manifest V3 browser extension replacing your New Tab page with a customizable workspace.',
    keywords: ['overview', 'manifest v3', 'chrome', 'firefox', 'edge', 'brave', 'opera', 'new tab'],
    sections: [
      {
        id: 'what-is-it',
        title: 'What is Cyberpunk Pro New Tab Dashboard?',
        blocks: [
          {
            type: 'paragraph',
            content:
              'Cyberpunk Pro New Tab Dashboard is a Manifest V3 browser extension (version 1.0.0) that replaces the default browser New Tab page using chrome_url_overrides. It provides a unified workspace combining live browser tab management, native bookmark integration, task lists, developer notes, focus timers, customizable themes, and animated cockpit HUD displays.',
          },
          {
            type: 'image',
            image: {
              src: 'assets/svg/live-hud-demo.svg',
              alt: 'Cyberpunk Pro New Tab Dashboard animated preview',
              caption:
                'Animated overview of the PFD attitude HUD, tactical radar sweep, and live browser tab switchboard.',
            },
          },
        ],
      },
      {
        id: 'dual-browser-targets',
        title: 'Dual-Browser Compatibility',
        blocks: [
          {
            type: 'paragraph',
            content:
              'The extension compiles cleanly into two dedicated Manifest V3 targets from one codebase via a unified browser API abstraction layer (src/services/browser/browserApi.ts):',
          },
          {
            type: 'table',
            table: {
              headers: ['Target Browser', 'Build Output', 'Manifest Configuration'],
              rows: [
                [
                  'Google Chrome, Edge, Brave, Opera',
                  'dist/chrome-dist/ and dist/cyberpunk-pro-chrome.zip',
                  'extension/manifest.chrome.json (Service Worker ESM)',
                ],
                [
                  'Mozilla Firefox (109.0+)',
                  'dist/firefox-dist/, dist/cyberpunk-pro-firefox.xpi, and .zip',
                  'extension/manifest.firefox.json (Gecko ID: cyberpunk-newtab@pro-dashboard.net)',
                ],
              ],
            },
          },
        ],
      },
      {
        id: 'design-principles',
        title: 'Core Architecture Principles',
        blocks: [
          {
            type: 'list',
            items: [
              'Local-first persistence: Preferences, tasks, notes, and custom links remain in browser storage and localStorage.',
              'Live browser integration: Recent tabs query active browser windows through chrome.tabs and browser.tabs rather than static mock entries.',
              'Dual workspace layouts: Switch seamlessly between the glassmorphic Standard Dashboard (with optional Cyberpunk HUD overlays) and the Developer Mode (#0D1117 sidebar workspace).',
              'Minimal Manifest V3 permissions: Requests only storage, bookmarks, and tabs.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'features',
    title: 'Features Overview',
    category: 'getting-started',
    categoryLabel: 'Getting Started',
    summary:
      'Complete breakdown of implemented widgets, Smart Link Manager, Developer Mode, Cyberpunk HUDs, and browser API integrations.',
    keywords: ['features', 'widgets', 'clock', 'calendar', 'tabs', 'bookmarks', 'github', 'hud'],
    sections: [
      {
        id: 'core-widgets',
        title: 'Core Dashboard Widgets',
        blocks: [
          {
            type: 'table',
            table: {
              headers: ['Feature', 'Component', 'Implemented Capabilities'],
              rows: [
                [
                  'Clock & Greeting',
                  'ClockDisplay & SpeedometerClock',
                  '12h/24h format, optional seconds, personalized greeting, and toggle between Digital and analog Sports Car Speedometer clock.',
                ],
                [
                  'Multi-Engine Search',
                  'SearchBar & SearchEngineSelect',
                  'Supports Google, DuckDuckGo, Bing, Brave, Ecosia, Yahoo, YouTube, and Gemini. Keyboard shortcut "/" focuses the input.',
                ],
                [
                  'Monthly Calendar',
                  'CalendarWidget',
                  'Interactive month navigation, today highlight, date selection, and animated month transitions.',
                ],
                [
                  'Live Open Tabs',
                  'RecentTabsList',
                  'Queries active tabs across browser windows, switches to clicked tabs, closes background tabs, and filters by title or URL.',
                ],
                [
                  'Bookmarks Grid',
                  'BookmarkGrid & AddBookmarkModal',
                  'Category filtering, native chrome.bookmarks sync support, custom bookmark creation, and favicon resolution.',
                ],
                [
                  'Tasks & Todos',
                  'TodoList & GitHubDailyTasks',
                  'Task creation, optional due dates, starred items, all/active/completed filters, progress meter, plus recurring daily tasks in Developer Mode.',
                ],
                [
                  'Daily Inspiration',
                  'QuoteCard',
                  'Random quote cycling, favorite quote bookmarking, and saved favorites modal.',
                ],
              ],
            },
          },
        ],
      },
      {
        id: 'developer-workspace-features',
        title: 'Developer Mode Workspace',
        blocks: [
          {
            type: 'paragraph',
            content:
              'Activating the Developer theme transforms the New Tab page into a sidebar-driven productivity environment modeled after GitHub Dark (#0D1117) with Ctrl+K / Cmd+K Command Palette navigation.',
          },
          {
            type: 'list',
            items: [
              'Daily Brief: Time-of-day greeting, daily task links, goal completion progress, Focus Timer summary, upcoming events/reminders, and a random quote.',
              'Smart Link Manager: Nested folders and subfolders, tag filtering, Favorites, Recently Used, Most Visited, Quick Links (⌘1–⌘N), and instant Ctrl+K search.',
              'Developer Notes: Multi-note scratchpad with instant auto-save to localStorage (developer_theme_notes_v1).',
              'Developer Focus Timer: 25-minute Coding and 5-minute Rest Pomodoro intervals with completed session counter.',
              'GitHub Dashboard (Optional PAT): View repositories, open pull requests, open issues, notifications, commit activity graphs, and commit heatmaps.',
            ],
          },
        ],
      },
      {
        id: 'futuristic-huds',
        title: 'Cyberpunk HUD & Visual Themes',
        blocks: [
          {
            type: 'list',
            items: [
              'Sports Car Speedometer HUD (CyberpunkSportsSpeedometer): Animated RPM/MPH/KMH gauge, gear readout (P/R/N/D & gears), turbo PSI, nitro, coolant, and drive modes (ECO, NORMAL, BOOST, SPORT).',
              'Fighter Jet Cockpit HUD (CyberpunkFighterJetHud): Primary Flight Display (PFD) artificial horizon, pitch/roll telemetry, Mach/altitude tapes, 3D/top-down tactical radar grid, target lock, and weapons store selector.',
              'Cyber System Monitor & Audio Player (CyberHudStats): Live animated CPU, RAM, and Disk telemetry indicators plus a Synthwave mini audio widget.',
              'Live Canvas Wallpapers: Matrix Code Rain, Synthwave Cyber Grid, Quantum Particle Flow, 3D Warp Starfield, and Atmospheric Neon Rain rendered locally via HTML5 Canvas.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'installation',
    title: 'Installation Guide',
    category: 'getting-started',
    categoryLabel: 'Getting Started',
    summary:
      'Step-by-step instructions to install Cyberpunk Pro New Tab Dashboard via browser stores (placeholders) or manual Chrome and Firefox builds.',
    keywords: ['install', 'chrome', 'edge', 'brave', 'opera', 'firefox', 'xpi', 'unpacked'],
    sections: [
      {
        id: 'browser-store-links',
        title: 'Browser Store Links (Placeholders)',
        blocks: [
          {
            type: 'callout',
            callout: {
              tone: 'info',
              title: 'Store Distribution Notice',
              body: 'Store listings use placeholder URLs until published. Until live store packages are published, use the manual installation steps below with the compiled packages generated by npm run build.',
            },
          },
          {
            type: 'table',
            table: {
              headers: ['Browser', 'Store Status', 'Placeholder URL'],
              rows: [
                ['Google Chrome', 'Placeholder / Manual Unpacked', REPO_INFO.chromeStorePlaceholder],
                ['Microsoft Edge', 'Placeholder / Manual Unpacked', REPO_INFO.edgeStorePlaceholder],
                ['Mozilla Firefox', 'Placeholder / Manual .XPI', REPO_INFO.firefoxAmoPlaceholder],
                ['Opera', 'Placeholder / Manual Unpacked', REPO_INFO.operaStorePlaceholder],
              ],
            },
          },
        ],
      },
      {
        id: 'build-before-manual-install',
        title: 'Prerequisite: Build Extension Packages',
        blocks: [
          {
            type: 'paragraph',
            content:
              'Before loading the extension manually into any browser, compile the Chrome and Firefox builds from the project root:',
          },
          {
            type: 'code',
            codeBlock: {
              language: 'bash',
              filename: 'Terminal',
              code: 'npm install\nnpm run build',
            },
          },
          {
            type: 'paragraph',
            content:
              'This generates unpacked folders (dist/chrome-dist and dist/firefox-dist) as well as packaged archives (dist/cyberpunk-pro-chrome.zip, dist/cyberpunk-pro-firefox.zip, and dist/cyberpunk-pro-firefox.xpi).',
          },
        ],
      },
      {
        id: 'install-chrome',
        title: 'Google Chrome (Manual Installation)',
        level: 3,
        blocks: [
          {
            type: 'steps',
            steps: [
              {
                title: 'Open the Chrome Extensions Page',
                detail: 'Enter chrome://extensions in the Chrome address bar and press Enter.',
                code: 'chrome://extensions',
              },
              {
                title: 'Enable Developer Mode',
                detail: 'Toggle the Developer mode switch in the top-right corner of the page.',
              },
              {
                title: 'Load the Unpacked Build',
                detail: 'Click Load unpacked in the top-left toolbar and select the dist/chrome-dist directory.',
              },
              {
                title: 'Verify New Tab Override',
                detail: 'Open a new tab (Ctrl+T or Cmd+T). Accept the Chrome prompt if asked whether to keep changes to your New Tab page.',
              },
            ],
          },
        ],
      },
      {
        id: 'install-edge',
        title: 'Microsoft Edge (Manual Installation)',
        level: 3,
        blocks: [
          {
            type: 'steps',
            steps: [
              {
                title: 'Open Edge Extensions',
                detail: 'Navigate to edge://extensions in Microsoft Edge.',
                code: 'edge://extensions',
              },
              {
                title: 'Enable Developer Mode',
                detail: 'Turn on the Developer mode toggle in the left sidebar (or top toolbar depending on Edge version).',
              },
              {
                title: 'Load Unpacked',
                detail: 'Click Load unpacked and select dist/chrome-dist.',
              },
            ],
          },
        ],
      },
      {
        id: 'install-brave',
        title: 'Brave Browser (Manual Installation)',
        level: 3,
        blocks: [
          {
            type: 'steps',
            steps: [
              {
                title: 'Open Brave Extensions',
                detail: 'Navigate to brave://extensions in the Brave address bar.',
                code: 'brave://extensions',
              },
              {
                title: 'Enable Developer Mode & Load',
                detail: 'Enable Developer mode in the upper right, click Load unpacked, and select dist/chrome-dist.',
              },
            ],
          },
        ],
      },
      {
        id: 'install-opera',
        title: 'Opera & Opera GX (Manual Installation)',
        level: 3,
        blocks: [
          {
            type: 'steps',
            steps: [
              {
                title: 'Open Opera Extensions',
                detail: 'Navigate to opera://extensions in Opera.',
                code: 'opera://extensions',
              },
              {
                title: 'Load Unpacked Extension',
                detail: 'Enable Developer mode in the top right, click Load unpacked, and select dist/chrome-dist. Note that Opera may require enabling "Allow access to search page results" if desired.',
              },
            ],
          },
        ],
      },
      {
        id: 'install-firefox',
        title: 'Mozilla Firefox (Temporary & Developer Edition .XPI)',
        level: 3,
        blocks: [
          {
            type: 'paragraph',
            content:
              'Standard release Firefox requires add-ons installed permanently via .xpi to be signed by addons.mozilla.org (AMO). Use Temporary Add-on loading in standard Firefox, or Firefox Developer Edition / Nightly for persistent .xpi installation.',
          },
          {
            type: 'steps',
            steps: [
              {
                title: 'Open Firefox Debugging',
                detail: 'Navigate to about:debugging#/runtime/this-firefox in the Firefox address bar.',
                code: 'about:debugging#/runtime/this-firefox',
              },
              {
                title: 'Load Temporary Add-on',
                detail: 'Click Load Temporary Add-on... and select either dist/firefox-dist/manifest.json or dist/cyberpunk-pro-firefox.xpi.',
              },
              {
                title: 'Permanent Unsigned .XPI (Firefox Developer Edition / Nightly)',
                detail: 'In about:config, set xpinstall.signatures.required to false, then open about:addons -> Gear icon -> Install Add-on From File... and select dist/cyberpunk-pro-firefox.xpi.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'getting-started',
    title: 'Getting Started',
    category: 'getting-started',
    categoryLabel: 'Getting Started',
    summary:
      'First-run walkthrough: personalizing your greeting, choosing a theme mode, configuring search, and learning keyboard shortcuts.',
    keywords: ['first run', 'shortcuts', 'onboarding', 'quick start', 'greeting', 'clock'],
    sections: [
      {
        id: 'first-launch',
        title: 'First Launch Experience',
        blocks: [
          {
            type: 'paragraph',
            content:
              'When you open a new browser tab after installing Cyberpunk Pro New Tab Dashboard, the default Dark Glassmorphism workspace loads immediately with your clock, search bar, bookmarks, tasks, calendar, daily quote, and live browser tabs.',
          },
          {
            type: 'steps',
            steps: [
              {
                title: 'Open Dashboard Settings',
                detail: 'Click the Settings icon in the top-right header to open SettingsDrawer.',
              },
              {
                title: 'Set Your Display Name',
                detail: 'Under Clock & Greeting, enter your preferred name (defaults to "Creator") and choose 12-hour or 24-hour time formatting.',
              },
              {
                title: 'Pick Your Theme & Wallpaper',
                detail: 'Choose between Dark, Light, Cyberpunk, Developer, or System themes. Open the Wallpaper Picker to select a static, gradient, video, or HTML5 Live Canvas background.',
              },
              {
                title: 'Select Visible Widgets',
                detail: 'Toggle individual widgets (Clock, Search Bar, Bookmarks, To-Do List, Daily Tasks, Calendar, Daily Quote, Recent Tabs, CPU/RAM/Disk Stats, Cyber Audio Player) on or off.',
              },
            ],
          },
        ],
      },
      {
        id: 'keyboard-shortcuts',
        title: 'Keyboard Shortcuts',
        blocks: [
          {
            type: 'table',
            table: {
              headers: ['Shortcut', 'Context', 'Action'],
              rows: [
                ['/', 'Standard Dashboard', 'Focuses the main web SearchBar input'],
                ['Ctrl + K / Cmd + K', 'Developer Mode', 'Opens the DeveloperCommandPalette overlay'],
                ['Ctrl + K / Cmd + K', 'Smart Link Manager', 'Focuses the Smart Link Manager search field'],
                ['Arrow Up / Down + Enter', 'Command Palette', 'Navigates and executes the highlighted command'],
                ['Escape', 'Command Palette & Modals', 'Closes the active overlay'],
              ],
            },
          },
        ],
      },
    ],
  },
];

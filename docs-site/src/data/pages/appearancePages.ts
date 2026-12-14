import { DocPage } from '../../types/docs';

export const APPEARANCE_PAGES: DocPage[] = [
  {
    slug: 'themes-and-customization',
    title: 'Themes & Customization',
    category: 'appearance',
    categoryLabel: 'Appearance & Settings',
    summary:
      'Explore all implemented themes (Dark, Light, System, Cyberpunk with Sports Car & Fighter Jet Cockpit HUDs, and Developer Mode), accent colors, and wallpapers.',
    keywords: [
      'themes',
      'cyberpunk',
      'sports car',
      'fighter jet',
      'cockpit',
      'developer theme',
      'dark mode',
      'light mode',
      'wallpapers',
      'live canvas',
    ],
    sections: [
      {
        id: 'theme-modes',
        title: 'Available Theme Modes',
        blocks: [
          {
            type: 'paragraph',
            content:
              'Cyberpunk Pro New Tab Dashboard supports five core theme modes defined in ThemeMode (src/types/index.ts):',
          },
          {
            type: 'table',
            table: {
              headers: ['Theme Mode', 'Visual Style', 'Key Characteristics'],
              rows: [
                [
                  'dark',
                  'Dark Glassmorphism',
                  'Deep slate backdrop with frosted mesh glows, translucent cards, and customizable dark overlay.',
                ],
                [
                  'light',
                  'Clean Light Mode',
                  'Crisp light surfaces (light:bg-slate-100 / white) with slate contrast typography.',
                ],
                [
                  'system',
                  'OS Synced',
                  'Automatically mirrors your operating system prefers-color-scheme preference via useTheme.',
                ],
                [
                  'cyberpunk',
                  'Cyberpunk HUD Mode',
                  'Enables CRT scanlines, screen HUD frame, Cyberpunk Samurai wallpaper, CyberHudStats, and interactive cockpit HUDs.',
                ],
                [
                  'developer',
                  'Developer Mode (#0D1117)',
                  'Monospace GitHub-inspired layout with left sidebar, Daily Brief, Smart Link Manager, and GitHub integration.',
                ],
              ],
            },
          },
        ],
      },
      {
        id: 'cyberpunk-hud-styles',
        title: 'Futuristic Cyberpunk HUD Styles',
        blocks: [
          {
            type: 'paragraph',
            content:
              'When Cyberpunk theme is active, CyberpunkHudContainer renders one of two implemented futuristic HUD engines selectable in Settings under Cyberpunk HUD Theme Style. Both can be placed in Background mode, full-width Header mode, or Hidden.',
          },
          {
            type: 'image',
            image: {
              src: 'assets/images/cyberpunk_samurai_1786112527505.jpg',
              alt: 'Cyberpunk Samurai HUD Wallpaper',
              caption: 'Bundled Cyberpunk Samurai HUD wallpaper asset (src/assets/images/cyberpunk_samurai_1786112527505.jpg).',
            },
          },
          {
            type: 'list',
            items: [
              'Sports Car Speedometer HUD (cyberHudStyle: "car"): Renders CyberpunkSportsSpeedometer.tsx featuring an animated tachometer/speedometer sweep, MPH/KMH toggle, PRND and 6-gear indicator, turbo PSI boost gauge, nitro bar, coolant temperature, battery gauge, and ECO / NORMAL / BOOST / SPORT drive modes.',
              'Fighter Jet Cockpit HUD (cyberHudStyle: "fighter_jet"): Renders CyberpunkFighterJetHud.tsx featuring an artificial horizon Primary Flight Display (PFD), pitch/roll ladder, airspeed & altitude tapes, Mach readout, G-load meter, 3D/top-down tactical radar grid, target lock selector, and weapon stores panel (AMRAAM, SIDEWINDER, CANNON, JDAM).',
              'Note on Robot / Mecha Themes: Only the Sports Car Speedometer and Fighter Jet Cockpit HUD styles are implemented in the current codebase.',
            ],
          },
          {
            type: 'image',
            image: {
              src: 'assets/images/cyberpunk_cockpit_wallpaper_1786628911452.jpg',
              alt: 'Fighter Jet Cockpit Wallpaper',
              caption: 'Bundled Fighter Jet Cockpit Sky wallpaper asset (src/assets/images/cyberpunk_cockpit_wallpaper_1786628911452.jpg).',
            },
          },
        ],
      },
      {
        id: 'accent-colors-and-glass',
        title: 'Accent Palettes & Glassmorphism Controls',
        blocks: [
          {
            type: 'paragraph',
            content:
              'Choose from seven accent palettes (indigo, emerald, violet, rose, amber, cyan, slate) and fine-tune card opacity (20%–100%), background blur (0px–20px), dark overlay opacity, and UI motion animations.',
          },
        ],
      },
      {
        id: 'wallpaper-engine',
        title: 'Wallpaper Engine & Live Canvas Modes',
        blocks: [
          {
            type: 'paragraph',
            content:
              'WallpaperPicker supports built-in HTML5 Live Canvas animations, bundled cyberpunk images, gradients, custom image/video URLs, and local image uploads (automatically compressed up to 1600x900).',
          },
          {
            type: 'table',
            table: {
              headers: ['Live Canvas ID', 'Display Name', 'Implementation'],
              rows: [
                ['canvas-matrix', 'Cyber Matrix Code Rain', 'Falling cyan/white katakana & hex characters on Canvas'],
                ['canvas-cybergrid', 'Neon Horizon Synth Grid', 'Animated synthwave perspective grid & horizon sun'],
                ['canvas-particles', 'Quantum Particle Flow', 'Connected interactive particle nodes on Canvas'],
                ['canvas-starfield', '3D Warp Velocity Starfield', 'Perspective starfield velocity streaks'],
                ['canvas-rain', 'Atmospheric Neon Rain', 'Diagonal cyber rain streaks on dark canvas'],
              ],
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'settings',
    title: 'Settings',
    category: 'appearance',
    categoryLabel: 'Appearance & Settings',
    summary:
      'Complete reference for every option inside SettingsDrawer: themes, clock formatting, search engine, HUD placement, widget toggles, and GitHub PAT.',
    keywords: ['settings', 'drawer', 'preferences', 'widgets', 'reset', 'opacity', 'blur'],
    sections: [
      {
        id: 'settings-categories',
        title: 'Settings Drawer Sections',
        blocks: [
          {
            type: 'paragraph',
            content:
              'All dashboard settings live in SettingsDrawer.tsx and persist automatically through Zustand (useDashboardStore) to localStorage under ntd-dashboard-storage.',
          },
          {
            type: 'table',
            table: {
              headers: ['Section', 'Setting Key', 'Default Value', 'Description'],
              rows: [
                ['Theme & Accent', 'theme / accentColor', 'dark / indigo', 'Switches between 5 theme modes and 7 accent colors.'],
                ['Clock Style', 'clockStyle', 'digital', 'Switches between Digital clock and analog Speedometer clock.'],
                ['Time Format', 'clockFormat12 / showSeconds', 'true / true', 'Toggles 12-hour AM/PM display and live seconds.'],
                ['Greeting', 'showGreeting / userName', 'true / Creator', 'Displays personalized time-of-day greeting.'],
                ['Search Engine', 'searchEngine', 'google', 'Selects active SearchBar target engine (8 supported).'],
                ['Glass Effects', 'cardOpacity / backgroundBlur', '0.08 / 16px', 'Controls card translucency and backdrop blur radius.'],
                ['HUD Style', 'cyberHudStyle', 'car', 'Chooses Sports Car (car) or Fighter Jet (fighter_jet) HUD.'],
                ['HUD Placement', 'speedometerPlacement', 'background', 'Places HUD in background, full-width header, or hidden.'],
                ['Animations', 'enableAnimations', 'true', 'Enables or disables Motion entrance/transition effects.'],
              ],
            },
          },
        ],
      },
      {
        id: 'widget-visibility-toggles',
        title: 'Visible Widgets Toggles',
        blocks: [
          {
            type: 'paragraph',
            content:
              'You can independently show or hide 11 dashboard widgets from the Visible Widgets grid in Settings: Clock, Search Bar, Bookmarks, To-Do List, Daily Tasks, Calendar, Daily Quote, Recent Tabs, Wallpaper Picker, CPU/RAM/Disk Stats, and Cyber Audio Player.',
          },
        ],
      },
      {
        id: 'github-pat-and-reset',
        title: 'GitHub Token & Reset to Defaults',
        blocks: [
          {
            type: 'paragraph',
            content:
              'GitHubSettingsSection lets you connect a Personal Access Token (PAT) stored locally under github_pat_token to populate GitHubDashboard and GitHubCompactCard. The footer button "Reset All Settings to Default" restores DEFAULT_SETTINGS without deleting your saved bookmarks, tasks, or notes.',
          },
        ],
      },
    ],
  },
];

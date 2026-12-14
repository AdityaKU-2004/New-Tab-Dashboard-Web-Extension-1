import { DocPage } from '../../types/docs';

export const WORKSPACE_PAGES: DocPage[] = [
  {
    slug: 'dashboard',
    title: 'Dashboard',
    category: 'core-workspace',
    categoryLabel: 'Core Workspace',
    summary:
      'Detailed guide to the Standard Glassmorphism layout, Developer layout, responsive grid, clock, search bar, and calendar widgets.',
    keywords: ['dashboard', 'layout', 'clock', 'search', 'calendar', 'quote', 'widgets'],
    sections: [
      {
        id: 'two-layout-architectures',
        title: 'Standard vs. Developer Layouts',
        blocks: [
          {
            type: 'paragraph',
            content:
              'The root component (DashboardLayout.tsx) renders one of two distinct workspace architectures depending on your selected theme:',
          },
          {
            type: 'list',
            items: [
              'Standard Layout (Dark, Light, System, Cyberpunk): Full-viewport background wallpaper layer (live canvas, video, gradient, or image) with customizable blur and dark tint overlay, top Header bar, optional Cyberpunk HUD container, and responsive multi-row card grid.',
              'Developer Layout (Developer theme): Switches to DeveloperLayout.tsx, featuring a collapsible DeveloperSidebar on the left, DeveloperTopBar with Command Palette launcher, and focused views for Home (Daily Brief), GitHub, Tasks, Bookmarks (Smart Link Manager), Recent Tabs, Notes, and Focus Timer.',
            ],
          },
        ],
      },
      {
        id: 'clock-and-date',
        title: 'Clock, Greeting & Date',
        blocks: [
          {
            type: 'paragraph',
            content:
              'ClockDisplay renders live time powered by the custom useClock hook alongside day name and formatted date. You can switch directly from the widget badge between two visual modes:',
          },
          {
            type: 'list',
            items: [
              'Digital Clock: Large tabular-numeral readout with optional seconds, AM/PM badge for 12-hour mode, and time-of-day greeting.',
              'Speedometer Clock (SpeedometerClock.tsx): A 270-degree SVG analog sports-car gauge displaying second/minute/hour sweep needles, 60 tick marks, and redline styling.',
            ],
          },
        ],
      },
      {
        id: 'web-search-bar',
        title: 'Web Search Bar',
        blocks: [
          {
            type: 'paragraph',
            content:
              'SearchBar combines SearchEngineSelect and SearchInput. Pressing "/" anywhere on the standard dashboard focuses the input immediately. Submitting navigates directly to the configured engine query URL.',
          },
          {
            type: 'table',
            table: {
              headers: ['Engine ID', 'Display Name', 'Query Endpoint'],
              rows: [
                ['google', 'Google', 'https://www.google.com/search?q='],
                ['duckduckgo', 'DuckDuckGo', 'https://duckduckgo.com/?q='],
                ['bing', 'Bing', 'https://www.bing.com/search?q='],
                ['brave', 'Brave', 'https://search.brave.com/search?q='],
                ['ecosia', 'Ecosia', 'https://www.ecosia.org/search?q='],
                ['yahoo', 'Yahoo', 'https://search.yahoo.com/search?p='],
                ['youtube', 'YouTube', 'https://www.youtube.com/results?search_query='],
                ['gemini', 'Gemini', 'https://gemini.google.com/app?q='],
              ],
            },
          },
        ],
      },
      {
        id: 'calendar-and-quote',
        title: 'Calendar & Daily Inspiration Widgets',
        blocks: [
          {
            type: 'paragraph',
            content:
              'CalendarWidget provides a monthly 7-column calendar grid with Today reset, previous/next month arrows, and clickable day selection. QuoteCard displays curated quotes from src/mock/quotes.ts with shuffle animation, heart favoriting, and a FavoriteQuotesModal browser.',
          },
        ],
      },
    ],
  },
  {
    slug: 'tab-management',
    title: 'Tab Management',
    category: 'core-workspace',
    categoryLabel: 'Core Workspace',
    summary:
      'How RecentTabsList and tabService.ts query live browser tabs, filter internal pages, switch focus across windows, and close tabs.',
    keywords: ['tabs', 'recent tabs', 'chrome.tabs', 'browser.tabs', 'switchboard', 'close tab'],
    sections: [
      {
        id: 'live-browser-tabs',
        title: 'Live Browser Tab Switchboard',
        blocks: [
          {
            type: 'paragraph',
            content:
              'RecentTabsList.tsx connects directly to the host browser via tabService.ts. When running as a Chrome or Firefox extension, it calls chrome.tabs.query({}) or browser.tabs.query({}) across all open windows, returning real user tabs without mock placeholders.',
          },
          {
            type: 'list',
            items: [
              'Internal URL Filtering: URLs starting with chrome://, chrome-extension://, moz-extension://, edge://, about:, devtools://, view-source:, or data: are automatically excluded by isInternalBrowserUrl().',
              'Recency Sorting: Tabs are sorted descending by lastAccessed timestamp so your most recently visited pages appear at the top.',
              'Automatic Event Sync: Listeners attach to tabs.onUpdated, tabs.onRemoved, tabs.onActivated, and window focus events so the tab list refreshes automatically.',
            ],
          },
        ],
      },
      {
        id: 'tab-actions',
        title: 'Supported Tab Actions',
        blocks: [
          {
            type: 'table',
            table: {
              headers: ['Action', 'Underlying API', 'Behavior'],
              rows: [
                [
                  'Filter Tabs',
                  'Client-side filter',
                  'Matches against page title and URL in real time.',
                ],
                [
                  'Switch to Tab',
                  'tabs.update(tabId, { active: true }) & windows.update',
                  'Focuses the browser window containing the tab and activates it directly.',
                ],
                [
                  'Close Tab',
                  'tabs.remove(tabId)',
                  'Closes the actual browser tab in Chrome/Firefox and updates ntd_recent_tabs storage.',
                ],
                [
                  'Manual Refresh',
                  'tabService.getRecentTabs()',
                  'Re-queries all open windows on demand via the refresh icon.',
                ],
              ],
            },
          },
        ],
      },
      {
        id: 'web-preview-fallback',
        title: 'Behavior Outside Extension Context',
        blocks: [
          {
            type: 'callout',
            callout: {
              tone: 'info',
              title: 'Web Preview Mode (npm run dev)',
              body: 'When running in a standard localhost browser tab where chrome.tabs is unavailable, RecentTabsList falls back to reading locally recorded tabs from browserApi.storage.local under ntd_recent_tabs and displays an empty state when no tabs have been recorded.',
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'bookmark-management',
    title: 'Bookmark Management',
    category: 'core-workspace',
    categoryLabel: 'Core Workspace',
    summary:
      'Managing bookmarks with BookmarkGrid, AddBookmarkModal, category filtering, and native browser bookmarks synchronization.',
    keywords: ['bookmarks', 'chrome.bookmarks', 'add bookmark', 'categories', 'favicons'],
    sections: [
      {
        id: 'standard-bookmark-grid',
        title: 'Standard Bookmark Grid',
        blocks: [
          {
            type: 'paragraph',
            content:
              'In the Standard Dashboard layout, BookmarkGrid renders saved links in a responsive 2-to-4 column grid. Categories are dynamically extracted from your stored bookmarks, displaying filter tabs above the grid whenever more than two categories exist.',
          },
          {
            type: 'list',
            items: [
              'Add Bookmark Modal: Click "+ Add" to save a title, URL (auto-prefixed with https:// if omitted), category, and optional metadata.',
              'Favicon Resolution: Automatically resolves site favicons via https://www.google.com/s2/favicons?domain=<hostname>&sz=64 with a Globe icon fallback if offline.',
              'Click Tracking: Opening a bookmark increments its visitCount and updates lastUsedAt via recordBookmarkClick().',
            ],
          },
        ],
      },
      {
        id: 'native-browser-sync',
        title: 'Native Browser Bookmarks API Integration',
        blocks: [
          {
            type: 'paragraph',
            content:
              'src/services/bookmarkService.ts wraps browserApi.bookmarks (backed by chrome.bookmarks or browser.bookmarks). When available inside the extension environment, getBookmarks() traverses the browser bookmark tree via getTree(), while addBookmark() and deleteBookmark() mirror changes to both the native bookmark tree and local storage (ntd_bookmarks).',
          },
        ],
      },
    ],
  },
  {
    slug: 'smart-link-manager',
    title: 'Smart Link Manager',
    category: 'core-workspace',
    categoryLabel: 'Core Workspace',
    summary:
      'Advanced developer link organization in SmartLinkManager: nested folders, #tags, Favorites, Recently Used, Most Visited, Quick Links, and ordering.',
    keywords: [
      'smart link manager',
      'folders',
      'subfolders',
      'tags',
      'favorites',
      'quick links',
      'most visited',
      'recently used',
      'reorder',
    ],
    sections: [
      {
        id: 'overview-smart-links',
        title: 'Overview',
        blocks: [
          {
            type: 'paragraph',
            content:
              'Available under the Bookmarks tab in Developer Mode, SmartLinkManager.tsx expands standard bookmarks into a full developer link organizer backed by Zustand persistence (useDashboardStore).',
          },
        ],
      },
      {
        id: 'system-smart-views',
        title: 'Smart Views & Analytics Filters',
        blocks: [
          {
            type: 'table',
            table: {
              headers: ['View', 'Filter Criteria', 'Sort Order'],
              rows: [
                ['All Links', 'Every saved bookmark', 'Custom / stored array order'],
                ['Favorites', 'Bookmarks marked with favorite: true (Star icon)', 'Stored order'],
                ['Recently Used', 'Bookmarks with a recorded lastUsedAt timestamp', 'Newest click first'],
                ['Most Visited', 'Bookmarks with visitCount > 0', 'Highest visit count first'],
              ],
            },
          },
        ],
      },
      {
        id: 'folders-subfolders-tags',
        title: 'Folders, Subfolders & Tags',
        blocks: [
          {
            type: 'list',
            items: [
              'Hierarchical Folders: Create root folders or click "+" on any folder to nest subfolders via parentId. Folder counts recursively sum links across all descendant subfolders.',
              'Folder Management: Inline rename and recursive delete (deleting a folder unassigns folderId on affected bookmarks rather than deleting the links).',
              'Tag Filtering Bar: All unique tags from your links appear in a scrollable horizontal #tag bar. Clicking a tag filters the active view immediately.',
            ],
          },
        ],
      },
      {
        id: 'quick-links-and-search',
        title: 'Quick Links, Instant Search & Ordering',
        blocks: [
          {
            type: 'list',
            items: [
              'Quick Links Strip: Links toggled with the Lightning (isQuickLink) or Star (favorite) button appear in the top Quick Links bar with ⌘1, ⌘2, ... visual badges.',
              'Ctrl+K / Cmd+K Search: Searches across link title, URL, description, folder/category, and tags simultaneously.',
              'Link Ordering & Drag Handle Status: useDashboardStore provides reorderBookmarks() and SmartLinkManager exposes handleMoveLink(fromIndex, toIndex) for programmatic reordering. DashboardCard includes a dragHandle prop structure, though HTML5 pointer drag-and-drop sorting between grid cards is not currently wired in the UI.',
            ],
          },
        ],
      },
    ],
  },
];

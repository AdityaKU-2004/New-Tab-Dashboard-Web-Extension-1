import { DocPage } from '../../types/docs';

export const PRODUCTIVITY_PAGES: DocPage[] = [
  {
    slug: 'task-management',
    title: 'Task Management',
    category: 'productivity',
    categoryLabel: 'Productivity & Briefs',
    summary:
      'Managing daily goals and recurring study or coding links with TodoList and GitHubDailyTasks.',
    keywords: ['tasks', 'todos', 'daily tasks', 'due date', 'recurring', 'checklist'],
    sections: [
      {
        id: 'standard-todo-list',
        title: 'Tasks & Todos Widget (TodoList)',
        blocks: [
          {
            type: 'paragraph',
            content:
              'TodoList.tsx provides a persistent checklist stored in useDashboardStore (ntd-dashboard-storage). Legacy mock tasks are stripped on startup so new installations begin clean.',
          },
          {
            type: 'list',
            items: [
              'Due Dates: Click the Calendar icon next to the task input to attach an optional YYYY-MM-DD due date.',
              'Filters & Progress: Filter between All, Active, and Completed tasks, star priority items, edit task text inline, or clear all completed items in one click.',
              'Progress Bar: Displays percentage completion and completed/total count.',
            ],
          },
        ],
      },
      {
        id: 'developer-daily-tasks',
        title: 'Daily Tasks & Study Links (GitHubDailyTasks)',
        blocks: [
          {
            type: 'paragraph',
            content:
              'Rendered on both the Standard Dashboard (when dailyTasks visibility is enabled) and Developer Mode Daily Brief, GitHubDailyTasks manages date-scoped and everyday recurring tasks persisted under storage key developer_daily_tasks_links.',
          },
          {
            type: 'table',
            table: {
              headers: ['Property', 'Supported Options'],
              rows: [
                [
                  'Categories',
                  'Coding Practice, YouTube Tutorial, Documentation, Project Task, General Reminder',
                ],
                ['Scheduling', 'Specific YYYY-MM-DD date or Everyday recurring reminder (isEveryday)'],
                ['Link Attachment', 'Optional URL opened directly from the task row'],
                ['Filtering', 'Filter by category and All / Pending / Completed status'],
              ],
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'notes',
    title: 'Notes',
    category: 'productivity',
    categoryLabel: 'Productivity & Briefs',
    summary:
      'Using DeveloperNotes for multi-note markdown/code scratchpads with automatic local persistence.',
    keywords: ['notes', 'scratchpad', 'developer notes', 'localStorage', 'auto-save'],
    sections: [
      {
        id: 'developer-notes-overview',
        title: 'Developer Notes Scratchpad',
        blocks: [
          {
            type: 'paragraph',
            content:
              'DeveloperNotes.tsx is a lightweight multi-note editor available on the Developer Mode Home view and dedicated Notes tab. Notes are initialized empty (no mock placeholder notes) and persisted automatically to localStorage under the key developer_theme_notes_v1.',
          },
          {
            type: 'list',
            items: [
              'Create & Delete Notes: Click "New Note" to add a fresh note with a timestamp-based ID, or hover any note in the sidebar list to delete it.',
              'Live Auto-Save: Editing the title or textarea immediately updates state and persists to localStorage, displaying a "Saved" confirmation indicator.',
              'Monospace Layout: Styled with JetBrains Mono / system monospace for pasting code snippets, shell commands, or quick checklists.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'focus-tools',
    title: 'Focus Tools',
    category: 'productivity',
    categoryLabel: 'Productivity & Briefs',
    summary:
      'Built-in Pomodoro timer in DeveloperFocusTimer with 25-minute Coding and 5-minute Rest intervals.',
    keywords: ['focus', 'pomodoro', 'timer', 'developer focus timer', 'sessions'],
    sections: [
      {
        id: 'pomodoro-timer',
        title: 'Developer Focus Timer',
        blocks: [
          {
            type: 'paragraph',
            content:
              'DeveloperFocusTimer.tsx implements a clean Pomodoro countdown timer available in the Developer Mode Home grid and dedicated Focus tab.',
          },
          {
            type: 'table',
            table: {
              headers: ['Mode', 'Duration', 'Behavior on Completion'],
              rows: [
                [
                  'Coding (work)',
                  '25:00 (1500s)',
                  'Increments completedSessions counter, switches mode to Rest, and pauses for confirmation.',
                ],
                [
                  'Rest (break)',
                  '05:00 (300s)',
                  'Switches back to Coding mode ready for your next deep-work block.',
                ],
              ],
            },
          },
          {
            type: 'list',
            items: [
              'Controls: Start Focus / Pause toggle and Reset Timer button.',
              'Visual Feedback: Digital MM:SS countdown, progress bar, and session completion badge.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'daily-brief',
    title: 'Daily Brief',
    category: 'productivity',
    categoryLabel: 'Productivity & Briefs',
    summary:
      'How DailyBrief aggregates your greeting, Daily Tasks, Today’s Goals, Focus status, GitHub summary, and Upcoming Events.',
    keywords: ['daily brief', 'upcoming events', 'reminders', 'goals', 'github summary'],
    sections: [
      {
        id: 'daily-brief-anatomy',
        title: 'Daily Brief Overview',
        blocks: [
          {
            type: 'paragraph',
            content:
              'DailyBrief.tsx serves as the landing view inside Developer Mode. It consolidates your daily operational context into a single screen without clutter:',
          },
          {
            type: 'list',
            items: [
              'Greeting & Date Header: Time-aware greeting ("Good morning / afternoon / evening / night, <userName>") plus live day name and formatted date.',
              'Daily Tasks Matrix: Embeds GitHubDailyTasks directly beneath the greeting.',
              'Three-Column Summary Grid: Shows Today’s Goals (synced with TodoList), a quick Focus Timer launcher, and GitHubCompactCard (showing GitHub connection status / repository stats when a PAT is configured).',
              'Daily Quote & Upcoming Events: Displays the active inspiration quote and embeds UpcomingEventsSection.',
            ],
          },
        ],
      },
      {
        id: 'upcoming-events',
        title: 'Upcoming Events & Reminders',
        blocks: [
          {
            type: 'paragraph',
            content:
              'UpcomingEventsSection.tsx lets you add, complete, and remove same-day events or meetings locally under storage key developer_upcoming_events_v1. Each event supports a title, time string (e.g., "10:30 AM"), category badge (Meeting, Work, Learning, Call, Personal), and an optional meeting or document URL.',
          },
        ],
      },
    ],
  },
];

import { NavGroup } from '../types/docs';

export const REPO_INFO = {
  name: 'Cyberpunk Pro New Tab Dashboard',
  shortName: 'Cyberpunk Pro New Tab Dashboard',
  version: '1.0.0',
  license: 'MIT',
  geckoId: 'cyberpunk-newtab@pro-dashboard.net',
  minFirefoxVersion: '109.0',
  githubUrl: 'https://github.com/your-username/cyberpunk-pro-new-tab-dashboard',
  chromeStorePlaceholder: 'https://chromewebstore.google.com/detail/<extension-id-placeholder>',
  edgeStorePlaceholder: 'https://microsoftedge.microsoft.com/addons/detail/<extension-id-placeholder>',
  firefoxAmoPlaceholder: 'https://addons.mozilla.org/firefox/addon/<addon-slug-placeholder>/',
  operaStorePlaceholder: 'https://addons.opera.com/extensions/details/<extension-slug-placeholder>/',
};

export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'getting-started',
    label: 'Getting Started',
    items: [
      { slug: 'introduction', title: 'Introduction & Overview' },
      { slug: 'features', title: 'Features Overview' },
      { slug: 'installation', title: 'Installation Guide' },
      { slug: 'getting-started', title: 'Getting Started' },
    ],
  },
  {
    id: 'core-workspace',
    label: 'Core Workspace',
    items: [
      { slug: 'dashboard', title: 'Dashboard' },
      { slug: 'tab-management', title: 'Tab Management' },
      { slug: 'bookmark-management', title: 'Bookmark Management' },
      { slug: 'smart-link-manager', title: 'Smart Link Manager' },
    ],
  },
  {
    id: 'productivity',
    label: 'Productivity & Briefs',
    items: [
      { slug: 'task-management', title: 'Task Management' },
      { slug: 'notes', title: 'Notes' },
      { slug: 'focus-tools', title: 'Focus Tools' },
      { slug: 'daily-brief', title: 'Daily Brief' },
    ],
  },
  {
    id: 'appearance',
    label: 'Appearance & Settings',
    items: [
      { slug: 'themes-and-customization', title: 'Themes & Customization' },
      { slug: 'settings', title: 'Settings' },
    ],
  },
  {
    id: 'privacy-security',
    label: 'Privacy & Support',
    items: [
      { slug: 'privacy-and-data-storage', title: 'Privacy & Data Storage' },
      { slug: 'browser-permissions', title: 'Browser Permissions' },
      { slug: 'troubleshooting', title: 'Troubleshooting' },
      { slug: 'faq', title: 'Frequently Asked Questions' },
    ],
  },
  {
    id: 'developers',
    label: 'Developers & Project',
    items: [
      { slug: 'development', title: 'Development Guide' },
      { slug: 'architecture', title: 'Project Architecture' },
      { slug: 'contributing', title: 'Contributing Guide' },
      { slug: 'changelog', title: 'Changelog' },
      { slug: 'license', title: 'License' },
    ],
  },
];

export const ORDERED_SLUGS = NAV_GROUPS.flatMap((g) => g.items.map((item) => item.slug));

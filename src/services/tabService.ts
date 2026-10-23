import { RecentTab } from '../types';
import { browserApi } from './browser/browserApi';

declare const chrome: any;
declare const browser: any;

const RECENT_TABS_KEY = 'ntd_recent_tabs';

/**
 * Clean URL hostname for readable domain labels
 */
export const getTabDomain = (url: string): string => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
};

/**
 * Filter out browser-internal and extension-internal URLs
 */
export const isInternalBrowserUrl = (url: string): boolean => {
  if (!url) return true;
  const lower = url.trim().toLowerCase();
  return (
    lower.startsWith('chrome://') ||
    lower.startsWith('chrome-extension://') ||
    lower.startsWith('moz-extension://') ||
    lower.startsWith('edge://') ||
    lower.startsWith('about:') ||
    lower.startsWith('devtools://') ||
    lower.startsWith('view-source:') ||
    lower.startsWith('data:') ||
    lower === 'about:blank' ||
    lower === 'about:newtab'
  );
};

export const tabService = {
  /**
   * Fetches real open and active browser tabs via WebExtension API.
   * Gracefully falls back to real locally recorded visited tabs when running outside an extension.
   */
  async getRecentTabs(): Promise<RecentTab[]> {
    const ext =
      typeof chrome !== 'undefined' && chrome.tabs
        ? chrome
        : typeof browser !== 'undefined' && browser.tabs
        ? browser
        : null;

    if (ext && typeof ext.tabs?.query === 'function') {
      try {
        const tabsList = await new Promise<any[]>((resolve) => {
          // Query all tabs across open windows
          ext.tabs.query({}, (tabs: any[]) => {
            if (ext.runtime?.lastError) {
              console.warn('tabs.query error:', ext.runtime.lastError);
              resolve([]);
            } else {
              resolve(tabs || []);
            }
          });
        });

        if (Array.isArray(tabsList) && tabsList.length > 0) {
          const userTabs: RecentTab[] = tabsList
            .filter((t) => t && t.url && !isInternalBrowserUrl(t.url))
            .map((t) => {
              const domain = getTabDomain(t.url);
              return {
                id: String(t.id ?? `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`),
                title: t.title && t.title !== 'New Tab' && t.title !== 'Untitled' ? t.title : domain,
                url: t.url,
                favIconUrl: t.favIconUrl || `https://www.google.com/s2/favicons?domain=${domain}&sz=32`,
                lastAccessed: t.lastAccessed || Date.now(),
                pinned: t.pinned || false,
                tabId: typeof t.id === 'number' ? t.id : undefined,
                windowId: typeof t.windowId === 'number' ? t.windowId : undefined
              };
            });

          // Sort by lastAccessed descending (most recent first)
          userTabs.sort((a, b) => (b.lastAccessed || 0) - (a.lastAccessed || 0));

          if (userTabs.length > 0) {
            await browserApi.storage.local.set(RECENT_TABS_KEY, userTabs);
            return userTabs;
          }
        }
      } catch (err) {
        console.warn('Live tabs query failed:', err);
      }
    }

    // In web preview fallback or when no live tabs were found, retrieve real locally saved tabs
    const saved = await browserApi.storage.local.get<RecentTab[]>(RECENT_TABS_KEY, []);
    return Array.isArray(saved) ? saved.filter((t) => !['t1', 't2', 't3', 't4', 't5'].includes(t.id)) : [];
  },

  /**
   * Switch directly to an existing browser tab, or open URL if running in web preview
   */
  async activateTab(tab: RecentTab): Promise<void> {
    const ext =
      typeof chrome !== 'undefined' && chrome.tabs
        ? chrome
        : typeof browser !== 'undefined' && browser.tabs
        ? browser
        : null;

    if (ext && typeof tab.tabId === 'number' && ext.tabs?.update) {
      try {
        await new Promise<void>((resolve) => {
          ext.tabs.update(tab.tabId, { active: true }, () => resolve());
        });
        if (typeof tab.windowId === 'number' && ext.windows?.update) {
          ext.windows.update(tab.windowId, { focused: true }, () => {});
        }
        return;
      } catch (e) {
        console.warn('Failed to switch to existing browser tab:', e);
      }
    }

    // Fallback: Open URL in a new window/tab
    window.open(tab.url, '_blank');
  },

  /**
   * Closes a real browser tab in Chrome/Firefox and removes it from storage
   */
  async closeTab(id: string): Promise<void> {
    const numericId = parseInt(id, 10);
    const ext =
      typeof chrome !== 'undefined' && chrome.tabs
        ? chrome
        : typeof browser !== 'undefined' && browser.tabs
        ? browser
        : null;

    if (!isNaN(numericId) && ext?.tabs?.remove) {
      try {
        await new Promise<void>((resolve) => {
          ext.tabs.remove(numericId, () => resolve());
        });
      } catch (e) {
        console.warn('browserApi closeTab fallback:', e);
      }
    }

    const current = await browserApi.storage.local.get<RecentTab[]>(RECENT_TABS_KEY, []);
    const updated = current.filter((t) => t.id !== id);
    await browserApi.storage.local.set(RECENT_TABS_KEY, updated);
  },

  /**
   * Records a visited tab into local storage when user navigates
   */
  async recordVisitedTab(tab: { title?: string; url: string; favIconUrl?: string }): Promise<void> {
    if (isInternalBrowserUrl(tab.url)) return;
    const current = await browserApi.storage.local.get<RecentTab[]>(RECENT_TABS_KEY, []);
    const domain = getTabDomain(tab.url);
    const existingIndex = current.findIndex((t) => t.url === tab.url);

    const newTab: RecentTab = {
      id: existingIndex >= 0 ? current[existingIndex].id : `tab-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      title: tab.title && tab.title !== 'New Tab' ? tab.title : domain,
      url: tab.url,
      favIconUrl: tab.favIconUrl || `https://www.google.com/s2/favicons?domain=${domain}&sz=32`,
      lastAccessed: Date.now(),
      pinned: existingIndex >= 0 ? current[existingIndex].pinned : false
    };

    const updated = [newTab, ...current.filter((t) => t.url !== tab.url)].slice(0, 30);
    await browserApi.storage.local.set(RECENT_TABS_KEY, updated);
  }
};

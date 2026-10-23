import React, { useState, useEffect, useCallback } from 'react';
import { DashboardCard } from '../ui/DashboardCard';
import { RecentTabItem } from './RecentTabItem';
import { useDashboardStore } from '../../store/useDashboardStore';
import { tabService } from '../../services/tabService';
import { isBrowserExtension } from '../../services/browser/browserApi';
import { Layers, Search, RefreshCw, Compass } from 'lucide-react';
import { AnimatePresence } from 'motion/react';

declare const chrome: any;
declare const browser: any;

export const RecentTabsList: React.FC = () => {
  const recentTabs = useDashboardStore((state) => state.recentTabs);
  const setRecentTabs = useDashboardStore((state) => state.setRecentTabs);
  const [searchTerm, setSearchTerm] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadLiveTabs = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const tabs = await tabService.getRecentTabs();
      setRecentTabs(tabs);
    } catch (e) {
      console.warn('Failed to refresh real tabs:', e);
    } finally {
      setIsRefreshing(false);
    }
  }, [setRecentTabs]);

  useEffect(() => {
    loadLiveTabs();

    // Auto-refresh when user focuses back to the new tab page
    const handleFocus = () => {
      loadLiveTabs();
    };
    window.addEventListener('focus', handleFocus);

    // Live extension tab lifecycle event listeners
    const ext =
      typeof chrome !== 'undefined' && chrome.tabs
        ? chrome
        : typeof browser !== 'undefined' && browser.tabs
        ? browser
        : null;

    const handleTabChange = () => {
      loadLiveTabs();
    };

    if (ext?.tabs?.onUpdated) {
      ext.tabs.onUpdated.addListener(handleTabChange);
    }
    if (ext?.tabs?.onRemoved) {
      ext.tabs.onRemoved.addListener(handleTabChange);
    }
    if (ext?.tabs?.onActivated) {
      ext.tabs.onActivated.addListener(handleTabChange);
    }

    return () => {
      window.removeEventListener('focus', handleFocus);
      if (ext?.tabs?.onUpdated) {
        ext.tabs.onUpdated.removeListener(handleTabChange);
      }
      if (ext?.tabs?.onRemoved) {
        ext.tabs.onRemoved.removeListener(handleTabChange);
      }
      if (ext?.tabs?.onActivated) {
        ext.tabs.onActivated.removeListener(handleTabChange);
      }
    };
  }, [loadLiveTabs]);

  const filteredTabs = recentTabs.filter(
    (t) =>
      t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.url.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isExt = isBrowserExtension();

  return (
    <DashboardCard
      title="Recent & Open Tabs"
      subtitle={
        recentTabs.length > 0
          ? `${recentTabs.length} active ${recentTabs.length === 1 ? 'tab' : 'tabs'}`
          : 'Live browser tabs'
      }
      icon={Layers}
      headerAction={
        <button
          type="button"
          onClick={loadLiveTabs}
          disabled={isRefreshing}
          className="p-1 rounded-lg text-white/50 hover:text-accent hover:bg-white/10 light:text-slate-500 light:hover:text-slate-800 transition-colors cursor-pointer"
          title="Refresh active browser tabs"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-accent' : ''}`} />
        </button>
      }
    >
      {/* Search Filter input */}
      <div className="relative mb-3">
        <Search className="absolute left-3.5 top-2.5 w-3.5 h-3.5 text-white/40 light:text-slate-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Filter tabs by name or URL..."
          className="w-full pl-9 pr-3.5 py-2 bg-white/10 dark:bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-xs text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 light:bg-slate-100 light:text-slate-900 light:border-slate-300 transition-all"
        />
      </div>

      <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1 custom-scrollbar">
        <AnimatePresence mode="popLayout">
          {filteredTabs.map((tab) => (
            <RecentTabItem key={tab.id} tab={tab} />
          ))}
        </AnimatePresence>

        {filteredTabs.length === 0 && (
          <div className="py-8 text-center text-xs text-white/50 light:text-slate-400 space-y-2">
            {searchTerm ? (
              <p className="italic">No tabs match "{searchTerm}".</p>
            ) : (
              <div className="space-y-1.5">
                <Compass className="w-6 h-6 mx-auto text-white/30 light:text-slate-400" />
                <p className="font-semibold text-white/70 light:text-slate-600">No open browser tabs found</p>
                <p className="text-[11px] text-white/40 light:text-slate-400 max-w-xs mx-auto">
                  {isExt
                    ? 'As you open and browse websites, your live open tabs will appear here automatically.'
                    : 'Open websites or bookmarks to view your active sessions here.'}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </DashboardCard>
  );
};

import React, { useState } from 'react';
import { RecentTab } from '../../types';
import { Globe, Pin, X } from 'lucide-react';
import { useDashboardStore } from '../../store/useDashboardStore';
import { tabService, getTabDomain } from '../../services/tabService';
import { motion } from 'motion/react';
import { cn } from '../../utils/cn';

interface RecentTabItemProps {
  tab: RecentTab;
}

export const RecentTabItem: React.FC<RecentTabItemProps> = ({ tab }) => {
  const [imgError, setImgError] = useState(false);
  const removeRecentTab = useDashboardStore((state) => state.removeRecentTab);
  const togglePinRecentTab = useDashboardStore((state) => state.togglePinRecentTab);

  const formatTimeAgo = (timestamp: number) => {
    const diff = Date.now() - timestamp;
    if (diff < 0) return 'Active now';
    const minutes = Math.floor(diff / (1000 * 60));
    if (minutes < 1) return 'Active now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  const handleTabClick = (e: React.MouseEvent) => {
    e.preventDefault();
    tabService.activateTab(tab);
  };

  const handleClose = async (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    await tabService.closeTab(tab.id);
    removeRecentTab(tab.id);
  };

  const domain = getTabDomain(tab.url);

  return (
    <motion.div
      layout
      className={cn(
        'group flex items-center justify-between gap-3 p-2.5 rounded-2xl border transition-all backdrop-blur-md',
        tab.pinned
          ? 'bg-accent-soft border-accent text-white light:bg-indigo-50 light:border-indigo-200'
          : 'bg-white/5 hover:bg-white/10 border-white/10 text-white light:bg-white light:border-slate-200 light:text-slate-800'
      )}
    >
      <button
        type="button"
        onClick={handleTabClick}
        className="flex items-center gap-2.5 flex-1 min-w-0 text-left cursor-pointer"
        title={`Switch or open: ${tab.title} (${tab.url})`}
      >
        <div className="w-7 h-7 rounded-lg bg-white/10 light:bg-slate-100 flex items-center justify-center shrink-0 p-1 border border-white/10">
          {tab.favIconUrl && !imgError ? (
            <img
              src={tab.favIconUrl}
              alt={tab.title}
              onError={() => setImgError(true)}
              className="w-4 h-4 object-contain rounded-xs"
            />
          ) : (
            <Globe className="w-4 h-4 text-accent" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <span className="block text-xs font-medium text-white/90 light:text-slate-800 truncate group-hover:text-accent transition-colors">
            {tab.title}
          </span>
          <div className="flex items-center gap-2 text-[10px] text-white/50 light:text-slate-500">
            <span className="truncate max-w-[140px]">{domain}</span>
            <span>•</span>
            <span>{formatTimeAgo(tab.lastAccessed)}</span>
            {tab.tabId !== undefined && (
              <span className="text-[9px] px-1 py-0.2 rounded bg-emerald-500/20 text-emerald-400 font-mono">
                Open
              </span>
            )}
          </div>
        </div>
      </button>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            togglePinRecentTab(tab.id);
          }}
          className={cn(
            'p-1 rounded text-white/50 hover:text-accent transition-colors cursor-pointer',
            tab.pinned && 'text-accent opacity-100'
          )}
          title={tab.pinned ? 'Unpin tab' : 'Pin tab'}
        >
          <Pin className={cn('w-3.5 h-3.5', tab.pinned && 'fill-current text-accent')} />
        </button>

        <button
          type="button"
          onClick={handleClose}
          className="p-1 rounded text-white/50 hover:text-rose-400 transition-colors cursor-pointer"
          title="Close tab"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.div>
  );
};

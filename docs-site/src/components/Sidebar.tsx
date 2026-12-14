import React from 'react';
import { NavLink } from 'react-router-dom';
import { ChevronRight, X } from 'lucide-react';
import { NAV_GROUPS } from '../data/navigation';

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
  desktopOnly?: boolean;
  mobileOnly?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  mobileOpen,
  onCloseMobile,
  desktopOnly = false,
  mobileOnly = false,
}) => {
  const sidebarContent = (
    <nav aria-label="Documentation sections" className="space-y-6 pb-12">
      {NAV_GROUPS.map((group) => (
        <div key={group.id}>
          <h3 className="text-xs font-bold tracking-wide text-slate-900 dark:text-slate-200 mb-2 px-2.5">
            {group.label}
          </h3>
          <ul className="space-y-0.5">
            {group.items.map((item) => (
              <li key={item.slug}>
                <NavLink
                  to={`/docs/${item.slug}`}
                  onClick={onCloseMobile}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[13px] transition-colors ${
                      isActive
                        ? 'bg-blue-50 dark:bg-cyan-500/10 text-blue-700 dark:text-cyan-300 font-semibold border border-blue-200/80 dark:border-cyan-500/25'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/50 border border-transparent'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="truncate">{item.title}</span>
                      {isActive && <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-75" />}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      {!mobileOnly && (
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto docs-scrollbar pr-3">
            {sidebarContent}
          </div>
        </aside>
      )}

      {/* Mobile Slide-Over Drawer */}
      {!desktopOnly && mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="fixed inset-y-0 left-0 w-72 max-w-[85vw] bg-white dark:bg-[#070D1D] border-r border-slate-200 dark:border-cyan-500/20 p-5 overflow-y-auto docs-scrollbar shadow-2xl">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-200 dark:border-slate-800">
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                Documentation
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close navigation menu"
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};

import React, { useEffect, useState } from 'react';
import { DocHeading } from '../types/docs';

interface TableOfContentsProps {
  headings: DocHeading[];
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({ headings }) => {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id || '');

  useEffect(() => {
    setActiveId(headings[0]?.id || '');
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-96px 0px -65% 0px', threshold: 0.1 }
    );

    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  const handleScrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top, behavior: 'smooth' });
      setActiveId(id);
    }
  };

  return (
    <aside className="hidden xl:block w-60 shrink-0">
      <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto docs-scrollbar pr-2">
        <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 mb-3">
          On this page
        </p>
        <nav aria-label="Table of contents" className="space-y-1.5 border-l border-slate-200 dark:border-slate-800/80 pl-3.5">
          {headings.map((h) => {
            const isActive = activeId === h.id;
            return (
              <button
                key={h.id}
                type="button"
                onClick={() => handleScrollTo(h.id)}
                className={`block w-full text-left text-xs leading-relaxed transition-colors cursor-pointer ${
                  h.level === 3 ? 'pl-3' : ''
                } ${
                  isActive
                    ? 'text-blue-600 dark:text-cyan-400 font-semibold'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {h.title}
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};

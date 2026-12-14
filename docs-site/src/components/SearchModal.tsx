import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, FileText, Search, X } from 'lucide-react';
import { ALL_DOC_PAGES } from '../data/docsData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchHit {
  slug: string;
  title: string;
  categoryLabel: string;
  summary: string;
  matchedSection?: { id: string; title: string };
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  const results = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return ALL_DOC_PAGES.slice(0, 8).map((page) => ({
        slug: page.slug,
        title: page.title,
        categoryLabel: page.categoryLabel,
        summary: page.summary,
      }));
    }

    const hits: SearchHit[] = [];
    for (const page of ALL_DOC_PAGES) {
      const titleMatch = page.title.toLowerCase().includes(q);
      const summaryMatch = page.summary.toLowerCase().includes(q);
      const keywordMatch = page.keywords.some((kw) => kw.toLowerCase().includes(q));
      const matchedSection = page.sections.find(
        (sec) =>
          sec.title.toLowerCase().includes(q) ||
          sec.blocks.some(
            (b) =>
              b.content?.toLowerCase().includes(q) ||
              b.items?.some((item) => item.toLowerCase().includes(q))
          )
      );

      if (titleMatch || summaryMatch || keywordMatch || matchedSection) {
        hits.push({
          slug: page.slug,
          title: page.title,
          categoryLabel: page.categoryLabel,
          summary: page.summary,
          matchedSection: matchedSection
            ? { id: matchedSection.id, title: matchedSection.title }
            : undefined,
        });
      }
    }
    return hits.slice(0, 12);
  }, [query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [results.length]);

  const handleSelect = (hit: SearchHit) => {
    onClose();
    navigate(`/docs/${hit.slug}`);
    if (hit.matchedSection) {
      setTimeout(() => {
        const el = document.getElementById(hit.matchedSection!.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 88;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 100);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        results.length > 0 ? (prev - 1 + results.length) % results.length : 0
      );
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      e.preventDefault();
      handleSelect(results[selectedIndex]);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search documentation"
    >
      <div
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        onKeyDown={handleKeyDown}
        className="relative z-10 w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-cyan-500/30 bg-white dark:bg-[#081022] shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search documentation pages, permissions, themes, or build commands..."
            className="w-full bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto docs-scrollbar p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              No documentation matches found for "{query}".
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((hit, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <li key={hit.slug}>
                    <button
                      type="button"
                      onClick={() => handleSelect(hit)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-blue-50 dark:bg-cyan-500/15 text-slate-900 dark:text-white border border-blue-200 dark:border-cyan-500/30'
                          : 'text-slate-700 dark:text-slate-300 border border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <FileText className="w-4 h-4 mt-0.5 text-blue-600 dark:text-cyan-400 shrink-0" />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                            <span>{hit.categoryLabel}</span>
                            {hit.matchedSection && (
                              <>
                                <span aria-hidden="true">/</span>
                                <span className="truncate text-blue-600 dark:text-cyan-400">
                                  {hit.matchedSection.title}
                                </span>
                              </>
                            )}
                          </div>
                          <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                            {hit.title}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            {hit.summary}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 shrink-0 text-slate-400 dark:text-cyan-400/70" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#050A17] flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
          <span>Use Up/Down arrows to navigate, Enter to open</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
};

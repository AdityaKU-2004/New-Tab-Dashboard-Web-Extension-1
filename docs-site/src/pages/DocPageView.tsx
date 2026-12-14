import React, { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { getDocBySlug } from '../data/docsData';
import { ORDERED_SLUGS, REPO_INFO } from '../data/navigation';
import { DocRenderer } from '../components/DocRenderer';
import { Sidebar } from '../components/Sidebar';
import { TableOfContents } from '../components/TableOfContents';
import { DocHeading } from '../types/docs';
import { NotFoundPage } from './NotFoundPage';

export const DocPageView: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const page = getDocBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (page) {
      document.title = `${page.title} — ${REPO_INFO.name}`;
    } else {
      document.title = `Page Not Found — ${REPO_INFO.name}`;
    }
  }, [page]);

  const headings = useMemo<DocHeading[]>(() => {
    if (!page) return [];
    return page.sections.map((s) => ({
      id: s.id,
      title: s.title,
      level: s.level === 3 ? 3 : 2,
    }));
  }, [page]);

  if (!page) {
    return <NotFoundPage />;
  }

  const currentIdx = ORDERED_SLUGS.indexOf(page.slug);
  const prevSlug = currentIdx > 0 ? ORDERED_SLUGS[currentIdx - 1] : null;
  const nextSlug =
    currentIdx >= 0 && currentIdx < ORDERED_SLUGS.length - 1
      ? ORDERED_SLUGS[currentIdx + 1]
      : null;

  const prevPage = prevSlug ? getDocBySlug(prevSlug) : undefined;
  const nextPage = nextSlug ? getDocBySlug(nextSlug) : undefined;

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
      <div className="flex gap-8 lg:gap-10">
        {/* Left Sidebar */}
        <Sidebar mobileOpen={false} onCloseMobile={() => {}} desktopOnly />

        {/* Main Content */}
        <main className="flex-1 min-w-0 max-w-4xl">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-4"
          >
            <Link to="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{page.categoryLabel}</span>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="font-medium text-blue-600 dark:text-cyan-400">{page.title}</span>
          </nav>

          {/* Article Header */}
          <header className="pb-6 mb-8 border-b border-slate-200 dark:border-slate-800">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white text-balance">
              {page.title}
            </h1>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              {page.summary}
            </p>
          </header>

          {/* Sections */}
          <DocRenderer sections={page.sections} />

          {/* Prev / Next Navigation */}
          <nav
            aria-label="Pagination"
            className="mt-14 pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {prevPage ? (
              <Link
                to={`/docs/${prevPage.slug}`}
                className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#081022]/80 p-4 hover:border-blue-400 dark:hover:border-cyan-500/40 transition-colors"
              >
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-1">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors">
                  {prevPage.title}
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextPage && (
              <Link
                to={`/docs/${nextPage.slug}`}
                className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#081022]/80 p-4 text-right hover:border-blue-400 dark:hover:border-cyan-500/40 transition-colors"
              >
                <div className="flex items-center justify-end gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-1">
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors">
                  {nextPage.title}
                </div>
              </Link>
            )}
          </nav>
        </main>

        {/* Right Table of Contents */}
        <TableOfContents headings={headings} />
      </div>
    </div>
  );
};

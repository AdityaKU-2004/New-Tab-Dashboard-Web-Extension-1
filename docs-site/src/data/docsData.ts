import { DocPage } from '../types/docs';
import { GETTING_STARTED_PAGES } from './pages/gettingStartedPages';
import { WORKSPACE_PAGES } from './pages/workspacePages';
import { PRODUCTIVITY_PAGES } from './pages/productivityPages';
import { APPEARANCE_PAGES } from './pages/appearancePages';
import { PRIVACY_SUPPORT_PAGES } from './pages/privacySupportPages';
import { DEVELOPER_PAGES } from './pages/developerPages';

export const ALL_DOC_PAGES: DocPage[] = [
  ...GETTING_STARTED_PAGES,
  ...WORKSPACE_PAGES,
  ...PRODUCTIVITY_PAGES,
  ...APPEARANCE_PAGES,
  ...PRIVACY_SUPPORT_PAGES,
  ...DEVELOPER_PAGES,
];

export const DOC_PAGE_MAP: Record<string, DocPage> = Object.fromEntries(
  ALL_DOC_PAGES.map((page) => [page.slug, page])
);

export const getDocBySlug = (slug: string | undefined): DocPage | undefined => {
  if (!slug) return undefined;
  return DOC_PAGE_MAP[slug];
};

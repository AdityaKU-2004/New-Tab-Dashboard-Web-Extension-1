export type ThemeMode = 'dark' | 'light';

export interface DocHeading {
  id: string;
  title: string;
  level: 2 | 3;
}

export type DocCategoryId =
  | 'getting-started'
  | 'core-workspace'
  | 'productivity'
  | 'appearance'
  | 'privacy-security'
  | 'developers';

export interface DocCodeBlock {
  language: string;
  filename?: string;
  code: string;
}

export interface DocTableData {
  headers: string[];
  rows: string[][];
}

export interface DocCalloutData {
  tone: 'info' | 'warning' | 'security';
  title: string;
  body: string;
}

export interface DocSectionBlock {
  type: 'paragraph' | 'list' | 'code' | 'table' | 'callout' | 'image' | 'steps';
  content?: string;
  items?: string[];
  codeBlock?: DocCodeBlock;
  table?: DocTableData;
  callout?: DocCalloutData;
  image?: {
    src: string;
    alt: string;
    caption?: string;
  };
  steps?: {
    title: string;
    detail: string;
    code?: string;
  }[];
}

export interface DocSection {
  id: string;
  title: string;
  level?: 2 | 3;
  blocks: DocSectionBlock[];
}

export interface DocPage {
  slug: string;
  title: string;
  category: DocCategoryId;
  categoryLabel: string;
  summary: string;
  keywords: string[];
  sections: DocSection[];
}

export interface NavGroup {
  id: DocCategoryId;
  label: string;
  items: { slug: string; title: string }[];
}

# Cyberpunk Pro New Tab Dashboard — Documentation Website

Standalone React + TypeScript + Vite + Tailwind CSS documentation portal for **Cyberpunk Pro New Tab Dashboard**. Kept completely separate from the browser extension codebase in the repository root.

---

## Features

- **23 Documentation Pages** covering overview, workspace widgets, Smart Link Manager, Daily Brief, Cyberpunk Sports Car & Fighter Jet HUD themes, Chrome/Edge/Brave/Opera/Firefox installation, privacy/permissions, development, and architecture.
- **Dark & Light Modes** with deep black/navy + cyan accents (Dark) and crisp white/slate + blue/emerald accents (Light).
- **Full-Text Client Search (`Ctrl + K` / `Cmd + K`)** across page titles, summaries, keywords, and headings.
- **Responsive 3-Column Doc Layout**: Left collapsible sidebar navigation, readable main content with copy-code blocks, and right-side Table of Contents with active heading highlight.
- **GitHub Pages Ready**: Uses `HashRouter`, configurable `VITE_BASE_PATH`, `public/404.html` redirect fallback, and `.github/workflows/deploy-docs.yml`.

---

## Local Development

```bash
# 1. Navigate to the documentation website folder
cd docs-site

# 2. Install documentation dependencies (separate from root extension)
npm install

# 3. Start the Vite dev server (http://localhost:4173)
npm run dev
```

---

## Production Build

```bash
cd docs-site
npm run lint
npm run build
```

The production static site is output to `docs-site/dist/`.

To preview the production bundle locally:

```bash
npm run preview
```

---

## GitHub Pages Deployment

Automatic deployment is configured in `.github/workflows/deploy-docs.yml`:

1. Push your repository to GitHub with `main` as your default branch.
2. Open your repository **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Every push to `main` (or manual trigger via **Actions → Deploy Documentation Website to GitHub Pages → Run workflow**) will:
   - Install dependencies inside `docs-site/`
   - Run `tsc --noEmit && vite build` with `VITE_BASE_PATH=/<repository-name>/`
   - Upload `docs-site/dist` as a Pages artifact
   - Publish to `https://<username>.github.io/<repository-name>/`

### Custom Domain Note

If you configure a custom domain on GitHub Pages (e.g., `docs.yourdomain.com`), set `VITE_BASE_PATH: /` inside `.github/workflows/deploy-docs.yml` instead of `/<repository-name>/`.

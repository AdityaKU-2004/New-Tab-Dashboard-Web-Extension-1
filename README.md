<div align="center">

<img src="docs/svg/cyberpunk-hud-icon.svg" alt="Cyberpunk Pro HUD Emblem" width="84" height="84" />

# 🌌 Cyberpunk Pro New Tab & HUD Dashboard

<img src="docs/svg/hero-banner.svg" alt="Cyberpunk Pro New Tab & HUD Dashboard Animated Banner" width="100%" />

<br/><br/>

<!-- BADGES / STICKERS SECTION -->
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-00f3ff?style=for-the-badge&logo=googlechrome&logoColor=black)](https://developer.chrome.com/docs/extensions/mv3/intro/)
[![Chrome Ready](https://img.shields.io/badge/Google_Chrome-Ready-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://chrome.google.com/webstore)
[![Firefox Ready](https://img.shields.io/badge/Mozilla_Firefox-MV3_XPI-FF7139?style=for-the-badge&logo=firefox&logoColor=white)](https://addons.mozilla.org)
[![Edge Ready](https://img.shields.io/badge/Microsoft_Edge-Supported-0078D7?style=for-the-badge&logo=microsoftedge&logoColor=white)](https://microsoftedge.microsoft.com/addons)
[![Brave Ready](https://img.shields.io/badge/Brave_Browser-Compatible-FB542B?style=for-the-badge&logo=brave&logoColor=white)](https://brave.com/)

[![React 19](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)

[![Zero Mock Data](https://img.shields.io/badge/Data_Integrity-Zero_Mock_Data-00ff88?style=for-the-badge&logo=shieldcheck&logoColor=black)](#-live-open-tabs--session-switchboard)
[![Real Browser Tabs](https://img.shields.io/badge/Tabs_Sync-Real_Browser_APIs-ff0055?style=for-the-badge&logo=airplayvideo&logoColor=white)](#-live-open-tabs--session-switchboard)
[![Offline Ready](https://img.shields.io/badge/Offline-100%25_Self_Contained-a855f7?style=for-the-badge)](#-security--privacy-first-architecture)
[![License: MIT](https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge)](LICENSE)

<br/>

**Transform your browser's default New Tab page into an ultra-responsive, tactical cockpit command center.**

*Engineered as a dual-target, production-grade **Manifest V3** WebExtension for Google Chrome, Chromium browsers, and Mozilla Firefox.*

[Live SVG Demo](#-live-working-preview-animated-svg) • [Features](#-features-overview) • [Architecture](#-architecture--data-flow-live-svg) • [Building the Project](#-how-to-build-the-project) • [Firefox .XPI Creation](#-how-to-create-firefox-xpi-file) • [Chrome Testing Guide](#-testing-in-google-chrome--chromium) • [Firefox Testing Guide](#-testing-in-mozilla-firefox)

</div>

---

## 📑 Table of Contents

- [🌌 Cyberpunk Pro New Tab \& HUD Dashboard](#-cyberpunk-pro-new-tab--hud-dashboard)
  - [📑 Table of Contents](#-table-of-contents)
  - [🎬 Live Working Preview (Animated SVG)](#-live-working-preview-animated-svg)
  - [⚡ Features Overview](#-features-overview)
    - [1. 🛩️ Tactical Cockpit \& Avionics Telemetry](#1-️-tactical-cockpit--avionics-telemetry)
    - [2. 🗂️ Live Open Tabs \& Session Switchboard](#2-️-live-open-tabs--session-switchboard)
    - [3. 💻 Developer Command Center](#3--developer-command-center)
    - [4. 🔖 Smart Bookmarks \& Quick Launch](#4--smart-bookmarks--quick-launch)
    - [5. ⏱️ Tactical Productivity Matrix](#5-️-tactical-productivity-matrix)
    - [6. 🎨 Aesthetic Customization \& Wallpaper Engine](#6--aesthetic-customization--wallpaper-engine)
  - [🏛 Architecture \& Data Flow (Live SVG)](#-architecture--data-flow-live-svg)
  - [🛠 Tech Stack \& Tooling](#-tech-stack--tooling)
  - [📦 Project Directory Structure](#-project-directory-structure)
  - [🏗 How to Build the Project](#-how-to-build-the-project)
    - [Prerequisites](#prerequisites)
    - [Step 1: Clone \& Install Dependencies](#step-1-clone--install-dependencies)
    - [Step 2: Local Development Server](#step-2-local-development-server)
    - [Step 3: Complete Production Extension Build](#step-3-complete-production-extension-build)
  - [🦊 How to Create Firefox `.xpi` File](#-how-to-create-firefox-xpi-file)
    - [What is an `.xpi` File?](#what-is-an-xpi-file)
    - [Method 1: Automated Script (Recommended)](#method-1-automated-script-recommended)
    - [Method 2: Command Line via `zip` (Linux / macOS / WSL)](#method-2-command-line-via-zip-linux--macos--wsl)
    - [Method 3: Windows PowerShell](#method-3-windows-powershell)
    - [Method 4: Official Mozilla `web-ext` CLI](#method-4-official-mozilla-web-ext-cli)
    - [Important: Archive Root Structure](#important-archive-root-structure)
  - [🌐 Testing in Google Chrome \& Chromium](#-testing-in-google-chrome--chromium)
    - [Supported Browsers](#supported-browsers)
    - [Step-by-Step Chrome Installation](#step-by-step-chrome-installation)
    - [Developer Testing \& Debugging in Chrome](#developer-testing--debugging-in-chrome)
    - [Chrome Verification Checklist](#chrome-verification-checklist)
  - [🦊 Testing in Mozilla Firefox](#-testing-in-mozilla-firefox)
    - [Testing Method 1: Temporary Add-on via `about:debugging` (Recommended)](#testing-method-1-temporary-add-on-via-aboutdebugging-recommended)
    - [Testing Method 2: Installing Unsigned `.xpi` in Firefox Developer Edition / Nightly](#testing-method-2-installing-unsigned-xpi-in-firefox-developer-edition--nightly)
    - [Testing Method 3: Automated Profile Testing with `web-ext`](#testing-method-3-automated-profile-testing-with-web-ext)
    - [Firefox Verification Checklist](#firefox-verification-checklist)
  - [🔒 Security \& Privacy-First Architecture](#-security--privacy-first-architecture)
  - [📜 Available NPM Scripts](#-available-npm-scripts)
  - [❓ Troubleshooting \& FAQ](#-troubleshooting--faq)
  - [📄 License](#-license)

---

## 🎬 Live Working Preview (Animated SVG)

> **Pure, zero-JavaScript animated SVGs** demonstrating the working New Tab cockpit, rotating tactical radar lock, live `chrome.tabs` switchboard, and productivity widgets directly inside Markdown:

<div align="center">
  <img src="docs/svg/live-hud-demo.svg" alt="Live Animated Cyberpunk Pro HUD Dashboard Preview" width="100%" />
</div>

<details>
<summary>🔍 What is animating inside the Live SVG preview above?</summary>

- **PFD Attitude Horizon**: Live pitch/roll ladder motion (`<animateTransform>` + `<animateMotion>`) behind fixed boresight crosshairs and Mach/Altitude readouts.
- **Tactical Radar Sweep**: 360° rotating radar beam with pulsing `TGT-01` target lock box and 60 FPS telemetry bar.
- **Live Open Tabs Switchboard**: Real browser tab sync pulse (`chrome.tabs` / `browser.tabs`) with instant JUMP / close indicators and zero mock data.
- **Command Bar & Pomodoro Ring**: Blinking terminal cursor (`⌘K`) and animated SVG stroke-dashoffset focus countdown ring.

</details>

---

## ⚡ Features Overview

### 1. 🛩️ Tactical Cockpit & Avionics Telemetry
- **Primary Flight Display (PFD)**: Real-time artificial horizon with pitch ladder, roll bank angle, and flight director crosshairs.
- **Flight Data Tapes**: Airspeed tape (knots & Mach readout), barometric altitude tape (MSL & FL flight levels), vertical speed indicator (FPM), and heading compass rose.
- **HUD Diagnostics**: Engine N1/EGT gauges, G-meter, Mach readouts, weapon/system radar sweeps, and live FPS telemetry.
- **Interactive Sensors**: Dynamic sensor modes with interactive mouse tracking and real-time gyro responsiveness.

### 2. 🗂️ Live Open Tabs & Session Switchboard
- **Direct Browser Tabs Querying**: Uses `chrome.tabs.query()` and `browser.tabs.query()` to discover actual open tabs across all browser windows.
- **Zero Mock Data Guarantee**: No placeholder dummy tabs. If 3 tabs are open in your browser, exactly those 3 tabs appear in the HUD with their real page titles and favicons.
- **1-Click Tab Actions**: Switch instantly to any background tab, pin/unpin tabs, or close background tabs to free up system memory.
- **Live Sync**: Tabs update automatically as you open, close, or focus windows.

### 3. 💻 Developer Command Center
- **GitHub Suite**: Connect your personal GitHub access token (PAT) to monitor private/public repositories, pending pull requests, open issues, and commit activity.
- **Developer Theme**: Clean, high-contrast GitHub Dark mode (`#0D1117`) tailored for distraction-free coding sessions.
- **Quick Command Bar**: Keyboard-first tactical launcher (`Cmd+K` / `Ctrl+K`) for rapid navigation.

### 4. 🔖 Smart Bookmarks & Quick Launch
- **Unified Bookmarks Sync**: Bi-directional integration with native browser bookmarks tree (`chrome.bookmarks` & `browser.bookmarks`).
- **Favicon Resolution**: Offline-safe multi-fallback favicon resolver with auto-tagging.

### 5. ⏱️ Tactical Productivity Matrix
- **Pomodoro Timer**: Customizable intervals, short/long rest periods, and HUD audio/visual completion alerts.
- **Mission Task Checklist**: Prioritized task queue with progress metering and zero mock data persistence.
- **Scratchpad & Notes**: Encrypted local markdown scratchpad for saving code snippets, terminal commands, and ideas.

### 6. 🎨 Aesthetic Customization & Wallpaper Engine
- **Themes**: Cyberpunk Neon Cyan/Magenta, Matrix Green, Stealth OLED Dark, Developer Minimalist, and Tactical Amber.
- **Wallpaper Engine**: Built-in curated high-res cyberpunk wallpapers, custom image URL support, blur controls, and opacity adjustment.

---

## 🏛 Architecture & Data Flow (Live SVG)

<div align="center">
  <img src="docs/svg/architecture-flow.svg" alt="Unified Manifest V3 Chrome and Firefox Architecture Live SVG" width="100%" />
</div>

- **Unified Browser API (`src/services/browser/browserApi.ts`)**: React components communicate through a single typed wrapper supporting both `chrome.*` (Chromium) and `browser.*` (Mozilla Firefox), with automatic `localStorage` fallback in local dev mode.
- **Zero Remote Code**: Self-contained assets bundled locally for strict Manifest V3 CSP compliance.

---

## 🛠 Tech Stack & Tooling

| Layer | Technology | Rationale |
|---|---|---|
| **UI Framework** | [React 19](https://react.dev/) | Concurrent rendering, modern hooks, and state management |
| **Language** | [TypeScript 5.8](https://www.typescriptlang.org/) | Strict static typing and unified browser API interfaces |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/) | High-performance CSS utility system with hardware-accelerated animations |
| **Bundler** | [Vite 6](https://vitejs.dev/) | Sub-second dev HMR and optimized relative assets (`base: './'`) |
| **State Store** | [Zustand 5](https://github.com/pmndrs/zustand) | Ultra-lightweight reactive stores with local persistence |
| **Extension Compiler** | [esbuild](https://esbuild.github.io/) | Independent standalone compilation for background service workers |
| **Archiver** | [Adm-Zip](https://github.com/cthackers/adm-zip) | Cross-platform compression for generating `.xpi` and `.zip` archives |
| **Vector Icons** | [Lucide React](https://lucide.dev/) | Crisp, scalable SVG icons |

---

## 📦 Project Directory Structure

```
.
├── docs/
│   └── svg/                         # Static & live-animated SVG diagrams and previews
│       ├── cyberpunk-hud-icon.svg   # Static vector HUD emblem SVG
│       ├── hero-banner.svg          # Animated cyberpunk HUD banner
│       ├── live-hud-demo.svg        # Live working dashboard simulation SVG
│       ├── architecture-flow.svg    # Animated dual-browser MV3 data flow SVG
│       └── testing-workflow.svg     # Animated build -> .xpi -> browser test SVG
│
├── extension/                       # WebExtension definitions & background scripts
│   ├── background/
│   │   └── service-worker.ts        # Manifest V3 background service worker
│   ├── shared/
│   │   └── browser-api.ts           # Background worker API helper
│   ├── manifest.chrome.json         # Chrome / Chromium Manifest V3 configuration
│   └── manifest.firefox.json        # Firefox Manifest V3 configuration (with Gecko ID)
│
├── public/                          # Static assets and extension icons
│   ├── icons/                       # Generated PNG icons (16x16, 32x32, 48x48, 128x128)
│   └── manifest.json                # Web manifest fallback
│
├── scripts/                         # Build, packaging & validation scripts
│   ├── build-extension.mjs          # Dual-browser MV3 build pipeline
│   ├── package-extension.mjs        # Packaging engine (.xpi & .zip generator)
│   └── generate-icons.mjs           # Automated PNG icon generation script
│
├── src/                             # React Dashboard application source
│   ├── assets/                      # Bundled background wallpapers and graphics
│   ├── components/                  # UI widgets (Cockpit, GitHub, Tabs, Bookmarks, etc.)
│   │   ├── avionics/                # HUD, PFD, and flight telemetry widgets
│   │   ├── bookmarks/               # Smart bookmark manager
│   │   ├── recentTabs/              # Live active browser tabs switchboard
│   │   ├── settings/                # Customization settings drawer
│   │   └── widgets/                 # Clock, Pomodoro, Notes, Tasks, Quick Links
│   ├── hooks/                       # Custom React hooks
│   ├── services/                    # Service layer
│   │   ├── browser/                 # Unified browser API abstraction (Chrome & Firefox)
│   │   ├── bookmarkService.ts       # Bookmarks controller
│   │   ├── githubService.ts         # GitHub API client
│   │   ├── storageService.ts        # Storage persistence controller
│   │   └── tabService.ts            # Live real browser tabs controller
│   ├── store/                       # Zustand dashboard state stores
│   ├── types/                       # TypeScript interfaces
│   ├── App.tsx                      # Dashboard root layout component
│   ├── index.css                    # Tailwind CSS configuration
│   └── main.tsx                     # React application entry point
│
├── dist/                            # Generated production outputs (after npm run build)
│   ├── chrome-dist/                 # Unpacked Chrome / Chromium extension directory
│   ├── firefox-dist/                # Unpacked Firefox extension directory
│   ├── cyberpunk-pro-firefox.xpi    # Ready-to-install Firefox Add-on package (.xpi)
│   ├── cyberpunk-pro-firefox.zip    # Firefox Add-ons (AMO) upload zip archive
│   └── cyberpunk-pro-chrome.zip     # Chrome Web Store distribution zip archive
│
├── index.html                       # Extension HTML entry point
├── package.json                     # Project manifest and scripts
├── tsconfig.json                    # TypeScript compiler options
└── vite.config.ts                   # Vite bundler configuration
```

---

## 🏗 How to Build the Project

<div align="center">
  <img src="docs/svg/testing-workflow.svg" alt="Build, Package XPI, and Chrome/Firefox Testing Workflow SVG" width="100%" />
</div>

### Prerequisites
- **Node.js**: `v18.0.0` or higher (tested on Node 18, 20, 22+)
- **NPM**: `v9.0.0` or higher (or `pnpm` / `yarn` / `bun`)

### Step 1: Clone & Install Dependencies

```bash
# Clone the repository
git clone https://github.com/your-username/cyberpunk-pro-dashboard.git
cd cyberpunk-pro-dashboard

# Install all dependencies
npm install
```

### Step 2: Local Development Server

To preview and work on UI widgets in standard browser mode with fast hot-reloading:

```bash
npm run dev
```

- Open your browser at **`http://localhost:3000`**.
- *Note:* In web development mode, browser extension APIs (`chrome.tabs`, `chrome.bookmarks`) gracefully fall back to web storage simulations. To test real browser tab operations, build the extension and load it into your browser.

### Step 3: Complete Production Extension Build

To compile, bundle, validate, and package the extension for both Chrome and Firefox:

```bash
npm run build
```

**What the automated pipeline executes:**
1. 🎨 **Icon Generator**: Generates transparent cyberpunk HUD PNG icons (`16x16`, `32x32`, `48x48`, `128x128`) in `public/icons/`.
2. 🧹 **Clean Workspace**: Wipes previous build artifacts in `dist/`.
3. ⚡ **Vite Compilation**: Bundles the React 19 application with relative asset paths into `.tmp-build`.
4. 🛠️ **esbuild Worker**: Compiles `extension/background/service-worker.ts` into a lightweight ESM worker.
5. 🌐 **Chrome Assembly**: Assembles `dist/chrome-dist/` with `manifest.chrome.json` renamed to `manifest.json`.
6. 🦊 **Firefox Assembly**: Assembles `dist/firefox-dist/` with `manifest.firefox.json` (including Gecko ID) renamed to `manifest.json`.
7. 🔍 **Validation Checks**: Verifies that manifest files, icons, HTML entry points, and asset chunks are intact.
8. 📦 **Distribution Packaging**:
   - Generates `dist/cyberpunk-pro-firefox.xpi` (Firefox Add-on)
   - Generates `dist/cyberpunk-pro-firefox.zip` (Firefox archive)
   - Generates `dist/cyberpunk-pro-chrome.zip` (Chrome Web Store upload archive)

---

## 🦊 How to Create Firefox `.xpi` File

### What is an `.xpi` File?
An **`.xpi`** (pronounced *zippy*) is a standard ZIP container that holds a Mozilla Firefox add-on. For Firefox to recognize the `.xpi`, the extension's files (`manifest.json`, `index.html`, `service-worker.js`, `assets/`, `icons/`) **must reside directly at the root of the archive**, without an intermediate parent directory.

### Method 1: Automated Script (Recommended)

Run the included automated packaging script:

```bash
npm run package
```

This immediately creates:
- `dist/cyberpunk-pro-firefox.xpi`
- `dist/cyberpunk-pro-firefox.zip`
- `dist/cyberpunk-pro-chrome.zip`

### Method 2: Command Line via `zip` (Linux / macOS / WSL)

If you wish to create the `.xpi` manually using standard terminal tools:

```bash
# 1. Build the extension first
npm run build:extension

# 2. Enter the Firefox distribution folder
cd dist/firefox-dist

# 3. Create the .xpi with all files at the archive root
zip -r ../cyberpunk-pro-firefox.xpi ./*

# 4. Return to root
cd ../..
```

### Method 3: Windows PowerShell

In Windows PowerShell:

```powershell
# 1. Build the extension
npm run build:extension

# 2. Switch to Firefox dist folder
cd dist\firefox-dist

# 3. Compress contents to a temporary zip
Compress-Archive -Path * -DestinationPath ..\cyberpunk-pro-firefox.zip -Force

# 4. Rename to .xpi
Move-Item -Path ..\cyberpunk-pro-firefox.zip -Destination ..\cyberpunk-pro-firefox.xpi -Force

# 5. Return to root
cd ..\..
```

### Method 4: Official Mozilla `web-ext` CLI

You can also use Mozilla's official extension packaging tool:

```bash
# Install or run directly via npx
npx web-ext build --source-dir dist/firefox-dist --artifacts-dir dist/
```

### Important: Archive Root Structure
Verify that your `.xpi` archive root contains files directly:

```
cyberpunk-pro-firefox.xpi
├── manifest.json         <-- Must be at root
├── index.html            <-- Must be at root
├── service-worker.js     <-- Must be at root
├── assets/
└── icons/
```

---

## 🌐 Testing in Google Chrome & Chromium

### Supported Browsers
- Google Chrome
- Brave Browser
- Microsoft Edge
- Opera / Opera GX
- Vivaldi
- Arc Browser

### Step-by-Step Chrome Installation

1. **Build the extension**:
   ```bash
   npm run build
   ```

2. **Open Extensions Page**:
   - In Chrome's address bar, navigate to: `chrome://extensions`
   - In Brave: `brave://extensions`
   - In Edge: `edge://extensions`

3. **Enable Developer Mode**:
   - In the upper right corner, toggle the **Developer mode** switch to **ON**.

4. **Load Unpacked**:
   - Click the **Load unpacked** button in the top-left toolbar.
   - In the file dialog, navigate to the project directory and select the **`dist/chrome-dist`** folder.

5. **Open New Tab**:
   - Press `Ctrl + T` (Windows/Linux) or `Cmd + T` (macOS).
   - Your Cyberpunk Pro New Tab HUD will render immediately!

### Developer Testing & Debugging in Chrome

- **Service Worker Console**:
  - Go to `chrome://extensions`.
  - On the Cyberpunk Pro Dashboard card, click the link labeled **`service worker`** (next to "Inspect views").
  - A dedicated DevTools window will open, showing logs from `extension/background/service-worker.ts`.

- **Dashboard UI DevTools**:
  - On your New Tab page, press `F12` or right-click anywhere and select **Inspect**.
  - Monitor React components, console logs, network requests, and CSS transforms.

- **Reloading Code Changes**:
  - Whenever you rebuild the project (`npm run build`), go to `chrome://extensions` and click the **circular Reload icon** (🔄) on the extension card.

### Chrome Verification Checklist
- [x] **New Tab Override**: Opening a new tab immediately loads the cyberpunk cockpit.
- [x] **Real Tabs Switchboard**: Shows actual open tabs across your browser windows. Clicking a tab switches to it; clicking "X" closes it.
- [x] **No Mock Data**: No dummy tabs or leftover demo tasks appear.
- [x] **Theme Switcher**: Switching between Cyberpunk HUD, Developer Minimal, and OLED Dark saves state in `chrome.storage.local`.
- [x] **Bookmarks Integration**: Reading native browser bookmarks works seamlessly.

---

## 🦊 Testing in Mozilla Firefox

### Testing Method 1: Temporary Add-on via `about:debugging` (Recommended)

This is the fastest method for developing and testing on standard release Firefox:

1. **Build the extension**:
   ```bash
   npm run build
   ```

2. **Open Firefox Debugging**:
   - In Firefox address bar, navigate to:
     ```
     about:debugging#/runtime/this-firefox
     ```

3. **Load the Add-on**:
   - Click the **Load Temporary Add-on...** button.
   - Choose **either** of the following:
     - **Option A (Folder file)**: Navigate to `dist/firefox-dist/` and select `manifest.json`.
     - **Option B (XPI package)**: Select `dist/cyberpunk-pro-firefox.xpi`.

4. **Verify Installation**:
   - The add-on will be listed under "Temporary Extensions" with:
     - **Name**: Cyberpunk Pro New Tab & HUD Dashboard
     - **Extension ID**: `cyberpunk-pro-dashboard@cyberpunk.io`
     - **Manifest URL**: Points to the loaded directory/XPI.

5. **Test the New Tab**:
   - Open a new tab (`Ctrl + T` / `Cmd + T`).
   - The HUD will load with the active tab switchboard and telemetry widgets.

6. **Inspect & Debug**:
   - On the `about:debugging` page, click the **Inspect** button next to Cyberpunk Pro.
   - This opens the **Firefox WebExtensions Toolbox**, providing full access to console, storage inspector, debugger, and network monitor.

7. **Reload After Code Changes**:
   - Click the **Reload** button on the extension entry in `about:debugging` to pull in fresh builds.

---

### Testing Method 2: Installing Unsigned `.xpi` in Firefox Developer Edition / Nightly

Standard Mozilla Firefox requires extensions installed permanently from `.xpi` files to be cryptographically signed by [AMO (addons.mozilla.org)](https://addons.mozilla.org). For testing permanent `.xpi` installations without uploading to AMO, use **Firefox Developer Edition** or **Firefox Nightly**:

1. Open **Firefox Developer Edition** or **Firefox Nightly**.
2. In the address bar, go to:
   ```
   about:config
   ```
3. Click "Accept the Risk and Continue".
4. Search for the preference:
   ```
   xpinstall.signatures.required
   ```
5. Double-click the preference to change its value to **`false`**.
6. Open Add-ons Manager:
   ```
   about:addons
   ```
7. Click the **gear icon (⚙️)** in the upper-right corner of the page.
8. Select **Install Add-on From File...**
9. Select **`dist/cyberpunk-pro-firefox.xpi`**.
10. Click **Add** on the permission confirmation prompt. The extension is now permanently installed in your test profile.

---

### Testing Method 3: Automated Profile Testing with `web-ext`

Mozilla provides `web-ext`, an official command line tool that launches a temporary, isolated Firefox instance:

```bash
# Launch Firefox with the extension pre-installed
npx web-ext run --source-dir dist/firefox-dist
```

- Launches a clean Firefox browser session.
- Automatically watches the `dist/firefox-dist` directory and reloads the extension when files change.

### Firefox Verification Checklist
- [x] **New Tab Override**: Replaces standard Firefox new tab with the HUD dashboard.
- [x] **Gecko ID Detection**: Extension loads cleanly with internal ID `cyberpunk-pro-dashboard@cyberpunk.io`.
- [x] **Browser API Polyfill**: Works seamlessly with Firefox's promise-based `browser.*` and standard `chrome.*` namespaces.
- [x] **Tab Switchboard**: Correctly queries and switches tabs across Firefox windows.

---

## 🔒 Security & Privacy-First Architecture

Cyberpunk Pro is designed with strict privacy and security guarantees:

- **Strict Content Security Policy (CSP)**:
  ```
  script-src 'self'; object-src 'self';
  ```
  No `eval()`, no remote script loaders, no CDN scripts. All code is bundled locally.
- **Zero Telemetry / Zero Tracking**:
  No Google Analytics, tracking pixels, or background data collection.
- **Zero Mock Data in Production**:
  The dashboard connects exclusively to your real browser session (active tabs, native bookmarks, local storage).
- **Client-Side Token Security**:
  Optional GitHub tokens are stored solely in your browser's encrypted local extension storage (`chrome.storage.local` / `browser.storage.local`) and are never sent to external servers.

---

## 📜 Available NPM Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts Vite local development server on `http://localhost:3000` |
| `npm run build` | Compiles app, validates MV3 schemas, and packages `.xpi` & `.zip` files |
| `npm run build:extension` | Compiles unpacked Chrome (`dist/chrome-dist`) and Firefox (`dist/firefox-dist`) |
| `npm run package` | Packages existing dist directories into `.xpi` and `.zip` distribution archives |
| `npm run build:web` | Standard Vite build for web hosting |
| `npm run lint` | Runs TypeScript static type checking (`tsc --noEmit`) |
| `npm run clean` | Deletes the `dist/` directory |

---

## ❓ Troubleshooting & FAQ

### Q: Chrome displays "Manifest file is missing or unreadable"
- **Cause**: You selected the project root directory instead of the distribution folder.
- **Fix**: When clicking "Load unpacked", ensure you select the **`dist/chrome-dist`** directory.

### Q: Firefox displays "This add-on could not be installed because it has not been verified"
- **Cause**: Standard release Firefox blocks installation of unsigned `.xpi` files from `about:addons`.
- **Fix**: Use **`about:debugging#/runtime/this-firefox`** to load the `.xpi` as a temporary add-on, or use Firefox Developer Edition / Nightly with `xpinstall.signatures.required` set to `false`.

### Q: Why do I see empty tabs or mock data in `npm run dev`?
- **Cause**: In a standard browser window outside of an extension context (`http://localhost:3000`), `chrome.tabs` and `chrome.bookmarks` are not available.
- **Fix**: Run `npm run build` and load `dist/chrome-dist` or `dist/firefox-dist` as an unpacked extension to test real browser tab integration.

### Q: How do I change the Firefox Extension ID?
- Open `extension/manifest.firefox.json` and edit:
  ```json
  "browser_specific_settings": {
    "gecko": {
      "id": "your-custom-id@yourdomain.com",
      "strict_min_version": "109.0"
    }
  }
  ```
- Run `npm run build` to recompile.

---

## 📄 License

This project is licensed under the **[MIT License](LICENSE)**.

```
Copyright (c) 2026 Cyberpunk Pro New Tab & HUD Dashboard Contributors
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software...
```

<div align="center">
  <sub>Engineered with ⚡ for developers, pilots, and cyberpunk enthusiasts.</sub>
</div>

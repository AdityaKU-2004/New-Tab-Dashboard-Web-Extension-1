import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import AdmZip from 'adm-zip';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const chromeDistDir = path.join(distDir, 'chrome-dist');
const firefoxDistDir = path.join(distDir, 'firefox-dist');

const firefoxXpiPath = path.join(distDir, 'cyberpunk-pro-firefox.xpi');
const firefoxZipPath = path.join(distDir, 'cyberpunk-pro-firefox.zip');
const chromeZipPath = path.join(distDir, 'cyberpunk-pro-chrome.zip');

/**
 * Creates an archive (.zip or .xpi) from a folder's contents.
 * All files and directories inside sourceDir are placed at the root level of the archive.
 *
 * @param {string} sourceDir Directory containing the unpacked extension
 * @param {string} outPath Output archive file path
 * @param {string} label Human-readable description
 */
function createArchive(sourceDir, outPath, label) {
  if (!fs.existsSync(sourceDir)) {
    throw new Error(`Directory not found: "${sourceDir}". Please run "npm run build" first.`);
  }

  const manifestPath = path.join(sourceDir, 'manifest.json');
  if (!fs.existsSync(manifestPath)) {
    throw new Error(`Missing manifest.json in "${sourceDir}". Ensure build succeeded before packaging.`);
  }

  // Remove existing archive if present
  if (fs.existsSync(outPath)) {
    fs.rmSync(outPath, { force: true });
  }

  const zip = new AdmZip();
  // addLocalFolder without second parameter adds contents directly to zip root
  zip.addLocalFolder(sourceDir);
  zip.writeZip(outPath);

  const stats = fs.statSync(outPath);
  const sizeKb = (stats.size / 1024).toFixed(1);
  const entriesCount = zip.getEntries().length;

  console.log(` ✅ [${label}] Created: ${path.basename(outPath)} (${sizeKb} KB, ${entriesCount} entries)`);
  return { outPath, sizeKb, entriesCount };
}

function packageAll() {
  console.log('\n📦 ==============================================================');
  console.log('📦  Packaging Browser Extension Packages (.xpi & .zip)          ');
  console.log('📦 ==============================================================\n');

  try {
    // 1. Firefox .xpi (Standard Mozilla Add-on package)
    createArchive(firefoxDistDir, firefoxXpiPath, 'Firefox .XPI');

    // 2. Firefox .zip (Mozilla Add-ons AMO source/distribution alternative)
    createArchive(firefoxDistDir, firefoxZipPath, 'Firefox .ZIP');

    // 3. Chrome .zip (Chrome Web Store upload package)
    createArchive(chromeDistDir, chromeZipPath, 'Chrome Web Store .ZIP');

    console.log('\n🎉 Extension Distribution Packages successfully generated in /dist:');
    console.log('─────────────────────────────────────────────────────────────────');
    console.log(` 🦊 Firefox XPI:        dist/${path.basename(firefoxXpiPath)}`);
    console.log(` 🦊 Firefox ZIP:        dist/${path.basename(firefoxZipPath)}`);
    console.log(` 🌐 Chrome Store ZIP:   dist/${path.basename(chromeZipPath)}`);
    console.log('─────────────────────────────────────────────────────────────────\n');
  } catch (err) {
    console.error('❌ Packaging failed:', err.message);
    process.exit(1);
  }
}

packageAll();

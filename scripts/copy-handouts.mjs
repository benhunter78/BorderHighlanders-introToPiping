#!/usr/bin/env node
// Copies PDFs/audio/images from the OneDrive source into public/ with URL-safe names.
// Skips .mscz, .indd, .autosave, .eps, .mov, and the _Archive folder.

import fs from 'node:fs';
import path from 'node:path';

const SRC = '/Users/benhunter/Desktop/OneDrive_2_5-26-2025';
const ROOT = path.resolve(new URL('..', import.meta.url).pathname);
const PUBLIC = path.join(ROOT, 'public');

const KEEP_EXT = new Set(['.pdf', '.mp3', '.m4a', '.svg', '.png', '.jpg', '.jpeg', '.docx']);
const SKIP_DIRS = new Set(['_Archive', '.mscbackup']);

function slugifyFile(name) {
  const ext = path.extname(name).toLowerCase();
  const stem = path.basename(name, path.extname(name));
  const slug = stem
    .toLowerCase()
    .replace(/['’()]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${slug}${ext}`;
}

function stageSlug(dirname) {
  const m = dirname.match(/^Stage (\d{2})/);
  return m ? `stage-${m[1]}` : null;
}

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

function copyFile(src, dst) {
  ensureDir(path.dirname(dst));
  fs.copyFileSync(src, dst);
}

let copied = 0;
let skipped = 0;
const manifest = {};

function processDir(srcDir, destDir, key) {
  manifest[key] = manifest[key] || [];
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const srcPath = path.join(srcDir, entry.name);
    if (entry.isDirectory()) continue; // handoutsflat per stage
    const ext = path.extname(entry.name).toLowerCase();
    if (!KEEP_EXT.has(ext)) { skipped++; continue; }
    const cleanName = slugifyFile(entry.name);
    const dstPath = path.join(destDir, cleanName);
    copyFile(srcPath, dstPath);
    manifest[key].push({
      original: entry.name,
      file: cleanName,
      ext: ext.slice(1),
      size: fs.statSync(srcPath).size,
    });
    copied++;
  }
}

// Stages
for (const name of fs.readdirSync(SRC)) {
  if (SKIP_DIRS.has(name)) continue;
  const srcPath = path.join(SRC, name);
  if (!fs.statSync(srcPath).isDirectory()) continue;
  const slug = stageSlug(name);
  if (!slug) continue;
  const destDir = path.join(PUBLIC, 'handouts', slug);
  processDir(srcPath, destDir, slug);
}

// _Reference
processDir(path.join(SRC, '_Reference'), path.join(PUBLIC, 'reference'), 'reference');

// _Syllabi & Assessment
processDir(path.join(SRC, '_Syllabi & Assessment'), path.join(PUBLIC, 'syllabi'), 'syllabi');

// _Listening Library
processDir(path.join(SRC, '_Listening Library'), path.join(PUBLIC, 'listening'), 'listening');

// Instructor Guide (single file at root)
const guideSrc = path.join(SRC, '_START HERE - Instructor Guide.docx');
if (fs.existsSync(guideSrc)) {
  const dst = path.join(PUBLIC, 'instructor', 'instructor-guide.docx');
  copyFile(guideSrc, dst);
  manifest.instructor = [{ original: '_START HERE - Instructor Guide.docx', file: 'instructor-guide.docx', ext: 'docx', size: fs.statSync(guideSrc).size }];
  copied++;
}

fs.writeFileSync(path.join(ROOT, 'src/content/handouts-manifest.json'), JSON.stringify(manifest, null, 2));
console.log(`Copied ${copied} files, skipped ${skipped}.`);

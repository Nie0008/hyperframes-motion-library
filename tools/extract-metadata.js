#!/usr/bin/env node
// Extract per-item metadata + dependency scan for all registry items,
// reading blobs straight from git objects (works while checkout runs).
// Usage: node extract-metadata.js <repoDir> <outJsonl> <outSummaryJson>
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const repo = process.argv[2];
const outJsonl = process.argv[3];
const outSummary = process.argv[4];

function git(args, opts = {}) {
  return execFileSync('git', args, { cwd: repo, maxBuffer: 64 * 1024 * 1024, encoding: 'utf8', ...opts });
}
function gitBinary(args) {
  return execFileSync('git', args, { cwd: repo, maxBuffer: 64 * 1024 * 1024, encoding: 'buffer' });
}

const registry = JSON.parse(git(['show', 'HEAD:registry/registry.json']));
const HEAD = 'HEAD';

function lsTree(dirPath) {
  // returns [{mode,type,sha,path}] recursive under dirPath
  const out = git(['ls-tree', '-r', '-z', `${HEAD}:${dirPath}`]);
  const items = [];
  for (const line of out.split('\0')) {
    if (!line) continue;
    const [meta, p] = line.split('\t');
    const [mode, type, sha] = meta.split(' ');
    items.push({ mode, type, sha, path: p });
  }
  return items;
}

function countVars(itemJsonPath) {
  try {
    const j = JSON.parse(git(['show', `${HEAD}:${itemJsonPath}`]));
    return j;
  } catch (e) {
    return null;
  }
}

function scanHtml(html) {
  const deps = { scripts: [], links: [], images: [], videos: [], fonts: [], cssUrls: [], imports: [] };
  // script src
  for (const m of html.matchAll(/<script[^>]*\bsrc=["']([^"']+)["']/g)) deps.scripts.push(m[1]);
  // link href
  for (const m of html.matchAll(/<link[^>]*\bhref=["']([^"']+)["']/g)) deps.links.push(m[1]);
  // img src / source src
  for (const m of html.matchAll(/<(?:img|source)[^>]*\bsrc=["']([^"']+)["']/g)) deps.images.push(m[1]);
  // video/audio src
  for (const m of html.matchAll(/<(?:video|audio|source)[^>]*\bsrc=["']([^"']+)["']/g)) deps.videos.push(m[1]);
  // @font-face / font-family with url()
  for (const m of html.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) deps.cssUrls.push(m[1]);
  // google fonts / fonts.googleapis
  if (/fonts\.googleapis|fonts\.gstatic/i.test(html)) deps.fonts.push('google-fonts');
  // es imports
  for (const m of html.matchAll(/^\s*import\s.+from\s+["']([^"']+)["']/gm)) deps.imports.push(m[1]);
  return deps;
}

const plural = { 'hyperframes:block': 'blocks', 'hyperframes:component': 'components', 'hyperframes:example': 'examples' };

const lines = [];
const summary = { cdnScripts: {}, externalHosts: {}, fontRefs: {}, videoRefs: 0, imageRefs: 0, itemsWithTemplate: 0, itemsWithDemo: 0, htmlCount: 0, errors: [] };

for (const item of registry.items) {
  const dir = `registry/${plural[item.type]}/${item.name}`;
  const rec = { name: item.name, type: item.type, dir };
  try {
    const meta = countVars(`${dir}/registry-item.json`);
    if (meta) {
      rec.title = meta.title;
      rec.description = meta.description;
      rec.tags = meta.tags;
      rec.author = meta.author || null;
      rec.dimensions = meta.dimensions || null;
      rec.duration = meta.duration || null;
      rec.variables = (meta.variables || []).map(v => ({ id: v.id, type: v.type, role: v.role, label: v.label, default: v.default }));
      rec.files = (meta.files || []).map(f => ({ path: f.path, target: f.target, type: f.type }));
    } else {
      rec.noRegistryItem = true;
    }
    const tree = lsTree(dir);
    rec.treeFiles = tree.filter(t => t.type === 'blob').map(t => t.path);
    rec.hasTemplateMd = rec.treeFiles.some(p => p.endsWith('TEMPLATE.md'));
    rec.hasDemo = rec.treeFiles.some(p => /demo\.html$/.test(p));
    if (rec.hasTemplateMd) summary.itemsWithTemplate++;
    if (rec.hasDemo) summary.itemsWithDemo++;
    // scan all html files in the item dir
    rec.html = {};
    for (const f of rec.treeFiles.filter(p => p.endsWith('.html'))) {
      summary.htmlCount++;
      const buf = gitBinary(['show', `${HEAD}:${dir}/${f}`]);
      const html = buf.toString('utf8');
      const d = scanHtml(html);
      rec.html[f] = { bytes: buf.length, ...d };
      for (const s of d.scripts) {
        const key = s.replace(/^https?:\/\/[^/]+/, h => h).slice(0, 120);
        summary.cdnScripts[key] = (summary.cdnScripts[key] || 0) + 1;
        try { const u = new URL(s, 'https://x.dev'); if (u.host !== 'x.dev') summary.externalHosts[u.host] = (summary.externalHosts[u.host] || 0) + 1; } catch {}
      }
      for (const arr of [d.links, d.images, d.videos, d.cssUrls]) {
        for (const u of arr) {
          try { const uu = new URL(u, 'https://x.dev'); if (uu.host !== 'x.dev') summary.externalHosts[uu.host] = (summary.externalHosts[uu.host] || 0) + 1; } catch {}
        }
      }
      for (const fnt of d.fonts) summary.fontRefs[fnt] = (summary.fontRefs[fnt] || 0) + 1;
      summary.imageRefs += d.images.length;
      summary.videoRefs += d.videos.length;
    }
  } catch (e) {
    rec.error = String(e.message || e).slice(0, 300);
    summary.errors.push({ name: item.name, err: rec.error });
  }
  lines.push(JSON.stringify(rec));
}

fs.writeFileSync(outJsonl, lines.join('\n') + '\n');
fs.writeFileSync(outSummary, JSON.stringify(summary, null, 2));
console.log(`items: ${lines.length}, html scanned: ${summary.htmlCount}, errors: ${summary.errors.length}`);
console.log('template.md present:', summary.itemsWithTemplate, 'demo.html present:', summary.itemsWithDemo);
console.log('external hosts:', JSON.stringify(summary.externalHosts));

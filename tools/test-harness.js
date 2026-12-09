#!/usr/bin/env node
// HyperFrames registry item tester v4 — zero npm deps (Node >= 22).
// Per-HTML-file testing:
//   block    -> <name>.html          (timeline-seek if registered, else realtime)
//   component-> demo.html + <name>.html snippet (snippet without own gsap => anim n/a)
//   example  -> index.html (load check) + compositions/*.html (animation check)
// Modes: timeline-seek (drive window.__timelines progress) | realtime sampling.
// Verdict per item = primary file ok + no hard JS errors anywhere + animation
// evidence for at least one file (blocks: the block itself; examples: any comp).
//
// Usage: node test-harness.js --manifest /tmp/hf-metadata.jsonl --root /path/repo \
//   --outdir /tmp/run [--only a,b] [--type block] [--slices 6] [--concurrency 5] [--limit N]
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

function parseArgs() {
  const a = { slices: 6, concurrency: 5, limit: 0, only: null, type: null };
  const argv = process.argv.slice(2);
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k === '--manifest') a.manifest = argv[++i];
    else if (k === '--root') a.root = argv[++i];
    else if (k === '--outdir') a.outdir = argv[++i];
    else if (k === '--slices') a.slices = parseInt(argv[++i], 10);
    else if (k === '--limit') a.limit = parseInt(argv[++i], 10);
    else if (k === '--concurrency') a.concurrency = parseInt(argv[++i], 10);
    else if (k === '--only') a.only = argv[++i].split(',');
    else if (k === '--type') a.type = argv[++i];
  }
  if (!a.manifest || !a.root || !a.outdir) { console.error('missing --manifest/--root/--outdir'); process.exit(2); }
  return a;
}
const args = parseArgs();
fs.mkdirSync(args.outdir, { recursive: true });
const framesDir = path.join(args.outdir, 'frames');
fs.mkdirSync(framesDir, { recursive: true });
const resultsPath = path.join(args.outdir, 'results.jsonl');

const all = fs.readFileSync(args.manifest, 'utf8').trim().split('\n').map(l => JSON.parse(l));
let items = all;
if (args.type) items = items.filter(i => i.type.endsWith(':' + args.type));
if (args.only) items = items.filter(i => args.only.includes(i.name));
if (args.limit) items = items.slice(0, args.limit);
const done = new Set();
if (fs.existsSync(resultsPath)) {
  for (const l of fs.readFileSync(resultsPath, 'utf8').trim().split('\n')) { try { done.add(JSON.parse(l).name); } catch {} }
}
const todo = items.filter(i => !done.has(i.name));
console.log(`items: ${items.length}, done already: ${items.length - todo.length}, to test: ${todo.length}`);

function listTargets(item) {
  const htmls = Object.keys(item.html || {});
  const t = item.type.split(':')[1];
  const tree = item.treeFiles || [];
  if (t === 'example') {
    const targets = [];
    if (htmls.includes('index.html')) targets.push({ file: 'index.html', role: 'host' });
    for (const f of tree.filter(p => p.startsWith('compositions/') && p.endsWith('.html'))) {
      targets.push({ file: f, role: 'composition' });
    }
    if (!targets.length && htmls.length) targets.push({ file: htmls[0], role: 'host' });
    return targets;
  }
  if (t === 'component') {
    const targets = [];
    const demo = htmls.includes('demo.html') ? 'demo.html' : tree.find(p => /demo\.html$/.test(p));
    if (demo) targets.push({ file: demo, role: 'demo' });
    const snip = htmls.includes(`${item.name}.html`) ? `${item.name}.html` : tree.find(p => p === `${item.name}.html`);
    if (snip) targets.push({ file: snip, role: 'snippet' });
    if (!targets.length && htmls.length) targets.push({ file: htmls[0], role: 'demo' });
    return targets;
  }
  const main = htmls.includes(`${item.name}.html`) ? `${item.name}.html` : htmls[0];
  return main ? [{ file: main, role: 'block' }] : [];
}
function itemDuration(item) {
  if (item.duration && item.duration > 0) return Math.min(item.duration, 20);
  return 6;
}

async function launchChrome(port) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'hf-chrome-'));
  const child = spawn(CHROME, [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`,
    '--no-first-run', '--no-default-browser-check',
    '--disable-background-timer-throttling', '--disable-renderer-backgrounding',
    '--disable-backgrounding-occluded-windows', '--hide-scrollbars', '--mute-audio',
    '--autoplay-policy=no-user-gesture-required', '--no-proxy-server',
    '--allow-file-access-from-files',
    '--enable-unsafe-webgpu',
    '--window-size=1400,1400', 'about:blank',
  ], { stdio: ['ignore', 'ignore', 'pipe'] });
  const t0 = Date.now();
  while (Date.now() - t0 < 20000) {
    try { const v = await fetch(`http://127.0.0.1:${port}/json/version`); if (v.ok) return { child, profile, port }; } catch {}
    await new Promise(r => setTimeout(r, 300));
  }
  throw new Error('chrome did not start');
}

class CdpTab {
  constructor(ws) { this.ws = ws; this.msgId = 0; this.pending = new Map(); this.consoleErrors = []; this.listeners = {}; }
  static async connect(url) {
    const ws = new WebSocket(url);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = () => rej(new Error('ws error')); });
    const tab = new CdpTab(ws);
    ws.onmessage = ev => {
      const m = JSON.parse(ev.data);
      if (m.id && tab.pending.has(m.id)) { const { res, rej } = tab.pending.get(m.id); tab.pending.delete(m.id); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); }
      else if (m.method) tab.handleEvent(m);
    };
    return tab;
  }
  handleEvent(m) {
    if (m.method === 'Runtime.exceptionThrown') {
      const d = m.params.exceptionDetails;
      this.consoleErrors.push((d.exception?.description || d.text || 'exception').slice(0, 400));
    } else if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error' && m.params.entry.source !== 'network') {
      this.consoleErrors.push(`[${m.params.entry.source}] ${(m.params.entry.text || '').slice(0, 400)}`);
    } else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
      this.consoleErrors.push('[console] ' + (m.params.args || []).map(a => a.value ?? a.description ?? '').join(' ').slice(0, 400));
    }
    (this.listeners[m.method] || []).forEach(fn => fn(m.params));
  }
  send(method, params = {}, timeoutMs = 45000) {
    const id = ++this.msgId;
    return new Promise((res, rej) => {
      this.pending.set(id, { res, rej });
      this.ws.send(JSON.stringify({ id, method, params }));
      setTimeout(() => { if (this.pending.has(id)) { this.pending.delete(id); rej(new Error('cdp timeout: ' + method)); } }, timeoutMs);
    });
  }
  on(method, fn) { (this.listeners[method] = this.listeners[method] || []).push(fn); }
  close() { try { this.ws.close(); } catch {} }
}

const GSAP_TAG = '<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>';

// Build a standalone test page for files that cannot run as-is in a browser:
//  - <template>-rooted fragments (example compositions / mounted snippets): inert until the runtime mounts them
//  - files without their own GSAP script (rely on the host)
// The wrapper is a test-only artifact written under <outdir>/wrapped.
function buildTestPage(srcPath, wrappedDir, outName) {
  let src = fs.readFileSync(srcPath, 'utf8');
  let unwrapped = false, injected = false;
  const tplMatch = src.match(/^\s*(?:<!--[\s\S]*?-->\s*)*<template[\s>]/);
  if (tplMatch) {
    const start = src.indexOf('<template');
    const openEnd = src.indexOf('>', start);
    const closeStart = src.lastIndexOf('</template>');
    if (start >= 0 && openEnd > start && closeStart > openEnd) {
      src = src.slice(openEnd + 1, closeStart);
      unwrapped = true;
    }
  }
  const hasDoc = /<html[\s>]/i.test(src);
  const hasGsapTag = /<script[^>]*src=[^>]*gsap[^>]*>/i.test(src);
  if (!hasGsapTag) {
    if (/<head[^>]*>/i.test(src)) src = src.replace(/<head[^>]*>/i, m => m + '\n' + GSAP_TAG);
    else if (hasDoc) src = src.replace(/<html[^>]*>/i, m => m + '\n' + GSAP_TAG);
    else src = GSAP_TAG + '\n' + src;
    injected = true;
  }
  if (!hasDoc && !unwrapped && !/^\s*<!doctype/i.test(src) && !/<body[\s>]/i.test(src)) {
    // bare snippet (not template-rooted, no document): wrap in a minimal page (gsap already prepended)
    src = `<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0;background:#111;">${src}</body></html>`;
    injected = true;
  }
  fs.mkdirSync(wrappedDir, { recursive: true });
  const outPath = path.join(wrappedDir, outName);
  fs.writeFileSync(outPath, src);
  return { outPath, unwrapped, injected };
}

async function testFile(tab, item, target, outPrefix) {
  const fr = { file: target.file, role: target.role };
  let absHtml = path.join(args.root, item.dir, target.file);
  if (!fs.existsSync(absHtml)) { fr.ok = false; fr.error = '文件不存在'; return fr; }
  const fileMeta = (item.html || {})[target.file.replace(/^compositions\//, '')] || (item.html || {})[target.file] || {};
  const scripts = fileMeta.scripts || [];
  const refsGsap = scripts.some(s => /gsap/.test(s));
  fr.refsGsap = refsGsap;
  // compositions/snippets are runtime-mounted artifacts (template fragments or host-dependent): test a built copy
  if (target.role === 'composition' || target.role === 'snippet') {
    const built = buildTestPage(absHtml, path.join(args.outdir, 'wrapped'), `${outPrefix}__${target.file.replace(/[^\w.-]/g, '_')}`);
    absHtml = built.outPath;
    fr.templateUnwrapped = built.unwrapped;
    fr.wrappedWithGsap = built.injected;
  }
  const w = Math.min(item.dimensions?.width || 1920, 1920), h = Math.min(item.dimensions?.height || 1080, 1920);
  await tab.send('Page.enable');
  await tab.send('Runtime.enable');
  await tab.send('Log.enable');
  // 运行时仿真①：HyperFrames 运行时会在页面脚本执行前预创建 __timelines 注册表
  //（hyperframes-core 契约："the runtime creates the registry before your inline
  // scripts run"），独立浏览器没有它，块脚本会因 undefined 报错。
  await tab.send('Page.addScriptToEvaluateOnNewDocument', { source: 'window.__timelines = window.__timelines || {};' });
  // Google Fonts 直连不可达会永久挂起 document.fonts.ready（时间线在 fonts.ready
  // 里构建的块将永不注册）——在网络层让字体请求快速失败，触发系统字体回退。
  try {
    await tab.send('Fetch.enable', { patterns: [{ urlPattern: '*://fonts.googleapis.com/*', requestStage: 'Request' }, { urlPattern: '*://fonts.gstatic.com/*', requestStage: 'Request' }] });
    tab.on('Fetch.requestPaused', p => { tab.send('Fetch.failRequest', { requestId: p.requestId, errorReason: 'BlockedByClient' }).catch(() => {}); });
  } catch (e) { /* Fetch 域不可用时忽略 */ }
  await tab.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
  tab.consoleErrors = [];

  const loaded = await new Promise(resolve => {
    let settled = false;
    const to = setTimeout(() => { if (!settled) { settled = true; resolve('timeout'); } }, 25000);
    tab.on('Page.loadEventFired', () => { if (!settled) { settled = true; clearTimeout(to); resolve('load'); } });
    tab.send('Page.navigate', { url: 'file://' + absHtml }).catch(() => {});
  });
  fr.pageLoaded = loaded;
  await new Promise(r => setTimeout(r, 800));
  try {
    const probe = await tab.send('Runtime.evaluate', { expression: '({gsap: typeof window.gsap !== "undefined", timelines: typeof window.__timelines === "object" && window.__timelines ? Object.keys(window.__timelines).length : -1, ready: document.readyState, iframes: document.querySelectorAll("iframe").length, webgpu: typeof navigator.gpu !== "undefined"})', returnByValue: true });
    fr.env = probe.result.value;
  } catch (e) { fr.env = { probeError: String(e.message || e).slice(0, 80) }; }
  fr.gsapPresent = fr.env?.gsap === true;

  const hashes = new Set();
  let captureTimeout = false;
  async function shot(label) {
    try {
      const r = await tab.send('Page.captureScreenshot', { format: 'png' }, 15000);
      const buf = Buffer.from(r.data, 'base64');
      const f = `${outPrefix}__${target.file.replace(/[^\w.-]/g, '_').replace(/\.html$/, '')}_${label}.png`;
      fs.writeFileSync(path.join(framesDir, f), buf);
      hashes.add(crypto.createHash('md5').update(buf).digest('hex').slice(0, 12));
      return true;
    } catch (e) {
      captureTimeout = true;
      return false;
    }
  }

  const dur = itemDuration(item);
  const slices = args.slices;
  const seekable = fr.gsapPresent && (fr.env?.timelines ?? 0) > 0 && (fr.env?.iframes ?? 0) === 0;
  if (seekable) {
    fr.samplingMode = 'timeline-seek';
    await shot('t0');
    for (let s = 1; s <= slices && !captureTimeout; s++) {
      const p = s / slices;
      try {
        await tab.send('Runtime.evaluate', { expression: `window.__timelines && Object.values(window.__timelines).forEach(t => { try { t.pause(); t.progress(${p}); } catch(e){} }); "ok"`, returnByValue: true }, 10000);
      } catch {}
      await new Promise(r => setTimeout(r, 120));
      await shot('t' + s);
    }
  } else {
    fr.samplingMode = 'realtime';
    await shot('t0');
    const stepMs = Math.max(200, (dur * 1000) / slices);
    for (let s = 1; s <= slices && !captureTimeout; s++) {
      await new Promise(r => setTimeout(r, stepMs));
      await shot('t' + s);
    }
  }
  if (captureTimeout) fr.captureTimeout = true;
  fr.distinctFrames = hashes.size;
  fr.hardErrors = tab.consoleErrors.filter(e => !/favicon/.test(e)).slice(0, 10);
  fr.loadedOk = loaded === 'load' || fr.env?.ready === 'complete';
  // honest failure hints for host-dependent artifacts
  const rawSrc = fs.readFileSync(path.join(args.root, item.dir, target.file), 'utf8');
  const needsVideo = /__VIDEO_SRC__|__VIDEO_DURATION__/.test(rawSrc);
  const needsWebGpu = /webgpu|navigator\.gpu/i.test(rawSrc);
  if (hashes.size < 2) {
    if (needsVideo) fr.hostDep = '含 __VIDEO_SRC__ 视频占位符：无宿主视频时无法演示动画';
    else if (needsWebGpu && fr.env?.webgpu === false) fr.hostDep = '声明依赖 WebGPU 且本无头环境不支持（navigator.gpu 缺失）';
    else if (needsWebGpu) fr.hostDep = '疑似依赖 WebGPU：无头环境可能不支持';
  }

  // verdict for this file
  const hostPage = target.role === 'host'; // example index.html: needs the framework runtime to mount; static is expected
  const snippetNeedsHost = target.role === 'snippet' && !fr.wrappedWithGsap;
  if (hostPage || snippetNeedsHost) {
    fr.ok = fr.loadedOk && fr.hardErrors.length === 0;
    fr.animStatus = fr.ok ? (hostPage ? 'needs-runtime (无运行时静态为预期,动画由子合成验证)' : 'n/a (snippet由宿主挂载)') : 'fail';
    if (!fr.ok) fr.error = (fr.loadedOk ? '' : '页面未完成加载(' + loaded + '); ') + (fr.hardErrors.length ? 'JS错误:' + fr.hardErrors[0].slice(0, 80) : '');
  } else {
    fr.ok = fr.loadedOk && fr.hardErrors.length === 0 && hashes.size >= 2;
    fr.animStatus = fr.ok ? 'animated' : (fr.loadedOk && fr.hardErrors.length === 0 ? 'static' : 'error');
    if (!fr.ok) {
      const reasons = [];
      if (!fr.loadedOk) reasons.push('页面未完成加载(' + loaded + ')');
      if (hashes.size < 2) reasons.push(refsGsap && !fr.gsapPresent ? '引用GSAP但未加载' : '帧无变化' + (fr.captureTimeout ? '（截图通道超时：页面渲染过重）' : '') + (fr.hostDep ? '（' + fr.hostDep + '）' : ''));
      if (fr.hardErrors.length) reasons.push('JS错误:' + fr.hardErrors[0].slice(0, 80));
      fr.error = reasons.join('; ');
    }
  }
  return fr;
}

async function testItem(tab, item, outPrefix) {
  const res = { name: item.name, type: item.type, startedAt: new Date().toISOString() };
  const targets = listTargets(item);
  if (!targets.length) return { ...res, ok: false, failReason: '无HTML测试目标' };
  res.fileResults = [];
  for (const target of targets) {
    try {
      res.fileResults.push(await testFile(tab, item, target, outPrefix));
    } catch (e) {
      res.fileResults.push({ file: target.file, role: target.role, ok: false, error: String(e.message || e).slice(0, 200) });
    }
  }
  const primary = res.fileResults.find(f => f.role !== 'snippet' && f.role !== 'host') || res.fileResults[0];
  const anyAnimated = res.fileResults.some(f => f.animStatus === 'animated');
  const anyHardError = res.fileResults.some(f => (f.hardErrors || []).length > 0);
  const hostOk = res.fileResults.filter(f => f.role === 'host').every(f => f.ok !== false);
  res.animEvidence = anyAnimated;
  res.ok = primary.ok !== false && hostOk !== false && anyAnimated && !anyHardError;
  if (!res.ok) {
    const reasons = [];
    if (primary.ok === false) reasons.push(`${primary.file}: ${primary.error || '失败'}`);
    if (!anyAnimated) reasons.push('无任何文件呈现动画证据');
    if (anyHardError) reasons.push('存在JS错误');
    res.failReason = reasons.join('; ').slice(0, 300);
  }
  return res;
}

async function main() {
  const port = 9223 + (process.pid % 400);
  const { child, profile } = await launchChrome(port);
  const stream = fs.createWriteStream(resultsPath, { flags: 'a' });
  let idx = 0, fail = 0;
  async function worker() {
    while (true) {
      const i = idx++;
      if (i >= todo.length) break;
      const item = todo[i];
      const outPrefix = `${item.type.split(':')[1]}_${item.name}`.replace(/[^\w.-]/g, '_');
      let res;
      let tab = null;
      try {
        const t = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' });
        const tj = await t.json();
        tab = await CdpTab.connect(tj.webSocketDebuggerUrl);
        res = await testItem(tab, item, outPrefix);
      } catch (e) {
        res = { name: item.name, type: item.type, ok: false, failReason: String(e.message || e).slice(0, 300) };
      } finally { if (tab) tab.close(); }
      stream.write(JSON.stringify(res) + '\n');
      if (!res.ok) fail++;
      console.log(`[${res.ok ? 'PASS' : 'FAIL'}] ${item.name} (${(res.fileResults || []).length} files)${res.failReason ? ' :: ' + res.failReason.slice(0, 110) : ''}`);
    }
  }
  await Promise.all(Array.from({ length: args.concurrency }, () => worker()));
  stream.end();
  try { child.kill('SIGKILL'); fs.rmSync(profile, { recursive: true, force: true }); } catch {}
  console.log(`done: ${todo.length} tested, ${fail} failed, results: ${resultsPath}`);
}
main().catch(e => { console.error('fatal:', e); process.exit(1); });

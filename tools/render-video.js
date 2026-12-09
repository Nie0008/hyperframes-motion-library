#!/usr/bin/env node
// render-video.js — render a seek-safe HyperFrames composition HTML to mp4.
// Drives window.__timelines[*] frame by frame (deterministic seek), captures
// PNG frames via CDP, assembles with ffmpeg. Zero npm deps.
//
// Usage:
//   node render-video.js --html path/to/main.html --out path/to/out.mp4 \
//     [--fps 30] [--duration 20] [--width 1920] [--height 1080] [--quality 18]
// If --duration/--width/--height omitted, reads data-duration/data-width/data-height
// from the composition root (div[data-composition-id]).
const { spawn, execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');

const CHROME = process.env.HYPERFRAMES_BROWSER_PATH || [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome',
].find(p => { try { return require('fs').existsSync(p); } catch { return false; } });
const FFMPEG = process.env.FFMPEG_PATH || [
  '/usr/local/bin/ffmpeg', '/opt/homebrew/bin/ffmpeg',
  (process.env.HOME || '') + '/.local/bin/ffmpeg', '/usr/bin/ffmpeg',
].find(p => { try { return require('fs').existsSync(p); } catch { return false; } });

function parseArgs() {
  const a = { fps: 30, quality: 20 };
  const argv = process.argv.slice(2);
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--html') a.html = argv[++i];
    else if (argv[i] === '--out') a.out = argv[++i];
    else if (argv[i] === '--fps') a.fps = parseFloat(argv[++i]);
    else if (argv[i] === '--duration') a.duration = parseFloat(argv[++i]);
    else if (argv[i] === '--width') a.width = parseInt(argv[++i], 10);
    else if (argv[i] === '--height') a.height = parseInt(argv[++i], 10);
    else if (argv[i] === '--quality') a.quality = parseInt(argv[++i], 10);
  }
  if (!a.html || !a.out) { console.error('missing --html/--out'); process.exit(2); }
  return a;
}
const args = parseArgs();
const absHtml = path.resolve(args.html);
if (!fs.existsSync(absHtml)) { console.error('html not found: ' + absHtml); process.exit(2); }

const raw = fs.readFileSync(absHtml, 'utf8');
function attr(name) {
  const m = raw.match(new RegExp('data-' + name + '="([\\d.]+)"'));
  return m ? parseFloat(m[1]) : null;
}
const duration = args.duration || attr('duration') || 10;
const width = args.width || attr('width') || 1920;
const height = args.height || attr('height') || 1080;
console.log(`render: ${path.basename(absHtml)} ${width}x${height} @ ${duration}s ${args.fps}fps`);

class CdpTab {
  constructor(ws) { this.ws = ws; this.msgId = 0; this.pending = new Map(); this.listeners = {}; this.errors = []; }
  static async connect(url) {
    const ws = new WebSocket(url);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = () => rej(new Error('ws error')); });
    const tab = new CdpTab(ws);
    ws.onmessage = ev => {
      const m = JSON.parse(ev.data);
      if (m.id && tab.pending.has(m.id)) { const { res, rej } = tab.pending.get(m.id); tab.pending.delete(m.id); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); }
      else if (m.method) {
        if (m.method === 'Runtime.exceptionThrown') tab.errors.push('exception');
        (tab.listeners[m.method] || []).forEach(fn => fn(m.params));
      }
    };
    return tab;
  }
  send(method, params = {}) {
    const id = ++this.msgId;
    return new Promise((res, rej) => {
      this.pending.set(id, { res, rej });
      this.ws.send(JSON.stringify({ id, method, params }));
      setTimeout(() => { if (this.pending.has(id)) { this.pending.delete(id); rej(new Error('cdp timeout: ' + method)); } }, 60000);
    });
  }
  close() { try { this.ws.close(); } catch {} }
}

async function main() {
  const port = 9320 + (process.pid % 300);
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'hf-render-'));
  const chrome = spawn(CHROME, [
    '--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
    '--no-first-run', '--no-proxy-server', '--hide-scrollbars', '--mute-audio',
    '--autoplay-policy=no-user-gesture-required', '--enable-unsafe-webgpu',
    '--allow-file-access-from-files',
    `--window-size=${width},${height}`, 'about:blank',
  ], { stdio: ['ignore', 'ignore', 'pipe'] });
  const t0 = Date.now();
  while (Date.now() - t0 < 20000) {
    try { const v = await fetch(`http://127.0.0.1:${port}/json/version`); if (v.ok) break; } catch {}
    await new Promise(r => setTimeout(r, 300));
  }
  const t = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' }).then(r => r.json());
  const tab = await CdpTab.connect(t.webSocketDebuggerUrl);
  await tab.send('Page.enable');
  await tab.send('Runtime.enable');
  // 运行时仿真：预创建 __timelines 注册表 + 屏蔽不可达的 Google Fonts（快速失败）
  await tab.send('Page.addScriptToEvaluateOnNewDocument', { source: 'window.__timelines = window.__timelines || {};' });
  try {
    await tab.send('Fetch.enable', { patterns: [{ urlPattern: '*://fonts.googleapis.com/*', requestStage: 'Request' }, { urlPattern: '*://fonts.gstatic.com/*', requestStage: 'Request' }] });
    tab.listeners['Fetch.requestPaused'] = [p => { tab.send('Fetch.failRequest', { requestId: p.requestId, errorReason: 'BlockedByClient' }).catch(() => {}); }];
  } catch (e) {}
  await tab.send('Log.enable');
  await tab.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  await tab.send('Page.navigate', { url: 'file://' + absHtml });
  await new Promise(r => setTimeout(r, 3500)); // allow CDN gsap + fonts

  const probe = await tab.send('Runtime.evaluate', { expression: '({gsap: typeof window.gsap !== "undefined", timelines: typeof window.__timelines === "object" && window.__timelines ? Object.keys(window.__timelines).length : 0})', returnByValue: true });
  const env = probe.result.value;
  if (!env.gsap || !env.timelines) {
    console.error('FATAL: gsap=' + env.gsap + ' timelines=' + env.timelines + ' — 该页面不是可 seek 的合成或 GSAP 未加载');
    chrome.kill('SIGKILL');
    process.exit(3);
  }

  const framesDir = fs.mkdtempSync(path.join(os.tmpdir(), 'hf-frames-'));
  const totalFrames = Math.round(duration * args.fps);
  const seekExpr = p => `window.__timelines && Object.values(window.__timelines).forEach(t => { try { t.pause(); t.progress(${p}); } catch(e){} }); "ok"`;
  const started = Date.now();
  for (let f = 0; f < totalFrames; f++) {
    const p = f / (totalFrames - 1 || 1);
    const tSec = p * duration;
    // 精确时间定位：先归零再 seek 到目标秒（progress 受时长标记影响，直接用 time 更准）
    await tab.send('Runtime.evaluate', { expression: seekExpr(0), returnByValue: true });
    await tab.send('Runtime.evaluate', { expression: `window.__timelines && Object.values(window.__timelines).forEach(t => { try { t.time(${tSec.toFixed(4)}); } catch(e){} }); "ok"`, returnByValue: true });
    const shot = await tab.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(framesDir, `f${String(f).padStart(6, '0')}.png`), Buffer.from(shot.data, 'base64'));
    if (f % 60 === 0) console.log(`  frame ${f}/${totalFrames} (${Math.round((Date.now() - started) / 1000)}s)`);
  }
  tab.close();
  chrome.kill('SIGKILL');
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}

  fs.mkdirSync(path.dirname(path.resolve(args.out)), { recursive: true });
  execFileSync(FFMPEG, [
    '-y', '-framerate', String(args.fps), '-i', path.join(framesDir, 'f%06d.png'),
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', String(args.quality),
    '-movflags', '+faststart', path.resolve(args.out),
  ], { stdio: ['ignore', 'ignore', 'inherit'] });
  fs.rmSync(framesDir, { recursive: true, force: true });
  const size = fs.statSync(path.resolve(args.out)).size;
  console.log(`done: ${path.resolve(args.out)} (${(size / 1048576).toFixed(1)} MB, ${totalFrames} frames)`);
}
main().catch(e => { console.error('fatal:', e); process.exit(1); });

# 测试说明 · tests/

对上游 registry 全部 456 个登记条目（210 场景块 + 238 组件 + 8 示例）做的逐项动效实测。测试时间：2026-11-06。

## 测试环境

| 项 | 值 |
| --- | --- |
| 机器 | Apple Silicon macOS |
| 浏览器 | Google Chrome（headless=new），CDP 驱动，**不经代理**（jsdelivr/CDN 直连可达） |
| 渲染 | 软件渲染 + `--enable-unsafe-webgpu`（无头环境不支持 WebGPU 时相关条目受限） |
| 工具 | `tools/test-harness.js`（零 npm 依赖，Node 24 自带 fetch/WebSocket） |

## 每个条目测什么

1. **加载**：页面导航完成（load 事件或 readyState=complete，25s 上限）
2. **依赖**：页面引用的 GSAP 是否真正加载（`window.gsap` 探针）
3. **动画证据**：两种采样模式取 ≥7 帧截图，MD5 去重后要求 ≥2 个不同帧
   - `timeline-seek`（优先）：对页面注册的 `window.__timelines` 按 1/6…6/6 进度确定性 seek（对应上游「可 seek 时间线」契约）
   - `realtime`（回退）：宿主含 iframe 子合成或无注册时间线时，按 metadata 时长实时采样
4. **JS 错误**：Runtime.exceptionThrown + Log.entryAdded（排除 favicon 网络噪音）
5. **文件级**：块测 `<名称>.html`；组件测 `demo.html` + 片段本体；示例测 `index.html`（仅加载与报错）+ `compositions/*.html`（动画）

## 无头测试垫片（重要，避免误判）

这些垫片是在模拟 **HyperFrames 运行时在正式渲染时本来就提供的环境**，不是修改上游代码：

1. **`window.__timelines` 预创建**：上游契约规定运行时在页面脚本前创建时间线注册表；独立浏览器没有它，许多块会 `TypeError: Cannot set properties of undefined`。垫片 = `Page.addScriptToEvaluateOnNewDocument` 注入 `window.__timelines = window.__timelines || {}`。
2. **Google Fonts 快速失败**：若环境直连 `fonts.googleapis.com` 不可达，请求会永久挂起，而大量块在 `document.fonts.ready` 回调里构建时间线——挂起导致时间线永不注册（曾造成 25 个轮播块集体误判）。垫片 = CDP Fetch 拦截对 fonts 域名 `failRequest(BlockedByClient)`，字体回退系统栈后 `fonts.ready` 立即 resolve。
3. **`--allow-file-access-from-files`**：three.js 类块用 fetch 读同仓库本地贴图，file:// CORS 会拦；正式渲染经运行时服务器不受影响。
4. **`<template>` 解包**：示例子合成与部分组件是 `<template>` 片段（惰性，脚本不执行），本来由运行时提取挂载；测试时解包成独立页并注入 GSAP 后驱动。

## 结果判定

- ✅ **通过**：加载成功 + 引用的 GSAP 真实加载 + ≥2 个不同帧 + 无 JS 错误
- ⚠️ **环境受限**：条目本身需要本环境不具备的能力（WebGPU 缺失、宿主视频占位符 `__VIDEO_SRC__`、需 S3/CDN 运行时数据），已标注具体原因；**不视为库缺陷**，在带 GPU 的桌面浏览器或完整运行时下应正常
- ❌ **失败**：加载失败、JS 报错、帧无变化且无受限原因

## 数据文件

- `results.jsonl` — 456 行逐条结果：`{name, type, ok, failReason, animEvidence, fileResults:[{file, role, pageLoaded, samplingMode, distinctFrames, gsapPresent, hardErrors, hostDep, error}]}`
- `metadata.jsonl` — 456 条目的结构化元数据与依赖扫描（scripts/fonts/外部资源），测试的输入清单
- `summary.md` — 汇总统计与失败明细分析
- `frames-samples/` — 每个分类抽样条目的关键帧（全量帧本地保留，未入库以控制仓库体积）

## 已知边界

- 测试验证的是「在浏览器里作为页面运行是否正常动起来」，不覆盖上游 CLI 的完整渲染管线（云渲染、HDR、音轨混音等）。
- 字体回退意味着涉及精确排版宽度的条目（如长度锁定的编辑契约）在无头环境下与正式渲染可能有像素级差异。
- `carousel-vision-*` 系列在无头软件渲染下截图通道超时，已以重试与降级模式记录。

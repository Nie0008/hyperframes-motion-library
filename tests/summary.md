# 全量动效测试汇总

- 测试时间：2026-11-06　框架：`tools/test-harness.js`（无头 Chrome + CDP，方法与垫片见 [README](README.zh.md)）
- 覆盖：**456** 个登记条目
- ✅ 通过：**352**　⚠️ 环境受限：**101**　❌ 失败：**3**

## 通过情况（按类型）

| 类型 | 通过 | 环境受限 | 失败 |
| --- | --- | --- | --- |
| 场景块 | 163/210 | 44 | 3 |
| 组件 | 181/238 | 57 | 0 |
| 示例 | 8/8 | 0 | 0 |

## 环境受限明细（非库缺陷）

- **aurora**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **blob**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **chrome-orb**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **color-wheel**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **falling-lines**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **flowing-gradient**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **fractal-noise**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **frost**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **frost-sequence-camera-orbit**（block）：WebGPU 多轨道 rig（源码声明 requires-webgpu），本环境 WebGPU 初始化失败（Frost initialization/render failed）
- **gabor-noise**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **godrays**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **goo**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **heatmap**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **hologram**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **holographic**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **lens-flare**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **light-edge**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **liquid-metal**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **marble**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **mesh-gradient**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **nebula**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **obsidian**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **plasma**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **plastic**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **prism**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **ripples**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **sine-wave**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **spiral**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **strands**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **stripes**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **sun-burst**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **swirl**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **thin-film**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **us-map**（block）：运行时从 CDN fetch topojson 地理数据，无头测试环境未取回数据，地图静止
- **us-map-flow**（block）：运行时从 CDN fetch topojson 地理数据，无头测试环境未取回数据，地图静止
- **vfx-liquid-background**（block）：依赖 three.js WebGL 渲染（源码引 three@0.147），无头软件渲染下 WebGL 不可用，画布静止
- **vfx-portal**（block）：依赖 three.js WebGL 渲染（源码引 three@0.147），无头软件渲染下 WebGL 不可用，画布静止
- **vfx-shatter**（block）：使用 GPU Canvas API（drawElementImage 报 InvalidStateError），无头软件渲染不支持
- **vfx-text-cursor**（block）：页面渲染过重导致无头截图通道超时（软件渲染限制）
- **voronoi**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **water**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **waveform**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **world-map**（block）：运行时从 CDN fetch topojson 地理数据，无头测试环境未取回数据，地图静止
- **worley-noise**（block）：依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失）
- **ascii-render-pass**（component）：片段依赖宿主提供的挂载 DOM（独立解包后 querySelector 为 null 报错），需完整运行时验证
- **avatar-cloud**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **beat-accent**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **beat-timeline**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **before-after-wipe**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **browser-device-stage**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **camera-scan-gate**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **caption-camera-follow**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **code-terminal-run**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **comparison-split**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **cursor-context-menu**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **cursor-drag-drop**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **cursor-glyph-trail**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **cursor-marquee-select**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **cursor-text-select**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **cursor-zoom-follow**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **curtain-reveal**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **cut-the-curve**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **device-frame-stage**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **echo-trail**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **facet-morph**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **filmed-screen**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **grade-split-reveal**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **halftone-dissolve**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **ink-bleed-reveal**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **iris-reveal**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **light-sweep-pass**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **logo-wall**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **modal-morph**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **morph-swap**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **multiplayer-cursors**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **native-notification-pop**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **notification-pileup**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **ordered-dither-pass**（component）：片段依赖宿主提供的挂载 DOM（独立解包后 querySelector 为 null 报错），需完整运行时验证
- **overwhelm-surround**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **pan-stations**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **paper-collage-reveal**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **particle-image-reveal**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **pull-to-refresh**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **rgb-glitch-text**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **screen-flow-carousel**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **scroll-camera-story**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **scroll-feed**（component）：片段为宿主驱动形态（独立解包后报语法/依赖错误），需完整运行时验证
- **segmentation-flood**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **split-tilt-cards**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **spring-stack-shuffle**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **stagger-cascade**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **telemetry-hud**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **texture-mask-text**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **toggle-flip**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **torn-paper-rip**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **typed-prompt**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **ui-focus-zoom**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **variable-axis-type**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **vector-editor-rig**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **whip-pan-cut**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画
- **wordmark-tiles**（component）：条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画

## 失败明细（需要跟进）

- **editorial-flash-overlay**（block）：editorial-flash-overlay.html: 帧无变化; 无任何文件呈现动画证据
- **glass-shard-title**（block）：glass-shard-title.html: 帧无变化; JS错误:Event; 无任何文件呈现动画证据; 存在JS错误
- **snow**（block）：snow.html: 帧无变化; 无任何文件呈现动画证据
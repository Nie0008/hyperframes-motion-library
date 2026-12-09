# HyperFrames 动效库 · 中文分类与模板库

把 [HeyGen HyperFrames](https://github.com/heygen-com/hyperframes) 上游动效库（基线提交 `b56e2c03669cc0515209b0f886594b36867eab02`）的 **210 个场景块、238 个组件、8+1 个示例工程**逐项读完源码，建立中文分类、标签与使用说明；在此之上构建了 5 个开箱即用的中文视频模板，并在本机对全部条目做了无头浏览器实测。

## 目录导航

| 目录 | 内容 |
| --- | --- |
| [`catalog/`](catalog/README.zh.md) | 中文分类成果：`catalog.md` 主目录（457 张条目卡）、`index-by-scenario.md` 场景索引、`catalog.json` 结构化数据（含测试结果） |
| [`templates/`](templates/README.zh.md) | 5 个可运行模板工程（口播讲解 / 产品介绍 / 步骤教程 / 数据展示 / 品牌片头），每个含中文使用说明与渲染命令 |
| [`tools/`](tools/) | `test-harness.js` 逐项动效测试框架、`render-video.js` 单文件渲染器（均为零 npm 依赖，Node ≥22 + Chrome + ffmpeg） |
| [`tests/`](tests/README.zh.md) | 全量测试方法说明、456 条结果数据（`results.jsonl`）、失败原因分析与抽样截图 |
| [`upstream/`](upstream/) | 上游源码完整快照（工作区，不含 .git）。原始许可与第三方素材信息见 [`NOTICE.md`](NOTICE.md) 与上游 `LICENSE`、`CREDITS.md` |

## 快速开始

```bash
# 浏览分类
open catalog/catalog.md

# 预览一个模板
open templates/data-story/compositions/main.html

# 改文案（编辑 main.html 顶部 data-composition-variables 的 default）后渲染 mp4
node tools/render-video.js --html templates/data-story/compositions/main.html --out /tmp/demo.mp4 --fps 30

# 重跑全量动效测试（约 30 分钟）
node tools/test-harness.js --manifest tests/metadata.jsonl --root . --outdir /tmp/hf-test
```

## 数字一览（2026-11-06 实测）

- 覆盖：457 条目（210 场景块 + 238 组件 + 9 示例目录，其中 path-traced-3d 未登记进上游 registry.json，已单列）
- 分类：16 个中文一级分类，454 条高置信、3 条中置信、0 条低置信
- 测试：在无头 Chrome + CDP 环境下逐项实测，通过/失败/受限明细见 `tests/`
- 模板：5 个全部实测通过并渲染出 mp4

## 环境说明（复现须知）

- 本仓库的 `upstream/` 为上游基线提交的完整工作区快照（不含 `.git` 历史）。
- 若当前网络直连 `fonts.googleapis.com` 不可达而 `cdn.jsdelivr.net` 可达，测试框架已对 Google Fonts 做了快速失败垫片（字体回退系统栈）。
- 无头测试垫片说明（为什么有些条目在独立浏览器里需要它们）：见 `tests/README.zh.md`。
- 部分条目依赖 WebGPU（16 个 shaders.com 着色器块等）或宿主视频占位符（4 个风格示例），在无头环境中标注为「环境受限」，不视为库缺陷。

# NOTICE — 来源与许可

## 上游项目

- 项目：**HyperFrames**（HeyGen）
- 仓库：https://github.com/heygen-com/hyperframes
- 快照基线提交：`b56e2c03669cc0515209b0f886594b36867eab02`（2026-11-06 02:10 UTC，main）
- 快照方式：`upstream/` 为该提交的完整工作区快照（不含上游 `.git` 历史）。
- 许可：上游 `upstream/LICENSE`；贡献者名单见上游 `CREDITS.md`。本仓库对上游代码**未做任何修改**，`catalog/`、`templates/`、`tools/`、`tests/` 均为新增原创内容。
- 部分条目在 registry-item.json 中标注了原作者（如 `Tugra Avci` 等），已在 `catalog/catalog.json` 的 `upstream.author` 字段逐条保留。

## 第三方素材与运行时依赖

- **GSAP 3.14.2**：上游条目经 `cdn.jsdelivr.net` 引用，其许可见 GreenSock 官方（标准许可）。上游 `lib/shaders.iife.js`（shaders.com 系列）随上游仓库分发，许可遵上游。
- **Google Fonts**：约 150 个条目引用 Google Fonts（Inter、DM Sans、Roboto Flex、Caveat、Permanent Marker 等），字体许可为 OFL/Apache 等，见各字体官方仓库；少量条目（如 `code-slice-hero`、`chatgpt-exchange`）已将字体文件（OFL）内嵌随上游分发。
- **运行时数据**：`us-map`/`us-map-bubble`/`us-map-heatmap` 运行时从 CDN 拉取 topojson；`kinetic-type` 示例引用 S3 上的示例视频；这些属于上游素材的运行时引用，未随本仓库再分发。
- **four style examples（play-mode/swiss-grid/vignelli/warm-grain）** 使用 `__VIDEO_SRC__` 视频占位符，正式使用时替换为你自己的素材。

## 本仓库新增内容的边界

- `catalog/`、`templates/`、`tools/`、`tests/` 中的所有文字与代码为对上游 API/规范的中文整理与原创实现，不含任何私人凭据、私人录音或无关项目文件。
- 测试截图（`tests/frames-samples/`、`templates/*/renders/`）均为上游条目与模板在无头浏览器中的渲染结果，仅用于验证记录。
- 上游商标、品牌名（HyperFrames、HeyGen 及条目内出现的品牌占位）归各自权利人所有；条目内的品牌元素均为演示用占位图形。

# 口播讲解模板 · talking-head-explainer

**一句话**：讲解人占位卡（声波动效）+ 三要点卡 + 逐句字幕 + 关键词水印 + 总结 CTA，26 秒口播视频的图形层模板。

## 基本信息

| 项 | 值 |
| --- | --- |
| 画布 | 1920×1080（16:9 横版） |
| 时长 | 26 秒 |
| 依赖 | GSAP 3.14.2（jsdelivr CDN）、系统中文黑体 |
| 素材 | 无需外部素材；预留真人视频替换位（左侧头像卡） |

## 适用场景

- 知识/经验分享口播视频的图文层（配画外音或真人出镜抠像叠加）
- 观点输出类短视频（小红书/视频号 16:9 版本）
- 播客金句剪辑的卡片层

## 可编辑变量（18 个，摘要）

- 内容：`headline` 开场标题 / `speakerName` `speakerRole` 讲解人 / `p1` `p2` `p3` 三要点 / `k1` `k2` `k3` 三关键词水印 / `c1`–`c6` 六句字幕 / `conclusion` 总结 / `cta` 行动号召
- 样式：`accent` 强调色（默认红 `#ef4444`）、`ground` 背景色（默认 `#131316`）

## 字幕时间轴

每句字幕窗口 3.6s：从 2.6s 起，依次 c1→c6（2.6 / 6.2 / 9.8 / 13.4 / 17.0 / 20.6）。配音时按此节奏写稿（每句 ≈ 10-14 个字）。

要点与关键词分段：段1 2.4–8.6（要点1+关键词1）、段2 8.6–14.8、段3 14.8–21、总结+CTA 21–26。

## 修改与渲染

```bash
# 预览
open templates/talking-head-explainer/compositions/main.html

# 渲染
node tools/render-video.js \
  --html templates/talking-head-explainer/compositions/main.html \
  --out renders/talking-head-explainer.mp4 --fps 30
```

## 与真人视频合成

1. 用 ffmpeg 把真人绿幕/抠像视频垫在本模板图层下：
   `ffmpeg -i talking.mp4 -i overlay.mp4 -filter_complex "[0:v][1:v]overlay" out.mp4`
2. 或把左侧 `#th-speaker` 整块删除（`display:none`），腾出全屏给真人出镜，仅保留字幕与要点。

## 编辑契约

- 只改变量 default；字幕条/要点卡/时间线阶段是保护元素。
- 修改字幕句数需要同步改时间线脚本中 `capWindows` 与 `showCaption` 调用（属于改源码，需自担回归验证）。

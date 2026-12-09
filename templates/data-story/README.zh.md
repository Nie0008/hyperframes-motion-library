# 数据展示模板 · data-story

**一句话**：报告标题 → 核心数字滚动 → 柱状图增长 → 趋势折线 → 结论卡，20 秒四段式数据叙事，适合季报解读、产品数据背书、复盘汇报的图层数据段。

## 基本信息

| 项 | 值 |
| --- | --- |
| 画布 | 1920×1080（16:9 横版） |
| 时长 | 20 秒（`data-duration="20"`） |
| 依赖 | GSAP 3.14.2（jsdelivr CDN）、系统中文黑体（PingFang SC / 微软雅黑回退） |
| 素材 | 无需任何外部素材，纯内置 SVG/CSS 图形 |
| 分辨率适配 | 竖版可改 `data-width="1080" data-height="1920"` 并调整各幕布局 |

## 适用场景

- 季度/月度经营数据播报的图层数据段
- 产品发布会增长数字展示
- 教程/分享中的"数据说话"论证段
- 口播视频里口播者说到数据时的全屏插卡

## 文件结构

```
data-story/
├── compositions/main.html   # 模板本体（独立可运行的 HyperFrames 合成）
└── README.zh.md             # 本说明
```

## 可编辑变量（data-composition-variables）

| 变量 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `reportTitle` | 文本 | 2026 Q3 增长报告 | 开场大标题，建议 ≤12 字 |
| `bigNumber` | 文本 | 128 | 核心数字（不含单位） |
| `bigNumberUnit` | 文本 | % | 数字后缀：%/万/倍 |
| `bigLabel` | 文本 | 营收同比增速 | 指标名称 |
| `bars` | JSON | `[35, 52, 44, 78, 96]` | 柱状图 5 个数值（0-100） |
| `barLabel` | 文本 | 近五期环比走势 | 柱状图小标题 |
| `lineLabel` | 文本 | 活跃用户趋势 | 折线小标题 |
| `conclusion` | 文本 | 增长动能强劲，第四季度将持续投入 | 结论卡一句话 |
| `source` | 文本 | 数据来源：内部经营分析 | 底部来源注 |
| `accent` | 颜色 | `#2563eb` | 唯一强调色（数字/柱体/折线） |
| `ground` | 颜色 | `#0b1020` | 背景色 |

## 修改方式（三选一）

1. **直接改 HTML**：打开 `compositions/main.html`，改 `<html data-composition-variables='[...]'>` 里对应变量的 `"default"` 值。只改变量值，不要动 DOM 结构、类名、时间线脚本。
2. **宿主合成挂载**：作为子合成通过 `data-composition-src` 挂进宿主 `index.html`，在挂载点用 `data-variable-values='{"reportTitle":"新标题"}'` 传值（只传要改的）。
3. **HyperFrames CLI**（如已安装）：`set_template_variable_defaults` 写入新默认值后 `validate`。

## 预览与渲染（已验证）

```bash
# 浏览器直接预览（动画自动播放一轮）
open templates/data-story/compositions/main.html

# 渲染 mp4（20s/30fps，约 600 帧，约 3-5 分钟）
node tools/render-video.js \
  --html templates/data-story/compositions/main.html \
  --out renders/data-story.mp4 --fps 30
```

依赖：Chrome（无头）+ ffmpeg。渲染器按 `window.__timelines` 逐帧 seek，输出与时间轴严格对齐。

## 段落时间轴（改文案后校对节奏用）

| 时间 | 内容 |
| --- | --- |
| 0 – 2.8s | 标题幕：kicker + 大标题 + 强调线 |
| 2.8 – 8s | 核心数字滚动（1.6s 滚动 + hold） |
| 8 – 13.5s | 柱状图：标题入、逐柱生长、数值浮现 |
| 13.5 – 17.5s | 折线：画线 1.6s、面积渐显、末点弹出 |
| 17.5 – 20s | 结论卡 + 勾选 + 来源注 |

## 上游可搭配组件（见 catalog/）

- 数字滚动强调：`count-up`（组件）
- 图表叙事整段：`chart-story`（组件）、`bar-chart-race`（场景块）、`nyt-graph`（示例工程）
- 结论/引言强调：`titlecard-lockup`（组件）

## 编辑契约（重要）

- 只改声明的变量；不要改保护元素：卡片圆角、时间线阶段划分、缓动、时长标记（末尾 `tl.set({}, {}, 20)`）。
- `bars` 数值建议保持在 0–100 区间；超出会截断显示。
- 中文字符宽度与默认文案差 ±20% 以内最稳，超长会溢出画布。

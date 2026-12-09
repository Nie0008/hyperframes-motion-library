# 产品介绍模板 · product-intro

**一句话**：竖版社媒产品介绍：品牌+产品名逐字入场 → 手机框内产品界面演示 → 三卖点 → 数据背书 → CTA，20 秒。

## 基本信息

| 项 | 值 |
| --- | --- |
| 画布 | 1080×1920（9:16 竖版，抖音/视频号/小红书视频） |
| 时长 | 20 秒 |
| 依赖 | GSAP 3.14.2（jsdelivr CDN）、系统中文黑体 |
| 素材 | 无需外部素材（内置手机 mock 与抽象 UI 图形） |

## 适用场景

- App/工具类产品竖版介绍片
- 电商带货视频的产品功能段
- 发布会产品预热短视频

## 可编辑变量（13 个）

- 内容：`brand` 品牌名 / `product` 产品名 / `tagline` 一句话卖点 / `f1` `f2` `f3` 三卖点 / `statValue` 背书数字 / `statLabel` 背书说明 / `cta` 按钮文案
- 样式：`accent` 强调色（默认绿 `#10b981`）、`ground` 背景色

## 段落时间轴

| 时间 | 内容 |
| --- | --- |
| 0 – 2.2s | 品牌名淡入 + 产品名逐字升起 + 一句话卖点 |
| 2.2 – 8s | 手机 mock 滑入 + UI 元素生长 + 扫光 |
| 8 – 13.6s | 三卖点卡依次上滑（每条 1.7s 间隔） |
| 13.6 – 16.6s | 数据背书数字弹出 |
| 16.6 – 20s | CTA 按钮 + 高光扫过 |

## 修改与渲染

```bash
open templates/product-intro/compositions/main.html   # 浏览器预览
node tools/render-video.js \
  --html templates/product-intro/compositions/main.html \
  --out renders/product-intro.mp4 --fps 30
```

## 替换手机 mock 为真实截图

把 `#pi-phone` 内的 `.pi-ui-*` 占位元素替换为 `<img src="截图路径" style="position:absolute;inset:60px;border-radius:28px;object-fit:cover">`，并保持时间线不变。截图与模板同目录存放，相对路径引用。

## 编辑契约

- 只改变量 default；手机框、卖点卡布局、时间线阶段为保护元素。
- 产品名 ≤14 字、卖点 ≤14 字，超出会挤压手机 mock 区域。

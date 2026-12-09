# 品牌片头模板 · brand-opener

**一句话**：字母标旋转入场 → 品牌名逐字升起 → 标语淡入 → 光扫 → 收黑，8 秒品牌开场。

## 基本信息

| 项 | 值 |
| --- | --- |
| 画布 | 1920×1080（16:9 横版） |
| 时长 | 8 秒 |
| 依赖 | GSAP 3.14.2（jsdelivr CDN）、系统字体 |
| 素材 | 无需外部素材（内置字母标、装饰环、光扫） |

## 适用场景

- 系列)视频统一片头
- 课程/播客开场
- 品牌宣传片的起幕

## 可编辑变量（5 个）

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `monogram` | N | 字母标 1-2 字符 |
| `brand` | NIE STUDIO | 品牌名（逐字入场） |
| `tagline` | 让每一个画面都有节奏 | 标语（字距拉开） |
| `accent` | `#f59e0b` | 强调色 |
| `ground` | `#101014` | 背景色 |

## 段落时间轴

0-1.4 字母标旋转弹入 → 1.2-2.4 品牌名逐字升起 + 装饰线 → 2.6-3.4 标语淡入 → 3.4-4.2 光扫 → 4.4-6.8 呼吸 hold → 7-8 收黑。

## 修改与渲染

```bash
open templates/brand-opener/compositions/main.html
node tools/render-video.js \
  --html templates/brand-opener/compositions/main.html \
  --out renders/brand-opener.mp4 --fps 30
```

## 换成 Logo 图片

把 `#bo-mark` 的文字内容换成 `<img>`（同目录放 logo.png，高 120px 左右），时间线不变。

## 编辑契约

- 只改变量 default；入场顺序、光扫、收黑为保护元素。
- 品牌名过长（>12 字符）会压缩逐字间隔，建议精简或改两行。

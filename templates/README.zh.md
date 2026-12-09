# 场景模板库 · Templates

基于上游 HyperFrames registry 组件/场景块的编写规范（`data-composition-variables` + 单一 paused timeline + `window.__timelines` 注册 + 确定性 seek）构建的**开箱即用中文视频模板**。每个模板都是独立可运行的工程：浏览器直接打开即可预览，`tools/render-video.js` 一条命令渲染成 mp4。

## 模板列表（5 个，全部在无头 Chrome 实测通过）

| 模板 | 目录 | 画布 | 时长 | 场景 |
| --- | --- | --- | --- | --- |
| 口播讲解 | `talking-head-explainer/` | 1920×1080 | 26s | 知识分享口播、观点短视频的图文层；讲解人占位卡可替换真人视频 |
| 产品介绍 | `product-intro/` | 1080×1920 | 20s | 竖版社媒产品片：手机 mock 演示、三卖点、数据背书、CTA |
| 步骤教程 | `tutorial/` | 1920×1080 | 24s | 三步软件教程：进度演示、光标点击、勾选清单、完成卡 |
| 数据展示 | `data-story/` | 1920×1080 | 20s | 数据叙事：标题→数字滚动→柱状图→趋势线→结论 |
| 品牌片头 | `brand-opener/` | 1920×1080 | 8s | 统一片头：字母标+品牌名逐字入场+光扫收黑 |

## 快速使用

```bash
cd hyperframes-motion-library

# 1. 预览（任选一个模板）
open templates/data-story/compositions/main.html

# 2. 改文案：编辑 main.html 顶部 data-composition-variables 的 default 值
#    （每个模板的 README.zh.md 有完整变量表）

# 3. 渲染 mp4（需要 Chrome 与 ffmpeg）
node tools/render-video.js \
  --html templates/data-story/compositions/main.html \
  --out renders/data-story.mp4 --fps 30
```

## 公共约定

- **变量驱动**：所有文案/配色都是 `<html data-composition-variables>` 声明的变量，改 `default` 即生效，与上游 registry 的模板契约一致。
- **确定性时间线**：每个合成注册唯一 `gsap.timeline({paused:true})` 到 `window.__timelines["<合成id>"]`，无随机、无时钟依赖，可逐帧 seek（渲染器与上游 CLI 均可驱动）。
- **中文优先**：字体走系统中文黑体栈（PingFang SC → 微软雅黑 → 系统回退），无网络字体依赖；GSAP 3.14.2 来自 jsdelivr CDN（实测可直连）。
- **占位素材**：内置图形全部为「ink 透明度阶梯 + 单一 accent」的占位风格（与上游 placeholder-material 规范一致），正式使用时替换为真实素材。

## 与上游 registry 的关系

模板大量参考上游场景块的写法（变量声明格式、时长标记、幕切换用 visibility 等），并复用其视觉语言。需要更多花样时，从 `catalog/` 按场景检索上游 210 个场景块与 238 个组件，用 `data-composition-src` 挂载组合进模板（组件挂载契约见 catalog 组件条目的 usageZh）。

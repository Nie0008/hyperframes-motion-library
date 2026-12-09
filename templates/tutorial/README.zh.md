# 步骤教程模板 · tutorial

**一句话**：三步式教程：标题 → 步骤 1（进度条）→ 步骤 2（光标点击）→ 步骤 3（勾选清单）→ 完成卡，24 秒，浅色教学风。

## 基本信息

| 项 | 值 |
| --- | --- |
| 画布 | 1920×1080（16:9 横版） |
| 时长 | 24 秒 |
| 依赖 | GSAP 3.14.2（jsdelivr CDN）、系统中文黑体 |
| 素材 | 无需外部素材（内置窗口 mock、进度条、勾选清单、光标） |

## 适用场景

- 软件操作三步教程的讲解图层（配口播）
- 功能上线公告的步骤说明
- SOP/流程演示短视频

## 可编辑变量（13 个）

- 内容：`title` 教程标题 / `step1Title` `step1Desc` … `step3Desc` 三步名称与说明 / `tip` 提示条
- 样式：`accent` 强调色（默认靛蓝 `#6366f1`）、`ground` 背景色（默认浅灰 `#f6f7fb`）

## 段落时间轴

| 时间 | 内容 |
| --- | --- |
| 0 – 2.2s | 标题幕 |
| 2.2 – 8.6s | 步骤 1：编号弹入 + 屏幕进度条走满（导入演示） |
| 8.6 – 15s | 步骤 2：光标滑入点击 + 进度到 88%（识别演示） |
| 15 – 21s | 步骤 3：三行勾选清单逐项打勾 + 底部提示条 |
| 21 – 24s | 完成卡：勾徽章画线 + 「完成！」 |

## 修改与渲染

```bash
open templates/tutorial/compositions/main.html
node tools/render-video.js \
  --html templates/tutorial/compositions/main.html \
  --out renders/tutorial.mp4 --fps 30
```

## 扩展为真实屏幕录制

把 `#tu-screen` 内的 mock 元素换成 `<video src="录屏.mp4">`（去掉 `data-start`，时长由宿主控制），mock 时间线继续在录屏上方叠加标注即可。

## 编辑契约

- 只改变量 default；步骤编号、屏幕 mock、勾选动画为保护元素。
- 三步结构固定；需要 4 步以上时复制 `tu-scene-s2` 结构并自行扩时间线（属于改源码，需回归验证）。

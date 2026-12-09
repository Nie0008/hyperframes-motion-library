# 分类说明 · catalog/

## 收录范围与核对

- 收录上游 `registry/` 下 **全部 456 个登记条目**（registry.json 清单逐条对照，零缺失）+ 1 个未登记目录 `path-traced-3d`（单列并标注）。
- 每条目的信息来自**源码逐项阅读**：`registry-item.json`（官方元数据）+ 条目 HTML（DOM 结构与 GSAP 时间线，核实视觉机制）+ `TEMPLATE.md` 编辑契约（如有）+ `docs/catalog/` 官方文档页（如有）。`summaryZh` 全部基于源码实际动画描述，不是名称直译。

## 中文分类体系（16 类）

| 分类 | 收录什么 |
| --- | --- |
| 数据图表 | 图表动画、数字计数、排名竞赛、统计展示 |
| 文字标题 | kinetic typography、标题卡、字幕、打字/乱码/逐字动效 |
| 转场过渡 | 场景切换、擦除、变形、whip pan 等过渡原语与演示 |
| UI设备模拟 | 手机/浏览器/聊天/通知等 mock 界面场景 |
| 产品展示 | 设备展示、app 介绍、功能演示 |
| 品牌片头片尾 | logo sting、开场/收尾卡 |
| 背景氛围 | 渐变、粒子、着色器、纹理等垫底动效 |
| 微交互组件 | badge、光标、按钮反馈等组件级小动效 |
| 人物头像 | 头像墙、人物占位、avatar 交互 |
| 时间线流程 | 步骤、路线图、流程、列表、对比 |
| 社媒营销 | 广告模板、钩子、CTA、平台卡片（X/TikTok/Reddit…） |
| 音频节拍 | 音频驱动、节拍同步、可视化 |
| 引用证言 | 引言卡、评价、口碑展示 |
| 地图地点 | 地图、地点标注、旅程展示 |
| 特效质感 | glitch、胶片颗粒、CRT、故障、辉光等质感 |
| 其他 | 无法归入以上类别的条目 |

> 分类判据：优先按「使用时承担的角色」而非实现技术（一个 WebGPU 背景归"背景氛围"而非特效质感，视其在场景中的用途）。

## 字段说明（catalog.json）

每条目：`name/type/categoryZh/titleZh/summaryZh/scenariosZh/notForZh/tagsZh/assetsZh/depsZh/durationSec/dims/usageZh/varsZh/cautionZh/confidence` + `upstream`（目录/作者/注册时长尺寸/文件清单）+ `test`（本机实测结果，见 tests/）。

- `confidence`：high=源码与文档齐全且相互印证；medium=个别声明与源码有出入（如变量缺失、资产未随仓库分发），已在 cautionZh 说明。
- `scenariosZh` 采用受控词表（口播讲解/产品介绍/教程演示/数据展示…18 个），便于过滤检索。

## 维护

上游更新后：重新同步 `upstream/`，重跑 `tools/extract-metadata.js` → 修订类目 → 重跑 `tools/test-harness.js` → 重新生成 `catalog.md` / `index-by-scenario.md` / `catalog.json`。

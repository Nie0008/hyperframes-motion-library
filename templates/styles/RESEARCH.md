# 模板样式调研笔记（RESEARCH）

> 调研日期：2026-11-07。方法：读文档与源码 + 实际观看演示视频。凡未实际观看的案例，逐条注明。

## 1. adunext/adu-motion-video（Skill，HEAD 4a52ae2，已读全文）

**实际读到的做法与适用理由：**
- **完整场景编舞**：一个场景 = 12+ 元素按 cue 协同（标题/容器/错峰分发/连线绘制/光点飞行/印章/镜头推拉/音效落点），适配时"受保护动作窗原速、停留区可伸展"。适用理由：这直接回答了"一个画面如何分工组合"——把场景当句子而非把组件当词。
- **表达关系→完整组** 的选型表（adaptive-composition.md）：主张→方法→分发→回应、证据→聚焦、拆解→归纳等，每种关系列出必备阶段与固定数量。适用理由：这是"AI 何时选哪种场景"的可检查契约（intents/requiredPhases/cardinality）。
- **节奏诊断信号**：adjacent-scene-repeat / repeated-scene-cycle / dominant-scene / repeated-effect-family / extended-reading-hold。适用理由：可机器化自查"反复用同一种上滑"。
- **复用前核对表**：规划器只查结构不查"是否忠于台词"，须人工核对画面与原文一致。
- **人脸窗约定**：小圆窗须保住双眼/嘴/下巴；检测不可用退宽幅固定构图并提示复核——人物框状态的验收标准。

## 2. motiontemplates/385712（Kinetic Tech，0.2.7-open-beta）——**已实际观看 assets/demo.mp4 全片**

实看所见（帧级）：
- **人物框三状态**：开场右侧整栏（≈500×700）→"兼容"场景缩为右上小圆→"对比差异"又回到整栏（圆↔栏交叉溶解切换）；每次切换内容区同步重排。适用：讲解人存在感随场景价值伸缩，数据全屏时人物让位。
- **连接线绕障**：四块名牌落下后连线把四点连成链，字幕明说"避开人物和字幕"——连线走位有明确禁区。
- **整块色场转场**：黑→电蓝→灰→黑，整屏色场在 cut 点切换（不是元素淡出），段落感极强且制作简单。
- **HUD 签名**：四角括号+右上时码+左上章节标签+底部进度刻度贯穿全片，是风格的"签名层"。
- **数据场景**：蓝柱+灰色幽灵柱（前后对比同框），正弦装饰线，章节编号"01 DATA / RELATION"。
- **比例形变场景**：灰场巨字+卡片内 16:9→竖版演示，讲"同一内容多画幅"。
- 未观看：官网 demo 页与其他 62 个模板的逐个演示（只看了此 demo.mp4 与 README/assets 截图合成图）。

## 3. bangtutorial/bang-motion（Skill v1.19.0，MIT，已读 SKILL.md + anti-ppt.md 全文）

**最有价值：反 PPT 机械检验表**（violation→fix，可直接搬进我们的自查）：
- 场景切换必须因"世界/镜头在动"（推穿、whip、色场切换），≥3 个 `<section>` 靠 opacity 点亮 = PPT；
- 每场景 3–5 个元素按短语错峰，最多两级文字（大字主张+一个标签）；
- 视觉主线贯穿（一个持续在场的主体或一个被镜头游走的世界）；
- 背景永动（≥2 层：光晕地平线/网格呼吸/微粒上浮…），但 ≤40 个亮元素、bloom 只给对象不给文字；
- 转场库 ≥2 种且一种有纵深，"一种转场用到底=PPT 换皮"；
- 标题默认无句号、sentence case、重音靠字号/位置/停顿而非全大写+统一 stagger。

适用理由：这些是可 grep/可看帧的硬检查，直接并入我们的验收清单。

## 4. inematds/remotion-templates（81 个 MIT 组件模板，已读 README+目录，未逐个跑 React 预览——如实说明）

- **组件分类法**：Charts & Data(9)/Text/Intro→Outro/Cinematic/Background/Transition…每个模板=自包含 React 组件，只用 useCurrentFrame/interpolate/spring。
- **生态位映射**：skill-videoprodutor 把节拍映射到组件类（hook→Intro/Title，point→Text/Charts，broll→Image/Cinematic，cta→End Card）。适用理由：这正是"AI 按内容选组件"的现成词汇表，我们的场景组合指南采用同构映射（主张→Hook 场景、观点→Point 场景…）。
- 在线 Demo 站 reactvideoeditor.com/remotion-templates 存在，本次**未实际逐个观看**。

## 5. heygen-com/hyperframes（基线 b56e2c0，前期已全量读过 registry 456 条目）

- `data-composition-variables` + 单一 paused timeline + `__timelines` 注册 + 确定性 seek：模板可被官方 CLI/我们的渲染器驱动；
- 组件挂载契约（clip + data-composition-src + data-variable-values）与占位素材规范（ink 透明度阶梯+单一 accent）；
- CATALOG.md 的 group/what/use_when/avoid_when 写法 → 我们每个场景蓝图照此登记。

## 6. 对三套样式的直接推论（调研→设计映射）

| 调研发现 | 落进设计 |
| --- | --- |
| 385712 人物框三状态 + 内容重排 | 三套样式各用**不同人物框策略**：S1 左栏→数据幕缩为小圆；S2 右下圆章常驻、数据幕变角落印章；S3 右上贴纸框、数据幕"甩出"离场 |
| 385712 整块色场转场 / anti-ppt 转场≥2种 | S2 用色场切换、S3 用贴纸拍上+甩出、S1 用推穿+HUD 章节卡；全库禁"只有一种转场" |
| anti-ppt：场景必须因世界在动而切换 | 每个转场都带位移/纵深/色场，不用裸 opacity |
| anti-ppt：背景 ≥2 层永动 | S1 光斑+网格呼吸；S2 纸纹+光影缓移；S3 斜纹+漂浮贴纸点 |
| adu 节奏信号 | 验收清单加"相邻场景不同构、同一入场家族不连用三次" |
| remotion 节拍→组件映射 | 样式选择指南按 内容关系→场景蓝图→样式 实现 |
| 385712 HUD 签名 | S1 专属：四角括号+时码+章节标签 |

## 7. 未能实际观看/未证实的（如实）

- 385712 其余 62 模板逐个演示、motiontemplates/all 内其他作者模板的 demo 视频未逐一观看（读了 CATALOG 结构）；
- remotion-templates 的 81 组件未逐一跑 React 预览（在线 Demo 站未访问）；
- 各项目 GitHub star 数只作活跃度参考，**不作为"爆款规律"证据**；本调研未引用任何点赞量/传播数据。

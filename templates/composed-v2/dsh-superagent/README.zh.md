# dsh-superagent 项目讲解视频 · 制作工程

成片 `renders/dsh-superagent.mp4`：1920×1080 / 30fps / **84 秒** / 中文配音+字幕。
主题：DeepSeek 开源的超级智能体原型 [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype)。
制作方法：`docs/scene-composition-method.md`（场景组合工作法 v2），本工程为该方法的第一个**完整时长**实测案例。

## 文件结构

```
dsh-superagent/
├── compositions/main.html      # 六幕合成（唯一可编辑源；84s 时间线全部内嵌）
├── assets/audio/               # 配音（edge-tts 云希 +15%，逐段 mp3 + 词级时间戳 + timeline.json）
├── renders/dsh-superagent.mp4  # 最终成片（音画合成）
├── renders/dsh-superagent-silent.mp4  # 无声画面版（便于单独重配）
└── README.zh.md
```

分镜与动效选择说明：`storyboard.md`（六幕表、论据族交接、对齐方式、数据来源）。

## 重新制作/改文案的步骤

1. 改文案：编辑 `compositions/main.html` 顶部 `data-composition-variables`（帽标/仓库名/星标数/配色），字幕在 `CAPS` 数组（每条 [start, end, 文本]）。
2. 换配音：重跑逐段 TTS（见 storyboard.md 工具链），更新 `timeline.json` 与 `CAPS` 窗口、场景边界时间。
3. 渲染+合成：

```bash
node tools/render-video.js \
  --html templates/composed-v2/dsh-superagent/compositions/main.html \
  --out templates/composed-v2/dsh-superagent/renders/silent.mp4 --fps 30
ffmpeg -y -i renders/silent.mp4 -i assets/audio/voice_full.mp3 \
  -filter_complex "[1:a]adelay=300:all=1,apad[a]" -map 0:v -map "[a]" \
  -c:v copy -c:a aac -b:a 160k -t 84 renders/dsh-superagent.mp4
```

## 内容真实性

- 项目介绍全部来自公开仓库 README 与 docs/000–008（2026-11-07 抓取）
- ★20,254 / Fork 2,352 / MIT / TypeScript / 开源日 2026-10-31 来自 GitHub API（2026-11-07 查询）；增长曲线两端为真实锚点、中间趋势为示意（stargazers 逐日列表接口被仓库方禁用，无法取得逐日史，画面已标注）
- 七节点流水线为 docs/001 原始概念链；"研究原型·非官方产品·代码多由智能体编写"为 README 免责原话
- 人物窗为占位人设（"阿聂·AI 工具链观察"），非真实讲解人；无虚构数据与示意界面

## 实测记录

- L1 机器检查：渲染 2520 帧无缺帧、时长 84.0s 精确、无 JS 错误（timeline-seek 采样通过）
- L2 AI 观感：完整看片 2 轮。第一轮发现 SC3 三卡叠压（间距 bug）已修复重渲；第二轮通过。残余小瑕疵：① SC2 四步节点 4 的标签"回复·Pull Request"折两行；② 星标滚动过程数字快速跳动属正常 count-up 表现
- L3 用户确认：**未做**（请看听后确认；配音为合成音色云希，语速 +15%）

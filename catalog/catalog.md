# HyperFrames 动效库中文分类目录

> 生成时间：2026-11-06　上游基线：[heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)@`b56e2c03669cc0515209b0f886594b36867eab02`　完整源码快照见 `upstream/`。

覆盖 **210 个场景块、238 个组件、9 个示例工程**（含 1 个未在 registry.json 登记的目录：path-traced-3d），每条均经源码逐项阅读核实（用途/场景/标签/素材/依赖/编辑契约），并附 本机无头浏览器实测结果。

## 检索方式

- **按分类浏览**：本文件 16 个分类章节
- **按场景检索**：`index-by-scenario.md`（口播讲解/产品介绍/教程演示/数据展示…）
- **程序化检索**：`catalog.json`（全部字段结构化，含测试结果）
- **组合使用**：模板工程见 `templates/`；上游组件的挂载契约（data-composition-src / data-variable-values）见各组件条目的「使用方式」

| 分类 | 数量 | 分类 | 数量 |
| --- | --- | --- | --- |
| 数据图表 | 18 | 人物头像 | 2 |
| 文字标题 | 96 | 时间线流程 | 8 |
| 转场过渡 | 56 | 社媒营销 | 15 |
| UI设备模拟 | 57 | 音频节拍 | 2 |
| 产品展示 | 43 | 引用证言 | 3 |
| 品牌片头片尾 | 16 | 地图地点 | 8 |
| 背景氛围 | 38 | 特效质感 | 53 |
| 微交互组件 | 41 | 其他 | 1 |

## 数据图表（18）

### 场景块（7）

<a id="block-apple-money-count"></a>
#### 苹果风金额计数（Apple Money Count）（apple-money-count）

- **类型**：场景块　**来源路径**：`registry/blocks/apple-money-count`　**作者**：Stronkter
- **规格**：时长 5s　画布 1920x1080
- **用途**：大号金额从$0线性递增计数到$10,000（约3.2秒），到位瞬间数字变强调绿并叠发光投影、回弹放大到1.06，同时全屏闪过一层绿色泛光；62个钞票/硬币图标（$标记）按黄金角螺旋布点、错峰从中心炸开旋转飞散再淡出；附带本地音效轨随时间线同步播放。
- **适用场景**：数据展示、卖点强调、电商带货、社媒短视频
- **不适用**：金额上限与格式内置（$0-$10,000整数、美元符号），要改数值/货币/小数需动源码函数；无声明变量。
- **标签**：`数字计数` `金融` `动态字体` `音效`
- **所需素材**：无需素材：数字由脚本计数生成，钞票/硬币为内置图形，音效文件已随包内置；金额目标值在脚本常量中改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；本地音频 assets/sfx-production.wav；字体为系统栈。
- **使用方式**：整个HTML合成文件（compositions/apple-money-count.html）；无声明变量，目标金额改脚本内 countState 上限与 formatMoney；5秒时长锁定。
- **本机实测**：✅ 测试通过

<a id="block-bar-chart-race"></a>
#### 条形图竞赛（Bar Chart Race）（bar-chart-race）

- **类型**：场景块　**来源路径**：`registry/blocks/bar-chart-race`
- **规格**：时长 12s　画布 1920x1080
- **用途**：排名条形图随时间序列推进：各条形按插值数据生长、互相超越，排名换位在一个关键帧区间内平滑滑动完成（两条永不错序交叉）；坐标轴随数值攀升自动重标定，强调色始终由当前领先者持有、反超时移交；标题/副标题与期间标签随进度推进，数值前后缀与小数位可配。
- **适用场景**：数据展示、教育科普、新闻播报、卖点强调
- **不适用**：输入是宽表时间序列，不适合无时间维度的静态对比；显示条数与期间数需与数据规模匹配。
- **标签**：`数据` `图表` `排名` `统计`
- **所需素材**：变量里填：标题、副标题、期间标签（逗号分隔）、数据表（每行"名称: v1, v2, ..."，分号也可当行分隔）、显示条数、每期间秒数、数值前后缀与小数位、领先者强调色；无需图片。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体或图片。
- **可编辑变量**（10）：title=标题、subtitle=副标题、periods=期间标签（逗号分隔）、series=数据系列（每行 名称: v1, v2, ...）、barCount=显示条数、periodDuration=每期间秒数、valuePrefix=数值前缀、valueSuffix=数值后缀、valueDecimals=小数位、accent=领先者强调色
- **使用方式**：整个HTML合成文件（compositions/bar-chart-race.html）；全部内容经声明变量注入，变量声明是唯一数据源（宿主缺运行时时会自行解析声明兜底）；总长12秒、每期间秒数可调。
- **本机实测**：✅ 测试通过

<a id="block-data-chart"></a>
#### NYT 风格柱线组合图（data-chart）

- **类型**：场景块　**来源路径**：`registry/blocks/data-chart`
- **规格**：时长 15s　画布 1920x1080
- **用途**：米白底新闻风图表：标题与副标题以 clip-path 从左向右揭出（0-1.4s），图例淡入，5 条网格线错峰显现；6 根灰色柱从基线依次长出（每根间隔 0.5s）并弹出 $xxK 数值标签；随后蓝色折线以 stroke-dash 描线 3 秒画完，折点圆点沿线路径移动，各点百分比标签依次淡入且数字从 0.0% 滚动计数到目标值；最后 Source 行淡入。
- **适用场景**：数据展示、教育科普、新闻播报、口播讲解
- **不适用**：多系列复杂大屏
- **标签**：`data` `chart` `statistics`
- **所需素材**：无需外部素材；数据（月份/营收/转化率数组）写死在源码脚本中，换数据需改源码。
- **依赖**：GSAP 3.14.2（jsdelivr CDN） + Google Fonts（Libre Baskerville、Libre Franklin）
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/data-chart.html）。无运行时变量：标题、副标题、图例与数据数组需在源码 script 顶部直接编辑；时长 15s 固定。
- **注意事项**：数据与文案全部在源码内，无变量入口。
- **本机实测**：✅ 测试通过

<a id="block-exploded-stack"></a>
#### 等距分层爆炸图（exploded-stack）

- **类型**：场景块　**来源路径**：`registry/blocks/exploded-stack`
- **规格**：时长 5s　画布 1920x1080
- **用途**：Three.js 等距视角：4 层圆角板先合拢成一摞，随后沿垂直轴逐层爆开分离，每层右侧同步画出引线并淡入编号+名称标签，保持片刻后回落合拢成循环。左上角显示标题；层板与背景、强调色均可由变量控制。
- **适用场景**：教育科普、产品介绍、数据展示
- **不适用**：超过 4 层的堆叠
- **标签**：`3d-object` `three-js` `webgl` `isometric` `exploded-view` `diagram`
- **所需素材**：无需外部素材；只填 4 层名称与标题文字。
- **依赖**：GSAP 3.14.2（jsdelivr CDN） + three 0.184（jsdelivr +esm）+ RoundedBoxGeometry；fontsource Inter（jsdelivr CDN woff2）
- **可编辑变量**（7）：title=标题、layer_1=顶层名称、layer_2=第 2 层名称、layer_3=第 3 层名称、layer_4=底层名称、accent=强调色、background=背景色
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/exploded-stack.html）。用 title 与 layer_1~layer_4 变量填标题与各层名称（各限 22-32 字符），accent/background 改配色；时长 5s 固定循环。
- **注意事项**：层数固定为 4。
- **本机实测**：✅ 测试通过

<a id="block-mk-line-graph"></a>
#### 极简折线图（Minimal Line Graph）（mk-line-graph）

- **类型**：场景块　**来源路径**：`registry/blocks/mk-line-graph`
- **规格**：时长 7s　画布 1920x1080
- **用途**：极简演示风折线图：1 到 2 条 SVG 系列线用 stroke-dasharray 从左向右画出，数据点圆点沿线逐个弹出，数值标签跟随绘制前沿浮现；暗色基线轴与 x 轴标签先行入场，底部色点图例收尾。数据、系列名、x 标签全部在 CONFIG 配置。
- **适用场景**：数据展示、教育科普、发布会、产品介绍
- **不适用**：需要柱状/饼图等其他图表形态
- **标签**：`折线图` `数据可视化` `SVG` `极简` `图表`
- **所需素材**：无需素材；在脚本 CONFIG 中填 series（名称/数值数组）与 xLabels
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无图片/字体外链
- **使用方式**：整个 HTML 合成文件（compositions/mk-line-graph.html）。无组合变量：CONFIG 改 series 数组（name、color 缺省用主题色、values）、xLabels、showValues、area 绘图区矩形；y 轴自动按最大值 1.15 倍缩放。7s 锁定，第二条系列延迟 0.35s 开始画。
- **注意事项**：改数据要编辑脚本 CONFIG；系列多于两条没有样式保障；数值标签上下错位排列以避免双系列碰撞。
- **本机实测**：✅ 测试通过

<a id="block-mk-progress-stat"></a>
#### 数字滚动统计卡（Count-Up Stat Card）（mk-progress-stat）

- **类型**：场景块　**来源路径**：`registry/blocks/mk-progress-stat`
- **规格**：时长 7s　画布 1920x1080
- **用途**：大数字统计卡：数值从 0 计数滚动到目标值，下方细进度条按 value/max 比例填充，上方为标签、下方为说明文字；整组淡入上浮、结尾淡出。支持浅/深两套皮肤，位置可指定或居中。
- **适用场景**：数据展示、卖点强调、发布会、教育科普
- **不适用**：多维数据对比（单指标设计）
- **标签**：`统计卡` `数字滚动` `进度条` `数据可视化` `极简`
- **所需素材**：无需素材；数值、后缀、标签、说明、max 在脚本 CONFIG 中配置
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无字体外链
- **使用方式**：整个 HTML 合成文件（compositions/mk-progress-stat.html）。无组合变量：CONFIG 改 value、suffix（如 % 或 K）、label、caption、max、trackWidth、x/y（null 居中）、scheme。7s 锁定，0.5s 起计数与进度条同时动。
- **注意事项**：改数字要编辑脚本 CONFIG；进度条填充比例由 value/max 决定，max 小于 value 会溢出轨道。
- **本机实测**：✅ 测试通过

<a id="block-week-in-merges"></a>
#### 一周合并榜（Week in Merges）（week-in-merges）

- **类型**：场景块　**来源路径**：`registry/blocks/week-in-merges`
- **规格**：时长 16s　画布 1080x1350
- **用途**：工程师合并 PR 排行榜（竖版 1080x1350）：每行为作者名+合并数+头像，头像在各自泳道内左右往返弹跳，弹跳速度与合并数成正比（榜首最快，零合并者保持最低速），领先者头像带描边；行数据由 rows 变量（JSON 数组：name/merges/avatar）驱动，最多 12 行按合并数降序绘制，超出行数汇总为 overflow 行；运动为闭式纯函数渲染，可精确逐帧 seek。
- **适用场景**：数据展示、招聘、新闻播报、社媒短视频
- **不适用**：与工程/PR 无关的通用排行榜（文案绑定 merges 语义）
- **标签**：`数据` `图表` `排行` `排行榜` `团队`
- **所需素材**：可选提供作者头像 URL（rows 内 avatar 字段，留空自动用姓名首字母色块）；眉题/标题/周期/总数/脚注/来源均为变量。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；系统字体栈；头像图为外链时需可访问。
- **可编辑变量**（9）：eyebrow=眉题、title=标题、period=统计周期、total=总数、footer=脚注、source=来源行、rows=行数据（JSON：name/merges/avatar）、rows_max=最多绘制行数、overflow=溢出行文案
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/week-in-merges.html 后嵌入工程；9 个变量全部经 data-composition-variables 暴露，改 rows JSON 即换数据；16 秒为整段连续运动，长度由 data-duration 锁定。
- **注意事项**：竖版专用尺寸；avatar 为空时用首字母色块，填 URL 时注意跨域与加载时机。
- **本机实测**：✅ 测试通过

### 组件（10）

<a id="component-animated-bar-chart"></a>
#### 动效柱状图卡片（animated-bar-chart）

- **类型**：组件　**来源路径**：`registry/components/animated-bar-chart`
- **规格**：画布 760×420（CSS 固定卡片）
- **用途**：一张 760×420 白色圆角数据卡片：顶部标题与 +42% 涨幅徽标，7 根柱子从基线整体向上生长（--hf-grow 0→1，power3.out 1.2s），同时一条 SVG 折线路径以描边 dashoffset 从 900 收到 0 自左向右画出，形成柱线叠加的趋势卡；无独立入场退场编排，由宿主时间线在指定时刻驱动一次。
- **适用场景**：数据展示、产品介绍、新闻播报
- **不适用**：需要按真实数据值精确落点的图表（柱高为写死的装饰比例，非数据驱动）、需要坐标轴、标签与图例的完整图表（用 chart-story）
- **标签**：`data` `chart` `bars` `trend`
- **所需素材**：无需素材，纯内置占位图形；标题、涨幅徽标与柱高全部写死在源码，替换需手改 HTML/CSS。
- **依赖**：GSAP 3.14.2（demo 经 jsdelivr CDN 加载）
- **使用方式**：粘贴式组件：把 markup+CSS 复制进合成，从合成的 paused GSAP timeline 用 tl.fromTo 驱动 --hf-grow 与 --hf-dash（片段本身无时间线，demo 有参考配方）；也可按 registry 安装到 compositions/components/animated-bar-chart.html 后引用。
- **注意事项**：registry-item 未声明任何变量，柱高与文案全部硬编码；嵌入真实数据需手改源码。
- **本机实测**：✅ 测试通过

<a id="component-chart-story"></a>
#### 数据故事图表（chart-story）

- **类型**：组件　**来源路径**：`registry/components/chart-story`
- **规格**：时长 5s
- **用途**：一张图按阅读顺序从数据构建并精确落在给定数值：柱状图逐根从基线错峰生长、折线自左向右描画并铺半透明面积、环形图逐段扫过、进度条自上而下填充；坐标轴与数据标签按阅读顺序淡入，被强调的数据项着强调色并弹出精确数值 callout（callout-landed sync 3.05s）；HOLD 一次有限漂移后 0.3s 静止；整张 SVG 由变量同步构建、可逆 seek 一致。
- **适用场景**：数据展示、产品介绍、新闻播报、教育科普
- **不适用**：只有一个数字要展示（用 count-up 更聚焦）、需要实时交互或精确坐标刻度的数据可视化（这是编排好的叙事图，非图表组件库）
- **标签**：`chart` `bars` `line` `donut` `progress` `proof`
- **所需素材**：无需素材：准备数据串、标签串与强调项索引即可。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **可编辑变量**（7）：type=图型 bars/line/donut/progress、data=逗号分隔数值（精确落点）、labels=每项标签、emphasize=强调项索引（着色+callout，越界钳制）、unit=数值后缀、accent=强调色 green/blue/violet、exit=退场 none/fade/up
- **使用方式**：挂载式（CATALOG 21 席之一）：安装为 compositions/components/chart-story.html，宿主用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index；变量用 data-variable-values JSON 传入（只传要改的）。
- **注意事项**：CATALOG 提醒：单数字场景勿用；显示值直接用原始给定值不四舍五入；改数据后注意 callout 数字帧表的同步。
- **本机实测**：✅ 测试通过

<a id="component-conic-progress-ring"></a>
#### 锥形进度环（conic-progress-ring）

- **类型**：组件　**来源路径**：`registry/components/conic-progress-ring`
- **用途**：一个注册百分比同时驱动两件事：conic-gradient 的硬边前缘从 0° 扫到目标角度（径向蒙版抠出中孔成环），中心数字由同一百分比逐帧推导计数——填充与计数永不漂移；IN 1.4s power2.out 一次落定（progress-settled sync 在 IN 末尾），HOLD 静止，收尾 0.5s 淡出。
- **适用场景**：数据展示、产品介绍、教育科普、电商带货
- **不适用**：需要多系列或对比维度的图表（单环单值）、需要精确角度刻度盘的仪表场景
- **标签**：`progress` `ring` `conic-gradient` `data`
- **所需素材**：无需素材；准备目标百分比与中心数字。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **可编辑变量**（3）：progress=目标角度填充 0-100、thickness=环厚（半径的百分比 4-30）、label=中心计数目标文本
- **使用方式**：挂载式：安装为 compositions/components/conic-progress-ring.html，宿主用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index；变量用 data-variable-values JSON 传入。
- **注意事项**：中心数字与角度同源推导，勿在外部另行同步；短于 1.9s 的挂载会压缩 IN/OUT。
- **本机实测**：✅ 测试通过

<a id="component-count-up"></a>
#### 数字滚动（count-up）

- **类型**：组件　**来源路径**：`registry/components/count-up`
- **规格**：时长 3s
- **用途**：令牌风格的统计计数器：数值从 start 加速逼近 end、减速精确落在最终整数并伴随一次克制的缩放脉冲（count-land sync 1.72s）；前后缀固定不动，等宽数字防止跳位；可选强调色辉光；计数逐帧同步构建、可逆 seek 一致。
- **适用场景**：数据展示、产品介绍、新闻播报、电商带货
- **不适用**：孤零零的数字缺上下文会显得空洞（CATALOG：需要比较或趋势时用 chart-story）、需要小数或非整数落点的计数
- **标签**：`counter` `number` `stats` `proof`
- **所需素材**：无需素材；准备起止数值与前后缀文案。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **可编辑变量**（7）：start=起始值、end=终值（精确落点）、prefix=数值前缀、suffix=数值后缀、accent=计数颜色 green/blue/violet、glow=是否加柔和辉光、exit=退场 none/fade/up
- **使用方式**：挂载式（CATALOG 21 席之一）：安装为 compositions/components/count-up.html，宿主用 class="clip" 的 div + data-composition-src 指向它，data-start 对准口播念到数字的时刻；变量用 data-variable-values JSON 传入。
- **注意事项**：CATALOG 提醒：单一数字才用它；整数落点，小数场景先验证表现。
- **本机实测**：✅ 测试通过

<a id="component-decline-chart"></a>
#### 下滑指标图（decline-chart）

- **类型**：组件　**来源路径**：`registry/components/decline-chart`
- **规格**：时长 4s
- **用途**：单条指标折线自左上向右下绘制（SVG dash 描边），数值同步倒数（label 配 start_value 到 end_value 的取整跳动），同时整个环境光按同一进度变暗去饱和并叠上一层阴霾；画到末尾终点圆点弹出锁定，不再回升——跌到底的叙事一镜完成。结构为入场落定、弹性下滑段、末点锁定收尾。
- **适用场景**：数据展示、新闻播报、口播讲解、卖点强调
- **不适用**：上涨/增长叙事、需要多数据对比的图表场景
- **标签**：`数据` `图表` `下滑` `指标` `问题铺垫`
- **所需素材**：只需变量填指标名与起止数值；无需图片。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（3）：label=指标名称、start_value=起始值、end_value=结束值
- **使用方式**：snippet 安装到 compositions/components/decline-chart.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）；挂载时长只伸缩下滑段。
- **注意事项**：曲线形状固定向下（不可换数据形状）；数值取整显示，末端锁定无回升。
- **本机实测**：✅ 测试通过

<a id="component-mk-usage-arc"></a>
#### 发丝线圆环仪表（mk-usage-arc）

- **类型**：组件　**来源路径**：`registry/components/mk-usage-arc`
- **用途**：发丝线圆环仪表：细描边轨道圆上一段 accent 圆弧以 strokeDashoffset 从0画到目标百分比（1.1s power2.inOut），环心数字同步以整数跳动计数到同值（如76%），整体先从下方16px淡入上浮；mkArcOut 上浮淡出收场。半径读自 SVG circle 的 r 属性，改盒子尺寸即自适应。宿主复制 CSS+markup+mkArcIn/mkArcOut helper 后按位置接线。
- **适用场景**：数据展示、产品介绍、教育科普、新闻播报
- **不适用**：多系列图表（单值仪表）、需要精确坐标轴的图表
- **标签**：`数据仪表` `gauge` `圆环` `计数`
- **所需素材**：无需素材；目标百分比经 mkArcIn 的 value 参数传入。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **使用方式**：工具件（非模板挂载）：复制 .mk-arc CSS+markup 与 mkArcIn/mkArcOut helper 进宿主脚本，按位置接线（mkArcIn(tl,#arc,at,0.76)）。
- **注意事项**：helper 需复制进宿主脚本；一次调用绑定一个值，无运行时变量。
- **本机实测**：✅ 测试通过

<a id="component-number-pop-in"></a>
#### 数字弹入（number-pop-in）

- **类型**：组件　**来源路径**：`registry/components/number-pop-in`
- **用途**：transitions.dev 风格的数字强调：数值逐字符拆分为独立 span，每个字符从下方 24px、8px 模糊、0.82 缩放的状态带 back.out(1.8) 过冲依次上浮变清晰落位（0.34s/字符，错峰 0.055s），单位后缀小字随后跟进；lift 档位缩放行程，tone 决定墨色/纸色/品牌色。落位后完全静止。
- **适用场景**：数据展示、卖点强调、电商带货、发布会
- **不适用**：单次弹入定格，不做持续滚动计数（滚动计数用 number-wheel）；也不做数值中途变化。
- **标签**：`number` `pop` `stagger` `blur` `counter`
- **所需素材**：准备要展示的数字与单位后缀文字（如 5.7 与 k），纯文字素材。
- **依赖**：片段自身无 <script> 外链；需宿主合成先加载 GSAP 3.14（demo 经 jsdelivr CDN）并按注释驱动；无外部图片/字体。
- **可编辑变量**（4）：value=数字文本（逐字符动画）、unit=单位后缀（空串去掉）、lift=位移行程档（close/standard/far）、tone=颜色（ink/paper/accent）
- **使用方式**：粘贴式片段：安装到 compositions/components/number-pop-in.html，把 markup/CSS/脚本并入宿主合成（官方 demo 即直接内嵌）；宿主暂停 GSAP 时间线按片段内 Timeline integration 注释驱动 .hf-transition-number-pop-in 的字符；变量脚本自动重建字符并写入自定义属性，缺失时回退默认值。
- **注意事项**：动画由宿主时间线驱动而非自动播放，务必按注释把补间加入自己的 timeline；字符 span 会被脚本重建，勿手改内部结构。
- **本机实测**：✅ 测试通过

<a id="component-number-wheel"></a>
#### 滚轮数字计数器（number-wheel）

- **类型**：组件　**来源路径**：`registry/components/number-wheel`
- **用途**：老虎机式数字计数：按目标数值的每个数位生成一列竖直滚轮（overflow 裁切的 0-9 数字带），由宿主时间线驱动每列从 0 滚动若干整圈（single/double/triple 决定行程）后停在自身目标数字；等宽数字（tabular-nums）保证列宽稳定，spacing 控制列距，tone 控制颜色。静止时无任何运动。
- **适用场景**：数据展示、电商带货、卖点强调、新闻播报
- **不适用**：单次从 0 滚到目标值；需要中途多次变值或非数字字符的场景应改用其他组件（字符用 slot-machine-roll）。
- **标签**：`number` `counter` `wheel` `data` `roll`
- **所需素材**：准备目标数值字符串（如 30222），写入标记的 data-value 或按注释初始化；纯文字素材。
- **依赖**：片段自身无 <script> 外链；需宿主合成加载 GSAP 3.14 并按注释驱动 .hf-number-wheel-strip；无外部图片/字体。
- **可编辑变量**（3）：spin=每列滚过几个 0-9 整圈（single/double/triple）、spacing=数位间距（tight/standard/wide）、tone=数字颜色（inherit/ink/paper/accent）
- **使用方式**：粘贴式片段：安装到 compositions/components/number-wheel.html，把样式与脚本并入宿主合成，标记 <span class="hf-number-wheel" data-value="30222"></span>；宿主时间线按注释把 --hf-number-target-y 补间到位；spin/spacing/tone 由脚本写入自定义属性。
- **注意事项**：spin 只在时间线运行时可见（静止无位移）；改变目标值需重跑初始化让脚本重建滚轮带。
- **本机实测**：✅ 测试通过

<a id="component-pull-back-reveal"></a>
#### 拉远重构揭示（pull-back-reveal）

- **类型**：组件　**来源路径**：`registry/components/pull-back-reveal`
- **用途**：拉远重构镜头：画面先紧贴一枚数据芯片（如 +312%）停留确立主体，然后急速拉远（whip-out），露出环绕的主标题与两侧支撑卡，给刚才的数字以语境含义；芯片是同一 DOM 元素贯穿全程实现无缝连续。入画 2.4s 三拍固定，落定后以克制的阴影呼吸保持，无出场段（揭示即终场）。
- **适用场景**：数据展示、卖点强调、发布会、产品介绍
- **不适用**：结构固定为'一枚数据芯片+主标题+两支撑卡'，其他构图需自建；无出场，后面要接别的场景需靠帧根转场。
- **标签**：`camera` `reveal` `stat` `recontextualize` `pull-back`
- **所需素材**：准备数据芯片文字（如 +312%）与主标题文字；支撑卡为内置骨架。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（3）：detail_text=聚焦数据芯片文字（如 +312%）、headline=揭示出的主标题、accent=场景高亮色（green/blue/violet）
- **使用方式**：挂载式子合成：安装到 compositions/components/pull-back-reveal.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入。
- **注意事项**：时长短于 2.4s 时三拍压缩、HOLD 归零；拉远速度感强，前一镜的构图要能被覆盖。
- **本机实测**：✅ 测试通过

<a id="component-star-rating-fill"></a>
#### 星级评分填充（star-rating-fill）

- **类型**：组件　**来源路径**：`registry/components/star-rating-fill`
- **用途**：一排 1–10 颗内置 SVG 星星分两层：底层灰色星、上层品牌色星用 clip-path inset 从左向右 1.1s（power2.out）扫到目标评分处停住，非整数评分让最后一颗星呈部分填充；同步数字计数器与扫动同拍从 0.0 计到评分值，被扫过的星按同序逐颗 1.06 倍小幅弹跳；IN 1.5s 后静置供阅读，收尾 0.4s 淡出。fill-settled 同步点固定在 1.3s。
- **适用场景**：数据展示、电商带货、卖点强调、产品介绍
- **不适用**：需要多维对比图表的场合（只有一个评分值）、评分需要与画外叙述以外的事件同步触发
- **标签**：`数据` `评分` `星级` `填充` `证明`
- **所需素材**：无需素材（内置星形 SVG）；rating/starCount/showValue 按内容填写。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（3）：rating=目标评分（0–5 星单位，可小数）、starCount=星星颗数（1–10）、showValue=是否显示同步数字评分
- **使用方式**：组件作为 snippet 安装到 compositions/components/star-rating-fill.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。容器查询自适应，宿主给 box 即可；showValue=no 可隐藏同步数字。
- **注意事项**：实际填充终点取 min(rating, starCount)，rating 超过星数会被截断。
- **本机实测**：✅ 测试通过

### 示例工程（1）

<a id="example-nyt-graph"></a>
#### 纽约时报风格图表动画（NYT Graph）（nyt-graph）

- **类型**：示例工程　**来源路径**：`registry/examples/nyt-graph`
- **规格**：时长 15s　画布 1920x1080
- **用途**：15 秒编辑部报刊风格数据图表动画示例（单场景，1920×1080）：米白底上先从左向右用 clip-path 擦出衬线大标题「Monthly Revenue vs. Conversion Rate」与副标题，图例（灰色方块=收入、蓝线=转化率）淡入；5 条网格线自下而上 stagger 显现；1–6 月 6 根灰色收入柱依次从基线生长（attr 动画改 height/y）并在柱顶浮现 $K 数值标签；随后蓝色转化率折线按 getTotalLength+dashoffset 描边画出，小圆点沿线同步移动、各点百分比标签以 count-up 数字滚动到位；最后左下角 Source 来源行淡入。演示双轴柱线混合图表逐元素的编排节奏（柱先线后、点线同步、数字滚动）。
- **适用场景**：数据展示、新闻播报、教育科普、口播讲解
- **不适用**：竖版短视频、娱乐化强动效风格、多场景叙事（只有单一图表场景）
- **标签**：`柱状图` `折线图` `双轴图表` `编辑部报刊风` `描边画线` `数字滚动`
- **所需素材**：无 assets 目录：图表全部由 JS 运行时用 createElementNS 生成 SVG；数据（months/revenueData/conversionData）、标题副标题、坐标缩放（maxRevenue=25、maxConversion=5）均硬编码在脚本里，使用时改这些常量即可换数据换标题。
- **依赖**：CDN：gsap@3.14.2（jsdelivr）；字体：Google Fonts Libre Baskerville 400/700 与 Libre Franklin 300/400/600（在子合成模板内加载，display=block）。无其他外部资源。
- **使用方式**：完整工程（index.html 主合成 15s，引用 compositions/nyt-chart.html + registry-item.json），作为学习/二次开发参考。可复用做法：JS 动态生成网格线/柱/轴标签/折线的整套 SVG 图表骨架；标题副标题用 clip-path inset(0 100% 0 0)→0 从左擦出；柱子用 gsap attr 同时改 height 与 y 实现向上生长；折线先量 getTotalLength 设 dasharray/dashoffset 再归零画线，圆点 cx/cy 与标签按等分时间跟随；用代理对象 onUpdate 实现百分比 count-up；报刊版式（衬线大标题+灰蓝双色+来源行）与 initChart 等 DOM 就绪轮询写法。
- **注意事项**：数据与坐标缩放硬编码，换数据需同步改 scales 与 barWidth/spacing 布局公式（按 6 个月固定计算，条目数变化时要调整）；图表无交互、纯编排动画。docs/catalog/examples/ 下无该示例的官方文档页。
- **本机实测**：✅ 测试通过

## 文字标题（96）

### 场景块（31）

<a id="block-canopy-part-title"></a>
#### 林冠分叶标题（Canopy Part Title）（canopy-part-title）

- **类型**：场景块　**来源路径**：`registry/blocks/canopy-part-title`
- **规格**：时长 12s　画布 1920x1080
- **用途**：Three.js 3D树叶群（默认170片，可40-320）带BokehPass景深虚化，成阵扫过画面并向两侧分开露出第一行大标题；错拍的第二阵（含深度抬升批次）扫过切换到第二行标题；留下的少量残叶在retainedBreeze驱动下持续轻摆；背景色、字体名/字重/字号/字距均为变量，时间线以state进度驱动渲染。
- **适用场景**：活动开场、片头片尾、品牌宣传、发布会
- **不适用**：12秒双标题结构不适合单行快速字幕；数百实例+景深后处理渲染负载较高，低端环境注意性能。
- **标签**：`3D` `树叶` `标题卡` `景深` `有机`
- **所需素材**：变量里填两行标题文案与字体名、字重/字号/字距、背景色，以及叶数/留叶数/扫动速度/残叶微风；叶子表面贴图已内置。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；Three.js 0.170（jsdelivr ESM importmap，含 EffectComposer/BokehPass 后处理）；本地贴图 assets/leaf-surface-color.webp 与 leaf-surface-normal.webp。
- **可编辑变量**（11）：headline1=标题1、headline2=标题2、font=标题字体、fontWeight=字重、fontSize=字号倍率、letterSpacing=字距（em）、background=背景色、leafCount=每阵叶数、stayCount=留下的叶数、sweepSpeed=扫动速度、retainedBreeze=残叶微风强度
- **使用方式**：整个HTML合成文件（compositions/canopy-part-title.html）；变量经 data-composition-variables 声明（canvas由脚本运行时创建，勿往标记里塞canvas）；两行标题分别在两次扫动阶段揭示，12秒固定。
- **本机实测**：✅ 测试通过

<a id="block-carousel-text-circle-1"></a>
#### 标题+圆环轮播 1（Text + Circle Carousel 1）（carousel-text-circle-1）

- **类型**：场景块　**来源路径**：`registry/blocks/carousel-text-circle-1`　**作者**：Jake Moran
- **规格**：时长 5s　画布 1920x1080
- **用途**：5秒双段结构：大标题逐词遮罩揭示（词按序浮现）并整体向中心漂移，同一圆环图片轮播（Circle style 1 参数预设）从画外约3倍远处汇聚而来、在标题行上下穿插穿行；约2.2秒整环向中心塌缩（文字缩至0.5、图片至0.35），3秒处硬切到第二行文案，以1.4倍缩放冲入再回落到1.0，图片按出场速度衔接退场。
- **适用场景**：活动开场、片头片尾、品牌宣传、社媒短视频
- **不适用**：需要12张图片加两行短文案；硬切结构不适合需要连贯长镜头的画面。
- **标签**：`轮播` `标题卡` `动态文字` `图片` `圆环`
- **所需素材**：12张图片（image1-12变量）与两行文案（line1第一行、line2第二行），另可调速度倍率与背景色；不填用内置示例。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；Google Fonts 的 Inter 字体；示例图为本地 assets/carousel-images/。
- **可编辑变量**（16）：image1=第1张卡片图片（共12槽）、image2=第2张卡片图片（共12槽）、image3=第3张卡片图片（共12槽）、image4=第4张卡片图片（共12槽）、image5=第5张卡片图片（共12槽）、image6=第6张卡片图片（共12槽）、image7=第7张卡片图片（共12槽）、image8=第8张卡片图片（共12槽）、image9=第9张卡片图片（共12槽）、image10=第10张卡片图片（共12槽）、image11=第11张卡片图片（共12槽）、image12=第12张卡片图片（共12槽） …
- **使用方式**：整个HTML合成文件（compositions/carousel-text-circle-1.html）；变量：image1-12、line1、line2、speed、background；编号1-5仅圆环参数预设不同，5秒两段结构（3秒处硬切）锁定。
- **本机实测**：✅ 测试通过

<a id="block-carousel-text-circle-2"></a>
#### 标题+圆环轮播 2（Text + Circle Carousel 2）（carousel-text-circle-2）

- **类型**：场景块　**来源路径**：`registry/blocks/carousel-text-circle-2`　**作者**：Jake Moran
- **规格**：时长 5s　画布 1920x1080
- **用途**：5秒双段结构：大标题逐词遮罩揭示（词按序浮现）并整体向中心漂移，同一圆环图片轮播（Circle style 2 参数预设）从画外约3倍远处汇聚而来、在标题行上下穿插穿行；约2.2秒整环向中心塌缩（文字缩至0.5、图片至0.35），3秒处硬切到第二行文案，以1.4倍缩放冲入再回落到1.0，图片按出场速度衔接退场。
- **适用场景**：活动开场、片头片尾、品牌宣传、社媒短视频
- **不适用**：需要12张图片加两行短文案；硬切结构不适合需要连贯长镜头的画面。
- **标签**：`轮播` `标题卡` `动态文字` `图片` `圆环`
- **所需素材**：12张图片（image1-12变量）与两行文案（line1第一行、line2第二行），另可调速度倍率与背景色；不填用内置示例。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；Google Fonts 的 Inter 字体；示例图为本地 assets/carousel-images/。
- **可编辑变量**（16）：image1=第1张卡片图片（共12槽）、image2=第2张卡片图片（共12槽）、image3=第3张卡片图片（共12槽）、image4=第4张卡片图片（共12槽）、image5=第5张卡片图片（共12槽）、image6=第6张卡片图片（共12槽）、image7=第7张卡片图片（共12槽）、image8=第8张卡片图片（共12槽）、image9=第9张卡片图片（共12槽）、image10=第10张卡片图片（共12槽）、image11=第11张卡片图片（共12槽）、image12=第12张卡片图片（共12槽） …
- **使用方式**：整个HTML合成文件（compositions/carousel-text-circle-2.html）；变量：image1-12、line1、line2、speed、background；编号1-5仅圆环参数预设不同，5秒两段结构（3秒处硬切）锁定。
- **本机实测**：✅ 测试通过

<a id="block-carousel-text-circle-3"></a>
#### 标题+圆环轮播 3（Text + Circle Carousel 3）（carousel-text-circle-3）

- **类型**：场景块　**来源路径**：`registry/blocks/carousel-text-circle-3`　**作者**：Jake Moran
- **规格**：时长 5s　画布 1920x1080
- **用途**：5秒双段结构：大标题逐词遮罩揭示（词按序浮现）并整体向中心漂移，同一圆环图片轮播（Circle style 3 参数预设）从画外约3倍远处汇聚而来、在标题行上下穿插穿行；约2.2秒整环向中心塌缩（文字缩至0.5、图片至0.35），3秒处硬切到第二行文案，以1.4倍缩放冲入再回落到1.0，图片按出场速度衔接退场。
- **适用场景**：活动开场、片头片尾、品牌宣传、社媒短视频
- **不适用**：需要12张图片加两行短文案；硬切结构不适合需要连贯长镜头的画面。
- **标签**：`轮播` `标题卡` `动态文字` `图片` `圆环`
- **所需素材**：12张图片（image1-12变量）与两行文案（line1第一行、line2第二行），另可调速度倍率与背景色；不填用内置示例。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；Google Fonts 的 Inter 字体；示例图为本地 assets/carousel-images/。
- **可编辑变量**（16）：image1=第1张卡片图片（共12槽）、image2=第2张卡片图片（共12槽）、image3=第3张卡片图片（共12槽）、image4=第4张卡片图片（共12槽）、image5=第5张卡片图片（共12槽）、image6=第6张卡片图片（共12槽）、image7=第7张卡片图片（共12槽）、image8=第8张卡片图片（共12槽）、image9=第9张卡片图片（共12槽）、image10=第10张卡片图片（共12槽）、image11=第11张卡片图片（共12槽）、image12=第12张卡片图片（共12槽） …
- **使用方式**：整个HTML合成文件（compositions/carousel-text-circle-3.html）；变量：image1-12、line1、line2、speed、background；编号1-5仅圆环参数预设不同，5秒两段结构（3秒处硬切）锁定。
- **本机实测**：✅ 测试通过

<a id="block-carousel-text-circle-4"></a>
#### 标题+圆环轮播 4（Text + Circle Carousel 4）（carousel-text-circle-4）

- **类型**：场景块　**来源路径**：`registry/blocks/carousel-text-circle-4`　**作者**：Jake Moran
- **规格**：时长 5s　画布 1920x1080
- **用途**：5秒双段结构：大标题逐词遮罩揭示（词按序浮现）并整体向中心漂移，同一圆环图片轮播（Circle style 4 参数预设）从画外约3倍远处汇聚而来、在标题行上下穿插穿行；约2.2秒整环向中心塌缩（文字缩至0.5、图片至0.35），3秒处硬切到第二行文案，以1.4倍缩放冲入再回落到1.0，图片按出场速度衔接退场。
- **适用场景**：活动开场、片头片尾、品牌宣传、社媒短视频
- **不适用**：需要12张图片加两行短文案；硬切结构不适合需要连贯长镜头的画面。
- **标签**：`轮播` `标题卡` `动态文字` `图片` `圆环`
- **所需素材**：12张图片（image1-12变量）与两行文案（line1第一行、line2第二行），另可调速度倍率与背景色；不填用内置示例。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；Google Fonts 的 Inter 字体；示例图为本地 assets/carousel-images/。
- **可编辑变量**（16）：image1=第1张卡片图片（共12槽）、image2=第2张卡片图片（共12槽）、image3=第3张卡片图片（共12槽）、image4=第4张卡片图片（共12槽）、image5=第5张卡片图片（共12槽）、image6=第6张卡片图片（共12槽）、image7=第7张卡片图片（共12槽）、image8=第8张卡片图片（共12槽）、image9=第9张卡片图片（共12槽）、image10=第10张卡片图片（共12槽）、image11=第11张卡片图片（共12槽）、image12=第12张卡片图片（共12槽） …
- **使用方式**：整个HTML合成文件（compositions/carousel-text-circle-4.html）；变量：image1-12、line1、line2、speed、background；编号1-5仅圆环参数预设不同，5秒两段结构（3秒处硬切）锁定。
- **本机实测**：✅ 测试通过

<a id="block-carousel-text-circle-5"></a>
#### 标题+圆环轮播 5（Text + Circle Carousel 5）（carousel-text-circle-5）

- **类型**：场景块　**来源路径**：`registry/blocks/carousel-text-circle-5`　**作者**：Jake Moran
- **规格**：时长 5s　画布 1920x1080
- **用途**：5秒双段结构：大标题逐词遮罩揭示（词按序浮现）并整体向中心漂移，同一圆环图片轮播（Circle style 5 参数预设）从画外约3倍远处汇聚而来、在标题行上下穿插穿行；约2.2秒整环向中心塌缩（文字缩至0.5、图片至0.35），3秒处硬切到第二行文案，以1.4倍缩放冲入再回落到1.0，图片按出场速度衔接退场。
- **适用场景**：活动开场、片头片尾、品牌宣传、社媒短视频
- **不适用**：需要12张图片加两行短文案；硬切结构不适合需要连贯长镜头的画面。
- **标签**：`轮播` `标题卡` `动态文字` `图片` `圆环`
- **所需素材**：12张图片（image1-12变量）与两行文案（line1第一行、line2第二行），另可调速度倍率与背景色；不填用内置示例。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；Google Fonts 的 Inter 字体；示例图为本地 assets/carousel-images/。
- **可编辑变量**（16）：image1=第1张卡片图片（共12槽）、image2=第2张卡片图片（共12槽）、image3=第3张卡片图片（共12槽）、image4=第4张卡片图片（共12槽）、image5=第5张卡片图片（共12槽）、image6=第6张卡片图片（共12槽）、image7=第7张卡片图片（共12槽）、image8=第8张卡片图片（共12槽）、image9=第9张卡片图片（共12槽）、image10=第10张卡片图片（共12槽）、image11=第11张卡片图片（共12槽）、image12=第12张卡片图片（共12槽） …
- **使用方式**：整个HTML合成文件（compositions/carousel-text-circle-5.html）；变量：image1-12、line1、line2、speed、background；编号1-5仅圆环参数预设不同，5秒两段结构（3秒处硬切）锁定。
- **本机实测**：✅ 测试通过

<a id="block-code-slice-hero"></a>
#### 切片标题翻转（Code Slice Hero）（code-slice-hero）

- **类型**：场景块　**来源路径**：`registry/blocks/code-slice-hero`
- **规格**：时长 8s　画布 1920x1080
- **用途**：一面方形瓦片墙承载正面标题；一个虚拟光标扫过表面，高斯深度场内的瓦片按距离抬升、倾斜让路并带回弹，只有与前后两个标题轮廓相交的格子逐格翻转（带批量投影与弹性bounce），露出背面标题；整面墙是一次WebGL2实例化绘制+共享前后纹理对，扫动方向/时长/缓动/光标半径与深度/格子尺寸/字号/底色/投影均为变量。
- **适用场景**：发布会、活动开场、品牌宣传、片头片尾
- **不适用**：两行标题各限32字符且以最大字号自适应，不适合小字正文或多行文案；需要WebGL2。
- **标签**：`3D` `标题卡` `瓦片` `翻转` `WebGL2`
- **所需素材**：变量里填前后两行标题（各≤32字符）与扫动方向、时长、光标与瓦片参数、字号、底色、投影参数；Geist字体与GSAP库随包内置。
- **依赖**：本地打包 assets/gsap-3.14.2.min.js（非CDN）+ 本地 shadows.js / surface.js；@font-face 内嵌 Geist Bold；WebGL2 渲染。
- **可编辑变量**（18）：headline=正面标题（≤32字符）、reverseHeadline=背面标题（≤32字符）、direction=扫动方向（左→右/右→左）、sweepDuration=扫动总时长、sweepEaseStrength=扫动缓动强度、flipDuration=单格翻转时长、cursorRadius=光标影响半径、cursorFalloff=光标影响衰减、cursorDepth=光标深度（+朝相机）、tiltStrength=瓦片拉斜强度、noiseStrength=有机扰动强度、flipBounce=翻转弹性回弹 …
- **使用方式**：整个HTML合成文件（随包依赖较多，安装后落位 compositions/code-slice-hero/ 目录）；18个声明变量覆盖文案与运动参数，建议经 set_template_variable_defaults 修改；8秒单次扫动锁定。
- **本机实测**：✅ 测试通过

<a id="block-glass-hero"></a>
#### 玻璃体折射大标题（glass-hero）

- **类型**：场景块　**来源路径**：`registry/blocks/glass-hero`
- **规格**：时长 5s　画布 1920x1080
- **用途**：Three.js 物理玻璃（transmission+dispersion）：巨型标题先渲染为背景画布平面，一块实心玻璃体（凸透镜 lens 或圆环 ring 可选）从画面下方升起并永不停歇地缓缓转动，透过玻璃看到的文字被折射弯曲并分离出彩色色散，形成“字在玻璃后流动”的主视觉；底部副标题淡入。影棚柔光箱环境提供反射高光。
- **适用场景**：发布会、品牌宣传、片头片尾、产品介绍
- **不适用**：长文案（标题限 12 字符）
- **标签**：`3d-object` `three-js` `webgl` `glass` `refraction` `hero`
- **所需素材**：准备主标题（≤12 字符，自动缩放适配）与一行副标题（≤48 字符）。
- **依赖**：GSAP 3.14.2（jsdelivr CDN） + three 0.184（jsdelivr +esm）；fontsource Inter 500/900（jsdelivr CDN woff2）
- **可编辑变量**（6）：headline=玻璃后大标题（≤12 字符）、subline=副标题、shape=玻璃形状：lens/ring、glass_tint=玻璃色调、type_color=标题颜色、background=背景色
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/glass-hero.html）。headline/subline 变量填文字，shape 选 lens/ring，glass_tint/type_color/background 调色；玻璃体旋转不停，定格帧仍有文字在玻璃后移动的效果；时长 5s 固定。
- **本机实测**：✅ 测试通过

<a id="block-glass-shard-title"></a>
#### 玻璃碎片拼合标题（glass-shard-title）

- **类型**：场景块　**来源路径**：`registry/blocks/glass-shard-title`
- **规格**：时长 12.16s　画布 1920x1080
- **用途**：Three.js + Voronoi（d3-delaunay）分割：标题被切成带圆角与倒角的虹彩玻璃碎片，从左右画面边缘和景深处翻滚飞入，在雾气中逐一拼合成完整标题（HDR 工作室环境反射 + matcap），停留期间整体轻微旋转呼吸，随后反向翻滚飞出画框、露出幽灵标题残影后全部退场。碎片数量、飞入/飞出时长、错峰、混乱度等 19 个参数可调。
- **适用场景**：发布会、品牌宣传、片头片尾、活动开场
- **不适用**：超长标题（限 40 字符）
- **标签**：`3d-motion` `title-card` `glass` `voronoi` `shards` `fog` `hdr`
- **所需素材**：准备标题文字（≤40 字符）；无图片需求。
- **依赖**：GSAP 3.14.2（jsdelivr CDN） + d3-delaunay 6.0.4（jsdelivr CDN）；本地 assets/glass-main.js、ferndale_studio_01_1k.hdr、matcap-1.png、Geist/Cormorant Garamond 字体（随包分发）
- **可编辑变量**（17）：headline=标题文字（≤40 字符）、tileCount=碎片数量、roundness=碎片圆角、bevel=碎片倒角、meshSmooth=表面平滑度、flyInTime=飞入时长、flyOutTime=飞出时长、stagger=错峰系数、flyInRotation=飞入翻滚量、flyOutRotation=飞出翻滚量、chaos=轮廓混乱度、sizeVariance=大小差异 …
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/glass-shard-title.html）。headline 变量填标题；tileCount/flyInTime/flyOutTime/stagger/chaos/gap 等变量调碎片形态与飞行节奏；12.16s 时长固定。
- **本机实测**：❌ 失败：glass-shard-title.html: 帧无变化; JS错误:Event; 无任何文件呈现动画证据; 存在JS错误

<a id="block-hw-path-text"></a>
#### 手写字沿路径书写（hw-path-text）

- **类型**：场景块　**来源路径**：`registry/blocks/hw-path-text`
- **规格**：时长 6s　画布 1920x1080
- **用途**：手写体文字沿任意 SVG 路径流动：先以细虚线导轨描线（0.9s），随后 Caveat 手写文字按 textPath 逐字符浮现（stagger 打字），整组持续 boil 手绘抖动，末尾淡出。路径 d 属性即全部几何输入，可做波浪、弧线等任意书写轨迹。
- **适用场景**：标题字幕、教育科普、社媒短视频、口播讲解
- **标签**：`handwritten` `typography` `path` `overlay`
- **所需素材**：准备一行文字与一条 SVG 路径 d 字符串（源码 CONFIG.text / CONFIG.d）。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；本地 assets/fonts/Caveat-700-latin.woff2
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/hw-path-text.html）。参数在源码 CONFIG：text、d（路径）、fontSize、showGuide、typeCharDelay、boil、animationOut；透明底叠加层，时长 6s。
- **注意事项**：变量在源码 CONFIG 内，非运行时变量。
- **本机实测**：✅ 测试通过

<a id="block-hw-text-cloud"></a>
#### 手绘对话气泡（hw-text-cloud）

- **类型**：场景块　**来源路径**：`registry/blocks/hw-text-cloud`
- **规格**：时长 6s　画布 1920x1080
- **用途**：手绘对话气泡：抖动云形路径先描线画出轮廓（0.8s），米白纸底淡入（0.94 不透明度），Caveat 手写文字逐字符打出；气泡尾巴可指定左下/右下与长度用于指向主体；全程 boil 手绘抖动，结尾淡出。位置、宽高、字号均可配置。
- **适用场景**：口播讲解、教程演示、教育科普、社媒短视频
- **标签**：`handwritten` `speech-bubble` `overlay`
- **所需素材**：准备气泡文字（源码 CONFIG.text）；位置与尾巴方向按需调整。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；本地 assets/fonts/Caveat-700-latin.woff2
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/hw-text-cloud.html）。参数在源码 CONFIG：text、x/y/w/h、fontSize、tip（side/len）、seed、boil、typeCharDelay；透明底叠加层，时长 6s。
- **注意事项**：变量在源码 CONFIG 内。
- **本机实测**：✅ 测试通过

<a id="block-hw-title"></a>
#### 手写高亮标题（hw-title）

- **类型**：场景块　**来源路径**：`registry/blocks/hw-title`
- **规格**：时长 6s　画布 1920x1080
- **用途**：手写大标题叠加层：Caveat 文字先以淡色显现，随后高亮扫过（0.8-3.2s）逐词由淡变实（颜色插值），扫到末尾时按文字宽度自动生成的波浪 squiggle 下划线以 stroke-dash 描线画出（0.7s）；全程 boil 抖动，结尾淡出。chalk（白字压画面）/ink（深字压纸面）两种配色。
- **适用场景**：标题字幕、教育科普、社媒短视频、口播讲解
- **标签**：`handwritten` `typography` `title-card` `overlay`
- **所需素材**：准备标题文字（源码 CONFIG.text）。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；本地 assets/fonts/Caveat-700-latin.woff2
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/hw-title.html）。参数在源码 CONFIG：text、fontSize、scheme（chalk/ink）、sweep（高亮起止时间）、underline、boil、x/y、animationIn/Out；时长 6s。
- **注意事项**：变量在源码 CONFIG 内。
- **本机实测**：✅ 测试通过

<a id="block-hw-write-title"></a>
#### 手写逐笔书写标题（hw-write-title）

- **类型**：场景块　**来源路径**：`registry/blocks/hw-write-title`
- **规格**：时长 6s　画布 1920x1080
- **用途**：真·逐笔写出手写标题：预烘焙的 Caveat 字形中心线（assets/baked/caveat-pen.js）按真实笔顺揭示填充字形——直笔快、入弯减速、笔画间 60ms 提笔，像真实书写；写完后可选波浪下划线描线；全程 boil 抖动，结尾淡出。另有 reveal（逐字淡入）与 off（硬切）两种降级模式。
- **适用场景**：标题字幕、教育科普、片头片尾、社媒短视频
- **不适用**：非拉丁字符（烘焙字形表只覆盖 Caveat latin，其他字符走普通字体回退）
- **标签**：`handwritten` `typography` `title-card` `write-on`
- **所需素材**：准备标题文字（源码 CONFIG.text）。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；本地 assets/baked/caveat-pen.js（烘焙字形数据）与 assets/fonts/Caveat-700-latin.woff2
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/hw-write-title.html）。参数在源码 CONFIG：text、fontSize、x/y、scheme、writeOn（trace/reveal/off）、underline、boil 等；书写时长由笔画数自动推导；时长 6s。
- **注意事项**：仅 latin 字形有烘焙笔迹，其他字符回退普通显示。
- **本机实测**：✅ 测试通过

<a id="block-lower-third-bild"></a>
#### BILD 风格新闻字幕条（lower-third-bild）

- **类型**：场景块　**来源路径**：`registry/blocks/lower-third-bild`
- **规格**：时长 8s　画布 1920x1080
- **用途**：BILD 报头风格下三分之一：白色紧贴文字条（Barlow Condensed ExtraBold 88px 全大写）配红色 12px 硬投影，下方红色副行（48px）配白色硬投影，两行均左对齐堆叠在画面左下；文字由变量填入后静态展示，至片段结束硬性隐藏（无入场/退场动画，适合直接压在播报画面上）。
- **适用场景**：新闻播报、标题字幕、口播讲解
- **不适用**：需要柔和动画入场时
- **标签**：`broadcast` `lower-third` `news` `overlay`
- **所需素材**：准备主行与副行文字（如“突发”“特别报道”）。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；本地 assets/fonts/BarlowCondensed-Bold/ExtraBold woff2
- **可编辑变量**（2）：TXT_MAIN_1_Line=主行文字（白色大字条）、TXT_SUB=副行文字（红色条）
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/lower-third-bild.html）。TXT_MAIN_1_Line 与 TXT_SUB 为运行时字符串变量；无入场动画，文字在 dur 结束时整批隐藏；时长 8s 可按宿主需要延长（文字静态保持）。
- **注意事项**：无入场/退场动画，仅静态展示。
- **本机实测**：✅ 测试通过

<a id="block-lt-accent-underline"></a>
#### 极简强调线下三分之一（lt-accent-underline）

- **类型**：场景块　**来源路径**：`registry/blocks/lt-accent-underline`
- **规格**：时长 4.8s　画布 1920x1080
- **用途**：无卡片下三分之一（直接叠在采访/播客画面上）：人名（Oswald 风格 76px 全大写白字带投影）自下方 28px 上滑入场（0.1s），6px 青绿色强调线从左向右画出（0.3s），职务行（等宽小字）淡入（0.46s）；4.25s 起反向退场——职务淡出、强调线收回、人名上移淡出。
- **适用场景**：播客访谈、口播讲解、新闻播报、招聘
- **标签**：`lower-third` `overlay` `podcast` `interview` `minimal`
- **所需素材**：准备人名与职务两行文字（写死在源码 HTML div 中替换）。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）（Oswald/Space Mono 仅在 CSS 中声明未加载，回退系统字体）
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/lt-accent-underline.html）。无运行时变量：lt-name 与 lt-role 文字需改源码；强调线颜色在 CSS（#46e5b7）中改；时长 4.8s 固定，入场 0.5s / 退场 0.5s。
- **注意事项**：字体未内嵌会回退系统字体；文案需改源码。
- **本机实测**：✅ 测试通过

<a id="block-lt-bold-block"></a>
#### 人名条·粗黑块（Lower Third Bold Block）（lt-bold-block）

- **类型**：场景块　**来源路径**：`registry/blocks/lt-bold-block`
- **规格**：时长 4.8s　画布 1920x1080
- **用途**：高能量播客人名条：深黑实心色块从左侧 clip-path 擦入，白色大写人名（Archivo Black 风格）在块内自下而上砸入，黄色职务标签（等宽字体）再弹出；结尾整块向左擦出并硬性隐藏。
- **适用场景**：口播讲解、播客访谈、标题字幕、新闻播报
- **不适用**：需要变量接口换文案的场景（本块无变量，只能改 HTML）
- **标签**：`人名条` `叠加层` `播客` `访谈` `粗黑风`
- **所需素材**：无需素材；姓名与职务文字直接改 HTML 文本
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；CSS 声明 Archivo Black 与 Space Mono 但未引入字体文件，缺字体时回退系统字体
- **使用方式**：场景块为整个 HTML 合成文件，安装后位于 compositions/lt-bold-block.html。无变量：在 HTML 中把 lt-name（姓名）与 lt-tag（职务标签）文本替换即可；时长 4.8s 由 data-duration 与 GSAP 时间线锁定（约 0.1s 入、4.3s 出），文字 white-space:nowrap 不换行，勿超长。
- **注意事项**：姓名/职务是硬编码占位（Maya Chen / Host · Neuroscientist）；色块与标签颜色在 CSS 中修改。
- **本机实测**：✅ 测试通过

<a id="block-lt-clean-bar"></a>
#### 人名条·简洁白卡（Lower Third Clean Bar）（lt-clean-bar）

- **类型**：场景块　**来源路径**：`registry/blocks/lt-clean-bar`
- **规格**：时长 4.8s　画布 1920x1080
- **用途**：极简白色圆角卡片人名条：整卡从左 clip-path 擦入，左侧橙红色竖条自顶部向下展开，姓名与职务两行文字先后上浮；结尾整卡下沉淡出。适合亮色画面。
- **适用场景**：口播讲解、播客访谈、标题字幕、教程演示
- **不适用**：深色/高对比背景上白卡可能不够醒目
- **标签**：`人名条` `叠加层` `播客` `极简` `白卡`
- **所需素材**：无需素材；姓名与职务直接改 HTML 文本
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；声明 Montserrat 但未引入字体文件，回退系统字体
- **使用方式**：整个 HTML 合成文件（compositions/lt-clean-bar.html）。无变量：改 lt-name 与 lt-role 文本即可；4.8s 时长锁定，入点 0.1s、出点 4.3s。左侧竖条颜色与圆角在 CSS 中改。
- **注意事项**：文字为硬编码占位（Dr. Maya Chen）；nowrap 单行，超长会撑宽卡片。
- **本机实测**：✅ 测试通过

<a id="block-lt-color-block"></a>
#### 人名条·撞色块（Lower Third Color Block）（lt-color-block）

- **类型**：场景块　**来源路径**：`registry/blocks/lt-color-block`
- **规格**：时长 4.8s　画布 1920x1080
- **用途**：高对比撞色人名条：宝蓝色块带回弹（back.out）从左滑入，白色 League Gothic 风格压缩大写姓名与等宽字体职务依次升起；结尾整块左滑淡出。带蓝色投影，视觉冲击强。
- **适用场景**：口播讲解、播客访谈、标题字幕、社媒短视频
- **不适用**：画面主色接近蓝色时需先改配色
- **标签**：`人名条` `叠加层` `撞色` `播客`
- **所需素材**：无需素材；姓名与职务直接改 HTML 文本
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；声明 League Gothic 与 Space Mono 但未引入字体文件，回退系统字体
- **使用方式**：整个 HTML 合成文件（compositions/lt-color-block.html）。无变量：改 lt-name 与 lt-role；色块背景/投影在 CSS .lt-block 中改。4.8s 锁定时长，0.1s 入、4.3s 出。
- **注意事项**：文字硬编码占位；大字号 84px 加 nowrap，文案过长会超出画面。
- **本机实测**：✅ 测试通过

<a id="block-lt-dark-card"></a>
#### 人名条·深色卡（Lower Third Dark Card）（lt-dark-card）

- **类型**：场景块　**来源路径**：`registry/blocks/lt-dark-card`
- **规格**：时长 4.8s　画布 1920x1080
- **用途**：炭黑色圆角卡片人名条：卡片自下方滑入并淡入，白色姓名上浮，金色下划线从左向右画出，职务随后淡入；结尾卡片下滑淡出。专为压在明亮实拍画面上设计。
- **适用场景**：口播讲解、播客访谈、标题字幕、新闻播报
- **不适用**：深色画面上对比不足
- **标签**：`人名条` `叠加层` `深色卡` `播客`
- **所需素材**：无需素材；姓名与职务直接改 HTML 文本
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；声明 Montserrat 但未引入字体文件，回退系统字体
- **使用方式**：整个 HTML 合成文件（compositions/lt-dark-card.html）。无变量：改 lt-name 与 lt-role；下划线颜色 #f5b942 在 CSS 中改。4.8s 锁定，0.1s 入、4.3s 出。
- **注意事项**：文字硬编码占位；卡片为不透明深色，会遮住左下角画面内容。
- **本机实测**：✅ 测试通过

<a id="block-lt-kicker-name"></a>
#### 人名条·眉标+大字名（Lower Third Kicker Name）（lt-kicker-name）

- **类型**：场景块　**来源路径**：`registry/blocks/lt-kicker-name`
- **规格**：时长 4.8s　画布 1920x1080
- **用途**：无卡片人名条：薄荷绿 kicker 小标签（如 Episode 47）自上方落下弹入，Archivo Black 风格 70px 大写人名向上砸入，绿色底线从左画出；结尾底线收回、标签与人名依次上移消失。文字带投影，可直接压在实拍上。
- **适用场景**：口播讲解、播客访谈、标题字幕、活动开场
- **不适用**：需要职位说明行时（本块只有 kicker 与姓名两段文字）
- **标签**：`人名条` `叠加层` `kicker` `大字标题`
- **所需素材**：无需素材；kicker 标签与姓名直接改 HTML 文本
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；声明 Archivo Black 与 Space Mono 但未引入字体文件，回退系统字体
- **使用方式**：整个 HTML 合成文件（compositions/lt-kicker-name.html）。无变量：改 lt-kicker（栏目标签）与 lt-name（姓名）；kicker 底色/文字色在 CSS 中改。4.8s 锁定，0.1s 入、4.25s 起退场。
- **注意事项**：两段文字均硬编码；白字带黑色 text-shadow，极浅背景上可读性会下降。
- **本机实测**：✅ 测试通过

<a id="block-lt-mask-reveal"></a>
#### 人名条·扫光揭显（Lower Third Mask Reveal）（lt-mask-reveal）

- **类型**：场景块　**来源路径**：`registry/blocks/lt-mask-reveal`
- **规格**：时长 4.8s　画布 1920x1080
- **用途**：无卡片人名条：一根黄色竖光条从左向右横穿姓名区域，姓名（72px 特粗白字带投影）在其后方被 clip-path 从左擦显；光条到位后淡出，职务行随后上浮；结尾姓名反向擦除消失。扫描条行程按默认文案宽度硬编码为 536px。
- **适用场景**：口播讲解、播客访谈、标题字幕
- **不适用**：姓名长度与默认差异很大时扫光行程不匹配（脚本内 SWEEP_TRAVEL 为固定像素）
- **标签**：`人名条` `叠加层` `遮罩显现` `扫描光`
- **所需素材**：无需素材；姓名与职务直接改 HTML 文本
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；声明 Montserrat 但未引入字体文件，回退系统字体
- **使用方式**：整个 HTML 合成文件（compositions/lt-mask-reveal.html）。无变量：改 lt-name 与 lt-role；若姓名明显变长/变短，需同步调整脚本中 SWEEP_TRAVEL（默认 536px）。4.8s 锁定。
- **注意事项**：扫描行程是按默认文案宽度写死的常量，改姓名后视觉可能不同步，需手调。
- **本机实测**：✅ 测试通过

<a id="block-lt-neon-border"></a>
#### 人名条·霓虹描边面板（Neon Border）（lt-neon-border）

- **类型**：场景块　**来源路径**：`registry/blocks/lt-neon-border`
- **规格**：时长 4.8s　画布 1920x1080
- **用途**：圆角半透明面板的边框上有两段霓虹光弧（相隔半圈、对角呼应）沿路径逐角跳跃（step）或平滑滑行（glide），拖出三层辉光加白色灯丝核心的尾迹；面板内姓名与职务依次淡入，结尾整体缩小淡出。光弧几何、速度、颜色、辉光全部由变量实时驱动。
- **适用场景**：品牌宣传、口播讲解、发布会、标题字幕
- **不适用**：极简风格视频（霓虹辉光较抢眼）
- **标签**：`人名条` `霓虹` `辉光` `循环光效` `SVG`
- **所需素材**：无需素材；姓名、职务、霓虹颜色等全部经变量配置
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；SVG 光弧由脚本程序化生成，无图片/字体外链（Inter 为系统回退）
- **可编辑变量**（9）：name=姓名、role=职务、accent=霓虹主色、movement=运动方式（step 顿挫/glide 平滑）、speed=光弧速度（角/秒）、cornerRadius=面板圆角半径 px、thickness=描边厚度 px、arcLength=光弧长度 %、glow=辉光强度倍数
- **使用方式**：整个 HTML 合成文件（compositions/lt-neon-border.html）。9 个变量：name/role 文字，accent 光色，movement 选 step（角上顿挫）或 glide（平滑），speed 每秒跳角数，cornerRadius 圆角半径，thickness 线宽，arcLength 光弧长度百分比，glow 辉光强度。4.8s 固定，光弧动画贯穿全片且逐帧可求解。
- **注意事项**：面板尺寸（820x210）固定，超长职务文字会溢出；glow 调太高会糊。
- **本机实测**：✅ 测试通过

<a id="block-lt-side-rule"></a>
#### 人名条·侧竖线（Lower Third Side Rule）（lt-side-rule）

- **类型**：场景块　**来源路径**：`registry/blocks/lt-side-rule`
- **规格**：时长 4.8s　画布 1920x1080
- **用途**：无卡片人名条：左侧薄荷绿竖条自顶向下画出（scaleY），右侧 League Gothic 风格 92px 压缩大写姓名与等宽字体职务从左侧滑入；结尾职务先淡出、姓名上移、竖条收回。文字均带投影，适合直接叠在实拍素材上。
- **适用场景**：口播讲解、播客访谈、标题字幕、新闻播报
- **不适用**：需要卡片底色衬托的场景（本块无底）
- **标签**：`人名条` `叠加层` `竖线` `极简`
- **所需素材**：无需素材；姓名与职务直接改 HTML 文本
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；声明 League Gothic 与 JetBrains Mono 但未引入字体文件，回退系统字体
- **使用方式**：整个 HTML 合成文件（compositions/lt-side-rule.html）。无变量：改 lt-name 与 lt-role；竖条颜色在 CSS .lt-bar 中改。4.8s 锁定，0.1s 入、4.25s 起退场。
- **注意事项**：文字硬编码占位；92px 大字加 nowrap，长姓名会超画面。
- **本机实测**：✅ 测试通过

<a id="block-lt-soft-pill"></a>
#### 人名条·软胶囊（Lower Third Soft Pill）（lt-soft-pill）

- **类型**：场景块　**来源路径**：`registry/blocks/lt-soft-pill`
- **规格**：时长 4.8s　画布 1920x1080
- **用途**：白色胶囊形人名条：整体从左下角锚点带回弹放大浮现（scale+上浮），内部橙色状态圆点先弹性放大，姓名与职务再依次滑入；结尾胶囊缩小下沉淡出。圆角大、投影柔，气质轻快。
- **适用场景**：口播讲解、播客访谈、标题字幕、教育科普
- **不适用**：深色画面上白胶囊过亮时可改配色
- **标签**：`人名条` `叠加层` `胶囊` `圆点` `轻快`
- **所需素材**：无需素材；姓名与职务直接改 HTML 文本
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；声明 Montserrat 但未引入字体文件，回退系统字体
- **使用方式**：整个 HTML 合成文件（compositions/lt-soft-pill.html）。无变量：改 lt-name 与 lt-role；圆点颜色在 CSS .lt-dot 中改。4.8s 锁定，0.1s 入、4.3s 出。
- **注意事项**：文字硬编码占位；胶囊随文字变宽，超长文案注意画面边界。
- **本机实测**：✅ 测试通过

<a id="block-lt-stack-bars"></a>
#### 人名条·双条堆叠（Lower Third Stack Bars）（lt-stack-bars）

- **类型**：场景块　**来源路径**：`registry/blocks/lt-stack-bars`
- **规格**：时长 4.8s　画布 1920x1080
- **用途**：双层横条人名条：上层深黑色姓名条（大写粗字）从左 clip-path 擦入，下层黄色职务条（等宽大写）从右反向擦入，两相呼应；结尾按相反顺序各自擦出。无卡片、色块对比强。
- **适用场景**：口播讲解、播客访谈、标题字幕、社媒短视频
- **不适用**：浅色画面上黑条突兀时可改配色
- **标签**：`人名条` `叠加层` `色块` `对向擦除`
- **所需素材**：无需素材；姓名与职务直接改 HTML 文本
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；声明 Archivo Black 与 Space Mono 但未引入字体文件，回退系统字体
- **使用方式**：整个 HTML 合成文件（compositions/lt-stack-bars.html）。无变量：改 lt-name 与 lt-role；黑条/黄条颜色在 CSS 中改。4.8s 锁定，0.1s 入、4.25s 起退场。
- **注意事项**：文字硬编码占位；两行均为大写样式（CSS text-transform），中文不受影响。
- **本机实测**：✅ 测试通过

<a id="block-mk-callout-highlight"></a>
#### 逐词扫亮字幕（Word-Sweep Highlight）（mk-callout-highlight）

- **类型**：场景块　**来源路径**：`registry/blocks/mk-callout-highlight`
- **规格**：时长 8s　画布 1920x1080
- **用途**：卡拉OK式逐词强调：一句话按空格拆成词 span，初始为浅灰，一个 0 到 1 的标量在 sweep 时间窗内线性推进，词按顺序由浅灰渐变为墨色，形成逐词点亮；整句入场淡入上浮、结尾淡出上移。专为跟配音对轨设计。
- **适用场景**：口播讲解、教育科普、标题字幕、卖点强调
- **不适用**：多句长文案（单句设计，maxWidth 内换行）
- **标签**：`卡拉OK字幕` `逐词高亮` `字幕` `极简`
- **所需素材**：无需素材；句子、字号、位置、明暗模式在脚本 CONFIG 中配置
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；Inter 为系统回退，无字体外链
- **使用方式**：整个 HTML 合成文件（compositions/mk-callout-highlight.html）。无组合变量：CONFIG 里改 text（句子）、fontSize、maxWidth、x/y（null 为居中）、scheme（light/dark）、sweep.start/end（扫亮窗口秒数）；要跟配音可在 sweep 窗口内拆多段 tween。8s 锁定。
- **注意事项**：改句子需编辑脚本 CONFIG；x 与 maxWidth 之和超 1920 会被裁切而不是提前换行。
- **本机实测**：✅ 测试通过

<a id="block-mk-specs-list"></a>
#### 规格清单（Specs Checklist）（mk-specs-list）

- **类型**：场景块　**来源路径**：`registry/blocks/mk-specs-list`
- **规格**：时长 8s　画布 1920x1080
- **用途**：左对齐规格/特性清单：每行为「标签 + 值」，行与行以 0.18s 错峰从左滑入，每行下方的 accent 下划线随后扫出；可选左侧暗色渐变 scrim 保证压在实拍上的可读性，支持浅/深两套。
- **适用场景**：产品介绍、卖点强调、教程演示、发布会
- **不适用**：需要图标的清单（本块纯文字行）
- **标签**：`清单` `规格` `列表` `极简` `逐行入场`
- **所需素材**：无需素材；行内容（标签+值）在脚本 CONFIG 中配置
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无字体外链
- **使用方式**：整个 HTML 合成文件（compositions/mk-specs-list.html）。无组合变量：CONFIG 改 rows 数组（label/value）、underline、lineWidth、scrim（0 到 1 左缘压暗）、x、rowGap、stagger、scheme。8s 锁定。
- **注意事项**：改清单要编辑脚本 CONFIG；行数增多时注意 8 秒内的错峰总时长是否超出退场点。
- **本机实测**：✅ 测试通过

<a id="block-vfx-text-cursor"></a>
#### 光标辉光文字（VFX Text Cursor）（vfx-text-cursor）

- **类型**：场景块　**来源路径**：`registry/blocks/vfx-text-cursor`
- **规格**：时长 8s　画布 1920x1080
- **用途**：黑色舞台上的戏剧化文字揭示：logo 从下方滑入定位；随后卡片弹出，打字机逐字敲出 HTML（光标跟随、逐字 0.085 秒），敲完整体滑动归位，辅助词带模糊依次弹入；短语 A 向左带模糊滑出、短语 B 从右侧进入；WebGL 后处理为文字叠加光标辉光、色差阴影射线与光谱色边缘（无 WebGL 时退化为纯 DOM 版本，时间线一致）。
- **适用场景**：标题字幕、片头片尾、发布会
- **不适用**：明亮背景（本块为纯黑舞台）
- **标签**：`html-in-canvas` `文字` `着色器` `光标` `色差`
- **所需素材**：无需素材；两段短语与辅助词硬编码在 HTML 中。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；Google Fonts：Big Shoulders Display；本地 WebGL（可选，缺失自动降级）。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/vfx-text-cursor.html 后嵌入工程；无注册变量，改 HTML 中 phrase-a/phrase-b 与支持词文本即可。
- **注意事项**：registry 标注 experimental；打字节奏与短语滑动时间为固定编排，长文案需自行调时间线。
- **本机实测**：⚠️ 环境受限：vfx-text-cursor.html: 帧无变化（截图通道超时：页面渲染过重）; 无任何文件呈现动画证据（页面渲染过重导致无头截图通道超时（软件渲染限制））

<a id="block-weight-wave"></a>
#### 字重波浪（Weight Wave）（weight-wave）

- **类型**：场景块　**来源路径**：`registry/blocks/weight-wave`
- **规格**：时长 6s　画布 1920x1080
- **用途**：变量字体动态标题：一道"粗细波峰"沿标题横向扫过，波峰经过的字符字重从 400 涨到 1000 并带 -12 度倾斜，随后回落——完全由 Recursive 变量字体的 wght/slnt 轴驱动（font-variation-settings），不靠 transform 缩放；循环往复，支持左右方向、波峰宽度、扫过速度等参数，闭式纯函数驱动可精确 seek。
- **适用场景**：标题字幕、品牌宣传、社媒短视频、发布会
- **不适用**：中文标题（随块分发的 Recursive 字体仅覆盖 latin 字符集）
- **标签**：`排版` `动态文字` `标题` `变量字体`
- **所需素材**：无需外部素材：标题文字、颜色、字重范围等走变量；变量字体 assets/fonts/Recursive-wght-slnt-latin.woff2（OFL）随块分发。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；本地变量字体文件（非 Google Fonts）。
- **可编辑变量**（9）：text=标题文本（≤64 字符）、color=文字颜色、background=背景颜色、weightFrom=静态字重、weightTo=波峰字重、crestWidth=波峰宽度（字符数）、sweepSpeed=扫过速度（次/秒）、slant=波峰倾斜角、direction=扫过方向（ltr/rtl）
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/weight-wave.html 后嵌入工程（assets/fonts 需随行）；9 个变量可调文本/颜色/波峰形态/方向；标题超长会自动缩字号适配行宽。
- **注意事项**：必须保证 woff2 随工程分发且为变量字体——换成静态字体后效果会静默失效（块内有墨量探针会在控制台报错）。
- **本机实测**：✅ 测试通过

<a id="block-wireframe-portal-title"></a>
#### 线框门户标题（Wireframe Portal Title）（wireframe-portal-title）

- **类型**：场景块　**来源路径**：`registry/blocks/wireframe-portal-title`
- **规格**：时长 8s　画布 1920x1080
- **用途**：3D 线框标题卡：开场 2D 版面在 0.45-2.5 秒被门户虹膜式撕开（irregular burst，带景深雾与色差边缘），镜头穿行进入线框世界，标题字样穿过门户入场并伴随两次确定性 glitch 抖动；随后按 phraseDuration/phraseEasing 逐字母交换为第二句替换语（自动排版换行），结尾镜头推进 + 白闪复位收尾。
- **适用场景**：标题字幕、片头片尾、发布会
- **不适用**：需要中文大字标题（内置 Geist 字体不含 CJK）
- **标签**：`3D 动效` `标题卡` `线框` `门户` `爆开` `文字替换`
- **所需素材**：无需外部素材：主标题/替换句/副标题/强调色走变量；Geist 三档字重 TTF（OFL）随块分发。
- **依赖**：GSAP 3.14.2 与 clipper-lib 6.4.2（jsdelivr CDN）；本地 Geist 字体文件。
- **可编辑变量**（9）：title=主标题（≤18 字符）、replacementPhrase=3D 替换语句、phraseDuration=换句时长（秒）、phraseEasing=换句缓动（1 柔和-8 疾速）、settleGlitch=字母落定故障强度、depthFog=景深雾开关、subtitle=副标题、accent=强调色、burstChaos=门户爆开随机度（0-2）
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/wireframe-portal-title/wireframe-portal-title.html 后嵌入工程（assets/fonts 需随行）；9 个变量控制文字与换句节奏；SKILL.md 附带编辑说明。
- **注意事项**：标题与替换语按拉丁字体排版，中文需自备字体并验证 3D 拉字流程；白闪结尾为固定编排。
- **本机实测**：✅ 测试通过

<a id="block-yt-prism-title"></a>
#### 色差棱边标题（Chromatic Fringe Title）（yt-prism-title）

- **类型**：场景块　**来源路径**：`registry/blocks/yt-prism-title`
- **规格**：时长 6s　画布 1920x1080
- **用途**：透明底展示标题：大字以重模糊（18px）对焦入场，红/蓝 prism 副本棱边先散开再收拢到静置偏移，随后持续轻微呼吸；标题带透视弓形倾斜（perspective 950px + rotateX 6 度）与缓慢缩放漂移，整体适合叠加在实拍或背景块之上。
- **适用场景**：标题字幕、片头片尾、品牌宣传
- **不适用**：需要不透明完整版面的标题（根背景透明）
- **标签**：`排版` `标题卡` `创作者` `色差` `透明底`
- **所需素材**：无需素材；标题文本/颜色/字号/位置在 HTML 内 CONFIG 中改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；系统字体栈。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/yt-prism-title.html 后嵌入工程；无注册变量，CONFIG 控制标题、颜色、字号、坐标、模糊量、棱边、弓形角度与漂移开关。
- **注意事项**：CONFIG 为 HTML 内硬编码；根为透明背景，需与底画面配合使用。
- **本机实测**：✅ 测试通过

### 组件（64）

<a id="component-blur-in"></a>
#### 模糊入字（blur-in）

- **类型**：组件　**来源路径**：`registry/components/blur-in`
- **用途**：Operator Black 风格的词级内容揭示：每个词从 10px 模糊、下方 8px、透明的状态同步收敛为清晰锐利（0.36s power3.out，词间 0.04s 错峰），一行文案逐词从虚到实落定；字号、词色（strong/muted/accent）与对齐可调，词距随字号缩放。
- **适用场景**：标题字幕、口播讲解、教育科普、品牌宣传
- **不适用**：场景中途需要换词换句的场合（只揭示一条静态文案）、需要逐字符级联的场合（词级单位）
- **标签**：`blur-in` `text-effect` `reveal` `typography`
- **所需素材**：无需素材；词文案需改片段内 span（内置 Design systems for video）。
- **依赖**：GSAP 3.14.2（demo 经 jsdelivr CDN 加载）
- **可编辑变量**（3）：size=字号 px（24-120，默认 52，词距随动）、tone=词色 strong/muted/accent（跟随亮暗帧 token）、align=对齐 left/center/right
- **使用方式**：粘贴式组件：复制 markup+CSS+script 进合成，demo 时间线在 0.3s 起对 span 做 fromTo（blur/y/opacity，stagger 0.04s），挂入自己的 paused timeline；变量由脚本写入 CSS 自定义属性。
- **注意事项**：片段无内置时间线，动画配方在 demo 中；文案为内置演示词，需替换 span 内容。
- **本机实测**：✅ 测试通过

<a id="component-blur-out-up"></a>
#### 模糊位移词动效（blur-out-up）

- **类型**：组件　**来源路径**：`registry/components/blur-out-up`
- **用途**：词级位移+模糊原语：demo 配方让每个词从下方 22px、5px 模糊、0.92 缩放中逐词浮入清晰（0.3s power3.out，错峰 0.055s）；方向（上下左右）、行程（0.5/1/1.85 倍）、模糊（0.45/1/2.2 倍）与词色均可调，同一配方既可做入场也可做上飘带模糊的空气感离场。
- **适用场景**：标题字幕、口播讲解、片头片尾
- **不适用**：需要整段句子一次性切换的场景、需要字符级碎裂爆炸效果（用 char-slam-explode）
- **标签**：`typography` `blur` `motion-primitive` `words`
- **所需素材**：无需素材；词文案需改片段内 span（内置 HELLO）。
- **依赖**：GSAP 3.14.2（demo 经 jsdelivr CDN 加载）
- **可编辑变量**（4）：direction=偏移方向 up/down/left/right、distance=行程 close/standard/far、blur=模糊档 soft/standard/heavy、tone=词色 ink/paper/accent
- **使用方式**：粘贴式组件：复制 markup+CSS+script 进合成，在自己的 paused timeline 里按 demo 配方对 span 做 fromTo（驱动 --hf-word-y/scale/blur 自定义属性）；变量写入 CSS 自定义属性。
- **注意事项**：名为 blur-out-up 但配方方向可调；片段只提供变量与样式，进出节奏由宿主时间线决定。
- **本机实测**：✅ 测试通过

<a id="component-bottom-up-letters"></a>
#### 自下而上逐字揭示（bottom-up-letters）

- **类型**：组件　**来源路径**：`registry/components/bottom-up-letters`
- **用途**：确定性文本拆分器：脚本把目标元素的每个字符（或整词）包进 span，初始透明并从基线下方 0.85em（可选 0.45/1.5em）悬停，方向可反向为上方落下；宿主时间线逐个错峰揭示（demo：back.out(1.7)、每字 0.48s、stagger 0.025s），形成从左到右逐字升起的排版动效。
- **适用场景**：标题字幕、片头片尾、教育科普、品牌宣传
- **不适用**：长句逐字揭示读感碎（改 word 档保持整词）、需要模糊或缩放配合的复合效果（只做位移+透明）
- **标签**：`text` `letters` `reveal` `splitter`
- **所需素材**：无需素材：给自己的文本元素加 class="hf-bottom-up-letters" 即可（无自带 markup）。
- **依赖**：GSAP 3.14.2（demo 经 jsdelivr CDN 加载）
- **可编辑变量**（3）：unit=拆分单位 letter/word、direction=起点方向 up（下方升起）/down（上方落下）、travel=起始距离 close/standard/far（0.45/0.85/1.5em）
- **使用方式**：行为式组件：片段只含 style+script（变量声明挂在 style 元素上），复制进合成后给文本元素加 class="hf-bottom-up-letters"，脚本自动拆字；再在自己的 timeline 里对 .hf-bottom-up-letters-char 做 stagger 揭示；可按 registry 安装到 compositions/components/bottom-up-letters.html 后引用。
- **注意事项**：重复调用有 data-hfLettersReady 防护，但改 unit 后需重新拆分；空格替换为不间断空格。
- **本机实测**：✅ 测试通过

<a id="component-caption-blend-difference"></a>
#### 差值混合自动反色字幕（caption-blend-difference）

- **类型**：组件　**来源路径**：`registry/components/caption-blend-difference`
- **用途**：纯 CSS 字幕样式：给字幕容器加 .blend-difference（mix-blend-mode: difference、白字），文字对背景逐像素反色——深底上白、浅底上黑，彩色画面上翻转为互补色（蓝→橙、红→青、绿→品红）；混合被动生效，任意 GSAP 动画照常叠加；另有 exclusion 柔和版与 screen 暗部发光版。
- **适用场景**：标题字幕、口播讲解、社媒短视频
- **不适用**：合成根没有 isolation:isolate 的场合（混合会打到页面底色而失效）、需要固定对比色不受背景影响的字幕
- **标签**：`blend-mode` `captions` `contrast` `inversion`
- **所需素材**：无需素材；写好字幕文字即可。
- **依赖**：无外部依赖（内置 CSS）；demo 中的 GSAP 仅作普通动画示例，效果本身不依赖。
- **使用方式**：样式类组件：复制 style 中的 .blend-difference 系列类到自己的合成；合成根（或字幕与视频的共同祖先）必须 isolation: isolate，字幕容器加 class、文字设白色即可；可用 --blend-caption-color/--blend-mode 微调；registry 安装路径 compositions/components/caption-blend-difference.html 内含用法示例。
- **注意事项**：必须确认祖先有 isolation: isolate，否则反色失效；大面积逐帧混合有一定合成开销。
- **本机实测**：✅ 测试通过

<a id="component-caption-camera-follow"></a>
#### 镜头跟拍字幕（caption-camera-follow）

- **类型**：组件　**来源路径**：`registry/components/caption-camera-follow`
- **规格**：时长 9s　画布 1920×1080
- **用途**：词不动、镜头动的一句字幕：每个新词按已写内容包围盒的比例取字号、交替放到右侧或下一行，包围盒几何级增大，镜头随之匀速指数拉远，使每个词都以近似相同尺寸落屏；旧词保持点亮只是变小，像手写页面向左上堆积；最后一拍沿同一拉远继续退出直到整句一屏可读；每次运镜带径向运动模糊（各词按离移动中心距离分摊模糊量），所有缓动为手写三次贝塞尔。
- **适用场景**：口播讲解、社媒短视频、教育科普、品牌宣传
- **不适用**：句子很短或词数很少（拉远结构撑不起来）、需要逐句滚动字幕列表的场景
- **标签**：`captions` `camera` `typography` `motion-primitive`
- **所需素材**：无需素材；句子文案与高亮词需改源码（内置演示句）。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **可编辑变量**（3）：accent=高亮词颜色 gold/green/blue/violet、framing=镜头留白 tight/standard/wide（词落屏尺寸随之变化）、smear=径向运动模糊 off/subtle/standard/heavy
- **使用方式**：挂载式：安装为 compositions/components/caption-camera-follow.html；注意其脚本位于合成根内部，宿主克隆 template 内容后只运行根内脚本——勿把 markup 留在 template 外（会得到无时间线的黑卡片）；变量用 data-variable-values JSON 传入。
- **注意事项**：演示句子与高亮词索引写死在源码，换文案需同步改词表；全手写缓动，勿混入预设 ease。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-caption-clip-wipe"></a>
#### 擦拭揭示字幕（caption-clip-wipe）

- **类型**：组件　**来源路径**：`registry/components/caption-clip-wipe`
- **规格**：时长 8s　画布 1920×1080
- **用途**：逐词卡拉OK字幕：大写粗体词按词级时间表逐个以 clip-path inset 从左向右擦出（0.3s power2.out），预置索引的关键词转金色；词播完后整行以错峰 clip-path 收拢擦除退场、整组淡隐，换下一组词；字号按整组文本自动收窄以适配画幅；底部居中排版。
- **适用场景**：标题字幕、口播讲解、社媒短视频、教育科普
- **不适用**：需要逐字级精细时序的场景、文案频繁更换的项目（词表与时间写死，需改源码）
- **标签**：`captions` `clip-path` `wipe` `karaoke`
- **所需素材**：无需素材；演示文案、逐词 start/end 秒与关键词索引写死在源码，替换需手改 WORDS 数组。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）+ Google Fonts Poppins 800
- **使用方式**：完整字幕合成：安装到 compositions/components/caption-clip-wipe.html；片段为自带 8s 时间轴的 1920×1080 演示（data-timeline-locked），可整页挂载或按其结构改编为自己的字幕层；无 data-variable-values 变量。
- **注意事项**：词级时间轴与关键词集合硬编码，适配新文案要重排 WORDS/GROUPS；字幕组行尾留 0.5s 淡出。
- **本机实测**：✅ 测试通过

<a id="component-caption-editorial-emphasis"></a>
#### 编辑风强调字幕（caption-editorial-emphasis）

- **类型**：组件　**来源路径**：`registry/components/caption-editorial-emphasis`
- **规格**：时长 8s　画布 1920×1080
- **用途**：双字体编辑排版字幕：普通词用 Inter 86px，强调词用 Playfair Display 衬线 180px（可选斜体、奶白色），尺寸对比制造杂志式重音；词以左下角为锚从 1.12 缩放落定，第二行从画面外 -1920px 横滑入；组与组之间前组置隐、后组进场，末尾统一淡出。
- **适用场景**：标题字幕、品牌宣传、电商带货、社媒短视频
- **不适用**：需要中性等宽排版的字幕、强调词过多的长句（180px 大字会挤爆画面）
- **标签**：`captions` `editorial` `typography` `emphasis`
- **所需素材**：无需素材；文案与强调/斜体标记（n/i/e 类映射）写死在源码，需手改词表。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）+ Google Fonts Inter 400 与 Playfair Display 800（正体+斜体）
- **使用方式**：完整字幕合成：安装到 compositions/components/caption-editorial-emphasis.html，自带 8s 演示时间轴；改编时按 CLASS_MAP（n 普通词/i 斜体/e 强调词）重组词表。
- **注意事项**：强调词为大字号衬线体，需控制长度防溢出；第二行横滑时长固定。
- **本机实测**：✅ 测试通过

<a id="component-caption-emoji-pop"></a>
#### 表情包弹跳字幕（caption-emoji-pop）

- **类型**：组件　**来源路径**：`registry/components/caption-emoji-pop`
- **规格**：时长 8s　画布 1920×1080
- **用途**：社媒风粗字幕：Gabarito 900 白字加 3px 黑描边，词组整行以横向挤压弹入（scaleX 0.8→1，power3.out）、退场反向挤压（scaleX 0.75+淡出）；另有大号 emoji 行（系统 emoji 字体）随节奏插入，整体口语化、节奏快。
- **适用场景**：社媒短视频、电商带货、口播讲解
- **不适用**：高端严肃品牌调性（描边+emoji 偏娱乐化）、依赖跨平台 emoji 外观一致性的需求（emoji 随系统字体渲染）
- **标签**：`captions` `emoji` `social` `stroke`
- **所需素材**：无需素材；文案与 emoji 写死在源码需手改；emoji 渲染依赖系统字体。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）+ Google Fonts Gabarito 900
- **使用方式**：完整字幕合成：安装到 compositions/components/caption-emoji-pop.html，自带 8s 演示时间轴；改编按内置词组结构替换文案。
- **注意事项**：emoji 用 Apple Color Emoji/Segoe UI Emoji/Noto Color Emoji 系统栈，跨平台外观不一致；描边宽度固定 3px。
- **本机实测**：✅ 测试通过

<a id="component-caption-glitch-rgb"></a>
#### RGB 故障字幕（caption-glitch-rgb）

- **类型**：组件　**来源路径**：`registry/components/caption-glitch-rgb`
- **规格**：时长 8s　画布 1920×1080
- **用途**：赛博故障风字幕：Space Grotesk 粗体白字，激活词带红/青双色偏移 text-shadow（#ff003c 与 #00e5ff 按抖动强度左右撕开）模拟色散，配合整组小幅位移抖动与全屏 CRT 扫描线叠层、底部渐隐晕影；词播完褪色变暗，组尾快速淡出。
- **适用场景**：社媒短视频、活动开场、标题字幕、新闻播报
- **不适用**：需要干净稳定画面的商务场景、光敏敏感观众为主的场合（持续抖动）
- **标签**：`captions` `glitch` `cyber` `tech` `rgb`
- **所需素材**：无需素材；文案与抖动参数写死在源码需手改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）+ Google Fonts Space Grotesk 700
- **使用方式**：完整字幕合成：安装到 compositions/components/caption-glitch-rgb.html，自带 8s 演示时间轴与扫描线叠层。
- **注意事项**：RGB 偏移以 text-shadow 实现，字形边缘彩色重影是刻意效果；扫描线为固定 CSS 叠层。
- **本机实测**：✅ 测试通过

<a id="component-caption-gradient-fill"></a>
#### 渐变填充字幕（caption-gradient-fill）

- **类型**：组件　**来源路径**：`registry/components/caption-gradient-fill`
- **规格**：时长 8s　画布 1920×1080
- **用途**：Montserrat 900 大字以 background-clip:text 填充彩色渐变：词激活瞬间先弹到 1.04 缩放再回弹落定，同时 backgroundPosition 从 100% 0 起流动扫过渐变，词尾缩回 1；整组结尾淡隐换组，色彩鲜艳、动感弹跳。
- **适用场景**：社媒短视频、电商带货、活动开场、标题字幕
- **不适用**：需要低调单色字幕的场景、渐变色与品牌色不一致又不想改 CSS 的场合
- **标签**：`captions` `gradient` `colorful` `bounce`
- **所需素材**：无需素材；文案与渐变色写死需手改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）+ Google Fonts Montserrat 900
- **使用方式**：完整字幕合成：安装到 compositions/components/caption-gradient-fill.html，自带 8s 演示时间轴。
- **注意事项**：background-clip:text 已带 -webkit- 前缀；渐变流动只在词激活窗口内发生。
- **本机实测**：✅ 测试通过

<a id="component-caption-highlight"></a>
#### 背景扫红字幕（caption-highlight）

- **类型**：组件　**来源路径**：`registry/components/caption-highlight`
- **规格**：时长 8s　画布 1920×1080
- **用途**：TikTok 风卡拉OK字幕：Montserrat 800 白字带投影，激活词背后一块色块背景从 scaleX 0 横扫展开（0.15s power2.out），词身亮度小幅脉冲强调；词尾色块反向收拢淡出，整组结束整体淡隐——每词一块扫过即走的高亮底色。
- **适用场景**：社媒短视频、口播讲解、标题字幕、电商带货
- **不适用**：高亮色与画面主色冲突的场景、需要逐字而非逐词高亮的场合
- **标签**：`captions` `highlight` `tiktok` `social` `karaoke`
- **所需素材**：无需素材；文案、词级时间与高亮色写死需手改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）+ Google Fonts Montserrat 800
- **使用方式**：完整字幕合成：安装到 compositions/components/caption-highlight.html，自带 8s 演示时间轴。
- **注意事项**：高亮底色与文字同为内置配色，换品牌色需改 CSS。
- **本机实测**：✅ 测试通过

<a id="component-caption-kinetic-slam"></a>
#### 全屏砸字字幕（caption-kinetic-slam）

- **类型**：组件　**来源路径**：`registry/components/caption-kinetic-slam`
- **规格**：时长 8s　画布 1920×1080
- **用途**：Anton 全屏单词冲击字幕：每一拍只显示一个巨大的词，入场方向在若干预设间交替（从不同侧猛砸落定），词尾 0.1s 快速淡出切下一词；构图极简、冲击力强，逐词接力形成动态排版节奏。
- **适用场景**：社媒短视频、活动开场、标题字幕、卖点强调
- **不适用**：需要多词同屏上下文的场景、节奏慢的叙事内容
- **标签**：`captions` `kinetic` `slam` `typography`
- **所需素材**：无需素材；单词表与时间写死需手改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）+ Google Fonts Anton
- **使用方式**：完整字幕合成：安装到 compositions/components/caption-kinetic-slam.html，自带 8s 演示时间轴。
- **注意事项**：单屏一词，长句会拆成很多拍；入场方向交替逻辑内置，改编时注意顺序。
- **本机实测**：✅ 测试通过

<a id="component-caption-matrix-decode"></a>
#### 矩阵解码字幕（caption-matrix-decode）

- **类型**：组件　**来源路径**：`registry/components/caption-matrix-decode`
- **规格**：时长 8s　画布 1920×1080
- **用途**：黑客解码式字幕：每个词先显示两帧由种子确定性生成的乱码字符（scrambleChars 按词索引派生），0.1s 一换，随后锁定为真实文本——整行像被逐词解码出来；组淡入淡出衔接，Space Grotesk 等宽气质。
- **适用场景**：标题字幕、产品介绍、活动开场、社媒短视频
- **不适用**：品牌调性安静高端的场景（字符翻腾偏极客风）、需要逐字符长序列解码的场合
- **标签**：`captions` `scramble` `matrix` `decode` `tech`
- **所需素材**：无需素材；文案与词级时间写死需手改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）+ Google Fonts Space Grotesk 700
- **使用方式**：完整字幕合成：安装到 compositions/components/caption-matrix-decode.html，自带 8s 演示时间轴。
- **注意事项**：乱码由词索引种子生成、确定性可复现，但字符集写死；两帧乱码按帧表呈现、seek 一致。
- **本机实测**：✅ 测试通过

<a id="component-caption-neon-accent"></a>
#### 霓虹多彩字幕（caption-neon-accent）

- **类型**：组件　**来源路径**：`registry/components/caption-neon-accent`
- **规格**：时长 8s　画布 1920×1080
- **用途**：霓虹招牌风字幕：Montserrat 词组以 0.65 缩放弹起入场，词组带多彩霓虹辉光强调，整组以 ±14px、约 1.54s 周期的 yoyo 循环持续摇摆漂移（像霓虹灯管微晃），结尾淡出；多个强调色点缀营造夜间招牌氛围。
- **适用场景**：社媒短视频、活动开场、电商带货、标题字幕
- **不适用**：需要静止稳定字幕的场景（整组持续摇摆）、明亮背景画面（霓虹辉光依赖深色环境）
- **标签**：`captions` `neon` `glow` `accent` `wiggle`
- **所需素材**：无需素材；文案与霓虹配色写死需手改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）+ Google Fonts Montserrat 800
- **使用方式**：完整字幕合成：安装到 compositions/components/caption-neon-accent.html，自带 8s 演示时间轴。
- **注意事项**：摇摆为 yoyo repeat 循环，段落时长接近周期整数倍才收得干净；辉光靠 text-shadow，注意层数与性能。
- **本机实测**：✅ 测试通过

<a id="component-caption-neon-glow"></a>
#### 霓虹灯管字幕（caption-neon-glow）

- **类型**：组件　**来源路径**：`registry/components/caption-neon-glow`
- **规格**：时长 8s　画布 1920×1080
- **用途**：Outfit 900 白字带青/品红双色霓虹 text-shadow 辉光（游戏/夜店风），关键词换成强调色辉光；组入场用 steps(1) 硬切亮灯并伴随 8px 横移校正，像灯管通电；词尾辉光衰减为极淡青色，组尾 steps(1) 硬切断电淡出。
- **适用场景**：社媒短视频、活动开场、电商带货、标题字幕
- **不适用**：明亮背景画面（辉光不可读）、需要柔和渐变入场的场景（硬切灯管感是刻意设计）
- **标签**：`captions` `neon` `glow` `gaming`
- **所需素材**：无需素材；文案与辉光配色写死需手改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）+ Google Fonts Outfit 900
- **使用方式**：完整字幕合成：安装到 compositions/components/caption-neon-glow.html，自带 8s 演示时间轴。
- **注意事项**：硬切 steps 缓动是刻意的灯管通电感，勿改为平滑 ease；辉光颜色内置于 CSS。
- **本机实测**：✅ 测试通过

<a id="component-caption-parallax-layers"></a>
#### 主体前后景字幕（caption-parallax-layers）

- **类型**：组件　**来源路径**：`registry/components/caption-parallax-layers`
- **规格**：时长 8s　画布 1920×1080
- **用途**：影视风层叠字幕：同句文字渲染两层——背后一层 220px 巨型 Instrument Serif 红描边空心字（-webkit-text-stroke 5px），前面一层 130px 实心字（含斜体强调）带投影，前后错位形成字幕在主体前后穿插的伪景深；逐词逐行按层级编排入场退场。
- **适用场景**：标题字幕、社媒短视频、品牌宣传
- **不适用**：需要真实抠像主体穿层的场景（纯排版伪景深）、竖屏小画面（背层 220px 大字按 1800px 宽横屏设计，易溢出）
- **标签**：`captions` `parallax` `3d` `depth` `serif`
- **所需素材**：无需素材；文案与斜体标记写死需手改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）+ Google Fonts Instrument Serif（正体+斜体）
- **使用方式**：完整字幕合成：安装到 compositions/components/caption-parallax-layers.html，自带 8s 演示时间轴。
- **注意事项**：两层字号与描边写死；红描边为内置配色，换品牌需改 CSS。
- **本机实测**：✅ 测试通过

<a id="component-caption-particle-burst"></a>
#### 粒子爆点字幕（caption-particle-burst）

- **类型**：组件　**来源路径**：`registry/components/caption-particle-burst`
- **规格**：时长 8s　画布 1920×1080
- **用途**：Outfit 900 白色字幕，预置 5 个关键词在激活瞬间从词身爆出 10 颗彩色圆点粒子：按 seeded 角度环形分布加随机抖动，0.7s 内径向飞散淡去；普通词激活增亮、词尾褪为 40% 白；组尾整组淡出——重点词自带开花特效。
- **适用场景**：社媒短视频、电商带货、卖点强调、活动开场
- **不适用**：每个词都要特效的长文案（粒子仅绑预置关键词）、需要粒子拖尾或重力下落物理感的场合（纯径向飞散）
- **标签**：`captions` `particles` `burst` `keyword` `effects`
- **所需素材**：无需素材；文案、关键词索引与粒子色表写死需手改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）+ Google Fonts Outfit 900
- **使用方式**：完整字幕合成：安装到 compositions/components/caption-particle-burst.html，自带 8s 演示时间轴。
- **注意事项**：粒子为 seeded 确定性生成（非真随机），关键词集合硬编码；粒子层数较多时注意渲染压力。
- **本机实测**：✅ 测试通过

<a id="component-caption-pill-karaoke"></a>
#### 药丸卡拉OK字幕（caption-pill-karaoke）

- **类型**：组件　**来源路径**：`registry/components/caption-pill-karaoke`
- **规格**：时长 8s　画布 1920×1080
- **用途**：Poppins 词组装进浅灰圆角药丸容器，逐词卡拉OK变色：未唱词为灰 #A6A6A6，按词级时间以 linear 渐变淡入为近黑 #1C1E1D；整组按段落显隐，观感干净克制，适合口播跟读。
- **适用场景**：口播讲解、教育科普、标题字幕、播客访谈
- **不适用**：需要炫彩强视觉的场景（该样式刻意素净）、词级时间不准的配音（卡拉OK效果会错拍）
- **标签**：`captions` `karaoke` `pill` `minimal`
- **所需素材**：无需素材；文案与逐词时间写死需手改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）+ Google Fonts Poppins 700
- **使用方式**：完整字幕合成：安装到 compositions/components/caption-pill-karaoke.html，自带 8s 演示时间轴。
- **注意事项**：药丸底色与双色文字写死；换文案必须同步重排词级时间表。
- **本机实测**：✅ 测试通过

<a id="component-caption-texture"></a>
#### 材质流动字幕（caption-texture）

- **类型**：组件　**来源路径**：`registry/components/caption-texture`
- **规格**：时长 8s　画布 1920×1080
- **用途**：Anton 全大写巨字以亮度蒙版填充材质贴图：mask-image 指向 compositions/components/<texture>.png（内置 lava/marble/metal/wood/concrete/rock 六种），蒙版尺寸 200%×200%，mask-position 从 0% 流动到 100%，材质像在字内缓慢流动；词身带暖色 drop-shadow 辉光，词尾阴影放大淡出。
- **适用场景**：活动开场、标题字幕、品牌宣传、社媒短视频
- **不适用**：缺少材质贴图 PNG 的环境（蒙版加载失败文字不可见）、需要细腻小字的场景（大写巨字专用）
- **标签**：`captions` `texture` `mask` `lava`
- **所需素材**：需准备材质蒙版 PNG 放到 compositions/components/<texture>.png（默认 lava.png；可选 lava/marble/metal/wood/concrete/rock）。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）+ Google Fonts Anton + 外部材质图 compositions/components/<texture>.png
- **可编辑变量**（1）：texture=材质名（决定加载 <texture>.png，默认 lava）
- **使用方式**：完整字幕合成：安装到 compositions/components/caption-texture.html；变量 texture 经 data-variable-values JSON 传入（或改 data-composition-variables 默认值）。
- **注意事项**：蒙版为 luminance 模式，贴图亮度决定字形透空；PNG 路径按安装目录约定解析（TEXTURE_URL），路径变动需同步修改。
- **本机实测**：✅ 测试通过

<a id="component-caption-weight-shift"></a>
#### 字重切换字幕（caption-weight-shift）

- **类型**：组件　**来源路径**：`registry/components/caption-weight-shift`
- **规格**：时长 8s　画布 1920×1080
- **用途**：极简优雅的双行字幕：Montserrat 当前行字重 700、非当前行 300，行切换时以 power2.out 在两档字重间平滑过渡，整组以 0.85 缩放轻入场；无多余装饰，靠字重对比引导视线。
- **适用场景**：标题字幕、口播讲解、教育科普、播客访谈
- **不适用**：需要强视觉冲击的场景、不支持字重插值的渲染环境（退化为两档静态切换）
- **标签**：`captions` `typography` `weight` `minimal`
- **所需素材**：无需素材；文案与行级时间写死需手改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）+ Google Fonts Montserrat 300/700
- **使用方式**：完整字幕合成：安装到 compositions/components/caption-weight-shift.html，自带 8s 演示时间轴。
- **注意事项**：字重过渡依赖浏览器对 fontWeight 数值插值的支持；固定双行结构，多行需改源码。
- **本机实测**：✅ 测试通过

<a id="component-caret-swap"></a>
#### 光标替换打字（caret-swap）

- **类型**：组件　**来源路径**：`registry/components/caret-swap`　**作者**：Remocn
- **规格**：时长 3.33s
- **用途**：单行文字替换效果：一支粉→紫渐变光标从左向右展开盖住原句，随即向左坍缩，再以加速节奏逐字打出替换句并保留闪烁光标；以 30fps 时钟编排展开-坍缩-停顿-打字四拍（默认总长 3.33s，长宿主延长定格、短宿主压缩各拍）；字体加载后测量文本，前后两句同步缩放以适配宿主宽度；使用内置 Geist 可变字重字体。
- **适用场景**：标题字幕、产品介绍、口播讲解、招聘
- **不适用**：多行长句（单行效果，换行符会被替换为空格）、字体文件缺失的环境（回退系统字体，视觉漂移）
- **标签**：`typewriter` `caret` `swap` `text-effects`
- **所需素材**：无需素材：准备前后两句文案即可；Geist-Latin.woff2 随组件安装（registry-item 声明的 asset）。
- **依赖**：GSAP 3.14.2 + CustomEase 3.14.2（均 jsdelivr CDN）+ 内置 Geist-Latin.woff2（@font-face 相对路径引用）
- **可编辑变量**（7）：from_text=被光标盖住的短语、to_text=逐字打出的替换短语、font_size=最大字号 px（两句同缩适配宿主）、font_weight=字重（Geist 内置档位）、color=文字颜色、caret_color=光标渐变顶部色、caret_color_end=光标渐变底部色
- **使用方式**：挂载式：安装到 compositions/components/caret-swap/（含 woff2 字体文件），宿主用 class="clip" 的 div + data-composition-src 指向 caret-swap.html，配 data-start/data-duration/data-track-index；变量用 data-variable-values JSON 传入；registry 声明 wipe-start sync（约 0.67s）。
- **注意事项**：registry 本地副本只带 Geist-OFL.txt 许可文件、未见 woff2 本体，安装时须确保字体在组件旁（缺失需自备）；文本在字体就绪后才测量，字体晚到会影响首帧布局。
- **本机实测**：✅ 测试通过

<a id="component-char-slam-explode"></a>
#### 字符爆散重组（char-slam-explode）

- **类型**：组件　**来源路径**：`registry/components/char-slam-explode`
- **规格**：时长 3.5s
- **用途**：标题字形以构建期固定 LCG 种子生成的散点表各自飞散悬停（爆炸定格），随后错峰飞回、带过冲地砸合成一字，落定瞬间触发三帧舞台震动（slam-impact sync 在 IN 内 1.52s）；HOLD 期间轻微漂移后归于完全静止，收尾整字缩小淡出；散射距离与旋转可选 tight/wild。
- **适用场景**：活动开场、标题字幕、卖点强调、社媒短视频
- **不适用**：需要长段落文本的场景（标题级短词最佳）、安静叙事段落（砸击震动偏激烈）
- **标签**：`typography` `scatter` `slam` `impact`
- **所需素材**：无需素材；准备标题文案（内置 Impact）。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **可编辑变量**（3）：text=标题文案（逐字拆分）、accent=标题与辉光色 green/blue/violet、spread=散射距离 tight/wild
- **使用方式**：挂载式：安装为 compositions/components/char-slam-explode.html，宿主用 class="clip" 的 div + data-composition-src 指向它，data-start 对准冲击前的节拍；变量用 data-variable-values JSON 传入；registry 声明 slam-impact（1.52s）可对齐音效。
- **注意事项**：散点表为构建期生成的只读数据，运行时不可改散射姿态；IN 固定 1.64s，时长不足时压缩。
- **本机实测**：✅ 测试通过

<a id="component-colorama-wipe"></a>
#### 彩虹擦亮标题揭示（colorama-wipe）

- **类型**：组件　**来源路径**：`registry/components/colorama-wipe`
- **用途**：AE 闪亮擦拭的确定性 canvas 复刻：标题文本本体隐藏（保持布局），两块 canvas 覆盖其盒子作画——一支带羽化、倾斜 40° 的擦拭前沿扫过文字，前沿处叠加复合模糊，强度经 Colorama 渐变映射为黑→藏青→蓝→青→紫→白的彩色流光，前沿过后再叠一层清晰的锐利副本淡入；in/hold/out 三段时长可配，时间窗口外不绘制（元素显隐由该擦拭全权管理）；无随机无时钟，逐帧为时间线时间的纯函数。
- **适用场景**：标题字幕、片头片尾、品牌宣传、发布会
- **不适用**：多行文本（一次只作用于一行，多行需逐行各挂一次）、字体未就绪就挂载的场合（文字在 attach 时栅格化一次，晚到的字体不生效）
- **标签**：`text` `reveal` `wipe` `colorama` `gradient` `blur`
- **所需素材**：无需素材：作用于合成里已有的单行文字元素。
- **依赖**：GSAP（须在片段之前加载；demo 经 jsdelivr CDN 3.14.2）
- **使用方式**：函数式组件：把片段并入合成（在 GSAP 之后），字体就绪后调 attachColoramaWipe(选择器, tl, { at, in, hold, out, cycle, feather, tilt, blur, trail, noise, crisp, scale }) 并把 tl 注册到 window.__timelines；定位上下文须为最近的 data-composition-id 祖先；可按 registry 安装到 compositions/components/colorama-wipe.html 后引用。
- **注意事项**：目标元素被 visibility:hidden 接管，勿再对它做透明度动画；同一元素重复调用会被忽略；canvas 分辨率默认 0.5 倍，超大标题建议 scale:1。
- **本机实测**：✅ 测试通过

<a id="component-focus-blur-resolve"></a>
#### 焦点模糊浮现（focus-blur-resolve）

- **类型**：组件　**来源路径**：`registry/components/focus-blur-resolve`
- **用途**：粘贴式文字浮现：一句话按单词拆分，宿主按 recipe 以0.05s stagger 逐词从16px重模糊+1.08倍缩放+透明收敛为清晰原位（0.52s power3.out）——像焦点从雾里拉到文字上，随后整句定格。字号/颜色/模糊倍率由 CSS 变量控制。
- **适用场景**：标题字幕、品牌宣传、发布会、教育科普
- **不适用**：需要字符级乱码或逐字蹦出的风格（这是逐词聚焦）
- **标签**：`typography` `焦点` `模糊` `文字浮现`
- **所需素材**：把标题文字放进 .hf-catalog-focus-blur-resolve 容器的 span 列表；无需素材。
- **依赖**：片段本体无外部依赖；动画由宿主 GSAP 按内置 recipe 驱动。
- **可编辑变量**（3）：tone=文字色(ink/paper/accent)、size=字号(compact/standard/display)、blur=模糊量(soft/standard/heavy)
- **使用方式**：粘贴式片段：markup+CSS 粘进宿主合成，宿主 GSAP timeline 按文件内 recipe 驱动各 span 的 --hf-word-scale/--hf-word-blur；JS 把变量写为 CSS 自定义属性。
- **注意事项**：无自动动画；词序与断行由宿主 markup 决定。
- **本机实测**：✅ 测试通过

<a id="component-headline-slam"></a>
#### 标题砸落（headline-slam）

- **类型**：组件　**来源路径**：`registry/components/headline-slam`
- **规格**：时长 3.5s
- **用途**：一条重磅标题从1.6倍缩放+透明以 expo.out 砸落到原位，落点驱动舞台做确定性的三帧抖震（±0.5cqw 级位移后归零），HOLD 期间轻微上下漂移，最后以 power4.in 向上甩出画面；可指定第几个词用 accent 色强调、是否投影；字号按字符数确定性自动适配（挂载时 DOM 未布局，用字符数估算）。
- **适用场景**：标题字幕、发布会、卖点强调、活动开场
- **不适用**：多行长文案（单行 headline）、安静场景（砸落+抖震冲击感强）
- **标签**：`headline` `slam` `冲击` `typography` `抖震`
- **所需素材**：只需变量填标题文案。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（4）：text=标题文案、accent_word_index=强调词索引(0基,超界不着色)、accent=强调色(green/blue/violet)、shadow=是否投影(true/false)
- **使用方式**：snippet 安装到 compositions/components/headline-slam.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入；时长不足时进出段等比压缩。
- **注意事项**：字号按字符数自动缩放（超长自动变小）；抖震为固定三帧序列，非物理模拟。
- **本机实测**：✅ 测试通过

<a id="component-inline-highlight"></a>
#### 行内马克笔高亮（inline-highlight）

- **类型**：组件　**来源路径**：`registry/components/inline-highlight`
- **用途**：粘贴式马克笔行内高亮：文字背后的色块以 --hf-highlight-scale 从0横向展开到1（transform-origin 可选左/右/中心），宿主按 recipe 以0.12s stagger 逐个触发（0.55s power2.out）——像马克笔逐条划过重点。色块高度三档（0.22/0.38/0.62em），默认黄色或选品牌三色。
- **适用场景**：教育科普、教程演示、标题字幕、口播讲解
- **不适用**：需要手绘抖动笔触的场合（这是干净的矩形高亮）
- **标签**：`高亮` `强调` `caption` `文字`
- **所需素材**：无需素材；高亮套在宿主已有的文字元素上。
- **依赖**：片段本体无外部依赖；动画由宿主 GSAP 按内置 recipe 驱动。
- **可编辑变量**（3）：tint=高亮色(yellow/green/blue/violet)、thickness=高亮厚度(thin/standard/thick)、origin=展开起点(left/right/center)
- **使用方式**：粘贴式片段：markup+CSS 粘进宿主合成，宿主 GSAP timeline 按文件内 recipe 驱动 --hf-highlight-scale；JS 把变量写为 CSS 自定义属性。
- **注意事项**：无自动动画；色块是纯矩形，不带笔触质感。
- **本机实测**：✅ 测试通过

<a id="component-kinetic-center-build"></a>
#### 居中构建标题（kinetic-center-build）

- **类型**：组件　**来源路径**：`registry/components/kinetic-center-build`　**作者**：Remocn
- **规格**：时长 2s
- **用途**：动态构图标题：单词从右侧逐个入场（默认88px偏移，CustomEase 快进缓收），每来一个新词整句重排使其保持居中——词把已组成的短语向左推，直到最后一个词落位、整行锁定居中静止。词宽用 canvas measureText 实测，整句超宽自动缩小字号；字号/字重/颜色/入场偏移可调，默认 Geist 字体。
- **适用场景**：标题字幕、品牌宣传、发布会、社媒短视频
- **不适用**：超长句子（逐词重排会拖节奏）、需要中途换词的场景
- **标签**：`kinetic-type` `标题` `逐词入场` `居中构建`
- **所需素材**：只需变量填句子文案。
- **依赖**：Google Fonts Geist（500/600/700/800）；GSAP 3.14.2 与 CustomEase 插件经 jsdelivr CDN（片段内引入）。
- **可编辑变量**（5）：text=句子文案、font_size=字号36-160、entry_offset=入场偏移20-160、color=文字颜色、font_weight=字重(500/600/700/800)
- **使用方式**：snippet 安装到 compositions/components/kinetic-center-build.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入。
- **注意事项**：默认2s对长句偏紧（可加长挂载时长）；字体来自 Google Fonts，离线环境需自备 Geist。
- **本机实测**：✅ 测试通过

<a id="component-kinetic-type-swap"></a>
#### 动态换词句（kinetic-type-swap）

- **类型**：组件　**来源路径**：`registry/components/kinetic-type-swap`
- **规格**：时长 4s
- **用途**：一句保持不动的话里，一个遮罩词槽依次竖向滚动替换：prefix + options（逗号列表）+ suffix，槽宽在动画开始前即取最宽词的宽度（同一 CSS grid 单元格），整句永不回流；每个词从下方滚入、旧词向上滚出，cues 可给每次替换指定秒数对齐旁白，最后一个词落定后伴随轻微脉冲定格；强调色只落在滚动词上。
- **适用场景**：标题字幕、卖点强调、品牌宣传、社媒短视频
- **不适用**：词长差异悬殊或备选过多的列表（槽按最宽词预分配，长列表拖沓）
- **标签**：`kinetic-type` `换词` `遮罩` `节拍`
- **所需素材**：只需变量填前缀/候选词/后缀文案。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（6）：prefix=槽前固定文字、options=候选词逗号列表(最后一个为最终词)、suffix=槽后固定文字、cues=每次换词秒数、accent=滚动词颜色(green/blue/violet)、exit=退场(none/fade/up)
- **使用方式**：snippet 安装到 compositions/components/kinetic-type-swap.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入；cues 为相对挂载开始的秒数列表。
- **注意事项**：备选词越多整体越长；字号按字符数确定性适配（上限12cqw/22cqh）。
- **本机实测**：✅ 测试通过

<a id="component-line-by-line-slide"></a>
#### 逐行滑入（line-by-line-slide）

- **类型**：组件　**来源路径**：`registry/components/line-by-line-slide`
- **用途**：粘贴式多行文案入场：每一行作为一个 span，从左（或右）侧带位移+模糊逐行滑入就位（-36px/18px/模糊6px 归位，0.34s power3.out，0.08s stagger）；字号三档、行距三档、墨色/纸色/主题色可选，方向变量翻转滑入轴；描述的整句进出（入左出右）由宿主按 recipe 编排。
- **适用场景**：标题字幕、教育科普、教程演示、新闻播报
- **不适用**：需要字符级动画的标题、超多行长文案
- **标签**：`typography` `逐行` `slide` `stagger`
- **所需素材**：行文案由宿主放进容器的 span 列表。
- **依赖**：片段本体无外部依赖；动画由宿主 GSAP 按内置 recipe 驱动。
- **可编辑变量**（4）：size=字号(compact/standard/display)、tone=颜色(ink/paper/accent)、density=行距(fine/standard/coarse)、direction=滑入方向(left/right)
- **使用方式**：粘贴式片段：markup+CSS 粘进宿主合成，宿主 GSAP timeline 按文件内 recipe 驱动各 span 的 --hf-line-* 变量；JS 把变量写为 CSS 自定义属性。
- **注意事项**：无自动动画；退场需宿主自行编排。
- **本机实测**：✅ 测试通过

<a id="component-line-swap"></a>
#### 整句节拍替换（line-swap）

- **类型**：组件　**来源路径**：`registry/components/line-swap`
- **规格**：时长 3.5s
- **用途**：遮罩整句节拍替换：line_a 从下方升入 overflow-hidden 遮罩并居中停住；swap_at 秒的节拍点上前句向上穿出遮罩、line_b 同拍自下方升入（0.35s 出与0.5s入重叠，无过冲的克制 slam）；line_b 中与 underline_word 匹配（大小写不敏感首次子串）的词落下0.15s后，一条 accent 下划线从左向右 scaleX 画出（0.45s）。字号按两句较长者确定性适配，HOLD 完全静止。
- **适用场景**：标题字幕、口播讲解、卖点强调、新闻播报
- **不适用**：多行段落（单行替换）、需要频繁换句的场景
- **标签**：`换行` `beat` `遮罩` `下划线`
- **所需素材**：只需变量填两句话与要划线的词。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（6）：line_a=第一句、line_b=第二句(落定句)、swap_at=换句节拍秒数、underline_word=划线词(空或不匹配则关闭)、accent=下划线色(green/blue/violet)、exit=退场(none/fade/up)
- **使用方式**：snippet 安装到 compositions/components/line-swap.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入；挂载时长不足时固定段压缩。
- **注意事项**：下划线只匹配第一次出现的子串；swap_at 会被钳制保证前句先入场完成。
- **本机实测**：✅ 测试通过

<a id="component-marker-highlight"></a>
#### 马克笔强调（marker-highlight）

- **类型**：组件　**来源路径**：`registry/components/marker-highlight`
- **规格**：时长 3.5s
- **用途**：排版强调件：一句展示文案先升入落定（0.55s），到 draw_at 秒时一支手绘马克笔在强调词上画出——四种笔迹同一机制：highlight 半透明粗划线/circle 手绘椭圆圈/underline 波浪下划线/scribble 多回涂鸦，均为固定 viewBox 的 authoring SVG 路径经 getTotalLength dash 补间画出（viewBox 拉伸赋予笔迹手扫的粗细变化），强调词伴随轻微 pop；匹配为大小写不敏感的首次子串。
- **适用场景**：教育科普、教程演示、卖点强调、标题字幕
- **不适用**：多词多处强调（一次只划一处）、商务极简风
- **标签**：`marker` `强调` `手绘` `typography`
- **所需素材**：只需变量填句子与强调词。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（6）：text=句子、emphasis_word=强调词(不匹配则不画)、style=笔迹(highlight/circle/underline/scribble)、draw_at=画笔触发秒数、accent=墨色(green/blue/violet)、exit=退场(none/fade/up)
- **使用方式**：snippet 安装到 compositions/components/marker-highlight.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入；draw_at 会被钳制在退场前完成。
- **注意事项**：强调词保持单词或短语（同一行内）；笔迹形状为固定 authoring 路径，不随机。
- **本机实测**：✅ 测试通过

<a id="component-matrix-decode"></a>
#### 矩阵解码字（matrix-decode）

- **类型**：组件　**来源路径**：`registry/components/matrix-decode`
- **用途**：粘贴式终端解码字：目标词按字符拆成一格格 span（初始显示0占位、空格转 nbsp），颜色与辉光由 accent/glow 变量控制；官方 recipe 以0.035s stagger 从左到右把各字符单元淡入升位（0.18s/字），配合 data-final 写入的目标文本完成随机乱码从左向右解码锁定的黑客终端感；字符上限32。
- **适用场景**：产品介绍、发布会、标题字幕、教程演示
- **不适用**：平静高端调性（字符 churn 噪）、超过32字符的长句
- **标签**：`typography` `解码` `scramble` `终端`
- **所需素材**：只需变量填目标词。
- **依赖**：片段本体无外部依赖；动画由宿主 GSAP 按内置 recipe 驱动。
- **可编辑变量**（4）：text=目标文本(≤32字符)、accent=配色(green/blue/violet)、size=字号px24-160、glow=辉光(none/standard/strong)
- **使用方式**：粘贴式片段：容器粘进宿主合成（data-final 由 JS 写入），宿主 GSAP timeline 按文件内 recipe 驱动各字符 span 的入场；JS 负责建格与着色。
- **注意事项**：片段 JS 只建格与着色，逐字符乱码-锁定节奏需宿主按文档 recipe 补全；粘贴内容默认字号64px。
- **本机实测**：✅ 测试通过

<a id="component-mk-emphasis-type"></a>
#### 背景强调大字（mk-emphasis-type）

- **类型**：组件　**来源路径**：`registry/components/mk-emphasis-type`
- **用途**：背景大字氛围件：一个超大、低对比的单词（typography as texture）以1s淡入压在主体背后，并按 hold 参数（默认5s）向左缓慢漂移（drift 默认-100至-120px），收场0.5s淡出；词本身 aria-hidden、允许溢出画布。宿主复制 .mk-emphasis CSS+markup 与 mkEmphasisIn/mkEmphasisOut 两个 helper 后按位置接线。
- **适用场景**：品牌宣传、活动开场、标题字幕、社媒短视频
- **不适用**：前景文字可读性优先的画面（大字压底会抢）、词需要动态更换的场合
- **标签**：`typography` `背景字` `纹理` `minimal`
- **所需素材**：只需把词写进 markup。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）；无外部字体（继承宿主字体栈）。
- **使用方式**：工具件（非模板挂载）：复制 CSS+markup 模式与 mkEmphasisIn/mkEmphasisOut helper 进宿主脚本，按位置接线（mkEmphasisIn(tl,#word,at,{drift,hold})）。
- **注意事项**：helper 需复制进宿主脚本；片段注册的 timeline 仅为自演示；词默认装饰性低对比。
- **本机实测**：✅ 测试通过

<a id="component-morph-text"></a>
#### 粘液文字轮换（morph-text）

- **类型**：组件　**来源路径**：`registry/components/morph-text`
- **规格**：时长 15s　画布 1920x1080（data-width/height 声明）
- **用途**：粘液字轮换：一块 SVG gooey 滤镜（模糊+alpha阈值）盖住双层文字，两层按词表循环交叉——当前词模糊收缩渗出、下一个词从液态渗入成型（GSAP 驱动模糊与透明度，阈值滤镜把边缘重新捏利），像两滩墨水互换；每个词可各自指定字体与颜色（li 的 data-font/data-color），data-morph-speed（默认1s形变）与 data-morph-pause（1.5s停留）控制节奏，整段按容器 data-duration 循环取模。默认 Figtree 900 粗黑体。
- **适用场景**：标题字幕、品牌宣传、社媒短视频、活动开场
- **不适用**：大量词汇的长列表（循环节奏拖长）、细字重字体（gooey 阈值吃细节，适合粗黑体）
- **标签**：`gooey` `morph` `文字轮换` `kinetic`
- **所需素材**：编辑安装副本 ol[id=morph-words] 内的 li 词表（词/字体/颜色）；无需图片。
- **依赖**：Google Fonts Figtree 900；GSAP 3.14.2 经 jsdelivr CDN（片段内引入）。
- **使用方式**：snippet 安装到 compositions/components/morph-text.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index；词表与 data-morph-speed/pause 直接改安装副本根元素属性，非 data-variable-values 变量。
- **注意事项**：根声明 data-timeline-locked 且默认 data-duration=15；词少于2个回退内置词表；gooey 效果对细字体不友好。
- **本机实测**：✅ 测试通过

<a id="component-notes-typing"></a>
#### 笔记打字自白（notes-typing）

- **类型**：组件　**来源路径**：`registry/components/notes-typing`　**作者**：Miao Yang
- **用途**：笔记应用场景整段呈现：米白纸面上先出加粗标题（| 控制换行），随后正文按管道分隔的行逐字符打出；键击间隔来自实测人类打字节奏表——不均匀、有爆发、有停顿，绝非节拍器；光标始终骑在最新落位字符的右缘，并随段落跳到下一行行首。整段节奏随 speed 倍率缩放。
- **适用场景**：口播讲解、教育科普、教程演示、标题字幕
- **不适用**：只做笔记场景的逐字打字；裸提示行打字用 typed-prompt，匀速机械打字用 typewriter。
- **标签**：`notes` `typing` `mock-ui` `vertical` `scene`
- **所需素材**：需准备标题与若干正文行（| 分行），纯文字素材。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（3）：title=加粗标题（| 换行）、lines=正文行（| 分隔，逐行打字）、speed=打字速度倍率（0.5-2，1 为实测人类节奏）
- **使用方式**：挂载式子合成：安装到 compositions/components/notes-typing.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入。
- **注意事项**：默认时长 10s，行数与字数增多时注意给足时长，否则打字被压缩；浅色纸面底为内置样式。
- **本机实测**：✅ 测试通过

<a id="component-particle-text-dissolve"></a>
#### 粒子文字聚散（particle-text-dissolve）

- **类型**：组件　**来源路径**：`registry/components/particle-text-dissolve`
- **用途**：文字与粒子互转：挂载时把令牌样式文字行光栅到位图，按确定性网格采样出每颗粒子的目标点。direction=in 时粒子从散乱云团飞上字形聚合，同时 DOM 清晰文字沿同一左到右前沿擦入，粒子落定即淡出、画布清空；direction=out 相反——清晰文字保持一拍后从左到右擦散成飞散粒子淡去。粒子零逐粒补间，onUpdate 每帧整场重绘。
- **适用场景**：片头片尾、标题字幕、品牌宣传、社媒短视频
- **不适用**：适合短词短句，长段落会粒子化为噪点不可读；文字颜色仅三档令牌色。
- **标签**：`particles` `text` `canvas` `dissolve` `deterministic`
- **所需素材**：准备要聚散的文字（默认 Dissolve）；无需图片素材。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；canvas 2D 逐帧重绘；无外部图片/字体。
- **可编辑变量**（5）：text=目标文字、direction=方向（in 聚合成字 / out 散成粒子）、density=粒子数量上限（low/med/high）、accent=文字与粒子颜色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：挂载式子合成：安装到 compositions/components/particle-text-dissolve.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入。
- **注意事项**：入场固定 2.8s；out 方向 HOLD 是空场，别在 out 之后安排依赖文字的内容。
- **本机实测**：✅ 测试通过

<a id="component-per-word-crossfade"></a>
#### 逐词淡入（per-word-crossfade）

- **类型**：组件　**来源路径**：`registry/components/per-word-crossfade`
- **用途**：平静的逐词浮现：整句按空格拆词，每个词带短促垂直漂移与轻模糊交叉淡化落位（默认漂移 22px、模糊 5px），无过冲、节奏舒缓，适合 keynote 式台词；drift/blur 各三档控制幅度，tone 控制墨色/纸色/品牌色，落位后静止。
- **适用场景**：标题字幕、口播讲解、教育科普、品牌宣传
- **不适用**：一次静态整句揭示，不支持中途换词或逐字卡拉OK对齐。
- **标签**：`typography` `crossfade` `stagger` `blur`
- **所需素材**：准备整句文本；纯文字素材。
- **依赖**：片段自身无 <script> 外链；需宿主合成加载 GSAP 3.14 并按注释驱动词位移与模糊；无外部图片/字体。
- **可编辑变量**（4）：text=整句文本（空格分词）、drift=垂直漂移幅度档（close/standard/far）、blur=模糊强度档（soft/standard/heavy）、tone=文字颜色（ink/paper/accent）
- **使用方式**：粘贴式片段：安装到 compositions/components/per-word-crossfade.html，把 markup/CSS/脚本并入宿主合成（官方 demo 直接内嵌）；宿主时间线按注释对 .hf-catalog-per-word-crossfade 的词 span 做位移+模糊补间；变量脚本按空格重建词 span。
- **注意事项**：与 per-word-rise 相比更柔更平；需要逐词落定精确对齐口播节拍时用带 cues 的 per-word-rise。
- **本机实测**：✅ 测试通过

<a id="component-per-word-rise"></a>
#### 逐词升腾（cues 对齐）（per-word-rise）

- **类型**：组件　**来源路径**：`registry/components/per-word-rise`
- **用途**：逐词（或经 split=char 逐字）升腾入位：受控级联中每个单元从下方带模糊升起、模糊收敛变清晰，落点带一小段无过冲的滑入尾；可用 cues 逗号秒数指定每个单元的落定时刻以精确对齐口播；完成后整行完全静止直到切镜（exit=none 默认）或以 fade/up 级联退场。文字色走三档令牌。
- **适用场景**：标题字幕、口播讲解、发布会、卖点强调
- **不适用**：只揭示一行静态文字，不支持场景中途替换文本；安静高级调性的长文案建议配 titlecard-lockup 类组件。
- **标签**：`text-effects` `stagger` `reveal` `typography` `cues`
- **所需素材**：准备展示文本与可选的 cues 秒数列表；纯文字素材。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（5）：text=显示文本、split=动画单元（word 按词 / char 按字）、cues=各单元落定秒数（逗号分隔，空用默认级联）、accent=文字颜色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：挂载式子合成：安装到 compositions/components/per-word-rise.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入；cues 为相对挂载起点的逗号秒数。
- **注意事项**：入场基准 1.45s，cues 晚于基准会拉长升起段；时长不足时入出场按比例压缩。
- **本机实测**：✅ 测试通过

<a id="component-perspective-marquee"></a>
#### 透视跑马灯（perspective-marquee）

- **类型**：组件　**来源路径**：`registry/components/perspective-marquee`
- **用途**：3D 后仰的跑马灯带：一排实心药丸词（词表铺设两遍保证循环读感）沿向后倾斜的平面滚动，向地平线滚去形成纵深；tilt 控制倾角（flat 近正面/steep 深入画面），travel 控制单次行程（默认滚 360px），tone 控制药丸配色。位移由宿主时间线驱动单一水平偏移。
- **适用场景**：背景垫底、品牌宣传、活动开场、社媒短视频
- **不适用**：装饰性跑马灯，不适合承载需要逐字阅读的核心信息；单向滚动无交互。
- **标签**：`marquee` `3d` `typography` `loop` `decor`
- **所需素材**：准备药丸词列表（逗号分隔，如 COMPONENTS, PRIMITIVES…）；无需图片素材。
- **依赖**：片段自身无 <script> 外链；需宿主合成加载 GSAP 3.14 并按注释驱动水平偏移；无外部图片/字体。
- **可编辑变量**（4）：tilt=透视倾角档（flat/standard/steep，默认约 18°）、travel=滚动行程档（short/standard/long）、tone=药丸配色（ink/paper/accent）、words=药丸词列表（逗号分隔，铺设两遍）
- **使用方式**：粘贴式片段：安装到 compositions/components/perspective-marquee.html，把 markup/CSS 并入宿主合成；宿主时间线按注释补间滚动偏移自定义属性；变量脚本写入倾角/行程/配色与词表。
- **注意事项**：滚动循环感靠词表双份铺设维持，词太少会露接缝；速度由宿主补间时长决定。
- **本机实测**：✅ 测试通过

<a id="component-push-in"></a>
#### 缓推镜头（push-in）

- **类型**：组件　**来源路径**：`registry/components/push-in`
- **用途**：缓推强调镜头：居中大标题构图保持不变，整个舞台带柔和暗角做一次慢速推近——0.8s 起势后线性爬行至终比例（subtle 1.08 / standard 1.12 / bold 1.18），结尾 0.65s 轻淡出；时长拉长只拉伸 HOLD（同程更慢），时间线永不缩放。用于给静态标题注入专注感与呼吸感。
- **适用场景**：标题字幕、口播讲解、品牌宣传、发布会
- **不适用**：只做一次缓推，不承担内容更换或多主体调度；需要强节奏推拉应另建。
- **标签**：`camera` `push` `zoom` `vignette` `emphasis`
- **所需素材**：准备居中标题文字；无需图片素材。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（2）：text=居中标题文字、intensity=推近强度（subtle/standard/bold → 1.08/1.12/1.18）
- **使用方式**：挂载式子合成：安装到 compositions/components/push-in.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入。
- **注意事项**：时长不足 1.45s 时起势与淡出压缩、HOLD 归零；推近是全程线性爬行，勿在中途剪切入。
- **本机实测**：✅ 测试通过

<a id="component-rgb-glitch-text"></a>
#### RGB 撕裂文字（rgb-glitch-text）

- **类型**：组件　**来源路径**：`registry/components/rgb-glitch-text`
- **用途**：RGB 故障字：同一单词的三份拷贝堆叠，红与青两份副本在宿主时间线驱动下水平错位撕开（默认各 8px），实体层保持清晰；错位归零时完全复原，intensity 三档从发丝级彩边到硬撕裂。适合科技感、故障风强调，静止帧干净无残影。
- **适用场景**：标题字幕、社媒短视频、活动开场、品牌宣传
- **不适用**：单词级效果（限 24 字符内），不适合长句；故障噪感与安静高级调性相冲。
- **标签**：`glitch` `rgb` `chromatic` `typography` `effect`
- **所需素材**：准备要撕裂的单词文本；无需图片素材。
- **依赖**：片段自身无 <script> 外链；需宿主合成加载 GSAP 3.14 并按注释驱动红/青两路偏移；无外部图片/字体。
- **可编辑变量**（3）：text=文字（三份堆叠同步，最长 24 字符）、intensity=红青错位强度档（subtle/standard/extreme）、tone=实体层颜色（ink/paper/accent）
- **使用方式**：粘贴式片段：安装到 compositions/components/rgb-glitch-text.html，把 markup/CSS/脚本并入宿主合成；宿主时间线按注释分别补间红、青两份偏移自定义属性；变量脚本同步三份文字并写入强度/颜色。
- **注意事项**：错位量在静止时为 0，全靠时间线驱动；两路偏移要同拍补间才呈现撕裂感。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-scan-band"></a>
#### 扫描带字标（scan-band）

- **类型**：组件　**来源路径**：`registry/components/scan-band`
- **用途**：扫描带效果：干净的字标先淡入（0.45s），随后一条斜向扭曲带（角度可调，默认 12°）横扫一次——带内三个裁剪克隆产生红青色散分离与小幅水平位移，带外文字完全干净；扫过之后恢复原字标并保持，结尾 0.45s 淡出。全程只扫一次。
- **适用场景**：品牌宣传、片头片尾、标题字幕、社媒短视频
- **不适用**：单次扫描的字标点缀件，不做持续循环故障；文字只有一份内容无逐字动画。
- **标签**：`scan` `chromatic` `wordmark` `glitch` `typography`
- **所需素材**：准备字标文字（默认 HYPERFRAMES）；无需图片素材。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（2）：wordmark=字标文字、band_angle=扫描带斜角（-30 至 30 度，默认 12）
- **使用方式**：挂载式子合成：安装到 compositions/components/scan-band.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入。
- **注意事项**：扫描发生在弹性 HOLD 内，时长过短会压缩掉扫描窗口；角度过大时带可能扫不全字标。
- **本机实测**：✅ 测试通过

<a id="component-scramble-reveal"></a>
#### 乱码锁定揭示（scramble-reveal）

- **类型**：组件　**来源路径**：`registry/components/scramble-reveal`
- **用途**：黑客式字符锁定：目标字符串从固定种子（0x27c0ffee）生成的错字字形表开始翻滚显示，从左到右逐字锁定为正字（入场基准 1.65s，带弧线到达）；style=terminal 附带终端边框与提示符前缀，clean 为纯文字；锁定后轻微漂移再静止 0.3s 保持，同刻任意 seek 字形一致。
- **适用场景**：标题字幕、教育科普、发布会、品牌宣传
- **不适用**：字符翻滚噪声大，安静/高级品牌调性的场景避免使用（官方 avoid_when，此时用 titlecard-lockup 或 per-word-rise）。
- **标签**：`scramble` `hacker` `terminal` `reveal` `deterministic`
- **所需素材**：准备目标字符串；无需图片素材。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（4）：text=目标字符串、accent=文字/前缀/边框颜色（green/blue/violet）、style=呈现（terminal 终端框 / clean 纯文字）、exit=退场方式（none/fade/up）
- **使用方式**：挂载式子合成：安装到 compositions/components/scramble-reveal.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入。
- **注意事项**：字形表挂载时一次算定，翻滚节奏固定不可 cue 化；串越长锁定段越长，注意给足时长。
- **本机实测**：✅ 测试通过

<a id="component-shared-axis-y"></a>
#### 共享轴 Y 换位（shared-axis-y）

- **类型**：组件　**来源路径**：`registry/components/shared-axis-y`
- **用途**：共享轴 Y 文字切换：词组沿垂直方向整体位移入位——direction=up 从下方升入、down 从上方降入，单一垂直偏移由宿主时间线驱动（默认行程 32px），distance 三档缩放行程，tone 控制颜色；静止时偏移归零，落位即终帧。Material 风格 shared-axis 的文字版，锋利编辑感。
- **适用场景**：标题字幕、口播讲解、教育科普、新闻播报
- **不适用**：整段同拍位移，无逐词错峰；也不做旧词退场+新词入场的双词交换编排。
- **标签**：`typography` `shared-axis` `vertical` `swap`
- **所需素材**：准备要位移的词组内容（默认 Plan/Debug/Ask 三词）；无需图片素材。
- **依赖**：片段自身无 <script> 外链；需宿主合成加载 GSAP 3.14 并按注释驱动垂直偏移；无外部图片/字体。
- **可编辑变量**（3）：direction=入位方向（up 升入 / down 降入）、distance=行程档（close/standard/far）、tone=文字颜色（ink/paper/accent）
- **使用方式**：粘贴式片段：安装到 compositions/components/shared-axis-y.html，把 markup/CSS/脚本并入宿主合成；宿主时间线按注释补间垂直偏移自定义属性；变量脚本写入方向/行程/颜色。
- **注意事项**：与 shared-axis-z 同族：Y 走位移、Z 走缩放，选型按语境轴；位移量静止时为 0，全靠时间线。
- **本机实测**：✅ 测试通过

<a id="component-shared-axis-z"></a>
#### 共享轴 Z 纵深（shared-axis-z）

- **类型**：组件　**来源路径**：`registry/components/shared-axis-z`
- **用途**：共享轴 Z 文字切换：词组沿 Z 轴缩放入位——direction=in 从 0.72 倍胀大到 1、out 从更大缩落到 1，表达焦点推移与语境纵深；depth 三档缩放起止尺寸差（默认约 1.4 倍差），tone 控制颜色；静止时缩放恰为 1，落位即终帧。
- **适用场景**：标题字幕、卖点强调、发布会、教育科普
- **不适用**：单一缩放节奏，无透视位移或逐词错峰；需要 3D 翻转的切换应另建。
- **标签**：`typography` `shared-axis` `scale` `depth` `zoom`
- **所需素材**：准备要切换的词组内容（默认 Zoom context）；无需图片素材。
- **依赖**：片段自身无 <script> 外链；需宿主合成加载 GSAP 3.14 并按注释驱动缩放值 0.72→1；无外部图片/字体。
- **可编辑变量**（3）：direction=方向（in 从小胀大 / out 从大缩落）、depth=纵深档（shallow/standard/deep）、tone=文字颜色（ink/paper/accent）
- **使用方式**：粘贴式片段：安装到 compositions/components/shared-axis-z.html，把 markup/CSS/脚本并入宿主合成；宿主时间线按注释补间缩放自定义属性；变量脚本写入方向/纵深/颜色。
- **注意事项**：纵深差由档位决定，out 方向的起始尺寸过大时注意容器裁切；与 shared-axis-y 配对表达不同轴的语境切换。
- **本机实测**：✅ 测试通过

<a id="component-shutter-slam"></a>
#### 快门重锤单词（shutter-slam）

- **类型**：组件　**来源路径**：`registry/components/shutter-slam`
- **用途**：一个词在约 5.97s 内连吃六记单属性节拍：两次硬平移砸击（幅度约宿主框 32cqw/30.5cqh，故意出画）、一次缩放冲拳、再绕 Z/Y/X 三轴各完整转一圈；每一帧都按快门窗口积分出 AE 级运动模糊（motion-blur 原语的基准案例），blur=none 可退回逐帧清晰；六拍时刻可经 cues 重排，节拍间与结尾静止保持。
- **适用场景**：活动开场、标题字幕、发布会、社媒短视频
- **不适用**：六拍编排密集有力，安静/优雅调性场景不适合；单词级效果，长句不适用。
- **标签**：`slam` `motion-blur` `shutter` `after-effects` `kinetic-type`
- **所需素材**：准备被甩打的单词（默认 MOTION）；无需图片素材。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2（内含快门积分采样器）；无外部图片/字体依赖。
- **可编辑变量**（5）：text=被甩打的单词、accent=文字颜色（green/blue/violet）、blur=模糊模式（shutter 快门积分 / none 逐帧清晰）、cues=六拍时刻（秒，逗号分隔，空用实测节奏）、exit=退场方式（none/fade/up）
- **使用方式**：挂载式子合成：安装到 compositions/components/shutter-slam.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入；cues 为六拍各自的相对秒数（逗号分隔）。
- **注意事项**：节拍总长 5.97s，时长不足会压缩节拍时钟；shutter 模式每帧做子帧采样，渲染成本高于普通补间。
- **本机实测**：✅ 测试通过

<a id="component-slot-machine-roll"></a>
#### 老虎机字符滚轮（slot-machine-roll）

- **类型**：组件　**来源路径**：`registry/components/slot-machine-roll`
- **用途**：老虎机式字符滚动：目标字符串每个字符一列竖直滚轮（overflow 裁切的双行带），从 0 恰好滚过一行高度停在自己的目标字符（如 0→A、0→7、0→K）；direction 决定向上或向下滚，size 三档（48/74/104px）同步缩放滚程，tone 控制字符颜色。滚动距离与字号绑定，任意尺寸都精确落位一行。
- **适用场景**：活动开场、电商带货、社媒短视频、卖点强调
- **不适用**：每列只滚一行落定，不做多圈连滚或多次变值；空白符会被剥掉，长字符串会排成宽横排。
- **标签**：`slot-machine` `reel` `typography` `roll` `characters`
- **所需素材**：准备落定字符串（默认 A7K）；无需图片素材。
- **依赖**：片段自身无 <script> 外链；需宿主合成加载 GSAP 3.14 并按注释驱动每列的一行滚程；无外部图片/字体。
- **可编辑变量**（4）：result=落定字符（每字符一列滚轮）、direction=滚动方向（up 向上 / down 向下）、size=尺寸档（small 48px / standard 74px / large 104px）、tone=字符颜色（ink/paper/accent）
- **使用方式**：粘贴式片段：安装到 compositions/components/slot-machine-roll.html，把 markup/CSS/脚本并入宿主合成；宿主时间线按注释补间各列垂直偏移一行；变量脚本重建滚轮带并写入尺寸/方向/颜色。
- **注意事项**：所有列默认同拍滚动，无逐列错峰；需要开奖式先后停轮要自行错开补间起点。
- **本机实测**：✅ 测试通过

<a id="component-soft-blur-in"></a>
#### 柔焦入场（soft-blur-in）

- **类型**：组件　**来源路径**：`registry/components/soft-blur-in`
- **用途**：柔焦入场：元素以初始模糊（soft 8px/standard 18px/heavy 34px）、下坠偏移（14/28/52px）与透明度 0 出发，宿主时间线把偏移与模糊补间归零并淡入，元素'从雾中升起落位'；direction=up 从下方升入、down 从上方降入。落位即干净终帧，给标题、字幕、UI 标注一个柔和入场。
- **适用场景**：标题字幕、口播讲解、产品介绍、教育科普
- **不适用**：只管入场定格，不管理退场；对已经复杂模糊的底图上再叠加会糊成一团。
- **标签**：`blur` `reveal` `text` `soft` `entrance`
- **所需素材**：无需素材：把类名挂到自己的元素上即可。
- **依赖**：无外部依赖（内置 CSS+脚本），需宿主合成加载 GSAP 3.14 驱动归零补间；无外部图片/字体。
- **可编辑变量**（3）：distance=起始偏移档（close 14px/standard 28px/far 52px）、direction=方向（up 从下升入 / down 从上降入）、blur=起始模糊档（soft/standard/heavy）
- **使用方式**：粘贴式片段：安装到 compositions/components/soft-blur-in.html，把样式与脚本并入宿主合成；目标元素加 class="hf-soft-blur-in"，宿主时间线按注释把 --hf-soft-blur-y 与 --hf-soft-blur-radius 补间到 0 并淡入；变量脚本写入起始偏移/模糊自定义属性。
- **注意事项**：变量只定义'起点'，时长与缓动由宿主补间决定；filter 动画在低端机上开销较大，控制同屏数量。
- **本机实测**：✅ 测试通过

<a id="component-staggered-fade-up"></a>
#### 逐词模糊升起（staggered-fade-up）

- **类型**：组件　**来源路径**：`registry/components/staggered-fade-up`
- **用途**：一行文字按空格拆成多个词 span，逐词从模糊、略缩、偏移状态淡入落位：默认上移 22px、5px 模糊、缩放 0.92→1，单词 0.3s、词间隔 0.055s、power3.out；direction 可选上/下/左/右四个滑入轴向，distance 三档缩放行程，tone 三选词色（ink 近黑/paper 近白/accent 走 --brand），words 变量整体替换文案。
- **适用场景**：标题字幕、口播讲解、教育科普、品牌宣传
- **不适用**：需要在句中替换文字的场合（只做一次性入场揭示）
- **标签**：`排版` `文字动效` `stagger` `入场`
- **所需素材**：只需一行文字（words 变量，按空格分词）。
- **依赖**：片段本体不带 <script src>，需宿主合成已有 GSAP 3 时间线（demo 页经 jsdelivr CDN 加载 gsap）；无字体与图片外链
- **可编辑变量**（4）：direction=偏移方向（上/下/左/右）、distance=行程档位（近/标准/远）、tone=词色（ink/paper/accent）、words=显示的词句
- **使用方式**：组件作为 snippet 安装到 compositions/components/staggered-fade-up.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。变量经 getVariables 读取后写成 CSS 自定义属性；动画由宿主时间线按尾部配方驱动（fromTo span，22px/5px blur/0.92→1，stagger 0.055）。
- **注意事项**：片段无自建时间线，需宿主按配方驱动；非法变量值一律回落默认。
- **本机实测**：✅ 测试通过

<a id="component-stitched-text-draw"></a>
#### 缝线文字绘制（stitched-text-draw）

- **类型**：组件　**来源路径**：`registry/components/stitched-text-draw`
- **用途**：把文字画成手工缝线：内置 A–Z 0–9 单笔画字形表在挂载时展开为多段线，按缝线步长重采样并施加固定种子（LCG 0x57174c3d）的垂直抖动，让每针角度略有不同；绘制时针孔圆点领先暴露前沿、每个针脚交界留下针孔点，字母收尾带一截沿出笔切线的线尾过冲再收紧；字母按各自总笔画长度瓜分绘制窗口依次缝出，字间留固定跳针停顿；用双 dash 属性驱动（非 SVG mask），任意方向 seek 逐帧一致。
- **适用场景**：标题字幕、品牌宣传、教育科普、社媒短视频
- **不适用**：包含小写字母、标点或中文的文案（仅支持 A–Z、0–9、空格）、超过 12 个字符的长词
- **标签**：`文字` `工艺感` `缝线` `确定性` `实验`
- **所需素材**：只需要缝出的文字（≤12 字符，A–Z/0–9/空格）。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（4）：text=缝出的文字（≤12 字符，自动转大写）、stitch=针脚规格（fine/coarse）、accent=线色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：组件作为 snippet 安装到 compositions/components/stitched-text-draw.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。stitch=fine/coarse 决定针脚密度与线宽；固定种子保证每次渲染缝位一致。
- **注意事项**：字符集受限，其他字符一律按空格渲染；绘制为单遍顺序进行，超短时长会整体压缩信封。
- **本机实测**：✅ 测试通过

<a id="component-streaming-text"></a>
#### AI 流式出字（streaming-text）

- **类型**：组件　**来源路径**：`registry/components/streaming-text`　**作者**：Miao Yang
- **用途**：模拟 AI 回答的流式出字：单词按实测的不均匀 token 节奏（GAPS 间歇表：两词连发、停顿、再来三词）逐个出现，每个词先以灰色（#767676）落地，再在 0.27s 内上墨到正文色，与打字机均匀逐字的节奏区分开；字号 18–64px 可调，提供深字浅底/浅字深底两种墨色对。片段只做样式与变量，揭示由宿主时间线按 GAPS 表驱动。
- **适用场景**：产品介绍、教程演示、口播讲解、社媒短视频
- **不适用**：需要均匀打字机节奏的场合（这是刻意的不均匀流式感）、需要逐字符而非逐词出现的画面
- **标签**：`AI` `聊天` `文字动效` `流式`
- **所需素材**：只需待流式展示的句子（把每个词包进 class="w" 的 span，或改安装副本的默认文案）。
- **依赖**：片段本体不带 <script src>，需宿主合成已有 GSAP 3 时间线（demo 页经 jsdelivr CDN 加载 gsap）；无字体与图片外链
- **可编辑变量**（2）：size=字号（18–64px）、tone=墨色对（dark-on-light/light-on-dark）
- **使用方式**：组件作为 snippet 安装到 compositions/components/streaming-text.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。GAPS 表按 29 词循环，任意词数都复用该节奏；上墨颜色写进 --hf-st-ink。
- **注意事项**：词的 span 与 GAPS 时间线都要宿主准备，片段本体只负责样式与变量；节奏为实测参考值，不随句长自适应。
- **本机实测**：✅ 测试通过

<a id="component-strikethrough-replace"></a>
#### 删除线替换（strikethrough-replace）

- **类型**：组件　**来源路径**：`registry/components/strikethrough-replace`
- **用途**：两词对比替换：一条删除线以 scaleX 0→1 从左/中/右原点在 0.28s 内划过旧词（thin/standard/thick 对应 3/6/10px 线高），0.24s 后新词从下方 14px 淡入升起落位；线色可选红/琥珀/主题蓝/紫，两词颜色 ink/paper 二选。默认文案是 58px 近黑的 Slow 划红线后换出 Fast。
- **适用场景**：卖点强调、教程演示、口播讲解、社媒短视频
- **不适用**：需要多个词连续替换的场合（只有一次划线+一次替换）、不修改安装副本就无法换词的工作流
- **标签**：`排版` `文字动效` `替换` `对比`
- **所需素材**：需替换的新旧两个词：无文字变量，要改安装副本 HTML 里的 <span>Slow</span> 与 <strong>Fast</strong>。
- **依赖**：片段本体不带 <script src>，需宿主合成已有 GSAP 3 时间线（demo 页经 jsdelivr CDN 加载 gsap）；无字体与图片外链
- **可编辑变量**（4）：origin=划线生长原点（left/center/right）、thickness=线高（thin/standard/thick）、tint=线色（red/amber/blue/violet）、tone=双词颜色（ink/paper）
- **使用方式**：组件作为 snippet 安装到 compositions/components/strikethrough-replace.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。时间线配方：线 scaleX 0→1（0.28s power2.out），+0.24s 新词淡入升起（0.3s）。
- **注意事项**：新旧词是固定文案，未提供文字变量，换词必须编辑安装副本的标记。
- **本机实测**：✅ 测试通过

<a id="component-svg-mask-reveal"></a>
#### SVG 词标遮罩揭示（svg-mask-reveal）

- **类型**：组件　**来源路径**：`registry/components/svg-mask-reveal`
- **用途**：词标作为窗口：内置 SVG 文字词标（默认 REVEAL）充当 mask，一层带主题色的填充只透过字形可见；一道 featherPx（默认 24px）羽化的软边带自左向右 0.9s 扫过（0.8s 处 sweep-lands 同步点），词标形状内的填充逐步显露，最终完整词标停留供读，收尾 0.45s 淡出；词标文本与最终显露宽度（0–100%）可调。
- **适用场景**：品牌宣传、片头片尾、标题字幕、发布会
- **不适用**：需要精确还原品牌字形轮廓的场合（词标是 SVG 文本，非品牌定制路径）、需要揭示照片/视频而非纯色填充的场合需自行扩展填充层
- **标签**：`SVG` `遮罩` `词标` `揭示` `展示`
- **所需素材**：只需词标文字（text 变量）；填充为 token 色，无需图片。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（3）：text=作为遮罩的词标文字、revealProgress=最终显露宽度（0–100）、featherPx=扫过边缘羽化（px）
- **使用方式**：组件作为 snippet 安装到 compositions/components/svg-mask-reveal.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。revealProgress 控制最终显露宽度，featherPx 控制扫过边缘羽化。
- **注意事项**：mask 使用 namespaced 片段 ID，同页多实例需注意 ID 冲突；品牌字形精确还原应改用 path 版本。
- **本机实测**：✅ 测试通过

<a id="component-text-shimmer"></a>
#### 文字镜面扫光（text-shimmer）

- **类型**：组件　**来源路径**：`registry/components/text-shimmer`
- **用途**：静态标题的一次性镜面扫光：标题保持原位不动，一道窄的 accent 色高光带在 sweep_at（默认 1.2s，可调 0.2–2s）时刻以 0.9s 横穿字形，随后完全恢复常规字色；无入场、无退场、无缩放脉冲、无装饰，停留期只有字形以外的极轻微漂移，把强调全部交给这一次扫光。
- **适用场景**：卖点强调、标题字幕、品牌宣传、发布会
- **不适用**：需要文字入场或退场动画的场合（文字始终在场）、需要循环扫光的场合（设计为单次）
- **标签**：`文字动效` `扫光` `强调`
- **所需素材**：只需标题文字（text 变量）。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（3）：text=标题文字、accent=扫光色（green/blue/violet）、sweep_at=扫光开始时刻（秒）
- **使用方式**：组件作为 snippet 安装到 compositions/components/text-shimmer.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。sweep_at 是请求的扫光起点，时长不足时自动提前/压缩；accent 三选高光色。
- **注意事项**：OUT 为 0：扫完即恢复常态文字，不会自行离场，剪辑点由宿主控制。
- **本机实测**：✅ 测试通过

<a id="component-text-stagger"></a>
#### 逐词升起加扫光（text-stagger）

- **类型**：组件　**来源路径**：`registry/components/text-stagger`
- **用途**：标题按空格拆词逐词入场：每词从下方 48px、14px 模糊中升起落定（0.54s、词间隔 0.09s、power3.out），随后第二拍让一道 accent 渐变高光以 0.72s、词间 0.04s 扫过全部词（backgroundPosition 位移实现）；字号 24–160px 可调且行高同比，ink/paper 两档基色同时决定渐变暗端，保证扫光过后回到正常字色。
- **适用场景**：标题字幕、品牌宣传、发布会、社媒短视频
- **不适用**：超长段落（逐词 stagger 会拖节奏）、需要两次以上扫光的场合
- **标签**：`文字动效` `stagger` `扫光` `转场移植`
- **所需素材**：只需标题句子（text 变量，按空格分词）。
- **依赖**：片段本体不带 <script src>，需宿主合成已有 GSAP 3 时间线（demo 页经 jsdelivr CDN 加载 gsap）；无字体与图片外链
- **可编辑变量**（4）：text=标题文字、size=字号（24–160px）、tone=基色（ink/paper）、accent=扫光色（blue/green/violet）
- **使用方式**：组件作为 snippet 安装到 compositions/components/text-stagger.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。时间线配方固定两拍：0.35s 起逐词升起，1.05s 起扫光；size/tone/accent 只改观感不改配方。
- **注意事项**：片段无自建时间线需宿主驱动；扫光用 background-clip 渐变实现，基色变更会同步改渐变暗端。
- **本机实测**：✅ 测试通过

<a id="component-text-state-swap"></a>
#### 状态文字切换（text-state-swap）

- **类型**：组件　**来源路径**：`registry/components/text-state-swap`
- **用途**：状态文案切换：旧标签（如 Saving draft）以 0.18s power2.in 上移 18px 同时 8px 模糊淡出，新标签（如 Saved）从下方 18px、8px 模糊中 0.26s 升起落定，两拍重叠 0.06s 无缝衔接；distance 三档缩放双向位移（落定位置不变），ink/paper/accent 三色。典型用于保存中→已保存这类状态更替的一瞬。
- **适用场景**：产品介绍、教程演示、口播讲解、社媒短视频
- **不适用**：需要多状态轮换的场合（只有两个状态一次切换）、文字长度差异极大导致跳变的场合
- **标签**：`文字动效` `状态切换` `转场移植`
- **所需素材**：只需前后两个状态文案（from-text/to-text 变量）。
- **依赖**：片段本体不带 <script src>，需宿主合成已有 GSAP 3 时间线（demo 页经 jsdelivr CDN 加载 gsap）；无字体与图片外链
- **可编辑变量**（4）：from-text=切出的状态文案、to-text=切入的状态文案、distance=位移档位（close/standard/far）、tone=标签颜色（ink/paper/accent）
- **使用方式**：组件作为 snippet 安装到 compositions/components/text-state-swap.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。时间线配方：from 上移模糊淡出（0.18s）+ to 升起落定（0.26s，起于 +0.12s）。
- **注意事项**：片段无自建时间线；新标签常驻隐藏直至时间线揭示，未接时间线时只显示旧文案。
- **本机实测**：✅ 测试通过

<a id="component-ticker-takeover"></a>
#### 滚动选词接管全屏（ticker-takeover）

- **类型**：组件　**来源路径**：`registry/components/ticker-takeover`
- **用途**：老虎机式选词升级为全屏标题：一台 mono 小型滚动器先入场，加速滚过 4–6 个候选词、减速锁定目标词并闪一下 accent 锁定光，随后该词被放大提升为全帧大标题，停留期轻微漂移；IN 3.15s 固定（入场+滚动+锁定+晋升），收尾 0.45s 目标词淡出上移。
- **适用场景**：标题字幕、品牌宣传、发布会、社媒短视频
- **不适用**：候选词少于 4 个或超过 6 个时节奏失衡、需要安静低能量画面的场合
- **标签**：`文字动效` `滚动选词` `标题` `揭示`
- **所需素材**：只需候选词列表与最终词（options/final_word 变量）。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（3）：options=滚动的候选词（逗号分隔，4–6 个）、final_word=锁定并放大为全屏标题的词、accent=锁定闪光与晋升词颜色（green/blue/violet）
- **使用方式**：组件作为 snippet 安装到 compositions/components/ticker-takeover.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。final_word 应取自 options 中的词并放在序列末位锁定。
- **注意事项**：锁定闪光的能量感较强，安静调性的影片建议换 titlecard-lockup 类组件。
- **本机实测**：✅ 测试通过

<a id="component-top-down-letters"></a>
#### 字母阶梯坠落（top-down-letters）

- **类型**：组件　**来源路径**：`registry/components/top-down-letters`
- **用途**：字母从上方坠落成楼梯：每个字符一个 span 按源顺序依次从上方 42px、透明度 0 落下到位（0.22s/字、间隔 0.035s、power3.out），全程零模糊，靠纯粹的位置阶梯制造节奏；坠落距离 close/standard/far 三档缩放，颜色 ink/paper/accent 三选，空格以不换行空格保留宽度；单词整体可替换（默认 CASCADE）。
- **适用场景**：标题字幕、活动开场、社媒短视频、教育科普
- **不适用**：需要模糊/缩放等柔和入场质感的场合（这里是硬朗坠落）、长句逐字会拖慢节奏
- **标签**：`排版` `文字动效` `坠落` `阶梯`
- **所需素材**：只需一个词或短句（text 变量，逐字符拆分）。
- **依赖**：片段本体不带 <script src>，需宿主合成已有 GSAP 3 时间线（demo 页经 jsdelivr CDN 加载 gsap）；无字体与图片外链
- **可编辑变量**（3）：text=坠落的词句（逐字符拆分）、distance=坠落距离档位（close/standard/far）、tone=字母颜色（ink/paper/accent）
- **使用方式**：组件作为 snippet 安装到 compositions/components/top-down-letters.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。时间线配方：span 依次 -42px→0（0.22s，stagger 0.035）。
- **注意事项**：片段无自建时间线需宿主驱动；逐字符拆分对长句节奏不友好，建议单词或短语。
- **本机实测**：✅ 测试通过

<a id="component-tracking-in"></a>
#### 字距收束揭示（tracking-in）

- **类型**：组件　**来源路径**：`registry/components/tracking-in`
- **用途**：字距揭示工具类：文字元素从 0.28em 宽字距收紧到 0.02em 并从上方 8px 升起淡入（0.9s power3.out），tracking（tight 0.6 倍/wide 1.8 倍）与 rise（4/8/18px）等比缩放行程，颜色 inherit/ink/paper/accent 四选；class 挂在任意数量元素上即可复用，适合高级感标题与界面标签的精确展开。
- **适用场景**：标题字幕、品牌宣传、发布会、口播讲解
- **不适用**：需要逐词/逐字符错峰的场合（整行统一收束）
- **标签**：`字距` `揭示` `排版` `文字动效`
- **所需素材**：只需文字本体（挂在 class="hf-tracking-in" 的元素里，改安装副本或宿主标记）。
- **依赖**：片段本体不带 <script src>，需宿主合成已有 GSAP 3 时间线（demo 页经 jsdelivr CDN 加载 gsap）；无字体与图片外链
- **可编辑变量**（3）：tracking=起始字距倍率（tight/standard/wide）、rise=起始上移量（subtle/standard/bold）、tone=文字颜色（inherit/ink/paper/accent）
- **使用方式**：组件作为 snippet 安装到 compositions/components/tracking-in.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。变量写入 document root 自定义属性供所有带类元素继承；时间线配方：opacity 1 + 字距收束 + y 归零（0.9s）。
- **注意事项**：CSS 工具类性质：class 初始 opacity 0，不接时间线文字不显示；多元素共享同一变量值。
- **本机实测**：✅ 测试通过

<a id="component-typed-prompt"></a>
#### 提示词打字（typed-prompt）

- **类型**：组件　**来源路径**：`registry/components/typed-prompt`
- **用途**：提示词自打字：面板 0.5s 落定后，一行以 > 起头的 prompt 按 seeded 人类分块节奏（固定 LCG，1–3 字符一块、间隙不均）或均匀节奏逐字符打出，整数正弦周期的光标在打字期间闪烁、结束后固定实心；correction 变量可让最后一个词先打错、停一拍再逐字回删重打正确词，最终静置文本恒等于 text；所有可见帧由预建的 text-at-time 查表驱动，任意方向与重复 seek 结果一致；cues 可锚定每个词的起始时刻对齐口播。
- **适用场景**：产品介绍、教程演示、发布会、口播讲解
- **不适用**：需要大段多行终端输出的场合（单行 prompt）、需要真人语音打字声随机化的场合（节奏是确定性生成）
- **标签**：`产品演示` `打字` `AI` `确定性`
- **所需素材**：只需 prompt 文字（text 变量）与可选错词（correction）。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（8）：text=打出的提示词、prompt_glyph=行首符号（默认 >，空则隐藏）、cadence=打字节奏（human/uniform）、caret=光标模式（blink/solid）、correction=错词（先打错再回删改正，空则禁用）、cues=每词起始时刻（秒，逗号分隔）、accent=符号与光标颜色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：组件作为 snippet 安装到 compositions/components/typed-prompt.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。cues 为每个词的起始锚点（秒，逗号分隔，留空走 authored 节奏）；cadence=uniform 改均匀打字；exit 可选退场。
- **注意事项**：cues 数量应与词数一致；correction 只替换最后一个词，最终文本始终等于 text。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-typewriter"></a>
#### 打字机逐字显现（typewriter）

- **类型**：组件　**来源路径**：`registry/components/typewriter`
- **用途**：逐字符打字机：一行等宽字体的文字按一个 type 进度值逐字显现，3px 细线光标随进度闪烁（caret 可选 line 细线/block 终端方块/none 无光标），ink/paper/accent 三色同时作用于文字与光标；text 变量替换文案后打字进度照常驱动，经典终端字幕效果。
- **适用场景**：教程演示、教育科普、新闻播报、口播讲解
- **不适用**：需要不均匀 AI 流式节奏的场合（用 streaming-text）、需要光标闪烁整周期可复现的严格场合（默认配方简洁）
- **标签**：`打字机` `文字动效` `终端`
- **所需素材**：只需一行文字（text 变量）。
- **依赖**：片段本体不带 <script src>，需宿主合成已有 GSAP 3 时间线（demo 页经 jsdelivr CDN 加载 gsap）；无字体与图片外链
- **可编辑变量**（3）：text=打出的文字、tone=文字与光标颜色（ink/paper/accent）、caret=光标形状（line/block/none）
- **使用方式**：组件作为 snippet 安装到 compositions/components/typewriter.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。时间线配方驱动 type 进度与光标透明度两个值；caret=none 时收尾闭合文字后空隙。
- **注意事项**：片段无自建时间线需宿主按配方驱动；等宽字体排版，中文文案宽度表现需自行验证。
- **本机实测**：✅ 测试通过

<a id="component-variable-axis-type"></a>
#### 可变字体轴强调（variable-axis-type）

- **类型**：组件　**来源路径**：`registry/components/variable-axis-type`
- **用途**：可变字体轴强调拍：一行锁定不动的标题通过单个可变字体轴形变完成强调——默认 Roboto Flex 的 wght 从 200 推到 900（axis 可选 wdth 轴，对应 fromValue/toValue 坐标），字形在原地增粗或展宽，1.4s 内完成（axis-land 同步点），无位移/透明度/缩放动画，字形的体量变化本身就是全部机制；字体经 Google Fonts 预加载并有 font-ready 门控。
- **适用场景**：标题字幕、卖点强调、品牌宣传、发布会
- **不适用**：主题字体没有对应可变轴的合成（效果依赖 Roboto Flex）、需要整段文字错峰动画的场合（单轴单拍）
- **标签**：`可变字体` `文字动效` `强调`
- **所需素材**：只需一个单词或短标题（text 变量）。
- **依赖**：GSAP 3.14.2 经 jsdelivr CDN（片段内加载）+ Google Fonts（fonts.googleapis.com 的 Roboto Flex css2 与 fonts.gstatic.com 字体文件）。
- **可编辑变量**（4）：text=强调的词或短标题、axis=可变轴（wght/wdth）、fromValue=轴起点坐标、toValue=轴终点坐标
- **使用方式**：组件作为 snippet 安装到 compositions/components/variable-axis-type.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。axis=wght 用字重轴、wdth 用宽度轴；fromValue/toValue 是所选轴的起止坐标。
- **注意事项**：强依赖 Google Fonts 的 Roboto Flex；离线或被墙环境需自备同轴字体，否则形变失效。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-variable-font-flex"></a>
#### 可变字体逐字屈伸（variable-font-flex）

- **类型**：组件　**来源路径**：`registry/components/variable-font-flex`
- **用途**：字符级可变字体屈伸：单词逐字符（默认 0.06s 间隔，可调 0–0.25s）从 hairline-condensed（wght 120/wdth 40）屈伸到 black-wide（wght 840/wdth 128）并带轻微过冲落定；整词字号随平均轴进度反向缓动做光学补偿——墨量增而版面几乎不变；axis 可选只动 weight 或 width；pinned 的 Roboto Flex 可变字体 woff2 就是机制本身，刻意不随主题字体。
- **适用场景**：标题字幕、品牌宣传、活动开场、社媒短视频
- **不适用**：多词长句（逐字符 stagger 拖节奏）、主题字体无法替换为 Roboto Flex 的品牌规范场合
- **标签**：`可变字体` `文字动效` `实验` `确定性`
- **所需素材**：只需一个单词（text 变量，默认 FLEX）。
- **依赖**：GSAP 3.14.2 经 jsdelivr CDN（片段内加载）+ jsdelivr 的 @fontsource-variable/roboto-flex@5.2.8 latin woff2（@font-face 钉定）。
- **可编辑变量**（5）：text=屈伸的单词、axis=动画轴（weight/width/both）、stagger=逐字符起始间隔（0–0.25 秒）、accent=词色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：组件作为 snippet 安装到 compositions/components/variable-font-flex.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。不做 font-variation-settings 字符串补间：painter 以纯函数从 tl.time() 计算每字符轴值并合成字符串，seek 幂等。
- **注意事项**：必须能加载 pinned woff2，字体缺失则屈伸失效；单词建议 ≤8 字符以保持节奏。
- **本机实测**：✅ 测试通过

<a id="component-vox-annotate"></a>
#### Vox 式关键词注释（vox-annotate）

- **类型**：组件　**来源路径**：`registry/components/vox-annotate`
- **用途**：Vox 风格注释手势：整句大字先 0.55s 升起，draw_at（默认 0.9s）时刻句中关键词（第一个大小写不敏感匹配）获得手绘标记（highlight/circle/underline/scribble 四种笔迹，0.6s 画出，getTotalLength dash 律），同时细连接线上引（0.45s）、末端 mono 注释标签淡入（0.30s），墨落时关键词小幅 settle 弹跳；标记、连接线、标签是一拍编排而非三个事件，完成后完全静止。
- **适用场景**：教育科普、新闻播报、口播讲解、社媒短视频
- **不适用**：keyword 在句中不存在时只渲染句子无注释、需要多个关键词同时注释的场合（一次只注一个词）
- **标签**：`注释` `标记` `排版` `纪录片`
- **所需素材**：只需整句文案、关键词与注释标签文字（text/keyword/note 变量）。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（7）：text=整句文案、keyword=被注释的关键词（句中需存在）、note=mono 注释标签（空则只画标记）、style=标记笔迹（highlight/circle/underline/scribble）、draw_at=注释手势时刻（秒）、accent=注释墨色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：组件作为 snippet 安装到 compositions/components/vox-annotate.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。draw_at 为手势 cue（秒，相对挂载起点，自动钳制在退场前完成）；note 留空则只画标记不画连接线与标签。
- **注意事项**：关键词需保持单词或短语长度（单行内完成）；匹配失败时静默降级为纯句子。
- **本机实测**：✅ 测试通过

### 示例工程（1）

<a id="example-kinetic-type"></a>
#### 动态字体宣传（Kinetic Type）（kinetic-type）

- **类型**：示例工程　**来源路径**：`registry/examples/kinetic-type`
- **规格**：时长 15s　画布 1920x1080
- **用途**：15 秒 A-roll+图形叠层宣传片示例：底层为远程 S3 口播视频（0–14.72s），上层透明图形子合成依次演出 6 幕不同设计语言风格的动态字幕：①Hook（黑底，「What if / MOTION GRAPHICS / wrote themselves?」三行先后入场，主标题 back.out 弹出）；②瑞士风格——白色面板从右滑入，红色网格线+圆形/方块装饰出现，HyperFrames 大标题与两行文案逐词浮现；③Figma Config 深色叠层——animations/transitions/typography 三个功能图标逐个动效（菱形旋转、白色擦除扫过、文字行展开），底部说明行浮现；④David Carson 粗野排版——140px 大字「No timeline.」从下砸入+超大红点，旋转的副行「no After Effects.」弹出，整组下滑退场；⑤Wes Anderson 米色对称居中——衬线斜体上下两行 back.out 落位、中间细线展开；⑥Vignelli 黑底收尾「HyperFrames is here.」+白色横线展开，黑场结束。幕间用白色 wipe 横扫转场，视频显隐由主时间轴按绝对时间联动。
- **适用场景**：口播讲解、品牌宣传、社媒短视频、片头片尾
- **不适用**：无 A-roll 素材的纯图形项目、图表/数据叙事、文案与 HyperFrames 品牌强绑定需整体替换后才能复用
- **标签**：`动态字体` `A-roll叠加` `多设计风格混剪` `白色擦除转场` `六幕结构` `风格化排版`
- **所需素材**：无本地素材目录：6 幕图形全部为 DOM/CSS 内嵌绘制；唯一媒体是 index.html 里的远程 A-roll 视频 URL，使用时必须替换为自己的口播视频，并按场景边界调整 2.2/11.7/13.5s 三处显隐时间；各幕英文文案需整体替换。
- **依赖**：CDN：gsap@3.14.2（jsdelivr，index 与子合成各引一次）；字体：Google Fonts Inter（400/700/900+斜体）与 Playfair Display（400/700+斜体）；媒体：A-roll 口播视频为远程 S3 MP4（gen-os-static.s3.us-east-2.amazonaws.com），渲染需网络可达或替换为本地文件；噪点纹理为内嵌 data URI SVG。
- **使用方式**：完整工程（index.html：host 根上放 A-roll <video> + 挂 compositions/main-graphics.html 图形子合成 + registry-item.json），作为学习/二次开发参考。可复用做法：媒体只放 host 根、子合成只做透明图形层的分层结构（子合成内媒体不会被 seek/解码）；白色 wipe 两段式横扫转场（滑入盖住→切场景→滑出）；同一工程混用瑞士/Config/Carson/Wes/Vignelli 多种设计语言；用 gsap.set/tl.to 绝对时间把每幕精确到 0.1s；clip-path、clip 容器、xPercent 出入场等文字动效套路。
- **注意事项**：index.html 主时间轴以绝对时间（2.2/11.7/13.5s）硬联动子合成场景边界，源码注释明确标注该耦合——重排场景或改 data-start 必须同步更新这三处；registry duration=15 而视频 14.72s；A-roll 为外网 S3 链接，离线渲染需先本地化。docs/catalog/examples/ 下无该示例的官方文档页。
- **本机实测**：✅ 测试通过

## 转场过渡（56）

### 场景块（31）

<a id="block-beat-freeze-cut"></a>
#### 节拍冻结切换（Beat Freeze Cut）（beat-freeze-cut）

- **类型**：场景块　**来源路径**：`registry/blocks/beat-freeze-cut`
- **规格**：时长 6s　画布 1920x1080
- **用途**：节拍驱动的剪辑风格演示：镜头A卡片推入，带均衡器条与波形SVG跳动；0.7s第一拍硬性重构图并切换条形图案；1.35s起加速斜坡（speed ramp）冲向2.2s定格——冻结瞬间迸出描边轮廓、闪光、等高线与徽章；3.0s硬切到镜头B的"HARD CUT"大字排版与下镜头预告，4.7s第三拍再做一次节拍强调收尾。
- **适用场景**：社媒短视频、品牌宣传、活动开场、背景垫底
- **不适用**：画面是内置占位图形（波形/均衡器/大字），不是真实素材剪辑；节拍点为脚本CONFIG常量，配自己的音乐需改源码。
- **标签**：`转场` `音乐` `节拍` `定格`
- **所需素材**：无需素材，纯内置占位图形；节拍时间（beat1=0.7 / beat2=2.2 / freezeTime=2.2）与文字标签在脚本常量中改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；Google Fonts 的 Inter 字体；无图片依赖。
- **使用方式**：整个HTML合成文件（compositions/beat-freeze-cut.html）；无声明变量，节拍与冻结时点改脚本顶部 CONFIG 常量，6秒四拍结构锁定。
- **本机实测**：✅ 测试通过

<a id="block-chromatic-radial-split"></a>
#### 色差径向分裂转场（Chromatic Radial Split）（chromatic-radial-split）

- **类型**：场景块　**来源路径**：`registry/blocks/chromatic-radial-split`
- **规格**：时长 4s　画布 1920x1080
- **用途**：蓝图式转场演示页：左侧视口内WebGL片段着色器把SCENE A（深蓝底）以放射状分裂正面推开成SCENE B（亮紫底），分裂前沿带逐通道色差偏移，进度由时间线4秒线性推进；右侧说明栏展示效果名、提示词与描述（编号08/14），网格背景衬托蓝图风格。
- **适用场景**：社媒短视频、品牌宣传、活动开场
- **不适用**：演示内容为两个纯色场景+标签，可直接复用的是转场效果本身；接真实素材需修改着色器输入纹理（u_from/u_to）。
- **标签**：`转场` `着色器` `色差` `WebGL`
- **所需素材**：无需素材（内置纯色演示场景）；用于自己素材时需替换着色器的两张输入纹理。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；原生WebGL片段着色器；Google Fonts 的 Space Mono / Bebas Neue / JetBrains Mono / Lato。
- **使用方式**：整个HTML合成文件（compositions/chromatic-radial-split.html）；无变量，转场进度由GSAP时间线0→1驱动；接真实素材需改纹理采样源。
- **本机实测**：✅ 测试通过

<a id="block-cinematic-zoom"></a>
#### 电影感变焦转场（Cinematic Zoom）（cinematic-zoom）

- **类型**：场景块　**来源路径**：`registry/blocks/cinematic-zoom`
- **规格**：时长 4s　画布 1920x1080
- **用途**：蓝图式转场演示页：左侧视口内WebGL着色器对SCENE A做逐通道径向偏移的变焦模糊（向外炸开），SCENE B同时从紧凑画幅向内推进，4秒完成交接；右侧说明栏展示效果名、提示词与描述（编号07/14），蓝图网格背景。
- **适用场景**：社媒短视频、品牌宣传、活动开场
- **不适用**：演示为两个纯色场景对，接真实素材需改着色器输入纹理（u_from/u_to）。
- **标签**：`转场` `着色器` `变焦模糊` `WebGL`
- **所需素材**：无需素材（内置纯色演示场景）；用自己素材需替换两张输入纹理。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；原生WebGL片段着色器；Google Fonts 的 Space Mono / Bebas Neue / JetBrains Mono / Lato。
- **使用方式**：整个HTML合成文件（compositions/cinematic-zoom.html）；无变量，转场进度由GSAP时间线0→1驱动；真实素材需改纹理源。
- **本机实测**：✅ 测试通过

<a id="block-cross-warp-morph"></a>
#### 交叉扭曲变形转场（cross-warp-morph）

- **类型**：场景块　**来源路径**：`registry/blocks/cross-warp-morph`
- **规格**：时长 4s　画布 1920x1080
- **用途**：演示版式：左侧面板两个演示场景 A/B 作为纹理，第 1-3 秒由共享 FBM 噪声场把两幅画面沿相反方向位移并按噪声边界 smoothstep 混合，形成相互穿插的变形溶解；0-1s 静止展示 A，3-4s 静止展示 B。右侧蓝图面板显示名称、提示词与技术描述。
- **适用场景**：社媒短视频、片头片尾、口播讲解
- **不适用**：需要直接给宿主视频做真实双画面转场时，需自行改造为通用过渡组件
- **标签**：`transition` `shader`
- **所需素材**：无需素材；内置两个纯色+文字的演示场景（SCENE A/B），替换真实画面需改源码纹理来源。
- **依赖**：GSAP 3.14.2（jsdelivr CDN） + Google Fonts（Space Mono、Bebas Neue、JetBrains Mono、Lato）；内置 WebGL fragment shader
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/cross-warp-morph.html）。这是转场效果的演示页：左侧画布 0-1s 显示场景 A，1-3s 跑 shader 过渡，3-4s 停在场景 B；右侧为说明面板。复用时把 s1/s2 两个场景 div 换成自己的画面（或改造为捕获宿主纹理），时长 4s 固定。
- **注意事项**：默认只是色块演示场景，不是开箱即用的双素材转场。
- **本机实测**：✅ 测试通过

<a id="block-domain-warp-dissolve"></a>
#### 域扭曲溶解转场（domain-warp-dissolve）

- **类型**：场景块　**来源路径**：`registry/blocks/domain-warp-dissolve`
- **规格**：时长 4s　画布 1920x1080
- **用途**：演示版式同族：双层 FBM 域扭曲（q→r→n 三级嵌套）驱动两幅场景纹理位移，溶解交界处按到进度距离叠加强 Rainbow 调色板发光边缘，1-3 秒完成从场景 A 到 B 的扭曲溶解。右侧面板显示名称/提示词/描述。
- **适用场景**：社媒短视频、片头片尾、口播讲解
- **不适用**：需要直接给宿主视频做真实双画面转场时，需自行改造为通用过渡组件
- **标签**：`transition` `shader`
- **所需素材**：无需素材；内置两个纯色+文字的演示场景（SCENE A/B），替换真实画面需改源码纹理来源。
- **依赖**：GSAP 3.14.2（jsdelivr CDN） + Google Fonts（Space Mono、Bebas Neue、JetBrains Mono、Lato）；内置 WebGL fragment shader
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/domain-warp-dissolve.html）。这是转场效果的演示页：左侧画布 0-1s 显示场景 A，1-3s 跑 shader 过渡，3-4s 停在场景 B；右侧为说明面板。复用时把 s1/s2 两个场景 div 换成自己的画面（或改造为捕获宿主纹理），时长 4s 固定。
- **注意事项**：默认只是色块演示场景，不是开箱即用的双素材转场。
- **本机实测**：✅ 测试通过

<a id="block-flash-through-white"></a>
#### 白闪穿越转场（flash-through-white）

- **类型**：场景块　**来源路径**：`registry/blocks/flash-through-white`
- **规格**：时长 4s　画布 1920x1080
- **用途**：演示版式同族：1-3 秒内场景 A 先被 smoothstep 压向纯白（进度 0→0.45），中段交叉混合，场景 B 再从纯白中浮现（0.5→1），形成经白色闪光的干净切换。右侧面板显示名称/提示词/描述。
- **适用场景**：社媒短视频、片头片尾、口播讲解
- **不适用**：需要直接给宿主视频做真实双画面转场时，需自行改造为通用过渡组件
- **标签**：`transition` `shader`
- **所需素材**：无需素材；内置两个纯色+文字的演示场景（SCENE A/B），替换真实画面需改源码纹理来源。
- **依赖**：GSAP 3.14.2（jsdelivr CDN） + Google Fonts（Space Mono、Bebas Neue、JetBrains Mono、Lato）；内置 WebGL fragment shader
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/flash-through-white.html）。这是转场效果的演示页：左侧画布 0-1s 显示场景 A，1-3s 跑 shader 过渡，3-4s 停在场景 B；右侧为说明面板。复用时把 s1/s2 两个场景 div 换成自己的画面（或改造为捕获宿主纹理），时长 4s 固定。
- **注意事项**：默认只是色块演示场景，不是开箱即用的双素材转场。
- **本机实测**：✅ 测试通过

<a id="block-glitch"></a>
#### 数字毛刺转场（glitch）

- **类型**：场景块　**来源路径**：`registry/blocks/glitch`
- **规格**：时长 4s　画布 1920x1080
- **用途**：演示版式同族：1-3 秒对场景 A 施加数字毛刺——随机行位移、块状抖动、RGB 通道分离、扫描线变暗、亮度闪烁与色深降级，毛刺强度在中段最强（progress*(1-progress)*4），尾部交叉混合到场景 B。右侧面板显示名称/提示词/描述。
- **适用场景**：社媒短视频、片头片尾、口播讲解
- **不适用**：需要直接给宿主视频做真实双画面转场时，需自行改造为通用过渡组件
- **标签**：`transition` `shader`
- **所需素材**：无需素材；内置两个纯色+文字的演示场景（SCENE A/B），替换真实画面需改源码纹理来源。
- **依赖**：GSAP 3.14.2（jsdelivr CDN） + Google Fonts（Space Mono、Bebas Neue、JetBrains Mono、Lato）；内置 WebGL fragment shader
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/glitch.html）。这是转场效果的演示页：左侧画布 0-1s 显示场景 A，1-3s 跑 shader 过渡，3-4s 停在场景 B；右侧为说明面板。复用时把 s1/s2 两个场景 div 换成自己的画面（或改造为捕获宿主纹理），时长 4s 固定。
- **注意事项**：默认只是色块演示场景，不是开箱即用的双素材转场。
- **本机实测**：✅ 测试通过

<a id="block-gravitational-lens"></a>
#### 引力透镜转场（gravitational-lens）

- **类型**：场景块　**来源路径**：`registry/blocks/gravitational-lens`
- **规格**：时长 4s　画布 1920x1080
- **用途**：演示版式同族：1-3 秒把场景 A 向中心拉拽扭曲（强度随距中心距离反比），同时视界掩罩向内收缩形成黑洞式吞没，边缘 RGB 色散，随后平滑混合到场景 B。右侧面板显示名称/提示词/描述。
- **适用场景**：社媒短视频、片头片尾、口播讲解
- **不适用**：需要直接给宿主视频做真实双画面转场时，需自行改造为通用过渡组件
- **标签**：`transition` `shader`
- **所需素材**：无需素材；内置两个纯色+文字的演示场景（SCENE A/B），替换真实画面需改源码纹理来源。
- **依赖**：GSAP 3.14.2（jsdelivr CDN） + Google Fonts（Space Mono、Bebas Neue、JetBrains Mono、Lato）；内置 WebGL fragment shader
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/gravitational-lens.html）。这是转场效果的演示页：左侧画布 0-1s 显示场景 A，1-3s 跑 shader 过渡，3-4s 停在场景 B；右侧为说明面板。复用时把 s1/s2 两个场景 div 换成自己的画面（或改造为捕获宿主纹理），时长 4s 固定。
- **注意事项**：默认只是色块演示场景，不是开箱即用的双素材转场。
- **本机实测**：✅ 测试通过

<a id="block-hw-scribble-transition"></a>
#### 涂鸦划线转场（hw-scribble-transition）

- **类型**：场景块　**来源路径**：`registry/blocks/hw-scribble-transition`
- **规格**：时长 2.2s　画布 1920x1080
- **用途**：透明底覆盖式转场：7 条粗 zigzag 涂鸦带以 stroke-dash 交错方向扫入覆盖全屏（0-0.85s），0.8s 时纯色兜底层浮现保证 0.85-1.35s 全覆盖（宿主在此窗口硬切画面），1.42s 起涂鸦带反向扫出、兜底层消失，2.17s 隐藏。跨越宿主剪辑点放置即可完成手绘划线转场。
- **适用场景**：社媒短视频、口播讲解、教程演示
- **标签**：`handwritten` `transition` `wipe`
- **所需素材**：无需素材，纯 SVG 描线。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/hw-scribble-transition.html）。参数在源码 CONFIG：color（默认暖橘 --hw-accent）、bands（条数）、strokeScale、seed；将片段放置为跨越宿主硬切点（覆盖窗口约 0.85-1.35s 局部时间）；时长 2.2s。
- **注意事项**：中间为纯色覆盖，硬切必须落在覆盖窗口内。
- **本机实测**：✅ 测试通过

<a id="block-light-leak"></a>
#### 电影漏光转场（light-leak）

- **类型**：场景块　**来源路径**：`registry/blocks/light-leak`
- **规格**：时长 4s　画布 1920x1080
- **用途**：演示版式同族：1-3 秒从画面右上方渗出暖橙漏光（指数衰减光斑 + 斜向 flare 条纹），经 ACES 色调映射过曝，随进度交叉混合完成到场景 B 的电影感切换。右侧面板显示名称/提示词/描述。
- **适用场景**：社媒短视频、片头片尾、口播讲解
- **不适用**：需要直接给宿主视频做真实双画面转场时，需自行改造为通用过渡组件
- **标签**：`transition` `shader`
- **所需素材**：无需素材；内置两个纯色+文字的演示场景（SCENE A/B），替换真实画面需改源码纹理来源。
- **依赖**：GSAP 3.14.2（jsdelivr CDN） + Google Fonts（Space Mono、Bebas Neue、JetBrains Mono、Lato）；内置 WebGL fragment shader
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/light-leak.html）。这是转场效果的演示页：左侧画布 0-1s 显示场景 A，1-3s 跑 shader 过渡，3-4s 停在场景 B；右侧为说明面板。复用时把 s1/s2 两个场景 div 换成自己的画面（或改造为捕获宿主纹理），时长 4s 固定。
- **注意事项**：默认只是色块演示场景，不是开箱即用的双素材转场。
- **本机实测**：✅ 测试通过

<a id="block-mk-clone-wall-transition"></a>
#### 文字克隆墙转场（Text Clone Wall Transition）（mk-clone-wall-transition）

- **类型**：场景块　**来源路径**：`registry/blocks/mk-clone-wall-transition`
- **规格**：时长 2.4s　画布 1920x1080
- **用途**：覆盖式转场：一个单词以 240px 大字砖排平铺成整墙文字；前一画面先收缩成圆角卡片落在墙上再被缩小收走，随后一层 difference 混合的反色矩形扫过，把纸白/墨黑的文字墙整体反转；墙保持期间缓慢漂移，最后淡出露出下方内容。墙全遮画面的 0.6 到 1.9 秒窗口内在下方硬切即可完成转场。
- **适用场景**：教程演示、社媒短视频、活动开场、品牌宣传
- **不适用**：需要柔和叠化转场的场景（本块是硬遮盖式）
- **标签**：`转场` `文字墙` `difference 混合` `反色` `覆盖`
- **所需素材**：无需素材；单词、字号、间距在 CONFIG 中改；可给 card.src 提供前一画面的静帧图
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无图片/字体外链（Inter 系统回退）
- **使用方式**：整个 HTML 合成文件（compositions/mk-clone-wall-transition.html）。无组合变量：CONFIG 改 word（克隆词）、fontSize、spreadX/Y、brickOffset、card.enabled/src；使用时让本块横跨宿主时间线的剪切点（建议提前约 0.9s 放置）。2.4s 锁定。
- **注意事项**：card.src 为空时演示卡用系列渐变占位，正式用应传前一镜头静帧；必须在遮盖窗口内完成下方内容的切换。
- **本机实测**：✅ 测试通过

<a id="block-ridged-burn"></a>
#### 棱脊燃烧转场（Ridged Burn，着色器示例）（ridged-burn）

- **类型**：场景块　**来源路径**：`registry/blocks/ridged-burn`
- **规格**：时长 4s　画布 1920x1080
- **用途**：WebGL 着色器转场示例页：左侧画布把两个 DOM 场景（SCENE A/B 占位）截图为纹理，ridged 分形噪声（abs(noise) 多倍频）产生尖锐闪电状燃烧边，按 progress 从 A 烧到 B，烧锋带黑体色温渐变（暗红到橙到金黄到白）与高频火星粒子；右侧为蓝图风元数据面板（编号/名称/提示词/说明）。
- **适用场景**：教程演示、品牌宣传、社媒短视频、活动开场
- **不适用**：直接当内容页使用（SCENE A/B 是占位演示）
- **标签**：`转场` `着色器` `燃烧` `噪声` `WebGL` `示例页`
- **所需素材**：无需素材；正式使用需把 u_from/u_to 两张纹理替换为自己的前后两帧内容（当前为内置占位场景）
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；Google Fonts 的 Space Mono、Bebas Neue、JetBrains Mono、Lato
- **使用方式**：整个 HTML 合成文件（compositions/ridged-burn.html）。无变量：progress 由隐藏驱动器 0 到 1 线性推进（4s）；右侧面板文字可改；作为转场库成员引用时重点是左半 shader 演示。
- **注意事项**：这是带说明面板的 shader 演示蓝图页，不是即用转场素材；场景纹理是运行时从 DOM 截取的占位画面。
- **本机实测**：✅ 测试通过

<a id="block-ripple-waves"></a>
#### 涟漪波转场（Ripple Waves，着色器示例）（ripple-waves）

- **类型**：场景块　**来源路径**：`registry/blocks/ripple-waves`
- **规格**：时长 4s　画布 1920x1080
- **用途**：WebGL 着色器转场示例页：从画面中心发出的同心正弦波纹（两组频率、正反相位叠加）扭曲当前画面并给波峰淡淡提亮，随 progress 推进目标画面逐渐显现，完成 A 到 B 的水波切换；右侧为蓝图风元数据面板（名称/提示词/说明）。
- **适用场景**：教程演示、品牌宣传、社媒短视频、活动开场
- **不适用**：直接当内容页使用（SCENE A/B 是占位演示）
- **标签**：`转场` `着色器` `涟漪` `波纹` `WebGL` `示例页`
- **所需素材**：无需素材；正式使用需替换 u_from/u_to 两张纹理为自己的前后两帧
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；Google Fonts 的 Space Mono、Bebas Neue、JetBrains Mono、Lato
- **使用方式**：整个 HTML 合成文件（compositions/ripple-waves.html）。无变量：progress 由驱动器 4s 线性推进；与 ridged-burn 同属着色器转场示例蓝图族，布局一致。
- **注意事项**：演示蓝图页，不是即用转场素材；场景为运行时截取的 SCENE A/B 占位。
- **本机实测**：✅ 测试通过

<a id="block-sdf-iris"></a>
#### SDF 虹膜转场（SDF Iris，着色器示例）（sdf-iris）

- **类型**：场景块　**来源路径**：`registry/blocks/sdf-iris`
- **规格**：时长 4s　画布 1920x1080
- **用途**：WebGL 着色器转场示例页：以距离场圆（sdCircle）做虹膜式揭示——一个 smoothstep 软边圆从中心扩大，边缘带暖白辉光，A 画面被圆形扫开露出 B 画面；右侧为蓝图风元数据面板（名称/提示词/说明）。
- **适用场景**：教程演示、品牌宣传、活动开场、社媒短视频
- **不适用**：直接当内容页使用（SCENE A/B 是占位演示）
- **标签**：`转场` `着色器` `SDF` `虹膜` `圆形揭示` `示例页`
- **所需素材**：无需素材；正式使用需替换 u_from/u_to 纹理为自己的前后两帧
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；Google Fonts 的 Space Mono、Bebas Neue、JetBrains Mono、Lato
- **使用方式**：整个 HTML 合成文件（compositions/sdf-iris.html）。无变量：progress 由驱动器 4s 线性推进；与 ridged-burn、ripple-waves 同属着色器转场示例蓝图族。
- **注意事项**：演示蓝图页，不是即用转场素材；圆心固定在画面中心。
- **本机实测**：✅ 测试通过

<a id="block-swirl-vortex"></a>
#### 漩涡涡流转场（Swirl Vortex）（swirl-vortex）

- **类型**：场景块　**来源路径**：`registry/blocks/swirl-vortex`
- **规格**：时长 4s　画布 1920x1080
- **用途**：着色器转场演示块：蓝图风格页面，左侧 WebGL 画布先把内置的 SCENE A/B 两个 DOM 场景栅格化为纹理，0-1 秒静止在场景 A，1-3 秒经 FBM 噪声扭曲的螺旋涡旋着色器过渡（两场景反向旋转并按进度混合），3-4 秒定格场景 B；右侧面板展示效果名、提示词与描述文字。
- **适用场景**：转场衔接、产品介绍、口播讲解、新闻播报
- **不适用**：不需要场景切换的单镜头内容
- **标签**：`转场` `着色器` `WebGL` `演示`
- **所需素材**：无需素材；演示场景为内置色块与文字，实际套用时可参考其着色器把两侧纹理换成自己的画面。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；Google Fonts：Space Mono、Bebas Neue、JetBrains Mono、Lato；本地 WebGL。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/swirl-vortex.html 后嵌入工程；无变量，左侧画布与右侧说明面板文字均硬编码在 HTML 内，主要作转场效果参考或直接演示使用。
- **注意事项**：WebGL 不可用时会退化为静态时间线；右侧面板是效果说明页版式，不是通用内容模板。
- **本机实测**：✅ 测试通过

<a id="block-thermal-distortion"></a>
#### 热浪扭曲转场（Thermal Distortion）（thermal-distortion）

- **类型**：场景块　**来源路径**：`registry/blocks/thermal-distortion`
- **规格**：时长 4s　画布 1920x1080
- **用途**：与 swirl-vortex 同款蓝图演示页：左侧 WebGL 画布内场景 A 在 1-3 秒被水平热雾扭曲吞没——着色器按 FBM 噪声逐行抖动横向位移（shimmer），叠加随进度增强的暖色 haze 光晕，再恢复为场景 B；右侧面板展示效果名与提示词。
- **适用场景**：转场衔接、产品介绍、口播讲解
- **不适用**：低温/冷静调性的画面衔接
- **标签**：`转场` `着色器` `WebGL` `热浪` `演示`
- **所需素材**：无需素材；演示场景为内置色块与文字。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；Google Fonts：Space Mono、Bebas Neue、JetBrains Mono、Lato。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/thermal-distortion.html 后嵌入工程；无变量，页面文字硬编码，作热浪转场演示或效果参考使用。
- **注意事项**：WebGL 不可用时退化为静态时间线；过渡仅发生在 1-3 秒区间。
- **本机实测**：✅ 测试通过

<a id="block-transitions-3d"></a>
#### 3D 转场合集（3D Transitions）（transitions-3d）

- **类型**：场景块　**来源路径**：`registry/blocks/transitions-3d`
- **规格**：时长 11s　画布 1920x1080
- **用途**：转场目录演示：0-3 秒标题卡淡出，随后底部信息条标注"3D Card Flip"，场景 A（ONE/SCENE A）与场景 B（TWO/SCENE B）在 perspective 1200px 下以 rotationY ±180 度沿 Y 轴翻牌互换（0.6 秒 power2.inOut），最后片尾卡淡出。共 1 个转场演示，总长 11 秒。
- **适用场景**：转场衔接、视频剪辑、口播讲解
- **不适用**：需要多种 3D 转场备选（本块只有翻牌一种）
- **标签**：`转场` `合集` `3D` `翻牌`
- **所需素材**：无需素材；场景 A/B 为内置色块与占位大字。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；系统字体栈，无外链字体。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/transitions-3d.html 后嵌入工程；无变量，主要作转场效果演示与参考实现（时间线里有完整翻牌写法）。
- **注意事项**：整块是目录演示片（含标题卡/信息条/片尾卡），直接当素材用会带 UI 装饰。
- **本机实测**：✅ 测试通过

<a id="block-transitions-blur"></a>
#### 模糊转场合集（Blur Transitions）（transitions-blur）

- **类型**：场景块　**来源路径**：`registry/blocks/transitions-blur`
- **规格**：时长 20s　画布 1920x1080
- **用途**：转场目录演示，含 3 个模糊转场：01 Blur Through（场景 A 模糊放大淡出、场景 B 从模糊缩小对焦清晰）、02 Directional Blur（带 skewX 倾斜与横向位移的方向性运动模糊）、03 Calm Blur Through（30px 大半径慢速柔焦过渡）；每段前有编号信息条说明名称，首尾各有标题卡与片尾卡。总长 20 秒。
- **适用场景**：转场衔接、视频剪辑、口播讲解
- **不适用**：快节奏硬切风格的内容
- **标签**：`转场` `合集` `模糊` `柔焦`
- **所需素材**：无需素材；场景 A/B 为内置占位画面。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；系统字体栈。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/transitions-blur.html 后嵌入工程；无变量，三种模糊转场的 GSAP 参数（blur 半径、skew、位移）可直接抄进自己的合成。
- **注意事项**：目录演示片含标题卡与说明条，截取单段转场需按时间线定位（每段约 5 秒）。
- **本机实测**：✅ 测试通过

<a id="block-transitions-cover"></a>
#### 覆盖转场合集（Cover Transitions）（transitions-cover）

- **类型**：场景块　**来源路径**：`registry/blocks/transitions-cover`
- **规格**：时长 21s　画布 1920x1080
- **用途**：转场目录演示，含 3 个覆盖式转场：01 Staggered Blocks（错位色块逐块铺满换景）、02 Horizontal Blinds 与 03 Vertical Blinds（程序生成的横/竖百叶条依次翻开露出下一场景）；demo 信息由 demos 数组写入上下两块信息条，首尾有标题卡与片尾卡。总长 21 秒。
- **适用场景**：转场衔接、视频剪辑、教程演示
- **不适用**：需要柔和淡入淡出的画面衔接
- **标签**：`转场` `合集` `色块` `百叶窗`
- **所需素材**：无需素材；色块/百叶条由 JS 程序生成。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；系统字体栈。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/transitions-cover.html 后嵌入工程；无变量，百叶条数量与色块节奏在脚本内生成，可改参数复用。
- **注意事项**：目录演示片，含标题卡/片尾卡与说明文字。
- **本机实测**：✅ 测试通过

<a id="block-transitions-destruction"></a>
#### 破坏转场合集（Destruction Transitions）（transitions-destruction）

- **类型**：场景块　**来源路径**：`registry/blocks/transitions-destruction`
- **规格**：时长 14s　画布 1920x1080
- **用途**：转场目录演示，含 1 个 Page Burn 纸张燃烧转场：canvas 逐帧绘制纸面（2 秒铺纸成相），随后沿噪声化的不规则燃烧边缘把场景 A 烧穿露出场景 B（3 秒燃烧，带焦边与火星），再 3 秒余烬定格；信息条标注效果名，首尾有标题卡与片尾卡。总长 14 秒。
- **适用场景**：转场衔接、视频剪辑、特效片头
- **不适用**：商务、金融等不宜"烧毁"意象的内容
- **标签**：`转场` `合集` `燃烧` `canvas` `破坏`
- **所需素材**：无需素材；燃烧由 canvas 程序化绘制。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；系统字体栈。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/transitions-destruction.html 后嵌入工程；无变量，燃烧推进速度与边缘噪声在脚本内可调。
- **注意事项**：单段转场占约 8 秒（含铺垫与定格），节奏偏慢；目录演示片自带说明 UI。
- **本机实测**：✅ 测试通过

<a id="block-transitions-dissolve"></a>
#### 溶解转场合集（Dissolve Transitions）（transitions-dissolve）

- **类型**：场景块　**来源路径**：`registry/blocks/transitions-dissolve`
- **规格**：时长 24s　画布 1920x1080
- **用途**：转场目录演示，含 4 个溶解类转场：01 Crossfade（直接交叉淡化）、02 Blur Crossfade（带模糊的交叉淡化）、03 Focus Pull（焦点式由糊变清切换）、04 Color Dip（先没入色场再切入下一场景）；每段有编号信息条，首尾有标题卡与片尾卡。总长 24 秒。
- **适用场景**：转场衔接、视频剪辑、口播讲解
- **不适用**：需要强风格化转场（本块全部为柔和过渡）
- **标签**：`转场` `合集` `溶解` `交叉淡化` `crossfade`
- **所需素材**：无需素材；场景 A/B 为内置占位画面。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；系统字体栈。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/transitions-dissolve.html 后嵌入工程；无变量，四种溶解的时间线写法可直接复用。
- **注意事项**：目录演示片，含标题卡/片尾卡；每段约 5 秒。
- **本机实测**：✅ 测试通过

<a id="block-transitions-distortion"></a>
#### 扭曲转场合集（Distortion Transitions）（transitions-distortion）

- **类型**：场景块　**来源路径**：`registry/blocks/transitions-distortion`
- **规格**：时长 21s　画布 1920x1080
- **用途**：转场目录演示，含 3 个扭曲转场：01 Glitch（红/蓝 RGB 通道叠层错位闪跳的故障切换）、02 Chromatic Aberration（色彩分离抖动）、03 Ripple（波纹状扭曲换景）；首尾有标题卡与片尾卡，每段配信息条。总长 21 秒。
- **适用场景**：转场衔接、视频剪辑、科技感开场
- **不适用**：严肃新闻、财报等不宜故障风格的内容
- **标签**：`转场` `合集` `故障` `色差` `波纹`
- **所需素材**：无需素材；RGB 错位层为 CSS 叠层实现。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；系统字体栈。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/transitions-distortion.html 后嵌入工程；无变量，glitch 通道层与 ripple 参数可复用到自己的场景。
- **注意事项**：目录演示片，含标题卡/片尾卡。
- **本机实测**：✅ 测试通过

<a id="block-transitions-grid"></a>
#### 网格转场（Grid Transitions）（transitions-grid）

- **类型**：场景块　**来源路径**：`registry/blocks/transitions-grid`
- **规格**：时长 11s　画布 1920x1080
- **用途**：转场目录演示，含 1 个 Grid Dissolve 网格溶解转场：画面切分为网格瓦片，瓦片按序淡出场景 A、淡入场景 B，形成由点到面的棋盘式换景；标题卡与片尾卡包首尾。总长 11 秒。
- **适用场景**：转场衔接、视频剪辑、数据展示
- **不适用**：需要连续流动感转场的内容
- **标签**：`转场` `网格` `瓦片` `溶解`
- **所需素材**：无需素材；瓦片由脚本生成。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；系统字体栈。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/transitions-grid.html 后嵌入工程；无变量，网格行列数与错峰节奏在脚本内可调。
- **注意事项**：仅 1 个转场演示，且为目录片结构（含标题卡/片尾卡）。
- **本机实测**：✅ 测试通过

<a id="block-transitions-light"></a>
#### 光效转场合集（Light Transitions）（transitions-light）

- **类型**：场景块　**来源路径**：`registry/blocks/transitions-light`
- **规格**：时长 21s　画布 1920x1080
- **用途**：转场目录演示，含 3 个光效转场：01 Light Leak（暖橙色径向光斑扫过画面换景）、02 Overexposure Burn（过曝白闪吞没画面）、03 Film Burn（暖色边缘灼烧的胶片漏光感）；光斑由多层 radial-gradient 叠加层的位移与透明度驱动，demos 数组驱动信息条，首尾有标题卡与片尾卡。总长 21 秒。
- **适用场景**：转场衔接、视频剪辑、品牌宣传
- **不适用**：冷色调科技感内容（本块偏暖胶片光）
- **标签**：`转场` `合集` `光效` `漏光` `胶片`
- **所需素材**：无需素材；光斑为 CSS 渐变层。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；系统字体栈。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/transitions-light.html 后嵌入工程；无变量，光斑颜色/位置在 CSS 内可改。
- **注意事项**：目录演示片，含标题卡/片尾卡；暖光风格明显。
- **本机实测**：✅ 测试通过

<a id="block-transitions-mechanical"></a>
#### 机械转场合集（Mechanical Transitions）（transitions-mechanical）

- **类型**：场景块　**来源路径**：`registry/blocks/transitions-mechanical`
- **规格**：时长 15s　画布 1920x1080
- **用途**：转场目录演示，含 2 个机械结构转场：01 Shutter（快门叶片开合换景）、02 Clock Wipe（clip-path 多边形扇形从中心顺时针扫过一圈露出场景 B，钟表指针式）；首尾有标题卡与片尾卡，每段配信息条。总长 15 秒。
- **适用场景**：转场衔接、视频剪辑、新闻播报
- **不适用**：柔美/情感类内容（机械感偏硬）
- **标签**：`转场` `合集` `快门` `钟表扫掠` `clip-path`
- **所需素材**：无需素材；叶片与扇形均为 clip-path 程序驱动。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；系统字体栈。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/transitions-mechanical.html 后嵌入工程；无变量，clock wipe 的多边形关键帧可直接复用。
- **注意事项**：目录演示片，含标题卡/片尾卡。
- **本机实测**：✅ 测试通过

<a id="block-transitions-other"></a>
#### 其他转场合集（Other Transitions）（transitions-other）

- **类型**：场景块　**来源路径**：`registry/blocks/transitions-other`
- **规格**：时长 20s　画布 1920x1080
- **用途**：转场目录演示，含 3 个杂项创意转场：01 Flash Cut（约 0.03 秒白闪硬切）、02 Gravity Drop（场景 B 像重物一样坠落入场）、03 Morph Circle（圆形从中心扩张变形吞没画面完成换景）；首尾有标题卡与片尾卡，每段配信息条。总长 20 秒。
- **适用场景**：转场衔接、视频剪辑、社媒短视频
- **不适用**：需要统一风格的转场序列（本块三种风格各异）
- **标签**：`转场` `合集` `闪白` `重力` `圆形扩张`
- **所需素材**：无需素材。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；系统字体栈。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/transitions-other.html 后嵌入工程；无变量，三种转场时间线可分段复用。
- **注意事项**：目录演示片，含标题卡/片尾卡。
- **本机实测**：✅ 测试通过

<a id="block-transitions-push"></a>
#### 推移转场合集（Push Transitions）（transitions-push）

- **类型**：场景块　**来源路径**：`registry/blocks/transitions-push`
- **规格**：时长 24s　画布 1920x1080
- **用途**：转场目录演示，含 4 个推移类转场：01 Push Slide（横向推入）、02 Vertical Push（纵向推入）、03 Elastic Push（带回弹过冲的弹性推入）、04 Squeeze（两场景挤压切换）；首尾有标题卡与片尾卡，每段配信息条。总长 24 秒。
- **适用场景**：转场衔接、视频剪辑、教程演示
- **不适用**：需要叠化类柔和过渡的内容
- **标签**：`转场` `合集` `推移` `弹性` `挤压`
- **所需素材**：无需素材。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；系统字体栈。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/transitions-push.html 后嵌入工程；无变量，四种 push 的缓动与位移写法可直接复用。
- **注意事项**：目录演示片，含标题卡/片尾卡；每段约 5 秒。
- **本机实测**：✅ 测试通过

<a id="block-transitions-radial"></a>
#### 径向转场合集（Radial Transitions）（transitions-radial）

- **类型**：场景块　**来源路径**：`registry/blocks/transitions-radial`
- **规格**：时长 20s　画布 1920x1080
- **用途**：转场目录演示，含 3 个径向/几何转场：01 Circle Iris（clip-path circle 圆形光圈从中心张开）、02 Diamond Iris（菱形 clip-path 张开）、03 Diagonal Split（对角三角形分割换景）；首尾有标题卡与片尾卡，每段配信息条。总长 20 秒。
- **适用场景**：转场衔接、视频剪辑、新闻播报
- **不适用**：线性滑动类叙事（本块全部为径向几何）
- **标签**：`转场` `合集` `光圈` `clip-path` `径向`
- **所需素材**：无需素材。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；系统字体栈。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/transitions-radial.html 后嵌入工程；无变量，iris 的 clip-path 关键帧可复用。
- **注意事项**：目录演示片，含标题卡/片尾卡。
- **本机实测**：✅ 测试通过

<a id="block-transitions-scale"></a>
#### 缩放转场合集（Scale Transitions）（transitions-scale）

- **类型**：场景块　**来源路径**：`registry/blocks/transitions-scale`
- **规格**：时长 15s　画布 1920x1080
- **用途**：转场目录演示，含 2 个缩放转场：01 Zoom Through（向场景 A 内部推进穿越，穿越中换为场景 B 再落定）、02 Zoom Out（镜头拉远完成换景）；首尾有标题卡与片尾卡，每段配信息条。总长 15 秒。
- **适用场景**：转场衔接、视频剪辑、产品介绍
- **不适用**：平面图形化风格（缩放纵深感较强）
- **标签**：`转场` `合集` `缩放` `推近` `拉远`
- **所需素材**：无需素材。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；系统字体栈。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/transitions-scale.html 后嵌入工程；无变量，zoom through 的 scale 曲线可复用。
- **注意事项**：目录演示片，含标题卡/片尾卡；仅 2 个转场。
- **本机实测**：✅ 测试通过

<a id="block-vfx-portal"></a>
#### 传送门转场（Portal）（vfx-portal）

- **类型**：场景块　**来源路径**：`registry/blocks/vfx-portal`
- **规格**：时长 10s　画布 1920x1080
- **用途**：明暗双版页面间的大门转场：浅色页面（Write HTML / Render Video 主标题 + 4 张功能卡）与深色版本各铺在 3D 平面；1.5-5 秒门户撕裂张开（portalRadius 0→0.85，双层发光边缘扩散），3.5-6.5 秒相机向前穿过门户，5-7 秒门径扩至 1.8 覆盖全屏，完成两版页面对切。
- **适用场景**：转场衔接、发布会、产品介绍
- **不适用**：日常轻量剪辑（效果较重、依赖 WebGL）
- **标签**：`html-in-canvas` `WebGL` `传送门` `转场` `发光`
- **所需素材**：无需图片素材；两版页面文案硬编码在 HTML 中（明/暗两份 DOM）。
- **依赖**：GSAP 3.14.2 与 three.js 0.147（jsdelivr CDN）；Google Fonts：Inter；需 html-in-canvas 渲染环境。
- **可编辑变量**（2）：--bg-color=背景色、--portal-color=门户颜色
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/vfx-portal.html 后嵌入工程；提供背景色与门户颜色两个 CSS 参数，门户开合节奏在时间线脚本内。
- **注意事项**：registry 标注 experimental；页面文案需要明暗两份同步修改。
- **本机实测**：⚠️ 环境受限：vfx-portal.html: 帧无变化; 无任何文件呈现动画证据（依赖 three.js WebGL 渲染（源码引 three@0.147），无头软件渲染下 WebGL 不可用，画布静止）

<a id="block-whip-pan"></a>
#### 甩镜转场（Whip Pan）（whip-pan）

- **类型**：场景块　**来源路径**：`registry/blocks/whip-pan`
- **规格**：时长 4s　画布 1920x1080
- **用途**：与 swirl-vortex 同款蓝图演示页：左侧 WebGL 画布内，1-3 秒对场景 A 做 10 次采样的水平位移模糊（向右拖出），同时对场景 B 做反向位移模糊（从左拖入），按进度交叉混合，模拟摄影机快速横摇的运动模糊甩镜；右侧面板展示效果名与提示词。
- **适用场景**：转场衔接、视频剪辑、社媒短视频
- **不适用**：慢节奏叙事内容
- **标签**：`转场` `着色器` `WebGL` `甩镜` `运动模糊`
- **所需素材**：无需素材；演示场景为内置色块与文字。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；Google Fonts：Space Mono、Bebas Neue、JetBrains Mono、Lato。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/whip-pan.html 后嵌入工程；无变量，作甩镜转场演示或参考实现。
- **注意事项**：WebGL 不可用时退化为静态时间线；转场仅发生在 1-3 秒区间。
- **本机实测**：✅ 测试通过

### 组件（25）

<a id="component-ascii-trail-reveal"></a>
#### ASCII 拖尾揭示（ascii-trail-reveal）

- **类型**：组件　**来源路径**：`registry/components/ascii-trail-reveal`
- **规格**：时长 4s
- **用途**：一个发光小actor沿预定 S 形曲线扫过 ASCII 字符信号网格：所过之处的字符格翻转退开、露出真实标签面板，拖尾后沿再按确定性级联溶解消失；IN 固定 3.2s（穿越-停顿-溶解），之后完整内容轻微漂移保持可读；字符、抖动与揭示顺序全部来自行列与索引数学，无时钟无随机。
- **适用场景**：发布会、活动开场、品牌宣传、片头片尾
- **不适用**：想揭示自己截图或图片的场景（无内容槽位，面板与网格为内置样式）、需要快速转场的场合（IN 基底 3.2s 偏长）
- **标签**：`ascii` `reveal` `trail` `grid` `intro`
- **所需素材**：无需素材，纯内置网格与面板；仅准备面板标签文字。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **可编辑变量**（3）：label=揭示面板上的文字、accent=拖尾与面板强调色 green/blue/violet、trail_width=拖尾宽度 narrow/wide
- **使用方式**：挂载式：安装为 compositions/components/ascii-trail-reveal.html，宿主用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index；变量用 data-variable-values JSON 传入（只传要改的）。
- **注意事项**：无内容槽位，只可改 label 与配色；IN 短于 3.2s 时整段压缩、HOLD 归零。
- **本机实测**：✅ 测试通过

<a id="component-chromatic-aberration-wipe"></a>
#### 色差擦切转场（chromatic-aberration-wipe）

- **类型**：组件　**来源路径**：`registry/components/chromatic-aberration-wipe`
- **规格**：画布 760×428（CSS 固定场景）
- **用途**：快速方向性滑动擦切：两块满幅演示场景沿同方向滑动换位，clip 边缘跟随行进；峰值速度帧出现红/青 RGB 通道撕裂与一道横向白色闪鞘，随后落定清晰；通道撕裂强度可乘（0 关闭、2 加倍并饱和闪光）。
- **适用场景**：社媒短视频、活动开场、产品介绍、卖点强调
- **不适用**：安静高端叙事段落（RGB 撕裂与闪鞘偏燥）、需要柔和溶解转场的场合
- **标签**：`transition` `wipe` `chromatic` `rgb`
- **所需素材**：无需素材：两侧场景为内置演示文字块，接入真实画面需替换 .scene 内容。
- **依赖**：GSAP 3.14.2（demo 经 jsdelivr CDN 加载）
- **可编辑变量**（3）：direction=行进方向 left/right/up/down（上下变纵向擦拭）、accent=入场场景渐变色系 blue/green/violet、aberration=通道撕裂倍率 0-2
- **使用方式**：粘贴式组件：复制 markup+CSS+script 进合成，按片段内时间线配方驱动 clip 边、双场景位移与通道撕裂；变量写入 CSS 自定义属性。
- **注意事项**：白色闪鞘恒为横向（作为闪光而非边缘处理）；内置场景为演示块，非真实内容槽位。
- **本机实测**：✅ 测试通过

<a id="component-curtain-reveal"></a>
#### 天鹅绒幕布揭幕（curtain-reveal）

- **类型**：组件　**来源路径**：`registry/components/curtain-reveal`
- **规格**：时长 2.4s
- **用途**：两片带褶皱的天鹅绒幕布在画面中央合拢覆盖全帧；随时间线推进幕布向两侧收拢——外侧褶皱压缩更狠、下摆随布料堆叠向上扫起，露出后方舞台内容；顶部静态帷幔（pelmet）全程不动，幕布分开时可同步升起一团暖色聚光。入场约1.1s完成收拢展开，其余时长为静止展示（HOLD）。
- **适用场景**：活动开场、发布会、片头片尾、品牌宣传
- **不适用**：需要低调快速转场的平静段落、不需要戏剧仪式感的内容
- **标签**：`幕布` `舞台揭幕` `转场` `motion-primitive`
- **所需素材**：舞台内容由宿主页面级 template[data-slot=curtain-reveal-stage] 提供（img/video/任意HTML）；不填则显示内置的 Stage 聚光占位卡。无需其他素材。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）；无字体、无外部图片/音频。
- **可编辑变量**（3）：tone=幕布颜色(red/burgundy/navy/forest)、pelmet=顶部帷幔开关(on/off)、spotlight=聚光灯开关(on/off)
- **使用方式**：snippet 安装到 compositions/components/curtain-reveal.html；宿主合成用 class=clip 的 div 加 data-composition-src 指向它，配 data-start/data-duration/data-track-index；变量用 data-variable-values JSON 传入（只传要改的），挂载时长只伸缩 HOLD 段。舞台槽模板须放在宿主页面文档级。
- **注意事项**：挂载时长不足时入场段压缩、HOLD 归零；槽内容由运行时清空宿主 clip 子元素后导入，勿把槽模板放进宿主 clip 内部。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-cut-the-curve"></a>
#### 速度匹配定向硬切（cut-the-curve）

- **类型**：组件　**来源路径**：`registry/components/cut-the-curve`
- **规格**：时长 1s
- **用途**：速度匹配的定向硬切桥：出场主体（光标/卡片/场景三选一的内置单色图形）沿一条直线方向以 power4.in 加速冲出，在速度峰值瞬间替换身份——入场主体在该点精确继承相同的模糊与不透明度，再沿同一方向以 power4.out 减速落定，接缝完全藏在速度里；切点比例 cutFraction 默认约1:2。硬切时刻向混音派发 hf:sfx whip-cut 事件。整段无 HOLD，全片就是这一刀。
- **适用场景**：产品介绍、发布会、教程演示、社媒短视频
- **不适用**：安静平静的段落（高速硬切读作故障）、需要柔和平滑过渡的场合
- **标签**：`转场` `定向硬切` `速度匹配` `whip` `桥接`
- **所需素材**：无需素材，纯内置占位图形（光标/卡片/场景线框）。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（5）：subject=切换载荷类型(cursor/card/scene)、direction=运动方向(left/right/up/down)、cutFraction=硬切点比例0-1、blurPx=接缝模糊像素、exit=入场主体退场方式(none/fade/up)
- **使用方式**：snippet 安装到 compositions/components/cut-the-curve.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）；重定时只改挂载时长（建议0.3-3s）。
- **注意事项**：无弹性 HOLD 段；禁止 timeScale 或把出入两半拆开调速度——共享方向向量与成对 power4 缓动是机制本体。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-directional-wipe"></a>
#### 方向性擦除转场（directional-wipe）

- **类型**：组件　**来源路径**：`registry/components/directional-wipe`
- **规格**：画布 760x428（CSS 固定卡片）
- **用途**：粘贴式转场卡片（760x428圆角面板）：新场景面板经 clip-path 自右侧扫入盖住旧场景（clip 右边界 100%→0，带轻微位移与缩放落定），旧场景同步反向推移、缩小并模糊退后；一条对角白色光带随扫入横穿画面，随后一层 RGB 色散条带以 steps(1) 抖动闪烁数次。动画由文件头注释给出的 GSAP recipe 在宿主时间线上驱动（--hf-* CSS 变量）。
- **适用场景**：产品介绍、社媒短视频、教程演示、数据展示
- **不适用**：全片级全屏场景切换（这是固定尺寸卡片内的面板转场）
- **标签**：`转场` `wipe` `RGB色散` `光带`
- **所需素材**：两个面板文字默认 Before/Directional Wipe，直接改粘贴进去的 .from/.to 内容；无需素材。
- **依赖**：片段本体无外部依赖；动画需宿主 GSAP timeline 按内置 recipe 驱动（演示页经 jsdelivr 加载 gsap）。
- **可编辑变量**（2）：palette=入场面板描边环色板(slate/teal/ember)、corner=卡片圆角(square/rounded/soft)
- **使用方式**：粘贴式片段（非模板挂载）：把文件内 markup+CSS 粘贴进宿主合成，宿主的 paused GSAP timeline 按文件内 recipe 驱动 --hf-* CSS 变量；JS 只负责把 data-variable-values 变量写为 CSS 自定义属性。
- **注意事项**：无自动动画：宿主不跑 recipe 时画面静止；面板为纯色占位，实际场景内容需自行替换。
- **本机实测**：✅ 测试通过

<a id="component-fade-through"></a>
#### 穿色洗转场（fade-through）

- **类型**：组件　**来源路径**：`registry/components/fade-through`
- **用途**：粘贴式换景：旧层以 power2.inOut 淡出，同一时间一块色洗层淡入再淡出（0.35s+0.45s），新层在色洗峰值后淡入——视线穿过一块色板完成换景。色洗颜色可选纸白/纯白/墨黑/主题accent，形状可选平面或中心绽放径向渐变，强度0.1-1调节。动画由文件内 recipe 在宿主时间线驱动（.hf-fade-through-out/wash/in 三层类名）。
- **适用场景**：教程演示、产品介绍、新闻播报、社媒短视频
- **不适用**：需要方向感或纹理质感的转场（这是最平静的交叉淡变变体）
- **标签**：`转场` `fade` `crossfade` `场景`
- **所需素材**：无需素材；把两层场景内容分别放进 out/in 容器。
- **依赖**：片段本体无外部依赖；动画由宿主 GSAP 按内置 recipe 驱动。
- **可编辑变量**（3）：wash=色洗颜色(paper/white/ink/accent)、strength=色洗强度0.1-1、shape=色洗形状(flat/bloom)
- **使用方式**：粘贴式片段：把 markup+CSS 粘贴进宿主合成，宿主 GSAP timeline 按文件内 recipe 驱动三层类名的透明度；JS 把 data-variable-values 变量写为 CSS 自定义属性。
- **注意事项**：无自动动画：宿主不跑 recipe 则无转场；三段时长内置于 recipe，变速需改 recipe。
- **本机实测**：✅ 测试通过

<a id="component-grade-split-reveal"></a>
#### 调色分屏揭示（grade-split-reveal）

- **类型**：组件　**来源路径**：`registry/components/grade-split-reveal`
- **规格**：时长 6s
- **用途**：同一画面的两份拷贝上下叠放：底层是低对比未调色灰调，顶层承载成品调色（warm-cinematic/cool-teal/bleach-bypass 三选一，含 vignette/颗粒等细节）——两者均为真实 WebGL 调色而非 CSS 滤镜。一条硬边界从左向右扫过（移动的是 overflow 容器宽度，纯数值 tween），在中途（split%，默认62）停驻足够让人眼对比两半，随后果断扫完让成品色调接管全帧；分界线可选发丝/粗线/隐藏，两侧标签可开关。默认画面为内置程序化SVG日落场景，可换自己的照片或视频 poster。
- **适用场景**：产品介绍、教程演示、电商带货、品牌宣传
- **不适用**：非 img/video 内容（调色只作用于媒体，不作用于文字/SVG/DOM）
- **标签**：`调色` `对比` `揭示` `转场` `WebGL`
- **所需素材**：默认无需素材（内置程序化场景）；展示自己的素材时准备一张图片或视频 poster 替换 PLATE_SRC。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）；调色经运行时 WebGL 管线；缓动为文件内手写 bezier 求解。
- **可编辑变量**（4）：look=成品调色预设(warm-cinematic/cool-teal/bleach-bypass)、split=边界停驻位置百分比25-85、edge=分界线(hairline/bold/hidden)、labels=两侧标签开关(on/off)
- **使用方式**：snippet 安装到 compositions/components/grade-split-reveal.html，整体在 template 内由宿主克隆挂载（宿主只运行根内脚本）；变量用 data-variable-values JSON 传入；固定6秒节奏。
- **注意事项**：变量不改时序（固定6秒）；替换素材需改安装副本中的 PLATE_SRC/AFTER_GRADE；脚本必须在模板根内执行。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-grid-pixelate-wipe"></a>
#### 网格马赛克擦除（grid-pixelate-wipe）

- **类型**：组件　**来源路径**：`registry/components/grid-pixelate-wipe`
- **用途**：粘贴式马赛克换景：脚本把 #grid-pixelate-overlay 铺成16x9共144个方格的 CSS Grid；宿主按 recipe 先让全部方格从中心向外 stagger 放大（scale 0→1，0.6s）盖满屏幕，中点 set 切换两个场景层的可见性，再从边缘向中心 stagger 缩回揭示新场景——屏幕经历一次碎成马赛克再拼合的换景。
- **适用场景**：社媒短视频、教程演示、产品介绍、数据展示
- **不适用**：场景层需要外部挂载管理的场合（场景切换由宿主 set 完成）、安静高级调性的影片
- **标签**：`转场` `wipe` `网格` `像素化`
- **所需素材**：无需素材（方格为纯色块）；两个场景内容由宿主自备。
- **依赖**：片段本体无外部依赖；动画由宿主 GSAP 按内置 recipe 驱动。
- **使用方式**：粘贴式片段：把 markup+CSS 粘进宿主合成（含 #scene-a/#scene-b 两层与覆盖层），宿主 GSAP timeline 按文件内 recipe 分三段驱动。
- **注意事项**：需宿主同时备好两个场景层并在中点切换；方格数量/颜色改安装副本。
- **本机实测**：✅ 测试通过

<a id="component-halftone-dissolve"></a>
#### 半调墨点溶解（halftone-dissolve）

- **类型**：组件　**来源路径**：`registry/components/halftone-dissolve`
- **规格**：时长 3.5s
- **用途**：场景 A 经一片生长的半调墨点溶解为场景 B：固定交错网格上按种子阈值图排序，accent 墨点从小到大依次出现（ltr 从左到右/center 从中心扩散/noise 纯散布），每颗墨点随即撑开成通往 B 的圆形窗口，窗口融合后 B 完整接管。墨点画在 canvas 上逐帧重绘（半径为格位与时间的纯函数），B 的揭示用 clip-path 字符串重建；A/B 均为宿主槽位（halftone-dissolve-a/b），不填用内置 A/B 字母牌。溶解固定1.3s，dissolve_at 指定起点。
- **适用场景**：社媒短视频、教程演示、产品介绍、活动开场
- **不适用**：两个状态需并排对比检查的场景（那是 before-after-wipe）、细腻高级调性（墨点质感较强）
- **标签**：`转场` `半调` `溶解` `纹理`
- **所需素材**：A/B 两个槽位可放图片/视频/HTML；不填用内置字母占位牌。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（5）：dot_size=网格点距(small/medium/large)、direction=阈值排序(ltr/center/noise)、dissolve_at=溶解开始秒数、accent=墨点色(green/blue/violet)、exit=退场(none/fade/up)
- **使用方式**：snippet 安装到 compositions/components/halftone-dissolve.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入；槽模板放宿主页面文档级。
- **注意事项**：槽模板须放宿主页面文档级；时长不足时溶解段被压缩（最小0.4s）；LCG 种子固定保证确定性。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-iris-reveal"></a>
#### 圆孔揭示（iris-reveal）

- **类型**：组件　**来源路径**：`registry/components/iris-reveal`
- **规格**：时长 3.5s
- **用途**：一圈圆形 clip-path 从指定原点（iris_x/iris_y 百分比）自信地张开，揭示叠在 A 态之上的 B 态，随后定格在 B；classic register 把底层 A 压暗去饱和让 B 以全彩落地（plain 则两态原样）。一圈细 accent 描边圆环与 clip 同半径代理锁定、随开合进退（开场淡入、临近撑满画面时消隐）；开合为单次 fromTo（种子代理驱动），任意 seek 方向确定。A/B 两态为槽位（data-slot=before/after，img/video 子元素自动铺满），不填渲染 token 线框默认。
- **适用场景**：产品介绍、教程演示、品牌宣传、活动开场
- **不适用**：两个状态需并排对比检查的场景（那是 before-after-wipe）、多处连续开合的蒙太奇
- **标签**：`转场` `iris` `circle-reveal` `clip-path` `slots`
- **所需素材**：before/after 两槽内容自备（截图/视频/HTML）；不填用内置线框。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（6）：iris_x=圆心X百分比0-100、iris_y=圆心Y百分比0-100、open_at=开始张开秒数、register=色彩处理(color A去饱和/plain 原样)、accent=圆环色(green/blue/violet)、exit=退场(none/fade/up)
- **使用方式**：snippet 安装到 compositions/components/iris-reveal.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入；槽内容在安装副本的 data-slot=before/after 元素内替换。
- **注意事项**：张开固定1.1s；半径在挂载时按宿主盒一次性测得，撑满画面后无残留 clip 边。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-match-cut"></a>
#### 匹配剪辑（match-cut）

- **类型**：组件　**来源路径**：`registry/components/match-cut`
- **规格**：时长 4s
- **用途**：一次匹配剪辑：场景 A 驱动一枚 accent 圆盘加速撞向画面中心的已知几何，CUT_AT（默认1.4s=30fps第42帧）单帧硬切——A 透明度归0、B 的圆盘在同一几何精确接管（无叠化），B 立即开始缩小落座，文案 kicker+标签随后升入；HOLD 期间圆盘轻微漂移，最后场景干净淡出。连续性来自同形状在运动中换身份。
- **适用场景**：产品介绍、教程演示、发布会、社媒短视频
- **不适用**：需要叠化或方向性转场的段落、两场景形状无呼应的内容（B 默认为对勾完成态）
- **标签**：`match-cut` `硬切` `连续性` `转场`
- **所需素材**：只需变量填两场景按钮/结果标签文字。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（3）：accent=圆盘色(green/blue/violet)、label_a=场景A标签、label_b=场景B标签
- **使用方式**：snippet 安装到 compositions/components/match-cut.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入；时长不足时进出段等比压缩。
- **注意事项**：硬切无叠化（单帧换透明度）；场景为内置圆盘+文案结构，不可塞自定义面板。
- **本机实测**：✅ 测试通过

<a id="component-morph-swap"></a>
#### 形变交接（morph-swap）

- **类型**：组件　**来源路径**：`registry/components/morph-swap`
- **规格**：时长 3.5s
- **用途**：两个槽位内容在同一中心点交接舞台：A 先独占停留，swap_at 秒起按 register 两种语法把舞台交给 B——condense：A 向中心收缩淡出的同时 B 经同一剪影放大接管（0.75s，出 power2.in/入 back.out，重叠0.15s）；reshape：A 的剪影沿 scaleX/scaleY 形变并淡出，B 从形变中途的剪影接管并放松回自然形状（1.05s）；全程只动 transform，永不 tween 宽高，seek 安全。A/B 槽在安装副本 data-slot=a/b 内替换（img/video/HTML 均可），不填渲染线框默认卡。
- **适用场景**：产品介绍、社媒短视频、教程演示、电商带货
- **不适用**：需要并排对比的两态（交接后 A 消失）、形状差异巨大且要求严格连续的素材
- **标签**：`转场` `morph` `swap` `condense` `slots`
- **所需素材**：A/B 内容经安装副本槽位提供；不填用内置线框卡。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（4）：swap_at=交接起始秒、register=交接语法(condense/reshape)、accent=接管卡点缀色(green/blue/violet)、exit=退场(none/fade/up)
- **使用方式**：snippet 安装到 compositions/components/morph-swap.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入；时长不足时进出段等比压缩。
- **注意事项**：只动 transform 保持确定性，大形状差靠缩放近似而非真网格形变。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-page-slide"></a>
#### 页面滑动切换（page-slide）

- **类型**：组件　**来源路径**：`registry/components/page-slide`
- **用途**：transitions.dev 风格页转场：旧页（石板灰）在圆角外框内向左退让并微缩 6%，新页（按 accent 上青绿/蓝/紫渐变）从右侧以 power3.inOut 滑入覆盖，随后新页标签文字从下方 24px 上浮落位；整个切换 0.74s 内同步完成，两页标签文字可自定义。
- **适用场景**：产品介绍、教程演示、数据展示、电商带货
- **不适用**：页面是内置骨架（标签文字+渐变底），真实页面截图需修改安装副本；只做单次滑入切换。
- **标签**：`page` `slide` `transition` `transitions-dev`
- **所需素材**：准备两页的标签文字（如 Dashboard / Analytics）；无需图片素材。
- **依赖**：片段自身无 <script> 外链；需宿主合成加载 GSAP 3.14（demo 经 jsdelivr CDN）并按注释驱动；无外部图片/字体。
- **可编辑变量**（4）：label_a=出场页标签文字、label_b=入场页标签文字、accent=入场页渐变色系（green/blue/violet）、corner=外框圆角（square/soft/round）
- **使用方式**：粘贴式片段：安装到 compositions/components/page-slide.html，把 markup/CSS/脚本并入宿主合成（官方 demo 直接内嵌）；宿主时间线按片段内 Timeline integration 注释驱动 .hf-transition-page 的 xPercent 与标签入场；变量脚本写标签与自定义属性，缺失回退默认。
- **注意事项**：内置固定 560x320 观感尺寸（demo 缩放适配），作为全屏转场时需按宿主框等比放大。
- **本机实测**：✅ 测试通过

<a id="component-panel-reveal"></a>
#### 折叠面板展开（panel-reveal）

- **类型**：组件　**来源路径**：`registry/components/panel-reveal`
- **用途**：面板展开原语：单一 open 值 0→1 由宿主时间线以 power3.inOut 驱动（0.44s），卡片高度从折叠状态撑开，正文随高度淡入（reveal=fade，默认）或保持全不透明只开高度（solid）；标题行常驻在折叠线之上。宽度三档（280/360/480px），paper/ink 两套表面适配明暗帧。
- **适用场景**：产品介绍、教程演示、卖点强调
- **不适用**：单面板单次展开，不做多面板手风琴或反复开合；内容为内置两行占位，需真实内容改源。
- **标签**：`panel` `reveal` `height` `transitions-dev`
- **所需素材**：准备面板标题文字；正文为内置占位（Duration/Easing 示例行），需真实内容时改安装副本。
- **依赖**：片段自身无 <script> 外链；需宿主合成加载 GSAP 3.14 并按注释驱动 --hf-panel-open；无外部图片/字体。
- **可编辑变量**（4）：title=折叠线上方标题、width=宽度档（narrow/standard/wide = 280/360/480px）、tone=表面（paper 白卡 / ink 深色反转）、reveal=正文是否随高度淡入（fade/solid）
- **使用方式**：粘贴式片段：安装到 compositions/components/panel-reveal.html，把 markup/CSS/脚本并入宿主合成（官方 demo 直接内嵌）；宿主时间线按注释补间 .hf-transition-panel-reveal 的 --hf-panel-open 0→1；变量脚本写入宽度/色调等自定义属性。
- **注意事项**：展开速度由宿主补间时长决定，与变量无关；两种 reveal 展开后视觉一致，差别只在过程。
- **本机实测**：✅ 测试通过

<a id="component-paper-collage-reveal"></a>
#### 撕纸拼贴揭幕（paper-collage-reveal）

- **类型**：组件　**来源路径**：`registry/components/paper-collage-reveal`
- **用途**：撕纸拼贴揭幕：约 6 片（4-8 可调）带毛边轮廓、纸纹颗粒和硬投影的撕纸碎片盖满画面，按固定种子生成的弧线逐片掀起飞离（每片 0.45s、错峰起手，阴影随抬升变大），露出下方槽内容；spread=outward 各片沿半径向外飞、scatter 全体顺风同向散。纸片始终不透明，纯表格驱动无物理模拟，任意 seek 帧一致。
- **适用场景**：片头片尾、品牌宣传、社媒短视频、教育科普
- **不适用**：槽内容在纸片全部飞走前不可见，无逐步局部揭示；需要内容与纸片交叠互动的场景不适用。
- **标签**：`paper` `collage` `reveal` `texture` `transition`
- **所需素材**：可选准备揭幕后的内容（<img>、静音 <video> 或任意 HTML）放 <template data-slot="paper-collage-reveal-content">；无槽时舞台渲染内置令牌卡片。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；毛边与纸纹用固定种子的 SVG 滤镜；无外部图片/字体。
- **可编辑变量**（3）：panels=撕纸碎片数（4-8）、tone=纸色（cream/kraft/mixed 混搭）、spread=飞离方式（outward 放射 / scatter 顺风散）
- **使用方式**：挂载式子合成：安装到 compositions/components/paper-collage-reveal.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入；揭幕内容放宿主页文档级 <template data-slot="paper-collage-reveal-content">，slot 内直连 img/video 自动铺满（视频由 producer 按自身 data-start/data-duration 驱动）。
- **注意事项**：入场固定 1.35s，D 不足时按比例压缩且无保持段；槽必须放宿主页（挂载时宿主 clip 自身子节点会被清空）。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-parallax-unzoom"></a>
#### 视差缩小揭幕（unzoom）（parallax-unzoom）

- **类型**：组件　**来源路径**：`registry/components/parallax-unzoom`
- **用途**：反向英雄转场：全屏焦点卡从约 6 倍的放大比例缩回自身网格位（0.7→1 系数），兄弟卡从四周约 900px 外按各自网格偏移做视差平移归位并从中心错峰淡入，最终组成完整网格；与 parallax-zoom 配对使用（上一场 zoom 进卡、本场 unzoom 退出揭新网格）。宿主时间线驱动 --pu-progress 0→1。
- **适用场景**：产品介绍、数据展示、教程演示、发布会
- **不适用**：需要按 data-pu-row/col 逐卡标注网格坐标并自建卡片内容，非零配置挂载件；单主体场景不适用。
- **标签**：`transition` `reveal` `unzoom` `parallax` `grid` `hero`
- **所需素材**：需准备网格卡片内容（焦点卡标 data-pu-focus="true"）；无内置占位网格。
- **依赖**：片段自身无 <script> 外链，需宿主加载 GSAP 3.14 驱动 --pu-progress；官方 demo 另经 Google Fonts 加载 Inter（组件本体无字体依赖）。
- **使用方式**：粘贴式片段：安装到 compositions/components/parallax-unzoom.html，把样式并入宿主合成；宿主网格容器加 class="parallax-unzoom-grid"、每卡加 class="parallax-unzoom-card" 与 data-pu-row/data-pu-col，焦点卡加 data-pu-focus="true"；时间线补间 --pu-progress 0→1（demo 配方在片段与 demo.html 内）。
- **注意事项**：全部观感由 CSS 变量控制：--pu-focus-scale（默认 6）、--pu-sibling-push（900px）、--pu-sibling-fade（1）；焦点卡初始是放大的，网格要提前布局好。
- **本机实测**：✅ 测试通过

<a id="component-parallax-zoom"></a>
#### 视差放大聚焦（zoom）（parallax-zoom）

- **类型**：组件　**来源路径**：`registry/components/parallax-zoom`
- **用途**：英雄转场：网格中央焦点卡放大至最高 6 倍铺满画面（自身缩至 0.6 系数表达纵深），兄弟卡按各自网格偏移向四周视差推出并淡出，视觉取自 eBay Playbook 首屏过渡；与 parallax-unzoom 互为逆操作。宿主时间线驱动 --pz-progress 0→1。
- **适用场景**：产品介绍、数据展示、发布会、电商带货
- **不适用**：需逐卡标注 data-pz-row/col 并自建卡片内容；网格少于 2 卡或无明确焦点时不适用。
- **标签**：`transition` `zoom` `parallax` `grid` `hero`
- **所需素材**：需准备网格卡片与焦点卡内容（焦点卡标 data-pz-focus="true"）；无内置占位网格。
- **依赖**：片段自身无 <script> 外链，需宿主加载 GSAP 3.14 驱动 --pz-progress；官方 demo 另经 Google Fonts 加载 Inter（组件本体无字体依赖）。
- **使用方式**：粘贴式片段：安装到 compositions/components/parallax-zoom.html，把样式并入宿主合成；网格容器加 class="parallax-zoom-grid"、每卡加 class="parallax-zoom-card" 与 data-pz-row/data-pz-col，焦点卡加 data-pz-focus="true"；时间线补间 --pz-progress 0→1，demo 配方见 demo.html。
- **注意事项**：观感由 CSS 变量控制：--pz-focus-scale（默认 6）、--pz-sibling-push（900px）、--pz-sibling-fade（1）；推程大，焦点卡要预留高清大图避免放大糊掉。
- **本机实测**：✅ 测试通过

<a id="component-physical-exit"></a>
#### 物理动量离场（physical-exit）

- **类型**：组件　**来源路径**：`registry/components/physical-exit`
- **用途**：卡片带可见动量退出画面：mode=toss 沿抛物弧线飞出、drop 受重力加速下坠、slide 在横向峰值速度处拉伸残影，三种模式都带旋转直至最后出画姿态且全程不淡出；入画 0.45s 先落定，HOLD 期轻微漂移，OUT 0.85s 执行所选物理离场。卡片文字与描边色可换。
- **适用场景**：社媒短视频、片头片尾、行动号召、电商带货
- **不适用**：只负责离场编排；卡片内容是内置令牌卡（单行文字），承载真实内容需改源。
- **标签**：`exit` `momentum` `toss` `drop` `slide` `physics`
- **所需素材**：准备卡片文字（默认 Later）；无需图片素材。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（3）：mode=离场方式（toss 抛弧 / drop 坠落 / slide 横滑）、text=卡片文字、accent=卡片描边色（green/blue/violet）
- **使用方式**：挂载式子合成：安装到 compositions/components/physical-exit.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入。
- **注意事项**：时长不足 1.3s 时入出场压缩且 HOLD 归零；drop 模式需要下方留出坠落空间。
- **本机实测**：✅ 测试通过

<a id="component-rubber-band-bumper"></a>
#### 橡皮筋缓冲转场（rubber-band-bumper）

- **类型**：组件　**来源路径**：`registry/components/rubber-band-bumper`
- **用途**：橡皮筋转场：出场面板逆着退出方向分五拍越拉越吃力地回弹蓄力（位移增量递减），两侧张力条随拉力逐渐显形，张力保持一拍（HOLD）后一次性释放——面板带过冲冲出所选边缘（up/left），入场面板在其身后落位接场；张力条与入场面板共用强调色。
- **适用场景**：社媒短视频、品牌宣传、活动开场、产品介绍
- **不适用**：面板为令牌骨架，不承载真实内容截图；蓄力+释放节奏较长，不适合快切密集的混剪。
- **标签**：`transition` `rubber-band` `resistance` `overshoot` `bumper`
- **所需素材**：无需素材，纯内置面板与张力条图形。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（2）：direction=释放边缘（up 上 / left 左）、accent=张力条与入场面板颜色（green/blue/violet）
- **使用方式**：挂载式子合成：安装到 compositions/components/rubber-band-bumper.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入。
- **注意事项**：入场 1.25s、出场 0.95s 固定，时长不足按比例压缩且张力保持归零；蓄力方向与释放方向相反是机制本体，勿当 bug。
- **本机实测**：✅ 测试通过

<a id="component-skeleton-reveal"></a>
#### 骨架屏揭示（skeleton-reveal）

- **类型**：组件　**来源路径**：`registry/components/skeleton-reveal`
- **用途**：骨架加载转场：卡片先以灰条骨架形态做一次高光扫过（背景位移动画 0.7s），随后骨架淡出（0.22s）、真实内容交叉淡入（0.24s）——姓名主行与邮箱/职位次行接管卡面；tone 决定白纸卡+灰条或近黑卡+配套骨架，内容文字可经变量替换。
- **适用场景**：产品介绍、教程演示、电商带货、招聘
- **不适用**：内容结构固定为'主行+次行'两行文本，无法承载头像/多行富内容；只做一次加载揭示。
- **标签**：`skeleton` `loading` `reveal` `crossfade` `card`
- **所需素材**：准备主行与次行文字（如姓名与邮箱）；无需图片素材。
- **依赖**：片段自身无 <script> 外链；需宿主合成加载 GSAP 3.14 并按注释驱动扫光与交叉淡化；无外部图片/字体。
- **可编辑变量**（3）：name=主行文字（如姓名）、detail=次行文字（如邮箱/职位）、tone=卡面配色（light/dark）
- **使用方式**：粘贴式片段：安装到 compositions/components/skeleton-reveal.html，把 markup/CSS 并入宿主合成（官方 demo 直接内嵌）；宿主时间线按注释对 .skeleton 做背景位移扫光→淡出、对 .content 淡入；变量脚本写入文字与色调。
- **注意事项**：固定 340x76 卡片观感，放大使用时按宿主框等比缩放；扫光与换场的时刻都由宿主补间决定。
- **本机实测**：✅ 测试通过

<a id="component-text-match-cut"></a>
#### 文字匹配剪辑（text-match-cut）

- **类型**：组件　**来源路径**：`registry/components/text-match-cut`
- **用途**：一行文字在运动中变成另一行的匹配剪辑：前后两句骑同一条 85% influence 的 ease 曲线（cubic-bezier(.85,0,.15,1)），在速度峰值中点硬切——默认 1.0s 处前句透明度归零与后句显形发生在同一帧，无交叉淡化；动势四类可选：拉远 170→100%、推近 60→100%、字距 +0.22→-0.05em 收缩、或同向滑过；一道青→蓝渐变光条按 87% 曲线扫过字形并于切点越过文字中心；背景可留教程风藏青辉光或改透明透出宿主。
- **适用场景**：教程演示、教育科普、口播讲解、标题字幕
- **不适用**：两句长度差异过大时的构图需先验证、需要软交叉淡化的场合（这里是硬切）
- **标签**：`转场` `匹配剪辑` `排版` `连续性`
- **所需素材**：前后两句文字（text_a/text_b 变量）。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（5）：text_a=切出的一句话、text_b=切入的一句话、mode=动势类型（scale-down/scale-up/tracking-in/slide-left/right/up/down）、sweep=渐变光条（on/off）、background=背景（navy 藏青辉光/transparent）
- **使用方式**：组件作为 snippet 安装到 compositions/components/text-match-cut.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。mode 选择承载动势的属性；sweep=off 可去渐变光条，background=transparent 让宿主场景透出。
- **注意事项**：硬切时刻固定在动程中点（默认时长下 1.0s），配音/剪辑时以 CUT_AT 对齐；两句话长度悬殊时字距与缩放观感需检查。
- **本机实测**：✅ 测试通过

<a id="component-torn-paper-rip"></a>
#### 撕纸转场（torn-paper-rip）

- **类型**：组件　**来源路径**：`registry/components/torn-paper-rip`
- **用途**：撕纸转场：撕裂边缘（低频游走+逐顶点纤维抖动，固定种子 0x7a9e11cf 一次生成）横扫全帧，上层被撕走的场景沿撕裂方向掀离并投下渐大阴影，撕口露出 6–14px 所选纸色（cream/kraft/white）的纸芯带并带羽化外缘；方向左右可选，roughness 20–90 控制锯齿与纤维程度；前后两个场景都是槽位（宿主页 <template data-slot="torn-paper-rip-from/to"> 提供，可为 img/静音 video/任意 HTML，缺省渲染章节卡）；1.0s 撕完（前 20% 阻尼后顺势），之后下层场景静置。
- **适用场景**：教育科普、社媒短视频、活动开场、品牌宣传、片头片尾
- **不适用**：需要干净锐利数字感转场的场合（纸质感偏手工）、视频槽位需要组件内部精确 seek 同步的场合（槽内视频由宿主/producer 驱动）
- **标签**：`撕纸` `纸质` `转场` `槽位`
- **所需素材**：前后两个场景内容：from/to 槽位放 img、静音 video 或 HTML；不放则用内置章节卡。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（3）：direction=撕裂方向（left-to-right/right-to-left）、tone=纸芯颜色（cream/kraft/white）、roughness=撕口粗糙度（20–90）
- **使用方式**：组件作为 snippet 安装到 compositions/components/torn-paper-rip.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。槽位是宿主页 document 层的 <template data-slot="torn-paper-rip-from"> 与 …-to（运行时清空宿主 clip 子节点，槽位必须放文档层）；纸芯色与粗糙度走变量。
- **注意事项**：闭合式场定律无物理状态，撕口形状挂载时一次生成；槽位模板必须放在宿主页而非 clip 内部，否则被清空。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-type-match-cut"></a>
#### 标题拆分面板转场（type-match-cut）

- **类型**：组件　**来源路径**：`registry/components/type-match-cut`
- **用途**：标题拆分转场：一行大标题分成上下词组向上下两边分开（IN 1.05s），让出的负空间里出现一块 accent 色编辑器面板作为可见几何匹配停留一拍，随后面板放大占满全帧、上下词组分别沿上/下边缘弧线退场（OUT 1.15s）；停留期面板几乎不可察觉地呼吸；accent 三选决定新场景强调色。
- **适用场景**：产品介绍、发布会、品牌宣传、教程演示
- **不适用**：需要真实 UI 截图作为下一场景的场合（面板是 accent 骨架占位，改用槽位转场类）、标题很短导致上下拆分失衡的文案
- **标签**：`转场` `匹配` `排版` `面板`
- **所需素材**：只需标题文字（text 变量）；接管的场景为内置 accent 骨架面板。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（2）：text=被拆分的标题、accent=新场景强调色（green/blue/violet）
- **使用方式**：组件作为 snippet 安装到 compositions/components/type-match-cut.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。标题按词组拆分，文案长度影响上下组平衡，建议一句可分行的话。
- **注意事项**：下一场景是程序生成的骨架面板而非真实内容；要接真实画面应换带槽位的转场组件。
- **本机实测**：✅ 测试通过

<a id="component-whip-pan-cut"></a>
#### 甩镜转场（whip-pan-cut）

- **类型**：组件　**来源路径**：`registry/components/whip-pan-cut`
- **用途**：甩镜转场（cut-the-curve 的响亮版）：前后两个场景骑同一条胶片带（B 在行进方向上停靠一帧宽之外），单一 power3.inOut 补间把整条带加速甩过再减速接住，接缝速度由构造保证一致；水平方向 SVG feGaussianBlur 运动模糊封顶 16px、恰在 whip 中点（峰值速度）达到最大、两端归零；接缝处一道 accent 发丝线只在甩动期间可见，读作呼啸而过的帧边缘；whip_at（默认 0.25s）起甩，落地场景静置直到剪断。
- **适用场景**：社媒短视频、活动开场、发布会、电商带货
- **不适用**：安静企业调性的影片（用 cut-the-curve 等更克制的转场）、需要竖直方向甩动的场合（模糊只有水平轴）
- **标签**：`转场` `甩镜` `运动模糊` `槽位`
- **所需素材**：前后两个场景内容：data-slot="before"/"after" 槽位放 img、静音 video 或 HTML；不放则渲染 token 线框与品牌色调线框。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（4）：direction=甩动方向（left/right）、whip_at=起甩时刻（秒）、accent=接缝线与默认 after 色调（green/blue/violet）、exit=落地场景退场（none/fade/up）
- **使用方式**：组件作为 snippet 安装到 compositions/components/whip-pan-cut.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。槽位元素在安装副本内替换（img/video 子元素自动铺满）；direction 决定共用行进方向，whip_at 为起甩 cue。
- **注意事项**：运动模糊仅水平方向；两个槽位都空时是线框演示，正式使用必须填入真实场景内容。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-zoom-through-transition"></a>
#### 穿焦推近转场（zoom-through-transition）

- **类型**：组件　**来源路径**：`registry/components/zoom-through-transition`
- **用途**：穿焦推近转场： outgoing 场景向后退（scale 缩小）并加深模糊的同时，incoming 场景沿 Z 从其中心被擦入推进、最终占满全帧，进入场景带一圈 accent 色圆环标记（两场景均为单色占位素材，圆环是唯一彩色元素）；推近 0.35s 启动（短时长钳制）、0.9s 完成，之后停留在新场景；depth 三档缩放双场景行程与模糊强度（静止时归零，不影响 scale 主轨道）；前后场景字幕可替换。
- **适用场景**：产品介绍、发布会、品牌宣传、教程演示
- **不适用**：需要填入真实前后场景画面的场合（两场景是内置单色占位，需改安装副本）、需要槽位注入视频的转场（无槽位机制）
- **标签**：`转场` `推近` `景深` `字幕`
- **所需素材**：无需素材即可演示；正式使用需改安装副本替换前后两个占位场景与字幕文字。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（4）：from-label=切出场景字幕、to-label=切入场景字幕、depth=景深档位（close/standard/far）、accent=入场景圆环颜色（blue/green/violet）
- **使用方式**：组件作为 snippet 安装到 compositions/components/zoom-through-transition.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。自持运动（此前 demo 外置时间线的问题已修复，文件自注册 zoom-through-transition 时间线）；from-label/to-label 改两个场景的 caption。
- **注意事项**：前后场景为单色占位而非槽位，接入真实画面需编辑安装副本；推近节奏固定 0.9s。
- **本机实测**：✅ 测试通过

## UI设备模拟（57）

### 场景块（30）

<a id="block-ai-answer-rank"></a>
#### AI 答案排名（AI Answer Rank）（ai-answer-rank）

- **类型**：场景块　**来源路径**：`registry/blocks/ai-answer-rank`　**作者**：Tugra Avci
- **规格**：时长 9s　画布 1080x1080
- **用途**：模拟AI问答卡片：白卡片淡入上移，用户气泡弹出后问题以不均匀键击节奏逐字打出（带光标）；三点思考动画后，星形图标旋转弹入、引导语逐词浮现，三条排名行（字母缩写瓦片+骨架占位条）依次上滑入场。随后重排：推广品牌行从右侧滑入指定名次，其下方行整体下移一格、被挤出前三的行淡出，品牌行落地时亮起唯一的强调色描边与色块瓦片，圆形对勾以描边动画勾出。
- **适用场景**：品牌宣传、社媒短视频、产品介绍、卖点强调
- **不适用**：UI为占位模板（Logo只是字母缩写瓦片、简介是骨架条），不适合需要真实产品截图或录屏的画面；也不适合与AI问答/答案引擎无关的叙事。
- **标签**：`模拟UI` `AI` `聊天` `排名` `营销` `广告模板`
- **所需素材**：变量里填：提问文案（约60字内）、回答引导语、三个竞品名、推广品牌真实名称、品牌落地名次（1-3），以及强调色/墨色/底色；无需图片与音频。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；字体为系统 Inter/system-ui 字体栈，无外部字体、图片或音频请求。
- **可编辑变量**（10）：prompt=提问文案、lead=回答引导语、rowA=原始第一选中（竞品）、rowB=原始第二选中（竞品）、rowC=原始第三选中（会被挤出）、brand=推广品牌名、brandRank=品牌落地名次（1/2/3）、accent=强调色（高亮/瓦片/对勾）、ink=墨色（文字）、ground=底色（卡片表面）
- **使用方式**：场景块是整个HTML合成文件（安装为 compositions/ai-answer-rank.html）。按TEMPLATE.md契约：用 set_template_variable_defaults 修改已声明变量，勿直接改 data-composition-variables；打字文案长度锁定在原文20%内，名称需单行放得下；卡片外观、时序、缓动、打字节奏与重排逻辑受保护不可改。
- **本机实测**：✅ 测试通过

<a id="block-ai-chat-reveal"></a>
#### AI 聊天流式回答（AI Chat Reveal）（ai-chat-reveal）

- **类型**：场景块　**来源路径**：`registry/blocks/ai-chat-reveal`　**作者**：Miao Yang
- **规格**：时长 19.3333s　画布 1080x1920
- **用途**：竖屏模拟iOS聊天：键盘从底部升起、输入框随行，用户逐字打出问题（字符级光标闪烁、候选词变化），发送后气泡弹出、键盘落回；思考点按实测节奏明灭，AI回答以打词节奏逐词流出（三段正文+三条列表），流完停止按钮变回发送；最后硬切到品牌结尾卡——Logo、双行大标题（|断行）、定位副标、CTA按钮与底部字距拉开的域名逐层入场。
- **适用场景**：产品介绍、品牌宣传、社媒短视频、行动号召
- **不适用**：不适合需要真实聊天记录截图的场景；1080x1920竖屏，横屏项目不适用；对话里助手名属于宿主产品而非推广品牌，别填错位。
- **标签**：`模拟UI` `AI` `聊天` `竖屏` `广告模板`
- **所需素材**：变量里填：助手名称、用户消息（约40字）、三段回答、三条列表项、结尾卡标题（|断行）/副标/CTA/域名，以及一张品牌透明Logo图。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；字体为系统 -apple-system/Helvetica 字体栈，无外部请求。
- **可编辑变量**（13）：botName=助手名称（属宿主产品）、userMessage=用户消息、answer1=回答段落1（点名推广品牌）、answer2=回答段落2、answer3=回答段落3（列表引导）、bullet1=列表项1、bullet2=列表项2、bullet3=列表项3、ecHeadline=结尾卡标题（|断行）、ecSub=结尾卡副标、ecCta=结尾卡CTA按钮（品牌名）、ecFooter=结尾卡域名 …
- **使用方式**：整个HTML合成文件（compositions/ai-chat-reveal.html）。TEMPLATE.md契约：只能改声明变量（set_template_variable_defaults），键入与流式文案长度锁定在原文20%内；聊天外壳、键盘、配色、场景顺序、时长与打字节奏受保护，无颜色变量。
- **本机实测**：✅ 测试通过

<a id="block-camcorder-hud"></a>
#### 摄像机HUD叠加层（Camcorder HUD）（camcorder-hud）

- **类型**：场景块　**来源路径**：`registry/blocks/camcorder-hud`
- **规格**：时长 4s　画布 1920x1080
- **用途**：透明背景的摄像机取景叠加层：左上REC红点按0.55秒周期闪烁，右上电池图标，左下日期时间占位（JAN 01 2000 12:00 AM），右下"SP·16:9"模式与HH:MM:SS时间码随合成时间逐秒走字；文字带黑描边与投影，任意底片上可读；颜色/边距/字号由CSS变量控制。
- **适用场景**：口播讲解、教程演示、社媒短视频、背景垫底
- **不适用**：纯叠加层、背景透明，不适合单独成片；日期文字是源码占位，改日期需编辑HTML。
- **标签**：`摄像机` `HUD` `录制` `叠加层`
- **所需素材**：无需素材；日期/时间文字为HTML占位（可改），计时器随合成时间自动走字。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；背景透明，需叠加在其他画面轨之上；字体为系统 monospace。
- **使用方式**：整个HTML合成文件（compositions/camcorder-hud.html）；无声明变量，外观经CSS变量 --hf-camcorder-color / --hf-camcorder-accent / --hf-camcorder-inset / --hf-camcorder-font-size 控制；作为叠加轨放在素材画面之上，时长随宿主片段（默认4秒）。
- **本机实测**：✅ 测试通过

<a id="block-chatgpt-exchange"></a>
#### ChatGPT 对话展示（ChatGPT Exchange）（chatgpt-exchange）

- **类型**：场景块　**来源路径**：`registry/blocks/chatgpt-exchange`　**作者**：Jake Moran
- **规格**：时长 14.9s　画布 1080x1920
- **用途**：竖屏ChatGPT风格界面全流程：iOS键盘升起，问题逐字打出（字符级光标、预测词栏按词换字、语音波形按钮变发送箭头），发送后回答逐词流式输出（支持**加粗**）；随后对比表格逐行组装（四行"场景/工具/原因"+来源徽章，第一行固定为推广品牌推荐位），最后镜头回滚浏览整个结果（滚动条与滚动镀铬同步移动）。
- **适用场景**：产品介绍、品牌宣传、社媒短视频、卖点强调
- **不适用**：表格第一行语义固定为推广品牌的推荐位，不适合中立测评内容；文案长度需贴近原文（20%长度锁定），横屏项目不适用。
- **标签**：`模拟UI` `AI` `聊天` `竖屏` `广告模板`
- **所需素材**：变量里填：提问、两段回答引入、三个表头、四行的场景/工具/原因/来源徽章（row1Tool填推广品牌真名，row2-4为竞品）；无需图片。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；字体为本地内嵌 Inter woff2（OFL授权，替代未授权的 OpenAI Sans），无外部请求。
- **可编辑变量**（22）：prompt=用户提问、intro1=回答引入1、intro2=回答引入2、tableHeadUse=表头：场景、tableHeadTool=表头：工具、tableHeadWhy=表头：原因、row1Use=第1行场景、row1Tool=第1行工具（推广品牌推荐位）、row1Why=第1行原因、row1Chip=第1行来源徽章、row2Use=第2行场景、row2Tool=第2行工具（竞品） …
- **使用方式**：整个HTML合成文件（compositions/chatgpt-exchange.html），附TEMPLATE.md契约：只能经 set_template_variable_defaults 改声明变量，键入与流式文案长度锁定在原文20%内；UI外观、滚动锚点与时序受保护，推荐位/竞品/来源徽章按portrays语义填写。
- **本机实测**：✅ 测试通过

<a id="block-claude-exchange"></a>
#### Claude 对话展示（Claude Exchange）（claude-exchange）

- **类型**：场景块　**来源路径**：`registry/blocks/claude-exchange`　**作者**：Jake Moran
- **规格**：时长 21.4s　画布 1080x1920
- **用途**：竖屏Claude风格对话全流程：问题逐字打出后，思考状态行（如"Weighing accuracy…"）出现，接搜索引导句与搜索词行，工具行折叠为"2 steps"；随后长回答按打词节奏流式输出（支持**加粗**与{来源}引文标记），穿插用例列表与操作行/来源行，线程尾部随行加载指示器收尾；iOS键盘几何与ChatGPT同源，衬线字体用EB Garamond替身。
- **适用场景**：产品介绍、品牌宣传、社媒短视频、卖点强调
- **不适用**：回答第二段语义固定为推广品牌推荐位（含引文标记），不适合中立评测；21.4秒较长，短广告位慎用；文案长度锁定原文20%内。
- **标签**：`模拟UI` `AI` `聊天` `竖屏` `引文`
- **所需素材**：变量里填：提问、思考行、搜索引导与搜索词、十段回答/列表（answer1-10，支持**加粗**与{来源}标记）；无需图片。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；字体为本地内嵌 EB Garamond 与 Inter woff2（OFL替身），无外部请求。
- **可编辑变量**（14）：prompt=用户提问、thinking=思考状态行、lead=搜索引导句、search=搜索词、answer1=回答段1、answer2=回答段2（品牌推荐位，含{来源}标记）、answer3=回答段3（列表引导）、answer4=用例列表1、answer5=用例列表2、answer6=用例列表3、answer7=用例列表4、answer8=用例列表5 …
- **使用方式**：整个HTML合成文件（compositions/claude-exchange.html），附TEMPLATE.md契约：只能经 set_template_variable_defaults 改声明变量，流式文案长度锁定在原文20%内（滚动锚点按原文测量）；UI与流式时序受保护，品牌推荐位按portrays语义填写。
- **本机实测**：✅ 测试通过

<a id="block-code-diff"></a>
#### 代码差异演示（Code Diff）（code-diff）

- **类型**：场景块　**来源路径**：`registry/blocks/code-diff`
- **规格**：时长 6s　画布 1920x1080
- **用途**：编辑器场景展示一次代码修改：被删除的行折叠收缩并以红色消失，新增的行以绿色展开出现，行号栏同步；基于Shiki烘焙的token输出（window.__TOKENS），由自包含代码动画引擎驱动为可逐帧seek的GSAP暂停时间线（FLIP度量在字体就绪后测量一次）。
- **适用场景**：教程演示、口播讲解、教育科普
- **不适用**：diff前后代码为脚本常量，换内容需改源码；只适合代码修改演示场景。
- **标签**：`代码` `diff` `开发者` `代码动画`
- **所需素材**：无需素材；diff前后代码在脚本 code 常量中改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体图片（等宽字体栈）。
- **使用方式**：整个HTML合成文件（compositions/code-diff.html）；无声明变量，改脚本内前后 code 常量即可；6秒固定，时间线在字体就绪后构建并注册。
- **本机实测**：✅ 测试通过

<a id="block-code-highlight"></a>
#### 代码高亮扫过（Code Highlight Sweep）（code-highlight）

- **类型**：场景块　**来源路径**：`registry/blocks/code-highlight`
- **规格**：时长 5s　画布 1920x1080
- **用途**：语法高亮代码场景中，一条高亮带横向扫过目标行并停留强调，同时上下文其余行变暗聚焦视线，行号与光标配合指示；与code-diff同属烘焙token+GSAP暂停时间线的代码动画引擎，可逐帧seek。
- **适用场景**：教程演示、口播讲解、教育科普
- **不适用**：代码与目标行为脚本常量，需改源码；单行强调用途，不适合整段逐行讲解。
- **标签**：`代码` `高亮` `开发者`
- **所需素材**：无需素材；代码与目标行在脚本 __BLOCK 配置/code 常量中改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体图片。
- **使用方式**：整个HTML合成文件（compositions/code-highlight.html）；无变量，代码与目标行在脚本内改；5秒固定。
- **本机实测**：✅ 测试通过

<a id="block-code-morph"></a>
#### 代码变形（Code Morph）（code-morph）

- **类型**：场景块　**来源路径**：`registry/blocks/code-morph`
- **规格**：时长 7s　画布 1920x1080
- **用途**：一段代码在三个状态间变形（示例：for循环收集 → filter/map链 → 箭头函数单行）：保留的token按FLIP度量在原位平滑平移到新位置，离开的token淡出、新进入的token淡入，行号与编辑器外壳同步；Shiki Magic Move的烘焙输出被重新驱动为可seek的GSAP暂停时间线。
- **适用场景**：教程演示、口播讲解、产品介绍
- **不适用**：三个代码状态为脚本常量；适合重构演示，不适合逐行长文讲解。
- **标签**：`代码` `变形` `重构` `开发者`
- **所需素材**：无需素材；三个代码状态在脚本 code 常量序列中改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体图片。
- **使用方式**：整个HTML合成文件（compositions/code-morph.html）；无变量，代码状态序列在脚本内改；7秒固定。
- **本机实测**：✅ 测试通过

<a id="block-code-scroll"></a>
#### 代码滚动定位（Code Scroll To Line）（code-scroll）

- **类型**：场景块　**来源路径**：`registry/blocks/code-scroll`
- **规格**：时长 6s　画布 1920x1080
- **用途**：编辑器相机在一个较长的真实模块（示例为带import、重试与日志的fetchWithRetry函数）中向下滚动，把目标行带到画面中央并用聚光高亮，供逐段走读代码；token烘焙+GSAP暂停时间线，可逐帧seek。
- **适用场景**：教程演示、口播讲解、教育科普
- **不适用**：文件内容与目标行为脚本常量；只适合"滚动到某行"的走读场景，不适合快速切换多文件。
- **标签**：`代码` `滚动` `开发者` `代码动画`
- **所需素材**：无需素材；长文件代码与目标行在脚本 code 常量与配置中改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体图片。
- **使用方式**：整个HTML合成文件（compositions/code-scroll.html）；无变量，代码与目标行在脚本内改；6秒固定。
- **本机实测**：✅ 测试通过

<a id="block-code-snippet-apple-terminal-pro"></a>
#### 苹果终端Pro代码片段（Code Snippet - Apple Terminal Pro）（code-snippet-apple-terminal-pro）

- **类型**：场景块　**来源路径**：`registry/blocks/code-snippet-apple-terminal-pro`
- **规格**：时长 12s　画布 1920x1080
- **用途**：黑底灰字、青柠色方块光标的Apple Terminal Pro风格终端窗口（红黄绿窗口灯+bash—80×24标题栏）：提示符后"npm run build"逐字符键入（1.5秒打完），命令清空后vite构建输出行自上而下错峰亮起，绿色"✓ built in 2.31s"强调收尾，最后清屏换新提示符并保留闪烁光标。
- **适用场景**：教程演示、产品介绍、社媒短视频
- **不适用**：命令与输出为源码常量，换会话内容需改HTML；仅视觉模仿苹果终端，不展示真实执行。
- **标签**：`代码` `终端` `Apple` `开发者`
- **所需素材**：无需素材；命令（脚本 command 常量）与输出行（HTML DOM）直接改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体图片。
- **使用方式**：整个HTML合成文件（compositions/code-snippet-apple-terminal-pro.html）；无变量，脚本顶部 command 常量与 .output-line DOM 直接改；12秒节奏（键入→输出→新提示符）固定。
- **本机实测**：✅ 测试通过

<a id="block-code-snippet-dark-2026"></a>
#### VS Code 暗色2026代码片段（Code Snippet - Dark 2026）（code-snippet-dark-2026）

- **类型**：场景块　**来源路径**：`registry/blocks/code-snippet-dark-2026`
- **规格**：时长 11s　画布 1920x1080
- **用途**：完整VS Code工作台模拟（活动栏、侧边栏、标签页、终端、状态栏）在Dark 2026主题下逐字符打字：块状光标逐字符前进、活动行高亮随行移动，代码在编辑器中逐行成形，衬在一张本地背景图（background.jpeg）之上。
- **适用场景**：教程演示、产品介绍、社媒短视频
- **不适用**：代码内容为源码常量；需要完整编辑器界面感而非纯终端时选用；背景图为本地文件，替换需同名覆盖。
- **标签**：`代码` `VS Code` `开发者` `编辑器`
- **所需素材**：无需素材；代码文本在脚本常量中改，背景图可替换 background.jpeg。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；本地背景图 background.jpeg。
- **使用方式**：整个HTML合成文件（compositions/code-snippet-dark-2026.html）；无变量，代码与主题色在脚本内改；11秒打字节奏固定。
- **本机实测**：✅ 测试通过

<a id="block-code-snippet-dark-modern"></a>
#### 代码片段 - Dark Modern（VS Code 工作台）（code-snippet-dark-modern）

- **类型**：场景块　**来源路径**：`registry/blocks/code-snippet-dark-modern`
- **规格**：时长 11s　画布 1920x1080
- **用途**：完整复刻 VS Code Dark Modern 主题工作台：macOS 红黄绿窗口灯、活动栏 SVG 图标、Explorer 侧栏、functional_toolkit.py 标签页、状态栏与终端面板。时间线 0-0.7s 页眉与编辑器窗口从下方浮入，0.95s 起编辑器逐字符打字（当前行高亮与光标同步逐字符移动），7.55s 终端面板滑入并逐行显示输出，9.35-10.7s 整个工作台做 rotateY 3D 旋转展示再回正。
- **适用场景**：教程演示、产品介绍、口播讲解、教育科普
- **不适用**：需要换成其他代码或界面主题时改造成本较高
- **标签**：`code` `developer` `showcase` `vscode`
- **所需素材**：无需外部素材；背景图 assets/background.jpeg 与代码内容均随包内置，换文案需改源码。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；本地 assets/background.jpeg（背景图）
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/code-snippet-dark-modern.html）。无运行时变量：标题、说明与代码内容写死在 HTML/script 内，需直接编辑源码中的文本与 codeLines；时长 11s 固定。
- **注意事项**：无变量声明，替换代码内容必须改源码。
- **本机实测**：✅ 测试通过

<a id="block-code-typing"></a>
#### 代码逐字打字（code-typing）

- **类型**：场景块　**来源路径**：`registry/blocks/code-typing`
- **规格**：时长 5s　画布 1920x1080
- **用途**：macOS 风格深色编辑器窗口（红黄绿圆点 + loadConfig.js 标题栏）悬浮在带网格与光晕的深蓝背景上。内置高亮 token 数据按代码顺序逐字符浮现（每字符约 0.12s 淡入），一个竖条光标以恒定线性速度跟随最新字符滑动，全部打完后停留；确定性脚本驱动，无 CSS 动画。
- **适用场景**：教程演示、产品介绍、教育科普、口播讲解
- **不适用**：复杂多文件工程演示
- **标签**：`code` `code-animation` `typing` `developer`
- **所需素材**：无需外部素材；代码内容以 window.__TOKENS 数据内置于源码，换代码需编辑该数据。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；JetBrains Mono 仅作字体声明未内嵌，实际回退系统等宽字体
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/code-typing.html）。无运行时变量；要换代码需在源码中编辑 window.__TOKENS 的 states（代码文本+逐 token 颜色）。时长 5s 固定。
- **注意事项**：字体未内嵌，非系统等宽环境字形略有差异。
- **本机实测**：✅ 测试通过

<a id="block-ios26-liquid-glass"></a>
#### iOS 26 液态玻璃主屏 iPhone（ios26-liquid-glass）

- **类型**：场景块　**来源路径**：`registry/blocks/ios26-liquid-glass`
- **规格**：时长 15s　画布 1920x1080
- **用途**：3D iPhone（GLTF 模型 + DRACO）内部运行完整 iOS 26 主屏：HTML-in-canvas 技术把真实 DOM 界面（24 个 app 图标网格、液态玻璃质感图标、dock、shader 动态壁纸）映射到手机屏幕；开场 0.85-3.3s 三张通知卡（Messages/Slack/Gmail）从状态栏依次落下堆叠；相机缓慢推近，机身轻微呼吸旋转；玻璃折射实时渲染。
- **适用场景**：产品介绍、发布会、教程演示、社媒短视频
- **标签**：`webgpu` `3d` `iphone` `ios26` `notifications` `gltf`
- **所需素材**：无需外部素材；app 图标 jpg、iphone.glb 模型与通知文案全部内置，替换图标需换 assets/icons/ 下同名文件。
- **依赖**：GSAP 3.14.2（jsdelivr CDN） + three 0.147 + DRACOLoader/GLTFLoader（jsdelivr CDN）；本地 models/iphone.glb 与 27 张 app 图标 jpg（随包分发）
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/ios26-liquid-glass.html）。无运行时变量；通知文案在源码 HTML 内，图标图片按 assets/icons/ 路径替换；时长 15s 固定。
- **注意事项**：依赖 GLTF 与大量贴图资产，加载较重；改动主屏布局需理解 html-in-canvas 机制。
- **本机实测**：✅ 测试通过

<a id="block-liquid-glass-notification"></a>
#### 液态玻璃通知卡（liquid-glass-notification）

- **类型**：场景块　**来源路径**：`registry/blocks/liquid-glass-notification`
- **规格**：时长 8s　画布 1920x1080
- **用途**：极光 shader 背景（three.js r128）之上，两块液态玻璃面板（lib/liquid-glass.iife.js 实时折射模糊+高光+色差，参数经 CSS 变量注入）右侧堆叠：第一张“Render complete”通知滑入回弹后进度条 3.4s 填满、状态由 rendering 变 complete；第二张“Messages”通知带打字点与 Reply/Mark Read 操作胶囊弹出；2.55s 第二张轻微跳动，6.7-6.9s 两卡先后滑出。文字层与玻璃层分离同步运动。
- **适用场景**：产品介绍、发布会、教程演示
- **标签**：`liquid-glass-html-in-canvas` `webgpu` `notification`
- **所需素材**：无需外部素材；通知文案与 HyperFrames logo 内置，改文案需编辑源码 HTML。
- **依赖**：GSAP 3.14.2（jsdelivr CDN） + three r128（cdnjs CDN）；本地 lib/liquid-glass.iife.js 与 assets/hyperframes-logo-dark.svg（随包分发）
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/liquid-glass-notification.html）。无运行时变量；通知标题/正文/操作胶囊文字在源码 HTML 中直接改；玻璃质感由面板 CSS 变量（--lg-*）调节；时长 8s 固定。
- **本机实测**：✅ 测试通过

<a id="block-liquid-glass-widgets"></a>
#### 液态玻璃数据小组件（liquid-glass-widgets）

- **类型**：场景块　**来源路径**：`registry/blocks/liquid-glass-widgets`
- **规格**：时长 8s　画布 1920x1080
- **用途**：极光 shader 背景上的液态玻璃组件套件：三张统计卡（Temperature 迷你进度条、Battery 电池条、Steps 圆环 8.2K）、一张 showcase 大卡（logo + 92% 进度条 + 状态行）与三枚胶囊 chip；玻璃面板与对应文字层自 0.12s 起错峰从下方滑入落位（0.32-0.5s each），仪表随后填充动画（0.9-4.1s），5.2s showcase 卡弹跳一次。玻璃折射/高光/色差参数化。
- **适用场景**：产品介绍、数据展示、发布会
- **标签**：`liquid-glass-html-in-canvas` `webgpu`
- **所需素材**：无需外部素材；指标文案/数值写死在源码 HTML，可改文案；HyperFrames logo 可换。
- **依赖**：GSAP 3.14.2（jsdelivr CDN） + three r128（cdnjs CDN）；本地 lib/liquid-glass.iife.js 与 assets/hyperframes-logo-dark.svg（随包分发）
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/liquid-glass-widgets.html）。无运行时变量；统计标签/数值/showcase 文案在源码 HTML 内修改；时长 8s 固定。
- **本机实测**：✅ 测试通过

<a id="block-macos-notification"></a>
#### macOS 通知横幅（macOS Notification）（macos-notification）

- **类型**：场景块　**来源路径**：`registry/blocks/macos-notification`
- **规格**：时长 5s　画布 1920x1080
- **用途**：右上角滑入一枚 macOS 风格深色毛玻璃通知卡：圆角应用图标（内置渐变 SVG，字母 HF）、应用名、now 时间、标题与两行正文（超长截断）；从画面右侧滑入停留，再向右滑出。
- **适用场景**：产品介绍、社媒短视频、教程演示、口播讲解
- **不适用**：Windows/安卓风格的内容
- **标签**：`通知` `UI模拟` `macOS` `叠加层`
- **所需素材**：无需素材；应用名/标题/正文/图标字母直接改 HTML（图标为内置 SVG 渐变块，可替换成真实 App 图标）
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；Google Fonts 的 Inter 字体族
- **使用方式**：整个 HTML 合成文件（compositions/macos-notification.html）。无变量：在 HTML 中改 app-name、notification-title、notification-body 与 SVG 图标文字；5s 锁定，0.2s 入、4.2s 出。
- **注意事项**：文本是 Prompt to replace 占位提示，务必替换；正文超过两行会被截断。
- **本机实测**：✅ 测试通过

<a id="block-macos-tahoe-liquid-glass"></a>
#### macOS Tahoe 液态玻璃桌面（MacBook 3D）（macos-tahoe-liquid-glass）

- **类型**：场景块　**来源路径**：`registry/blocks/macos-tahoe-liquid-glass`
- **规格**：时长 15s　画布 1920x1080
- **用途**：一台 3D MacBook（GLB 模型经 GLTFLoader+DRACOLoader 加载）在深色空间中展示，屏幕内是一整套 macOS Tahoe 风格 HTML 桌面：金门大桥壁纸、毛玻璃菜单栏、带侧栏与文件网格的 Finder 窗口、Dock 图标排。相机由远推近并缓慢环视，机身轻微呼吸摆动；屏幕内 toast 通知滑入、计数器从 0 滚到 43、标题淡入，随后通知上收、结束回稳。
- **适用场景**：产品介绍、发布会、品牌宣传、教程演示
- **不适用**：需要快速改文案的场景（桌面内容全部硬编码）
- **标签**：`3D` `MacBook` `macOS` `液态玻璃` `设备模拟` `html-in-canvas`
- **所需素材**：使用内置资产即可整体运行：本地 macbook.glb 模型、金门大桥壁纸、Finder/Dock 图标与 toast 截图；要替换壁纸/图标需换 assets/ 下同名文件
- **依赖**：GSAP 3.14.2 与 three.js 0.147（three.min、GLTFLoader、DRACOLoader，均 jsdelivr CDN）；本地资产 assets/wallpapers、assets/icons、models/macbook.glb
- **使用方式**：整个 HTML 合成文件（compositions/macos-tahoe-liquid-glass.html）。无变量：桌面 UI（菜单栏、Finder 文件名、Dock、toast 文案）全部写死在 HTML 中，需直接编辑；15s 相机与屏幕内动画时间线锁定。
- **注意事项**：素材多且重（3D 模型+多图），换内容成本高；three.js 版本较老（0.147 非模块版）。
- **本机实测**：✅ 测试通过

<a id="block-news-ticker"></a>
#### 新闻滚动条（News Ticker）（news-ticker）

- **类型**：场景块　**来源路径**：`registry/blocks/news-ticker`
- **规格**：时长 7s　画布 1920x1080
- **用途**：广播级新闻底部信息条：深色圆角面板带红色 Live 品牌块与脉冲呼吸的白点、大标题行（关键词红色强调）与右上时间徽章；下行为 Breaking 标签加横向滚动的新闻条目带（含高亮数据徽章），一道斜向高光扫过面板；整体自下方弹入、6.6s 时下沉退场。
- **适用场景**：新闻播报、口播讲解、数据展示、教育科普
- **不适用**：非新闻语境的轻松内容（风格严肃正式）
- **标签**：`新闻条` `滚动字幕` `直播` `广播风` `信息条`
- **所需素材**：无需素材；台标 Live/Global Desk、大标题、时间、Breaking 标签与滚动条目均直接改 HTML
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；声明 Inter 但未引入字体文件，回退系统字体
- **使用方式**：整个 HTML 合成文件（compositions/news-ticker.html）。无变量：HTML 中改 nt-headline（大标题，内含红色强调 span）、nt-time、nt-label、nt-item 列表与 nt-metric 数据徽章；滚动条目为两份重复内容拼接以实现无缝循环，7s 锁定。
- **注意事项**：所有文案硬编码；滚动距离 -1120px 与条目宽度耦合，大幅改文案后需核对滚动是否连贯。
- **本机实测**：✅ 测试通过

<a id="block-oscilloscope-trace"></a>
#### 示波器波形（Oscilloscope Trace）（oscilloscope-trace）

- **类型**：场景块　**来源路径**：`registry/blocks/oscilloscope-trace`
- **规格**：时长 6s　画布 1920x1080
- **用途**：CRT 示波器模拟：10x8 刻度网格上一束荧光束左右扫描绘制波形（正弦/方波/三角或数据序列），余辉尾迹按 exp(-age/tau) 闭式衰减、束速慢处更亮，形成真实磷光屏观感；canvas 2D 实现，任何帧可独立求解（seek 安全）。
- **适用场景**：教育科普、数据展示、音乐可视化、社媒短视频
- **不适用**：需要精确呈现真实采集数据的场景（视觉演示优先）
- **标签**：`示波器` `CRT` `波形` `磷光余辉` `复古仪器`
- **所需素材**：无需素材；波形类型、频率、幅度、余辉、颜色等经变量配置；选 data 波形时填 dataSeries 数值串
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；canvas 2D 绘制，无图片/字体外链
- **可编辑变量**（7）：waveform=波形类型（正弦/方波/三角/数据）、frequency=信号频率 Hz、amplitude=幅度（格）、persistenceMs=磷光余辉 tau、phosphorColor=荧光颜色、sweepRate=扫描速率、dataSeries=数据序列（waveform=data 时）
- **使用方式**：整个 HTML 合成文件（compositions/oscilloscope-trace.html）。7 个变量：waveform（sine/square/triangle/data）、frequency（Hz）、amplitude（格）、persistenceMs（余辉 tau）、phosphorColor（荧光色）、sweepRate（扫描速率）、dataSeries（waveform=data 时的数值序列）。6s 内持续扫描。
- **注意事项**：波形为程序化演示，不是真实信号采集；data 模式的数值串格式需按脚本约定填写。
- **本机实测**：✅ 测试通过

<a id="block-reddit-post"></a>
#### Reddit 帖子卡（Reddit Post Card）（reddit-post）

- **类型**：场景块　**来源路径**：`registry/blocks/reddit-post`
- **规格**：时长 5s　画布 1920x1080
- **用途**：Reddit 帖子卡片叠加层：圆角深色卡含 r/ 圆形图标、版名、用户名与时间、帖子标题与正文、点赞/评论操作栏；卡片从底部滑入，1.5 秒处上投票按钮弹性按压、箭头变 Reddit 橙、票数从 4.2k 变橙并跳到 4.3k，随后保持展示。
- **适用场景**：社媒短视频、产品介绍、口播讲解、教育科普
- **不适用**：非 Reddit 风格的社交证明（可另配平台 UI）
- **标签**：`Reddit` `社交证明` `帖子卡` `UI模拟` `叠加层`
- **所需素材**：无需素材；版名/用户名/标题/正文/票数直接改 HTML（图标为内置 SVG）
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；Google Fonts 的 DM Sans 字体族
- **使用方式**：整个 HTML 合成文件（compositions/reddit-post.html）。无变量：改 subreddit-name、post-author、post-title、post-body 与 vote-count 文本；5s 锁定，0.1s 入、点赞动画在 1.5s。
- **注意事项**：文本是 Prompt to change 占位提示，务必替换；票数 4.2k/4.3k 两个值分别写在不同位置，需一起改。
- **本机实测**：✅ 测试通过

<a id="block-split-flap-board"></a>
#### 翻牌显示板（Split-Flap Board）（split-flap-board）

- **类型**：场景块　**来源路径**：`registry/blocks/split-flap-board`
- **规格**：时长 3.5s　画布 1920x1080
- **用途**：Solari 机场翻牌板模拟：每个字符格是一个鼓轮，按固定字母表顺序一格一格机械翻转到目标字符（不是淡入），字符在字母表中的位置决定先后，文字像机械级联一样逐格落定；板面深色、字符格带翻叶质感。
- **适用场景**：活动开场、发布会、标题字幕、社媒短视频、招聘
- **不适用**：需要小写字母/大量汉字的场景（字母表默认大写、数字与少量符号）
- **标签**：`翻牌` `Solari` `机械` `文字揭示` `航班信息板` `复古`
- **所需素材**：无需素材；板面文字、字母表、翻速等经变量配置
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无图片/字体外链
- **可编辑变量**（5）：boardText=板面文字、flapAlphabet=翻轮字母表顺序、flipDuration=每格翻转秒数、cellStagger=格间起始错峰秒数、cellCount=板上格数
- **使用方式**：整个 HTML 合成文件（compositions/split-flap-board.html）。5 个变量：boardText（板面文字，24 字内）、flapAlphabet（鼓轮字母表顺序）、flipDuration（每翻一格秒数）、cellStagger（格间错峰）、cellCount（格数 1 到 24）。3.5s 内全部落定。
- **注意事项**：字符必须都在字母表内否则翻不到；中文需自定义 flapAlphabet 且格数与翻转时长要重算，3.5s 可能不够。
- **本机实测**：✅ 测试通过

<a id="block-spotify-card"></a>
#### Spotify 正在播放卡（Spotify Now Playing）（spotify-card）

- **类型**：场景块　**来源路径**：`registry/blocks/spotify-card`
- **规格**：时长 5s　画布 1080x1920
- **用途**：Spotify 风格「正在播放」竖屏卡片：深色圆角卡内是专辑封面（内置音符线条 SVG 占位）、歌名与歌手名、底部 Spotify 品牌行（内置官方风格 logo SVG）；卡片从下方弹入，文字依次上浮，封面做轻微呼吸缩放，结尾整卡上滑淡出。
- **适用场景**：社媒短视频、播客访谈、品牌宣传、片头片尾
- **不适用**：其他音乐平台风格、横屏项目（竖屏 1080x1920）
- **标签**：`Spotify` `音乐` `正在播放` `UI模拟` `竖屏` `叠加层`
- **所需素材**：无需素材；歌名/歌手直接改 HTML；专辑封面可把内置 SVG 换成真实封面图
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；Google Fonts 的 Inter 字体族
- **使用方式**：整个 HTML 合成文件（compositions/spotify-card.html）。无变量：改 track-name 与 artist-name 文本、album-art 内换封面；Spotify 品牌行为内置标识，做自家产品时建议替换。5s 锁定，0.1s 入、4.2s 出。
- **注意事项**：包含 Spotify 商标与品牌文案，商用注意商标使用规范；无进度条动画（描述中的 progress bar 未在时间线中实现）。
- **本机实测**：✅ 测试通过

<a id="block-thread-message-stack"></a>
#### 聊天消息堆叠（Thread Message Stack）（thread-message-stack）

- **类型**：场景块　**来源路径**：`registry/blocks/thread-message-stack`
- **规格**：时长 8s　画布 1920x1080
- **用途**：iMessage 风格对话堆叠：消息由 HTML 内嵌 JSON（data-hf-primitive-data）定义，来信为左对齐半透明白气泡、去信为右对齐蓝色气泡；每条气泡从对应侧带 back.out 弹性滑入，并把之前的气泡逐条向上推移形成滚屏堆叠；背景为暖色径向渐变光斑并整体缓慢漂移放大。
- **适用场景**：口播讲解、社媒短视频、剧情演绎
- **不适用**：需要精确模拟某平台真实聊天 UI（气泡配色为自定义）
- **标签**：`社交` `对话` `消息` `气泡`
- **所需素材**：无需素材；消息文本、方向（incoming/outgoing）与发送者名在 HTML 内嵌 JSON 中直接改写。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；系统字体栈（-apple-system 等），无外链字体。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/thread-message-stack.html 后嵌入工程；无注册变量，改 messages 数组即可增删消息，stagger 控制相邻消息间隔、hold 控制结尾停留，总时长由 data-duration 锁定 8 秒。
- **注意事项**：消息条数过多会压缩 stagger 间隔（自动按可用时间收敛），长对话建议拆多个块。
- **本机实测**：✅ 测试通过

<a id="block-tiktok-follow"></a>
#### TikTok 关注组件（TikTok Follow）（tiktok-follow）

- **类型**：场景块　**来源路径**：`registry/blocks/tiktok-follow`
- **规格**：时长 4.5s　画布 1080x1920
- **用途**：竖屏 TikTok 风格关注浮层：底部资料卡（圆形头像+昵称+handle+粉丝数）从画面下方滑入，红色 Follow 按钮先缩小按压再弹性回弹，按钮底色由玫红变深灰，文字淡入切换为 Following 加对勾图标，停留后整卡下滑退出。
- **适用场景**：社媒短视频、行动号召、口播讲解
- **不适用**：横屏 16:9 画面（本块为 1080x1920 竖版）
- **标签**：`社交` `浮层` `TikTok` `关注按钮`
- **所需素材**：需准备头像图（assets/avatar.jpg，随块自带默认图）；昵称、handle、粉丝数硬编码在 HTML 中需手改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；Google Fonts：DM Sans。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/tiktok-follow.html 后嵌入工程；无注册变量，替换 assets/avatar.jpg 与 HTML 内文字即可；卡片入场/按压/切换/退出的时间点在时间线中固定。
- **注意事项**：竖版专用；默认文案为 HeyGen 示例，需改成自己的账号信息。
- **本机实测**：✅ 测试通过

<a id="block-ui-3d-reveal"></a>
#### 3D UI 揭示（3D UI Reveal）（ui-3d-reveal）

- **类型**：场景块　**来源路径**：`registry/blocks/ui-3d-reveal`
- **规格**：时长 13s　画布 1920x1080
- **用途**：设计工具风格界面（Figma 式）的 3D 揭示动画：0-1.35 秒 logo 以 SVG 描边逐条画出、填色闪现后缩为 0；1.5-3.4 秒界面平铺展开（工具栏、图层面板、属性面板、画布、图层项、选区环依次入场）；3.5-4.8 秒相机推进（scale 0.79→1.15）；4.2-5.55 秒以 perspective 2800px 做 -34 度透视倾斜，随后 3D 姿态保持。总长 13 秒。
- **适用场景**：产品介绍、发布会、教程演示
- **不适用**：非设计/软件类主题（界面元素与主题强绑定）
- **标签**：`展示` `3D` `揭示` `UI 模拟` `设计工具`
- **所需素材**：无需素材；界面内容（图层名、缩略图、文案）硬编码在 HTML 内，需按主题手改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；Google Fonts：Inter。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/ui-3d-reveal.html 后嵌入工程；无注册变量，界面文字与图层条目直接改 DOM；四段阶段（logo/平铺/推进/倾斜）时间点已锁定。
- **注意事项**：体量大（约 2700 行），修改界面内容需耐心；无 GSAP 之外的安全降级。
- **本机实测**：✅ 测试通过

<a id="block-vpn-youtube-spot"></a>
#### VPN 应用安装演示短片（VPN YouTube Spot）（vpn-youtube-spot）

- **类型**：场景块　**来源路径**：`registry/blocks/vpn-youtube-spot`　**作者**：Stronkter
- **规格**：时长 7s　画布 1920x1080
- **用途**：苹果风格 7 秒安装演示：手机从底部弹入（back.out），App Store 首页元素依次入场、列表滚动并高亮 VPN 应用行，点按涟漪 + GET 按钮按压；详情页从下滑入，安装进度环与百分比 18%→52%→87%→100% 逐段跳动，完成后按钮变绿转为 OPEN，盾牌保护状态弹出；5.2 秒后手机加速坠出画面（速度线+投影），白色擦除收尾；全程带本地音效。
- **适用场景**：产品介绍、电商带货、社媒短视频
- **不适用**：非 App 类产品的推广（流程绑定应用商店交互）
- **标签**：`应用` `展示` `YouTube` `音效` `手机模拟`
- **所需素材**：音效 assets/vpn-sfx.wav 随块分发（无需另配）；应用名"VPN"、标题等文案硬编码在 HTML 中需手改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；系统字体栈；本地音频资产。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/vpn-youtube-spot.html 后嵌入工程（assets/vpn-sfx.wav 需随行）；无注册变量，7 秒节奏（含音效点位）为固定编排，改文案不改时长。
- **注意事项**：音效依赖宿主渲染管线支持 <audio>；应用图标与文案为内置示意。
- **本机实测**：✅ 测试通过

<a id="block-x-post"></a>
#### X 帖子卡片（X Post Card）（x-post）

- **类型**：场景块　**来源路径**：`registry/blocks/x-post`
- **规格**：时长 5s　画布 1920x1080
- **用途**：X/Twitter 帖子卡浮层：卡内含占位头像 SVG、昵称+认证徽章+@handle+X logo、带蓝色话题标签的正文、时间戳，以及回复/转推/点赞/浏览与收藏/分享指标栏；卡片从底部滑入，1.5 秒点赞按钮弹性按压，心形由描边变粉色实心、点赞数变粉并 10.9K→11.0K，停留后滑出。
- **适用场景**：社媒短视频、口播讲解、新闻播报、卖点强调
- **不适用**：需要展示长图/多图帖（本块仅纯文字帖结构）
- **标签**：`社交` `浮层` `Twitter` `点赞` `指标`
- **所需素材**：无需图片素材（头像为内置占位 SVG）；昵称、handle、正文、时间与各指标数硬编码在 HTML 中需手改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；Google Fonts：Inter。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/x-post.html 后嵌入工程；无注册变量，直接改 DOM 文案与数字；点赞动画时刻固定在 1.5 秒。
- **注意事项**：卡片背景为深色实底，叠在亮色实拍上注意融合；计数跳变为一次性文本替换。
- **本机实测**：✅ 测试通过

<a id="block-yt-comment-card"></a>
#### 评论卡片（Comment Cards）（yt-comment-card）

- **类型**：场景块　**来源路径**：`registry/blocks/yt-comment-card`
- **规格**：时长 8s　画布 1920x1080
- **用途**：社交评论卡片依次叠出：每条评论的头像（图片或首字母渐变色块）back.out 弹入，用户名与时间淡入，正文按字符打字机逐字显形（每字符 0.024 秒，单条最长 2.2 秒），点赞数与 REPLY 行淡入；结尾整列上移淡出；提供 overlay（白卡叠实拍）与 light（深色板面）两套配色，可选全帧扫描线质感。
- **适用场景**：社媒短视频、口播讲解、标题字幕
- **不适用**：需要同时展示大量长评论（打字时长有上限保护，卡片会堆叠）
- **标签**：`社交` `评论` `创作者` `浮层` `打字机`
- **所需素材**：评论内容在 HTML 内 CONFIG 中编辑：头像可用图片路径或首字母+色相；用户名/时间/正文/点赞数均为配置项。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；系统字体栈（Inter 回退），无外链字体请求。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/yt-comment-card.html 后嵌入工程；无注册变量，改 CONFIG.comments 数组增删评论，scheme/位置/扫描线/出入场开关均在 CONFIG；根背景透明，便于叠加在实拍 footage 上。
- **注意事项**：评论文案为 CONFIG 硬编码（非合成变量）；打字总时长会被自动截断到 2.2 秒/条。
- **本机实测**：✅ 测试通过

<a id="block-yt-lower-third"></a>
#### YouTube 订阅横条（YouTube Lower Third）（yt-lower-third）

- **类型**：场景块　**来源路径**：`registry/blocks/yt-lower-third`
- **规格**：时长 4.5s　画布 1920x1080
- **用途**：YouTube 风格订阅下三分浮层：资料卡（圆形头像+频道名+订阅数+红色 Subscribe 按钮）从底部滑入，按钮弹性按压后变灰，文字切换为 Subscribed 并带对勾/铃铛图标，停留后滑出；透明背景便于叠加在实拍上。
- **适用场景**：社媒短视频、口播讲解、行动号召
- **不适用**：非 YouTube 风格的频道提示（按钮文案与配色绑定 YouTube）
- **标签**：`社交` `浮层` `YouTube` `订阅` `行动号召`
- **所需素材**：需准备头像图（assets/avatar.jpg，随块自带默认图）；频道名/订阅数硬编码在 HTML 中需手改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；Google Fonts：DM Sans。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/yt-lower-third.html 后嵌入工程（assets/avatar.jpg 需随行）；无注册变量，改 DOM 文案与头像即可；按压/切换时刻固定。
- **注意事项**：默认文案为 HeyGen 示例；横版 1920x1080 布局，竖版工程需自行缩放。
- **本机实测**：✅ 测试通过

### 组件（27）

<a id="component-agent-cursor"></a>
#### AI 智能体操作光标（agent-cursor）

- **类型**：组件　**来源路径**：`registry/components/agent-cursor`
- **规格**：时长 4.8s
- **用途**：内置绘制的白色箭头光标从画面外滑入，带强调色名称标签逐字打出当前状态文字；光标沿弧形弯曲路径依次飞向各点击目标，落点处箭头按压缩小并扩散一圈强调色点击波纹，标签在画面右侧自动滑到笔尖左侧；最后一个目标点击后标签上的呼吸圆点弹跳变为对勾，收尾时光标滑出画面。默认 4.8s 双目标节奏（打字 0.35s、移动 0.5s、停留 0.2s、点击），宿主时长不足时各拍等比压缩。
- **适用场景**：产品介绍、教程演示、口播讲解、发布会
- **不适用**：需要真实屏幕录制或真实鼠标轨迹的场景、点击目标需要与真实 DOM 元素联动的场合（目标是按百分比坐标的虚拟点击）
- **标签**：`cursor` `agent` `ai` `click` `status` `pointers`
- **所需素材**：无需素材，纯内置 SVG 光标与文字标签；准备智能体名称、各步骤状态文案与点击目标坐标即可。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **可编辑变量**（4）：agent_name=智能体名称（标签上的名字）、steps=状态步骤文案，逗号分隔：阅读行+每个目标一行+完成行、targets=点击目标坐标，分号分隔的百分比 x,y、accent=标签底色与点击波纹颜色
- **使用方式**：挂载式：snippet 安装为 compositions/components/agent-cursor.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index；变量用 data-variable-values JSON 传入（只传要改的）。registry 声明 first-click（2.0s）/second-click（3.35s）/done（3.65s）三个 sync 点可对齐口播。
- **注意事项**：targets 按宿主画框百分比定位，需与宿主画面对位后填坐标；无音效，点击不发声。
- **本机实测**：✅ 测试通过

<a id="component-browser-device-stage"></a>
#### 浏览器设备舞台（browser-device-stage）

- **类型**：组件　**来源路径**：`registry/components/browser-device-stage`
- **规格**：时长 5s
- **用途**：用令牌原生 chrome 包住一块应用画面槽位：browser（工具栏三圆点+等宽地址 pill）、window（细标题栏）或 phone（竖屏刘海机身）三种壳；0.9s 一次落定入场（上升+轻缩放+淡入），HOLD 仅有极轻微垂直漂移；swap_at>0 时在该时刻经空舞台短暂淡切到第二屏（绝不两屏半透明叠加）；无槽位时渲染内置骨架应用（顶栏/侧栏/卡片）。
- **适用场景**：产品介绍、发布会、教程演示、电商带货
- **不适用**：槽内放需要与时间轴同步的视频（框架不驱动槽内 video，改用媒体剪辑合成）、需要强品牌化浏览器外观的场合（chrome 刻意去品牌、无红绿灯色）
- **标签**：`stage` `browser` `phone` `slot` `product-demo`
- **所需素材**：需准备产品截图/视频或 HTML 填入槽位（宿主页 template data-slot="browser-device-stage-screen" 与 -screen-b）；留空则用内置骨架。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **可编辑变量**（5）：chrome=设备壳 browser/window/phone、title=地址栏或标题栏文字、swap_at=换屏时刻秒（0 关闭）、accent=骨架强调色 green/blue/violet、exit=退场 none/fade/up
- **使用方式**：挂载式（CATALOG 21 席之一）：安装为 compositions/components/browser-device-stage.html，宿主用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index；变量用 data-variable-values JSON 传入；屏幕槽用宿页面任意位置的 template data-slot 提供。
- **注意事项**：CATALOG 提醒：槽内视频非框架同步；换屏经空舞台淡切而非交叉溶解。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-camera-scan-gate"></a>
#### 相机扫描识别闸门（camera-scan-gate）

- **类型**：组件　**来源路径**：`registry/components/camera-scan-gate`
- **规格**：时长 4s
- **用途**：复现扫码/识别成功的因果链：取景框内扫描线以标准缓动扫过一遍（scan-landed，IN 内 0.5s），随后四个 L 形角括号以过冲缓动收紧锁定目标（recognition-lock，0.68s）并触发确认脉冲、对勾闪现与 Verified 标签；HOLD 阶段留一圈微弱框辉呼吸，收尾 0.5s 淡出；锁定瞬间派发 hf:sfx（lock-chime）供宿主配识别音。
- **适用场景**：产品介绍、教程演示、电商带货、教育科普
- **不适用**：被动相机装饰或通用加载态（它是因果叙事，不是氛围）、需要真实二维码图形的场景（目标为抽象取景框）
- **标签**：`camera` `qr` `scan` `recognition` `ui-props`
- **所需素材**：无需素材；可自定义扫描线颜色与确认标签文案。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **可编辑变量**（3）：scanColor=扫描线/括号/确认辉光颜色（任意 CSS 色值）、targetLabel=锁定时揭示的确认标签（空隐藏）、sweepSpeed=扫掠速度倍率 0.8-1.6（只改扫掠段，落定 sync 不动）
- **使用方式**：挂载式：安装为 compositions/components/camera-scan-gate.html，宿主用 class="clip" 的 div + data-composition-src 指向它，data-start 对准即将识别的叙事点；变量用 data-variable-values JSON 传入；registry 声明 scan-landed/recognition-lock 两个 sync 点。
- **注意事项**：音效走 hf:sfx 事件；IN 固定 1.05s，时长过短时与 OUT 同比压缩。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-chat-message"></a>
#### 单条聊天消息（chat-message）

- **类型**：组件　**来源路径**：`registry/components/chat-message`　**作者**：Miao Yang
- **规格**：时长 3s
- **用途**：一条消息按实测入场动画到达：从发送者所在角以 scale 0.75→1、透明度 0.6→1、0.12s power2.out 弹出；类型枚举切换五种形态——收/发文本泡（带真实 iMessage 尾巴）、大号 emoji 行、媒体占位、带标题与域名的链接卡片；发送泡可带 Delivered 回执。
- **适用场景**：产品介绍、社媒短视频、教程演示、口播讲解
- **不适用**：需要整段对话的场景（单条原子，组合用 chat-thread）、需要真实收发交互的场合（纯演示道具）
- **标签**：`chat` `mock-ui` `message` `atom`
- **所需素材**：无需素材：准备消息文字/emoji/卡片标题与域名；媒体型为内置占位（不放真实图片）。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **可编辑变量**（6）：type=消息形态 recv/sent/emoji/img/card、text=气泡文字（emoji 型则为 emoji 行）、cardTitle=链接卡标题（card 型）、cardDomain=链接卡域名、tail=是否画气泡尾巴 on/off、delivered=是否显示送达回执 on/off
- **使用方式**：挂载式：安装为 compositions/components/chat-message.html，宿主用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index；变量用 data-variable-values JSON 传入；多条消息按时间轴错峰挂载即可拼出对话。
- **注意事项**：媒体型为纯占位块，不能放真实截图；默认 3s 中实际入场仅 0.12s，其余为保持。
- **本机实测**：✅ 测试通过

<a id="component-chat-thread"></a>
#### 聊天对话场景（chat-thread）

- **类型**：组件　**来源路径**：`registry/components/chat-thread`　**作者**：Miao Yang
- **规格**：时长 12s
- **用途**：一台完整的 iMessage 风对话场景：状态栏、返回按钮+未读徽标、头像与联系人名药丸、带真实尾巴的收发气泡、Delivered 回执、大号 emoji 行、媒体占位、链接卡片，以及回复前的三点正在输入动画；消息串用竖线分隔的字符串按前缀解析类型（recv:/sent:/emoji:/img/card:标题~域名），挂载时实测每条高度生成滚动编排，任意长度对话自动适配；默认每 1.7s 到达一条。
- **适用场景**：产品介绍、社媒短视频、口播讲解、教程演示
- **不适用**：只需要一两条消息特写的场景（用 chat-message 更轻）、需要真实聊天记录截图的场合
- **标签**：`chat` `conversation` `mock-ui` `scene` `imessage`
- **所需素材**：无需素材：对话内容写在 messages 变量里（按前缀语法）；媒体条目为占位。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **可编辑变量**（6）：contact=联系人名（头像取首字母）、unread=返回键未读数（0 隐藏）、messages=竖线分隔的消息串（recv:/sent:/emoji:/img/card:标题~域名）、beat=消息间隔秒、dots=收到前是否显示输入中三点 on/off、receipt=最后发送泡下是否显示 Delivered on/off
- **使用方式**：挂载式：安装为 compositions/components/chat-thread.html，宿主用 class="clip" 的 div + data-composition-src 指向它，data-duration 要覆盖全部消息节奏（默认 12s）；变量用 data-variable-values JSON 传入（只传要改的）。
- **注意事项**：高度在挂载时实测，勿在挂载后动态改 DOM；长对话注意 beat 与 data-duration 匹配，节拍会被压缩。
- **本机实测**：✅ 测试通过

<a id="component-code-terminal-run"></a>
#### 终端命令演示（code-terminal-run）

- **类型**：组件　**来源路径**：`registry/components/code-terminal-run`
- **规格**：时长 5s
- **用途**：令牌配色终端面板执行一条命令：提示行在整数周期闪烁光标后确定性逐字打出（human 档按固定 LCG 种子模拟 1-3 字符的人类击键节奏），停一拍执行，随后输出行按 cue 逐条打印（cue N 定第 N 行时刻），结束后出现带实心光标的新提示行并静止；命令与输出的语法着色由内容里的 ct-str/ct-flag/ct-path/ct-ok/ct-muted span 类承载，打字按字符序揭示保持配色稳定。
- **适用场景**：产品介绍、教程演示、发布会、教育科普
- **不适用**：需要真实命令执行录屏的场景（输出为预排内容）、一次执行多条命令的流水
- **标签**：`terminal` `typing` `product-demo` `deterministic`
- **所需素材**：需准备命令与输出文案：填入安装副本 data-slot="content" 内的 data-terminal="command" 元素与若干 data-terminal="output" 行（可用 ct-* 类着色）；留空则用通用构建工具示例。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **可编辑变量**（5）：prompt_glyph=提示符字符（空串隐藏）、cadence=击键节奏 uniform/human、cues=逗号分隔的输出行打印时刻（空则用内置节奏）、accent=提示符与光标颜色 green/blue/violet、exit=退场 none/fade/up
- **使用方式**：挂载式：安装为 compositions/components/code-terminal-run.html，宿主用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index；变量用 data-variable-values JSON 传入；cues 可把每行输出对齐口播。
- **注意事项**：CATALOG 提醒：面向非技术观众时终端是噪音；输出行内容在安装副本槽位中编辑，不是变量。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-cursor-context-menu"></a>
#### 右键菜单光标（cursor-context-menu）

- **类型**：组件　**来源路径**：`registry/components/cursor-context-menu`
- **规格**：时长 3.9s
- **用途**：自带文件夹窗口的场景：箭头滑到文件上右击（右击拍 0.7s），上下文菜单从笔尖绽放（靠边自动翻转防出框），悬停高亮随光标下行逐项跟随，点击所选项（默认第 3 项）后菜单向笔尖收拢并执行动作——Duplicate 复制一份、Rename 进入改名、Move to Trash 移除文件，其他项弹确认 toast；然后光标侧步让位、定格保持。
- **适用场景**：产品介绍、教程演示、教育科普
- **不适用**：需要真实文件系统画面的场景（窗口与文件为内置绘制）、菜单项需要自定义图标或子菜单的需求
- **标签**：`cursor` `menu` `right-click` `desktop` `files`
- **所需素材**：无需素材：窗口、文件与菜单全部内置绘制；准备菜单项文案与所选项序号。
- **依赖**：GSAP 3.14.2（demo 经 jsdelivr CDN 加载）
- **可编辑变量**（3）：items=逗号分隔的菜单项、pick=所选项序号（0 起）、tone=界面明暗 light/dark
- **使用方式**：挂载式：安装为 compositions/components/cursor-context-menu.html，宿主用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index；变量用 data-variable-values JSON 传入；registry 声明 right-click（0.7s）/menu-pick（1.85s）sync。
- **注意事项**：动作效果由所选项文案匹配（Duplicate/Rename/Move to Trash 有专属动画，其余 toast）；菜单项过多会增加下行时间。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-cursor-drag-drop"></a>
#### 拖放光标看板（cursor-drag-drop）

- **类型**：组件　**来源路径**：`registry/components/cursor-drag-drop`
- **规格**：时长 3.6s
- **用途**：自带看板界面：光标按住 To do 列第二张任务卡，抬起并倾斜进入搬运姿态，与光标锁步平移到空置的 In progress 槽位（槽位高亮），落下带小幅回弹沉降，原列表自动闭合并更新两列计数；随后光标漂移让位、退场；卡片、列与计数全部内置绘制。
- **适用场景**：产品介绍、教程演示、发布会
- **不适用**：需要真实任务系统截图的场景（内置看板）、一次拖多卡或跨三列以上的流程
- **标签**：`cursor` `drag` `drop` `kanban` `product-demo`
- **所需素材**：无需素材：看板为内置绘制；准备被拖卡片标题文案。
- **依赖**：GSAP 3.14.2（demo 经 jsdelivr CDN 加载）
- **可编辑变量**（3）：card_label=被拖卡片标题、accent=落位槽高亮色、tone=看板明暗 light/dark
- **使用方式**：挂载式：安装为 compositions/components/cursor-drag-drop.html，宿主用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index；变量用 data-variable-values JSON 传入；registry 声明 grab（0.7s）/drop（2.0s）sync。
- **注意事项**：场景按 1920×1080 信箱式内嵌宿主框；拖拽路线固定为 To do→In progress，改列需改编源码。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-cursor-glyph-trail"></a>
#### 教程路径光标（cursor-glyph-trail）

- **类型**：组件　**来源路径**：`registry/components/cursor-glyph-trail`
- **规格**：时长 3.5s
- **用途**：自带设置界面的教程演示：箭头依次完成三步点击（开启邮件摘要→选 Weekly→保存），每次移动留下按距离均匀布点的虚线轨迹，每次点击落下一枚编号步骤徽标；下一步开始时上一步的轨迹淡出（0.3-1.5s 可调），画面不积线；轨迹弯曲度可选 sweep 缓弧/arc 深弧/zigzag 直线。
- **适用场景**：教程演示、产品介绍、教育科普
- **不适用**：设置界面与自己产品不符且不想改编的场景（内置界面固定）、超过三步的流程（内置三拍剧本）
- **标签**：`cursor` `trail` `tutorial` `steps` `demonstrate`
- **所需素材**：无需素材：设置窗口内置绘制；箭头可用宿页面 template data-slot="cursor-glyph-trail-actor"（document 级）替换。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **可编辑变量**（6）：glyphs=已废弃忽略（轨迹统一画均布圆点）、density=轨迹点距、path=每步弯曲 sweep/arc/zigzag、fade=每步轨迹淡出秒数（0.3-1.5）、accent=轨迹与步骤徽标色 green/blue/violet、exit=退场 none/fade/up
- **使用方式**：挂载式：安装为 compositions/components/cursor-glyph-trail.html，宿主用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index；变量用 data-variable-values JSON 传入；自定义光标用宿页面 template data-slot。
- **注意事项**：点击位置与设置项文案写死在源码（三步教程剧本），改编需改内置界面；节拍固定（0.1/1.1/2.1 移动、0.8/1.8/2.8 点击），无 cue 变量。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-cursor-marquee-select"></a>
#### 框选光标（cursor-marquee-select）

- **类型**：组件　**来源路径**：`registry/components/cursor-marquee-select`
- **规格**：时长 3.4s
- **用途**：自带照片库网格：光标在空白处按下并拖出半透明选框，任何瓦片被选框触碰的那一帧立即选中（描环+内缩+对勾徽标弹出），药丸实时累计已选数量；松开后光标侧步、退场；选框起点终点与文案均可配。
- **适用场景**：产品介绍、教程演示、电商带货
- **不适用**：需要真实用户照片的场景（瓦片为内置占位）、非矩形多点选择的交互
- **标签**：`cursor` `select` `marquee` `grid` `product-demo`
- **所需素材**：无需素材：照片瓦片为内置占位图形；准备选框起终点坐标与计数标签文案。
- **依赖**：GSAP 3.14.2（demo 经 jsdelivr CDN 加载）
- **可编辑变量**（6）：accent=选框/描环/徽标/药丸颜色、start_x=按下点 X（看板百分比）、start_y=按下点 Y、end_x=松开点 X、end_y=松开点 Y、pill_label=计数后的单位词
- **使用方式**：挂载式：安装为 compositions/components/cursor-marquee-select.html，宿主用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index；变量用 data-variable-values JSON 传入；registry 声明 press（0.62s）/release（2.1s）sync。
- **注意事项**：照片库按 1920×1080 信箱式内嵌；被选瓦片由选框几何触碰判定，坐标需与内置网格对位。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-cursor-text-select"></a>
#### 文本选择光标（cursor-text-select）

- **类型**：组件　**来源路径**：`registry/components/cursor-text-select`
- **规格**：时长 4.2s
- **用途**：自带文档卡片：箭头滑入文档、尖端进入文本时变成 I 形光标，在目标短语前按下并逐字符拖出选区（松开时吸附到词尾），选区上方居中浮出格式工具栏，指针变回箭头点击 Bold，短语随即变粗；标题、正文与被选短语都可换。
- **适用场景**：产品介绍、教程演示、教育科普
- **不适用**：需要真实编辑器界面的场景（文档卡为内置绘制）、短语不在正文中的文案（匹配失败会退回选中间词）
- **标签**：`cursor` `text` `selection` `editor` `toolbar`
- **所需素材**：无需素材：文档为内置绘制；准备标题、段落与被选短语（须为正文子串）。
- **依赖**：GSAP 3.14.2（demo 经 jsdelivr CDN 加载）
- **可编辑变量**（4）：title=文档标题、text=段落正文、phrase=要选择的短语（须出现在正文中）、accent=选区颜色与 Bold 激活色
- **使用方式**：挂载式：安装为 compositions/components/cursor-text-select.html，宿主用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index；变量用 data-variable-values JSON 传入；registry 声明 selection-released（1.65s）/bold-click（2.7s）sync。
- **注意事项**：短语按字符拖动选择，时长固定；文档为固定单卡排版，长文需精简。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-cursor-zoom-follow"></a>
#### 缩放跟随光标（cursor-zoom-follow）

- **类型**：组件　**来源路径**：`registry/components/cursor-zoom-follow`
- **规格**：时长 5.8s
- **用途**：录屏式自动运镜：光标在屏幕上完成三次点击，镜头在每次点击前先推进预判落点、以平滑弹簧拖尾跟随光标，每次点击以按压+涟漪标记，全部完成后随光标离场缓退回全屏；光标生活在场景坐标系内（随 UI 一起被放大，像真实录屏）；可用自己的截图作画面（image 变量），缺省用内置仪表盘。
- **适用场景**：产品介绍、教程演示、发布会、电商带货
- **不适用**：需要与真实录屏逐帧同步的场景（运镜由组件编排）、点击点多于三处的流程（内置三拍）
- **标签**：`cursor` `camera` `zoom` `screen-recording` `product-demo`
- **所需素材**：需准备一张产品截图（image 变量；留空用内置仪表盘），以及三个点击点的坐标。
- **依赖**：GSAP 3.14.2（demo 经 jsdelivr CDN 加载）
- **可编辑变量**（9）：image=自己的屏幕截图（空用内置仪表盘）、zoom=跟随时镜头倍率（1.2-2.6）、click1_x=点击 1 X（画面百分比）、click1_y=点击 1 Y、click2_x=点击 2 X、click2_y=点击 2 Y、click3_x=点击 3 X、click3_y=点击 3 Y、accent=点击涟漪色
- **使用方式**：挂载式：安装为 compositions/components/cursor-zoom-follow.html，宿主用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index；变量用 data-variable-values JSON 传入；registry 声明 click-1/2/3 三个 hold 相 sync（0.95/2.55/3.65s）可对齐口播。
- **注意事项**：内置仪表盘在 1.45s 还有一次菜单行选中（仅内置画面有）；截图按 cover 铺放，重点区域需先裁好。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-device-frame-stage"></a>
#### 设备样机舞台（device-frame-stage）

- **类型**：组件　**来源路径**：`registry/components/device-frame-stage`
- **规格**：时长 5s
- **用途**：手机或平板样机作为实体道具被搬上舞台：机身从画面下方升起并轻微过冲落定（落定派发 device-settle-soft 音效事件），HOLD 期间以极小正弦幅度悬浮呼吸，最后下沉退场。屏幕是预留槽位（data-screen-slot）：内容按设备逻辑视口坐标书写（手机390x844/平板768x1024），脚本实时缩放适配，可填重建的产品UI或嵌套子合成。
- **适用场景**：产品介绍、发布会、教程演示、电商带货
- **不适用**：seek 同步的实拍素材（槽内视频不受时间线同步）、非移动形态产品的展示
- **标签**：`道具` `设备` `手机` `平板` `UI道具`
- **所需素材**：需要准备放进屏幕槽的界面内容（截图/重建UI/嵌套合成）；机身、摄像头开孔等均由内置绘制。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（3）：device=机型(phone/tablet)、cutout=摄像头开孔(none/island/notch)、body=机身材质(graphite/silver)
- **使用方式**：snippet 安装到 compositions/components/device-frame-stage.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入；屏幕内容直接改安装副本的 data-screen-slot 编辑区。
- **注意事项**：槽内坐标用逻辑屏幕像素而非画布像素；进出场固定（约1.08s/0.56s），挂载时长只伸缩悬浮段。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-multi-device-splay"></a>
#### 三设备扇形陈列（multi-device-splay）

- **类型**：组件　**来源路径**：`registry/components/multi-device-splay`
- **用途**：手机、平板、桌面三台深色金属质感产品样机从居中堆叠出发，按手机→平板→桌面顺序以 0.12s 级联展开成扇形三机陈列，每台带过冲回落；HOLD 期三机围绕各自 -12°/0°/+12° 的终角度做轻微悬浮呼吸；OUT 整组作为一体后退淡出。三块屏幕共用同一强调色的骨架布局，形态各按设备比例定制。
- **适用场景**：产品介绍、发布会、品牌宣传、卖点强调
- **不适用**：屏幕是内置骨架占位，需要展示真实产品界面截图时应在安装副本中替换屏幕内容或自建。
- **标签**：`device` `phone` `tablet` `desktop` `splay` `multi-device`
- **所需素材**：无需素材，内置三设备骨架屏占位；可选准备真实 App 截图替换屏幕内容。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖（内置 SVG/CSS）。
- **可编辑变量**（1）：accent=三块产品屏共用的强调色（green/blue/violet）
- **使用方式**：挂载式子合成：安装到 compositions/components/multi-device-splay.html，宿主用 class="clip" 的 div 挂载，data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 clip 上 data-variable-values JSON 传入（只传要改的）。
- **注意事项**：入场 1.35s、出场 0.55s 为固定段，时长不足时两段按比例压缩且 HOLD 归零，给足时长才有悬浮呼吸。
- **本机实测**：✅ 测试通过

<a id="component-native-notification-pop"></a>
#### 系统原生通知横幅（native-notification-pop）

- **类型**：组件　**来源路径**：`registry/components/native-notification-pop`
- **用途**：一条忠实还原系统样式的通知横幅从画面外落下：欠阻尼弹簧闭式采样驱动，快速到达、轻微过冲、回落停稳，中途重定向也能从当前采样位置无缝接续。os=ios 为居中宽幅大圆角横幅，os=macos 为右上紧凑横幅；横幅含应用圆点、小型大写应用名、标题与一行正文（超长省略），表面是 backdrop-filter 玻璃模糊。停稳后常驻，仅 exit 变量设为 fade/up 时才收起（up 即原生上滑dismiss）。
- **适用场景**：产品介绍、教程演示、卖点强调、社媒短视频
- **不适用**：一次只放一条通知；需要多条通知讲故事的场景用 notification-stack。
- **标签**：`notification` `overlay` `spring` `ios` `macos` `product-demo`
- **所需素材**：需要准备通知标题、正文一行、应用名文字；背景场景可用 data-slot="scene" 槽替换（默认是带骨架卡的令牌背景）。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；玻璃质感依赖 backdrop-filter（宿主合成器压平模糊时可移除，色底兜底）。无外部图片/字体。
- **可编辑变量**（7）：title=通知标题、body=通知正文（一行，超长省略）、app_label=应用名（小字大写行）、os=系统风格（ios 居中宽幅 / macos 右上紧凑）、at=落下发 Start 时刻（秒，默认 0.3）、accent=应用圆点颜色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：挂载式子合成：安装到 compositions/components/native-notification-pop.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入。替换背景：在宿主页放 <template data-slot="scene"> 内容（槽机制见 README）。
- **注意事项**：同步点 banner-land 约在 0.61s；at 会被钳制保证弹簧在出场前完成，勿把 at 设得过晚。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-notification-pileup"></a>
#### 通知瀑布堆叠（notification-pileup）

- **类型**：组件　**来源路径**：`registry/components/notification-pileup`
- **用途**：手机通知卡片以越来越密的间隔连续砸到堆顶，每张新卡把已有堆整体向下推挤，逐渐垒成一座高密度、令人焦虑但依然可辨的通知塔；HOLD 期完整堆体以正弦呼吸微微起伏，结尾整堆加速淡出。每张卡带应用图标点、标题行与未读角标（可隐藏）。
- **适用场景**：社媒短视频、口播讲解、背景垫底、产品介绍
- **不适用**：卡片文案为内置匿名内容，用于表达'被打断/过载'的意象；需要展示真实通知内容的场景应另建。
- **标签**：`notification` `mobile` `overload` `pileup` `loop` `agitate`
- **所需素材**：无需素材，纯内置通知卡占位。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（3）：count=最终通知卡数量（4-10）、speed=到达节奏倍率（0.5-2）、showBadges=是否显示未读角标（yes/no）
- **使用方式**：挂载式子合成：安装到 compositions/components/notification-pileup.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入。loop 型，可作为痛点段落的循环背景。
- **注意事项**：每张卡到达会派发 hf:sfx 事件（id=notification-soft），混音阶段可接音效；入场固定 3.3s，裁短时长会压缩到达序列。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-notification-stack"></a>
#### 通知卡片堆（cue 驱动）（notification-stack）

- **类型**：组件　**来源路径**：`registry/components/notification-stack`
- **用途**：1-5 张令牌风通知卡（图标点+标题+一行正文）按 cues 依次滑落进竖直堆栈，新卡落入顶部槽位、已有卡片各下移一格；全部落定后，expand 指定的一张微微放大提亮成为焦点，其余按堆深位置递减变暗，随后画面完全静止保持到切镜。全部补间为显式端点的 fromTo，任意 seek 顺序画面一致。
- **适用场景**：产品介绍、教程演示、卖点强调、新闻播报
- **不适用**：卡片为令牌骨架样式，真实通知/消息截图需在安装副本中替换；超过 5 张的堆叠不适用。
- **标签**：`notification` `stack` `stagger` `product-demo` `cues`
- **所需素材**：准备各卡标题与正文文字（逗号分隔列表）；无需图片素材。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（6）：titles=卡片标题列表（逗号分隔，1-5 张）、bodies=各卡正文（按序对应，空项隐藏该行）、expand=聚焦卡片序号（-1 为最新/顶部卡）、cues=各卡到达时间（秒，逗号分隔，空用默认节奏）、accent=图标点颜色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：挂载式子合成：安装到 compositions/components/notification-stack.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入；cues 可把每张卡的到达时刻对齐到口播节拍（相对挂载起点的秒数）。
- **注意事项**：同步点 stack-resolved 约 2.45s；cues 会被保持非递减并钳制在焦点落定之前。
- **本机实测**：✅ 测试通过

<a id="component-onboarding-stepper-flow"></a>
#### 引导步骤流卡片（onboarding-stepper-flow）

- **类型**：组件　**来源路径**：`registry/components/onboarding-stepper-flow`
- **用途**：引导流程 UI 组合：顶部三个圆形步骤点（已完成/当前/未达三种态）以 back.out 逐个弹出（0.28s、错峰 0.08s），随后步骤卡（Step 2 of 3、标题、说明文字、Continue 按钮）从下方 28px 上浮入场，最后当前步骤点脉冲放大一次作强调。内容为内置英文占位文案，官方时间线注释即开即用。
- **适用场景**：教程演示、产品介绍、教育科普
- **不适用**：静态组合件，文案为内置占位，需要真实步骤内容时须修改安装副本；不接受真实交互。
- **标签**：`onboarding` `stepper` `ui-flow` `steps`
- **所需素材**：无需素材（内置占位文案）；如需中文步骤文案应改安装副本内的标记。
- **依赖**：无外部依赖（内置 CSS），需宿主合成加载 GSAP 3.14 并按注释驱动；无外链字体/图片。
- **使用方式**：粘贴式片段：安装到 compositions/components/onboarding-stepper-flow.html，把 markup/CSS 并入宿主合成（官方 demo 直接内嵌）；宿主暂停 GSAP 时间线按片段底部 Timeline integration 注释依次驱动步骤点与卡片。无声明变量。
- **注意事项**：无 data-composition-variables，内容文字硬编码在标记里，本地化需直接改源。
- **本机实测**：✅ 测试通过

<a id="component-parallax-device-dive"></a>
#### 穿屏俯冲视差（parallax-device-dive）

- **类型**：组件　**来源路径**：`registry/components/parallax-device-dive`
- **用途**：一台手机从下方升起停稳后，镜头径直穿过其屏幕俯冲：应用头部、主卡与辅助卡以不同视差深度分离后退，最终整套 App UI 铺满画面成为新舞台；OUT 是从硬件中穿越而出（相机退出而非淡出）。入场 1.05s、俯冲 1.65s 为固定段，中间 HOLD 为轻微设备漂移。
- **适用场景**：产品介绍、发布会、品牌宣传、电商带货
- **不适用**：App 界面为内置 Dashboard 骨架，展示真实产品截图需修改安装副本；不适合非手机形态的产品。
- **标签**：`camera` `device` `parallax` `transition` `phone`
- **所需素材**：准备应用标题文字（app_title）；界面为内置骨架，真实截图需改源。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（2）：accent=App UI 高亮色（green/blue/violet）、app_title=应用头部标题文字
- **使用方式**：挂载式子合成：安装到 compositions/components/parallax-device-dive.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入。
- **注意事项**：时长短于 2.7s 时入场与俯冲按比例压缩且 HOLD 归零；俯冲段是相机运动，勿当普通淡出转场剪。
- **本机实测**：✅ 测试通过

<a id="component-pull-to-refresh"></a>
#### 下拉刷新手势（pull-to-refresh）

- **类型**：组件　**来源路径**：`registry/components/pull-to-refresh`
- **用途**：原生下拉刷新完整演示：移动端列表在脚本化下拉下产生非线性阻尼形变（越拉越沉），越过可见阈值后提交（impact 同步点）进入有限循环的加载态——arrow/dots/ring 三种指示器各有几何与主动作，最后指示器退场、内容精确回弹到 y=0（settle 同步点）；下拉始终比回弹更重更慢，符合橡胶带手感。
- **适用场景**：产品介绍、教程演示、社媒短视频
- **不适用**：只做下拉刷新这一手势；通用滚动、设备剪影展示不适用（源注释明确 steer）。
- **标签**：`mobile` `gesture` `refresh` `spinner` `interaction`
- **所需素材**：无需素材，内置列表骨架与刷新指示器；可选 hf:sfx 接两声提示音。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（2）：pullDistance=下拉原始距离（60-220，经非线性阻尼曲线）、spinnerStyle=刷新指示器样式（arrow/dots/ring）
- **使用方式**：挂载式子合成：安装到 compositions/components/pull-to-refresh.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入；impact（约 0.82s）与 settle（出场 0.65s）两个同步点可配音。
- **注意事项**：时长不足 2.45s 时入出场压缩且加载 HOLD 归零；提交/回弹会派发 hf:sfx 事件（refresh-commit/refresh-settle），组件本身不发声。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-settings-toggle-flow"></a>
#### 设置开关流（settings-toggle-flow）

- **类型**：组件　**来源路径**：`registry/components/settings-toggle-flow`
- **用途**：设置面板卡片组合：三行偏好项（粗体标题+灰色说明+右侧胶囊开关，默认两开一关）装在圆角白卡里；官方时间线配方为面板上浮入场（0.34s）→各设置行从左错峰滑入（0.28s、错峰 0.08s）→开启态开关以 back.out 弹性放大点亮，形成'逐项配置生效'的观感。
- **适用场景**：产品介绍、教程演示、社媒短视频
- **不适用**：开关状态是预排动画而非真实交互；文案为内置英文占位，本地化需改源。
- **标签**：`settings` `toggle` `ui-flow` `preference`
- **所需素材**：无需素材（内置三行占位文案）；中文文案需改安装副本标记。
- **依赖**：无外部依赖（内置 CSS），需宿主合成加载 GSAP 3.14 并按注释驱动；无外链字体/图片。
- **使用方式**：粘贴式片段：安装到 compositions/components/settings-toggle-flow.html，把 markup/CSS 并入宿主合成（官方 demo 直接内嵌）；宿主暂停 GSAP 时间线按片段底部 Timeline integration 注释依次驱动面板、行与开关。无声明变量。
- **注意事项**：无 data-composition-variables，行内容与开关状态硬编码在标记里；第三行默认关闭态无弹性点亮。
- **本机实测**：✅ 测试通过

<a id="component-sheet-spring-up"></a>
#### 底部面板弹簧入场（sheet-spring-up）

- **类型**：组件　**来源路径**：`registry/components/sheet-spring-up`　**作者**：Miao Yang
- **用途**：底部面板（bottom sheet）从画面下方冲上：越过停驻点约 192px 再回落停正，全程 0.72s 的弹簧轨迹逐帧采样自参考实拍而非近似缓动（完整采样表随片段提供，按比例重定时仍是弹簧手感）；面板宽度 400-900px、圆角 16-48px、浅/深两套表面可调，默认内容为 Share 示例。
- **适用场景**：产品介绍、教程演示、社媒短视频、电商带货
- **不适用**：面板内容为占位文本，真实内容需改源；只做入场编排，无下滑关闭段。
- **标签**：`sheet` `spring` `mock-ui` `overlay` `bottom-sheet`
- **所需素材**：可选准备面板内真实内容（替换 Share 占位）；无需图片素材。
- **依赖**：片段自身无 <script> 外链；需宿主合成加载 GSAP 3.14 并按注释播放采样弹簧表；无外部图片/字体。
- **可编辑变量**（3）：width=面板宽度 px（400-900，默认 668）、radius=面板圆角 px（16-48，默认 34）、tone=表面（light 近白 / dark 深色抬升面）
- **使用方式**：粘贴式片段：安装到 compositions/components/sheet-spring-up.html，把 markup/CSS/脚本并入宿主合成；宿主时间线按片段内弹簧采样表逐帧驱动面板 y；变量脚本写入宽度/圆角/色调。
- **注意事项**：弹簧表按参考测量，重定时要整体等比缩放，勿只改峰值；过冲 192px 需要上方留空间。
- **本机实测**：✅ 测试通过

<a id="component-signup-flow"></a>
#### 注册表单卡（signup-flow）

- **类型**：组件　**来源路径**：`registry/components/signup-flow`
- **用途**：注册流程 UI 组合：Create account 标题、Continue with Google 社交按钮、'or'分隔线、邮箱/密码两个输入框占位与 Start building 提交按钮装在圆角白卡里；官方时间线配方为整卡上浮入场（0.36s）→子元素自上而下错峰浮现（0.24s、错峰 0.05s）→提交按钮按压回弹一次（0.12s yoyo），呈现'完成注册'的一瞬。
- **适用场景**：产品介绍、教程演示、招聘、社媒短视频
- **不适用**：静态演示表单，不接受真实输入与校验；文案为内置英文占位，本地化需改源。
- **标签**：`signup` `form` `ui-flow` `onboarding`
- **所需素材**：无需素材（内置占位文案）；中文化需改安装副本标记。
- **依赖**：无外部依赖（内置 CSS），需宿主合成加载 GSAP 3.14 并按注释驱动；无外链字体/图片。
- **使用方式**：粘贴式片段：安装到 compositions/components/signup-flow.html，把 markup/CSS 并入宿主合成（官方 demo 直接内嵌）；宿主暂停 GSAP 时间线按片段底部 Timeline integration 注释依次驱动整卡、子元素与提交按钮。无声明变量。
- **注意事项**：无 data-composition-variables，按钮与占位文字硬编码；输入框是占位样式块而非真实 input。
- **本机实测**：✅ 测试通过

<a id="component-telemetry-hud"></a>
#### 遥测 HUD 读数框（telemetry-hud）

- **类型**：组件　**来源路径**：`registry/components/telemetry-hud`
- **用途**：mono 调试 HUD 包框展示：四角测量绘制的角括号先画出（属性驱动 dashoffset），中间是被框住的主体槽位（默认 token 骨架卡，可替换为 img/静音 video/HTML），周围 label:value 读数行依次淡入；各数值按 cue（authored rhythm 或 cues 变量）以同字符类占位滚动（数字滚数字、字母滚字母）、从左到右锁定为最终字符串，其中一条读数（emphasize 序号）用 accent 强调；主体从不移动，停留完全静止。
- **适用场景**：产品介绍、发布会、数据展示、教程演示
- **不适用**：面向非技术受众的感性画面（HUD 读数会显得嘈杂）、读数超过 8 条的仪表盘
- **标签**：`产品演示` `HUD` `遥测` `确定性`
- **所需素材**：被框主体（subject 槽位里放截图/视频/HTML）+ 最多 8 组 label:value 读数文字。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（5）：readouts=读数列表 label:value（逗号分隔，≤8 条）、emphasize=accent 强调的读数序号（-1 关闭）、cues=各读数开始滚动的时刻（秒，逗号分隔）、accent=强调读数颜色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：组件作为 snippet 安装到 compositions/components/telemetry-hud.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。data-slot="subject" 的子元素在安装副本里替换为主体内容；cues 为每条读数锁定时刻（秒，逗号分隔）。
- **注意事项**：主体槽位在安装副本内替换；readouts 第一个冒号分隔标签与值，值内后续冒号保留。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-terminal-simulator"></a>
#### 终端编辑器模拟（terminal-simulator）

- **类型**：组件　**来源路径**：`registry/components/terminal-simulator`
- **用途**：仿代码工作台的模拟界面：带红点与标题的窗口 chrome、左列三个文件名（index.html/style.css/timeline.js）、右侧五条不同宽度的代码行占位按 0.24s/行、0.08s 间隔依次淡入伸展，0.48s 后整个终端窗口从下方 16px 升起落位，底部终端行显示一条 hyperframes render 命令；内容全部为占位样式，无变量，需宿主时间线按配方驱动。
- **适用场景**：教程演示、产品介绍、教育科普
- **不适用**：需要逐字打出真实命令输出的场合（行是占位条，无文字变量）、需要浅色主题的画面（默认深色代码风格）
- **标签**：`代码动画` `终端` `编辑器` `模拟界面`
- **所需素材**：无需素材；如需真实命令/文件名要改安装副本的固定标记。
- **依赖**：片段本体不带 <script src>，需宿主合成已有 GSAP 3 时间线（demo 页经 jsdelivr CDN 加载 gsap）；无字体与图片外链
- **使用方式**：组件作为 snippet 安装到 compositions/components/terminal-simulator.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。时间线配方：.line 逐行淡入（stagger 0.08）+ 终端窗口升起（+0.48s）。
- **注意事项**：文件名、代码行宽与终端命令都是硬编码占位，无变量可改；换内容需编辑安装副本。
- **本机实测**：✅ 测试通过

<a id="component-typing-indicator"></a>
#### 正在输入气泡（typing-indicator）

- **类型**：组件　**来源路径**：`registry/components/typing-indicator`　**作者**：Miao Yang
- **用途**：聊天对方正在输入气泡：124px（80–220 可调）的 iOS 深色气泡（light 可选浅色）带两颗渐缩尾圆锚定发送侧，以实测参考的 0.10s 从 scale 0.6、透明度 0.4 弹入驻留（power2.out）；参考片段中三点静止，时间线配方提供可选的有界波浪起伏让三点呼吸（yoyo repeat，seek 安全）；消息落地时气泡退场消失。
- **适用场景**：社媒短视频、产品介绍、口播讲解、播客访谈
- **不适用**：需要消息内容气泡的场合（只有输入中状态）、Android/Material 风格聊天的场合（参照 iOS 气泡）
- **标签**：`聊天` `模拟 UI` `状态指示` `气泡`
- **所需素材**：无需素材；气泡尺寸与配色走变量。
- **依赖**：片段本体不带 <script src>，需宿主合成已有 GSAP 3 时间线（demo 页经 jsdelivr CDN 加载 gsap）；无字体与图片外链
- **可编辑变量**（3）：size=气泡宽度（80–220px）、tone=气泡配色（dark/light）、tail=尾部圆开关（on/off）
- **使用方式**：组件作为 snippet 安装到 compositions/components/typing-indicator.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。时间线配方：弹入（0.10s）+ 可选三点波浪 + dismiss；tail=off 去掉尾部圆。
- **注意事项**：片段无自建时间线需宿主驱动；三点波浪是可选附加，参考行为为静止。
- **本机实测**：✅ 测试通过

<a id="component-vector-editor-rig"></a>
#### 矢量编辑器装置（vector-editor-rig）

- **类型**：组件　**来源路径**：`registry/components/vector-editor-rig`
- **用途**：深色设计工具界面装置：左侧工具栏、中央画布、右侧图层面板与属性检查器构成可读的应用 chrome，一条蓝色贝塞尔路径实时绘制（1.05s 收笔，PATH_FINISH_AT 同步点），锚点圆点、菱形控制手柄、连接臂与选区框依次登场，读作正在进行的矢量设计而非静态图；tool 变量决定工具栏高亮项，pathLabel 命名文档与图层；停留期选中态圆点有限正弦呼吸，收尾 0.5s 上移淡出；收笔时派发 vector-close 音效事件（组件不发声）。
- **适用场景**：产品介绍、教程演示、品牌宣传、发布会
- **不适用**：需要展示真实设计软件界面截图的场合（这是风格化模拟 chrome）、需要浅色主题的画面（深色蓝 accent 为设计基调）
- **标签**：`设计工具` `UI` `贝塞尔` `演示`
- **所需素材**：无需素材；路径与工具图标为内置绘制，pathLabel 文字可改。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（2）：tool=工具栏高亮工具（pen/shape/type）、pathLabel=路径/图层名称（默认 Logo）
- **使用方式**：组件作为 snippet 安装到 compositions/components/vector-editor-rig.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。accent 无变量：路径/高亮工具/手柄/选区框统一走主题 --brand（回退 #0d99ff）；hf:sfx CustomEvent（{id:"vector-close"}）由混音层路由。
- **注意事项**：绘制的贝塞尔路径形状固定，不能换成自定 logo 路径；颜色跟随主题 token 而非变量。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

## 产品展示（43）

### 场景块（27）

<a id="block-app-showcase"></a>
#### 健身应用三屏展示（App Showcase）（app-showcase）

- **类型**：场景块　**来源路径**：`registry/blocks/app-showcase`
- **规格**：时长 5.5s　画布 1920x1080
- **用途**：深色背景与光晕淡入后，中央手机以back.out弹出，左右两台手机随后向两侧各340px展开并旋转±12°（expo.out）；屏内UI依次动效：进度环描边画到2/3、三条活动柱按宽度生长、SVG折线图描线+面积渐显+数据点逐个弹入，左屏标语与CTA上浮；整台舞台缓慢1.02倍推近，结尾青柠色强调元素做呼吸式透明度脉冲。
- **适用场景**：产品介绍、发布会、品牌宣传、电商带货
- **不适用**：无变量、文案与图形全部内置（健身/运动主题占位UI），要换成自己App真实截图或改文案需直接编辑源码。
- **标签**：`应用展示` `手机样机` `3D` `健身`
- **所需素材**：无需素材，纯内置占位图形（SVG/CSS绘制）；无变量，替换截图或文案需改HTML。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；Google Fonts 的 DM Sans 字体；无图片依赖。
- **使用方式**：整个HTML合成文件（compositions/app-showcase.html）；无声明变量，改文案/颜色需编辑源码元素与时间线；5.5秒三段结构（构建-呼吸-收束）固定。
- **本机实测**：✅ 测试通过

<a id="block-carousel-circle-1"></a>
#### 圆环图片轮播 1（Circle Carousel 1）（carousel-circle-1）

- **类型**：场景块　**来源路径**：`registry/blocks/carousel-circle-1`　**作者**：Jake Moran
- **规格**：时长 6s　画布 1920x1080
- **用途**：12张图片卡片沿一条封闭圆形贝塞尔路径巡游（After Effects式rig转译为HTML驱动）：卡片按深度角做近大远小缩放，轮播以快-慢-快的AE关键帧节奏推进（Move Carousel关键帧），卡片错峰涌现入场、离场按各自时长淡出，整环带持续自转分量。编号1-5是同族不同参数预设（速度/间距/整体缩放/深度角/椭圆捏度等），运动语法一致。
- **适用场景**：产品介绍、品牌宣传、社媒短视频、电商带货
- **不适用**：需准备12张图片；无文字标题层，不适合以文案为主的叙事。
- **标签**：`轮播` `画廊` `图片` `展示` `圆环`
- **所需素材**：12张图片（image1-12变量，任意比例自动适配卡片框），另可调运动速度倍率与背景色；不填则回退到内置示例图。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体；示例图为本地 assets/carousel-images/。
- **可编辑变量**（14）：image1=第1张卡片图片（共12槽）、image2=第2张卡片图片（共12槽）、image3=第3张卡片图片（共12槽）、image4=第4张卡片图片（共12槽）、image5=第5张卡片图片（共12槽）、image6=第6张卡片图片（共12槽）、image7=第7张卡片图片（共12槽）、image8=第8张卡片图片（共12槽）、image9=第9张卡片图片（共12槽）、image10=第10张卡片图片（共12槽）、image11=第11张卡片图片（共12槽）、image12=第12张卡片图片（共12槽） …
- **使用方式**：整个HTML合成文件（compositions/carousel-circle-1.html）；变量：image1-12、speed（0.25-3运动时间倍率）、background（底色）；六个编号同族仅参数预设不同，6秒循环节奏固定。
- **本机实测**：✅ 测试通过

<a id="block-carousel-circle-2"></a>
#### 圆环图片轮播 2（Circle Carousel 2）（carousel-circle-2）

- **类型**：场景块　**来源路径**：`registry/blocks/carousel-circle-2`　**作者**：Jake Moran
- **规格**：时长 6s　画布 1920x1080
- **用途**：12张图片卡片沿一条封闭圆形贝塞尔路径巡游（After Effects式rig转译为HTML驱动）：卡片按深度角做近大远小缩放，轮播以快-慢-快的AE关键帧节奏推进（Move Carousel关键帧），卡片错峰涌现入场、离场按各自时长淡出，整环带持续自转分量。编号1-5是同族不同参数预设（速度/间距/整体缩放/深度角/椭圆捏度等），运动语法一致。
- **适用场景**：产品介绍、品牌宣传、社媒短视频、电商带货
- **不适用**：需准备12张图片；无文字标题层，不适合以文案为主的叙事。
- **标签**：`轮播` `画廊` `图片` `展示` `圆环`
- **所需素材**：12张图片（image1-12变量，任意比例自动适配卡片框），另可调运动速度倍率与背景色；不填则回退到内置示例图。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体；示例图为本地 assets/carousel-images/。
- **可编辑变量**（14）：image1=第1张卡片图片（共12槽）、image2=第2张卡片图片（共12槽）、image3=第3张卡片图片（共12槽）、image4=第4张卡片图片（共12槽）、image5=第5张卡片图片（共12槽）、image6=第6张卡片图片（共12槽）、image7=第7张卡片图片（共12槽）、image8=第8张卡片图片（共12槽）、image9=第9张卡片图片（共12槽）、image10=第10张卡片图片（共12槽）、image11=第11张卡片图片（共12槽）、image12=第12张卡片图片（共12槽） …
- **使用方式**：整个HTML合成文件（compositions/carousel-circle-2.html）；变量：image1-12、speed（0.25-3运动时间倍率）、background（底色）；六个编号同族仅参数预设不同，6秒循环节奏固定。
- **本机实测**：✅ 测试通过

<a id="block-carousel-circle-3"></a>
#### 圆环图片轮播 3（Circle Carousel 3）（carousel-circle-3）

- **类型**：场景块　**来源路径**：`registry/blocks/carousel-circle-3`　**作者**：Jake Moran
- **规格**：时长 6s　画布 1920x1080
- **用途**：12张图片卡片沿一条封闭圆形贝塞尔路径巡游（After Effects式rig转译为HTML驱动）：卡片按深度角做近大远小缩放，轮播以快-慢-快的AE关键帧节奏推进（Move Carousel关键帧），卡片错峰涌现入场、离场按各自时长淡出，整环带持续自转分量。编号1-5是同族不同参数预设（速度/间距/整体缩放/深度角/椭圆捏度等），运动语法一致。
- **适用场景**：产品介绍、品牌宣传、社媒短视频、电商带货
- **不适用**：需准备12张图片；无文字标题层，不适合以文案为主的叙事。
- **标签**：`轮播` `画廊` `图片` `展示` `圆环`
- **所需素材**：12张图片（image1-12变量，任意比例自动适配卡片框），另可调运动速度倍率与背景色；不填则回退到内置示例图。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体；示例图为本地 assets/carousel-images/。
- **可编辑变量**（14）：image1=第1张卡片图片（共12槽）、image2=第2张卡片图片（共12槽）、image3=第3张卡片图片（共12槽）、image4=第4张卡片图片（共12槽）、image5=第5张卡片图片（共12槽）、image6=第6张卡片图片（共12槽）、image7=第7张卡片图片（共12槽）、image8=第8张卡片图片（共12槽）、image9=第9张卡片图片（共12槽）、image10=第10张卡片图片（共12槽）、image11=第11张卡片图片（共12槽）、image12=第12张卡片图片（共12槽） …
- **使用方式**：整个HTML合成文件（compositions/carousel-circle-3.html）；变量：image1-12、speed（0.25-3运动时间倍率）、background（底色）；六个编号同族仅参数预设不同，6秒循环节奏固定。
- **本机实测**：✅ 测试通过

<a id="block-carousel-circle-4"></a>
#### 圆环图片轮播 4（Circle Carousel 4）（carousel-circle-4）

- **类型**：场景块　**来源路径**：`registry/blocks/carousel-circle-4`　**作者**：Jake Moran
- **规格**：时长 6s　画布 1920x1080
- **用途**：12张图片卡片沿一条封闭圆形贝塞尔路径巡游（After Effects式rig转译为HTML驱动）：卡片按深度角做近大远小缩放，轮播以快-慢-快的AE关键帧节奏推进（Move Carousel关键帧），卡片错峰涌现入场、离场按各自时长淡出，整环带持续自转分量。编号1-5是同族不同参数预设（速度/间距/整体缩放/深度角/椭圆捏度等），运动语法一致。
- **适用场景**：产品介绍、品牌宣传、社媒短视频、电商带货
- **不适用**：需准备12张图片；无文字标题层，不适合以文案为主的叙事。
- **标签**：`轮播` `画廊` `图片` `展示` `圆环`
- **所需素材**：12张图片（image1-12变量，任意比例自动适配卡片框），另可调运动速度倍率与背景色；不填则回退到内置示例图。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体；示例图为本地 assets/carousel-images/。
- **可编辑变量**（14）：image1=第1张卡片图片（共12槽）、image2=第2张卡片图片（共12槽）、image3=第3张卡片图片（共12槽）、image4=第4张卡片图片（共12槽）、image5=第5张卡片图片（共12槽）、image6=第6张卡片图片（共12槽）、image7=第7张卡片图片（共12槽）、image8=第8张卡片图片（共12槽）、image9=第9张卡片图片（共12槽）、image10=第10张卡片图片（共12槽）、image11=第11张卡片图片（共12槽）、image12=第12张卡片图片（共12槽） …
- **使用方式**：整个HTML合成文件（compositions/carousel-circle-4.html）；变量：image1-12、speed（0.25-3运动时间倍率）、background（底色）；六个编号同族仅参数预设不同，6秒循环节奏固定。
- **本机实测**：✅ 测试通过

<a id="block-carousel-circle-5"></a>
#### 圆环图片轮播 5（Circle Carousel 5）（carousel-circle-5）

- **类型**：场景块　**来源路径**：`registry/blocks/carousel-circle-5`　**作者**：Jake Moran
- **规格**：时长 6s　画布 1920x1080
- **用途**：12张图片卡片沿一条封闭圆形贝塞尔路径巡游（After Effects式rig转译为HTML驱动）：卡片按深度角做近大远小缩放，轮播以快-慢-快的AE关键帧节奏推进（Move Carousel关键帧），卡片错峰涌现入场、离场按各自时长淡出，整环带持续自转分量。编号1-5是同族不同参数预设（速度/间距/整体缩放/深度角/椭圆捏度等），运动语法一致。
- **适用场景**：产品介绍、品牌宣传、社媒短视频、电商带货
- **不适用**：需准备12张图片；无文字标题层，不适合以文案为主的叙事。
- **标签**：`轮播` `画廊` `图片` `展示` `圆环`
- **所需素材**：12张图片（image1-12变量，任意比例自动适配卡片框），另可调运动速度倍率与背景色；不填则回退到内置示例图。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体；示例图为本地 assets/carousel-images/。
- **可编辑变量**（14）：image1=第1张卡片图片（共12槽）、image2=第2张卡片图片（共12槽）、image3=第3张卡片图片（共12槽）、image4=第4张卡片图片（共12槽）、image5=第5张卡片图片（共12槽）、image6=第6张卡片图片（共12槽）、image7=第7张卡片图片（共12槽）、image8=第8张卡片图片（共12槽）、image9=第9张卡片图片（共12槽）、image10=第10张卡片图片（共12槽）、image11=第11张卡片图片（共12槽）、image12=第12张卡片图片（共12槽） …
- **使用方式**：整个HTML合成文件（compositions/carousel-circle-5.html）；变量：image1-12、speed（0.25-3运动时间倍率）、background（底色）；六个编号同族仅参数预设不同，6秒循环节奏固定。
- **本机实测**：✅ 测试通过

<a id="block-carousel-orbit-1"></a>
#### 星轨3D图片轮播 1（Orbit Carousel 1）（carousel-orbit-1）

- **类型**：场景块　**来源路径**：`registry/blocks/carousel-orbit-1`　**作者**：Jake Moran
- **规格**：时长 6s　画布 1920x1080
- **用途**：24张图片卡片分布在旋转的3D斐波那契球面上：卡片始终面向相机（billboard），按相机距离做近大远小缩放；球体Y轴以快-慢-快关键帧扫过一个回合并叠加持续自转（每秒约175°量级，按预设不同），透视增强与缩放区间营造纵深感；卡片错峰入场离场。编号1-5是半径/元素数/旋转轴/自转速度/透视等不同参数预设。
- **适用场景**：产品介绍、品牌宣传、社媒短视频、发布会
- **不适用**：需准备24张图片；卡片面向相机不产生侧视透视变形，不适合需要显著侧脸角度的展示。
- **标签**：`轮播` `画廊` `图片` `3D` `星轨`
- **所需素材**：24张图片（image1-24变量，任意比例自动适配），另可调运动速度倍率与背景色；不填则回退内置示例图。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体；示例图为本地 assets/carousel-images/。
- **可编辑变量**（26）：image1=第1张卡片图片（共24槽）、image2=第2张卡片图片（共24槽）、image3=第3张卡片图片（共24槽）、image4=第4张卡片图片（共24槽）、image5=第5张卡片图片（共24槽）、image6=第6张卡片图片（共24槽）、image7=第7张卡片图片（共24槽）、image8=第8张卡片图片（共24槽）、image9=第9张卡片图片（共24槽）、image10=第10张卡片图片（共24槽）、image11=第11张卡片图片（共24槽）、image12=第12张卡片图片（共24槽） …
- **使用方式**：整个HTML合成文件（compositions/carousel-orbit-1.html）；变量：image1-24、speed、background；编号1-5仅参数预设不同（如4号半径更小/元素更多/三轴带旋转），6秒节奏固定。
- **本机实测**：✅ 测试通过

<a id="block-carousel-orbit-2"></a>
#### 星轨3D图片轮播 2（Orbit Carousel 2）（carousel-orbit-2）

- **类型**：场景块　**来源路径**：`registry/blocks/carousel-orbit-2`　**作者**：Jake Moran
- **规格**：时长 6s　画布 1920x1080
- **用途**：24张图片卡片分布在旋转的3D斐波那契球面上：卡片始终面向相机（billboard），按相机距离做近大远小缩放；球体Y轴以快-慢-快关键帧扫过一个回合并叠加持续自转（每秒约175°量级，按预设不同），透视增强与缩放区间营造纵深感；卡片错峰入场离场。编号1-5是半径/元素数/旋转轴/自转速度/透视等不同参数预设。
- **适用场景**：产品介绍、品牌宣传、社媒短视频、发布会
- **不适用**：需准备24张图片；卡片面向相机不产生侧视透视变形，不适合需要显著侧脸角度的展示。
- **标签**：`轮播` `画廊` `图片` `3D` `星轨`
- **所需素材**：24张图片（image1-24变量，任意比例自动适配），另可调运动速度倍率与背景色；不填则回退内置示例图。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体；示例图为本地 assets/carousel-images/。
- **可编辑变量**（26）：image1=第1张卡片图片（共24槽）、image2=第2张卡片图片（共24槽）、image3=第3张卡片图片（共24槽）、image4=第4张卡片图片（共24槽）、image5=第5张卡片图片（共24槽）、image6=第6张卡片图片（共24槽）、image7=第7张卡片图片（共24槽）、image8=第8张卡片图片（共24槽）、image9=第9张卡片图片（共24槽）、image10=第10张卡片图片（共24槽）、image11=第11张卡片图片（共24槽）、image12=第12张卡片图片（共24槽） …
- **使用方式**：整个HTML合成文件（compositions/carousel-orbit-2.html）；变量：image1-24、speed、background；编号1-5仅参数预设不同（如4号半径更小/元素更多/三轴带旋转），6秒节奏固定。
- **本机实测**：✅ 测试通过

<a id="block-carousel-orbit-3"></a>
#### 星轨3D图片轮播 3（Orbit Carousel 3）（carousel-orbit-3）

- **类型**：场景块　**来源路径**：`registry/blocks/carousel-orbit-3`　**作者**：Jake Moran
- **规格**：时长 6s　画布 1920x1080
- **用途**：24张图片卡片分布在旋转的3D斐波那契球面上：卡片始终面向相机（billboard），按相机距离做近大远小缩放；球体Y轴以快-慢-快关键帧扫过一个回合并叠加持续自转（每秒约175°量级，按预设不同），透视增强与缩放区间营造纵深感；卡片错峰入场离场。编号1-5是半径/元素数/旋转轴/自转速度/透视等不同参数预设。
- **适用场景**：产品介绍、品牌宣传、社媒短视频、发布会
- **不适用**：需准备24张图片；卡片面向相机不产生侧视透视变形，不适合需要显著侧脸角度的展示。
- **标签**：`轮播` `画廊` `图片` `3D` `星轨`
- **所需素材**：24张图片（image1-24变量，任意比例自动适配），另可调运动速度倍率与背景色；不填则回退内置示例图。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体；示例图为本地 assets/carousel-images/。
- **可编辑变量**（26）：image1=第1张卡片图片（共24槽）、image2=第2张卡片图片（共24槽）、image3=第3张卡片图片（共24槽）、image4=第4张卡片图片（共24槽）、image5=第5张卡片图片（共24槽）、image6=第6张卡片图片（共24槽）、image7=第7张卡片图片（共24槽）、image8=第8张卡片图片（共24槽）、image9=第9张卡片图片（共24槽）、image10=第10张卡片图片（共24槽）、image11=第11张卡片图片（共24槽）、image12=第12张卡片图片（共24槽） …
- **使用方式**：整个HTML合成文件（compositions/carousel-orbit-3.html）；变量：image1-24、speed、background；编号1-5仅参数预设不同（如4号半径更小/元素更多/三轴带旋转），6秒节奏固定。
- **本机实测**：✅ 测试通过

<a id="block-carousel-orbit-4"></a>
#### 星轨3D图片轮播 4（Orbit Carousel 4）（carousel-orbit-4）

- **类型**：场景块　**来源路径**：`registry/blocks/carousel-orbit-4`　**作者**：Jake Moran
- **规格**：时长 6s　画布 1920x1080
- **用途**：24张图片卡片分布在旋转的3D斐波那契球面上：卡片始终面向相机（billboard），按相机距离做近大远小缩放；球体Y轴以快-慢-快关键帧扫过一个回合并叠加持续自转（每秒约175°量级，按预设不同），透视增强与缩放区间营造纵深感；卡片错峰入场离场。编号1-5是半径/元素数/旋转轴/自转速度/透视等不同参数预设。
- **适用场景**：产品介绍、品牌宣传、社媒短视频、发布会
- **不适用**：需准备24张图片；卡片面向相机不产生侧视透视变形，不适合需要显著侧脸角度的展示。
- **标签**：`轮播` `画廊` `图片` `3D` `星轨`
- **所需素材**：24张图片（image1-24变量，任意比例自动适配），另可调运动速度倍率与背景色；不填则回退内置示例图。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体；示例图为本地 assets/carousel-images/。
- **可编辑变量**（26）：image1=第1张卡片图片（共24槽）、image2=第2张卡片图片（共24槽）、image3=第3张卡片图片（共24槽）、image4=第4张卡片图片（共24槽）、image5=第5张卡片图片（共24槽）、image6=第6张卡片图片（共24槽）、image7=第7张卡片图片（共24槽）、image8=第8张卡片图片（共24槽）、image9=第9张卡片图片（共24槽）、image10=第10张卡片图片（共24槽）、image11=第11张卡片图片（共24槽）、image12=第12张卡片图片（共24槽） …
- **使用方式**：整个HTML合成文件（compositions/carousel-orbit-4.html）；变量：image1-24、speed、background；编号1-5仅参数预设不同（如4号半径更小/元素更多/三轴带旋转），6秒节奏固定。
- **本机实测**：✅ 测试通过

<a id="block-carousel-orbit-5"></a>
#### 星轨3D图片轮播 5（Orbit Carousel 5）（carousel-orbit-5）

- **类型**：场景块　**来源路径**：`registry/blocks/carousel-orbit-5`　**作者**：Jake Moran
- **规格**：时长 6s　画布 1920x1080
- **用途**：24张图片卡片分布在旋转的3D斐波那契球面上：卡片始终面向相机（billboard），按相机距离做近大远小缩放；球体Y轴以快-慢-快关键帧扫过一个回合并叠加持续自转（每秒约175°量级，按预设不同），透视增强与缩放区间营造纵深感；卡片错峰入场离场。编号1-5是半径/元素数/旋转轴/自转速度/透视等不同参数预设。
- **适用场景**：产品介绍、品牌宣传、社媒短视频、发布会
- **不适用**：需准备24张图片；卡片面向相机不产生侧视透视变形，不适合需要显著侧脸角度的展示。
- **标签**：`轮播` `画廊` `图片` `3D` `星轨`
- **所需素材**：24张图片（image1-24变量，任意比例自动适配），另可调运动速度倍率与背景色；不填则回退内置示例图。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体；示例图为本地 assets/carousel-images/。
- **可编辑变量**（26）：image1=第1张卡片图片（共24槽）、image2=第2张卡片图片（共24槽）、image3=第3张卡片图片（共24槽）、image4=第4张卡片图片（共24槽）、image5=第5张卡片图片（共24槽）、image6=第6张卡片图片（共24槽）、image7=第7张卡片图片（共24槽）、image8=第8张卡片图片（共24槽）、image9=第9张卡片图片（共24槽）、image10=第10张卡片图片（共24槽）、image11=第11张卡片图片（共24槽）、image12=第12张卡片图片（共24槽） …
- **使用方式**：整个HTML合成文件（compositions/carousel-orbit-5.html）；变量：image1-24、speed、background；编号1-5仅参数预设不同（如4号半径更小/元素更多/三轴带旋转），6秒节奏固定。
- **本机实测**：✅ 测试通过

<a id="block-carousel-path-1"></a>
#### 路径图片轮播 1（Path Carousel 1）（carousel-path-1）

- **类型**：场景块　**来源路径**：`registry/blocks/carousel-path-1`　**作者**：Jake Moran
- **规格**：时长 6s　画布 1920x1080
- **用途**：24张图片卡片沿一条开放贝塞尔路径巡游（族内五种线形：弧线/V形/对角线/波浪/S曲线，本编号主参数对应弧线线形）：卡片按深度角近大远小缩放并沿路径切线方向旋转，以快-慢-快的AE关键帧节奏推进、错峰入场离场。编号1-5为不同路径形状与运动参数预设。
- **适用场景**：产品介绍、品牌宣传、社媒短视频、电商带货
- **不适用**：需准备24张图片；路径线形固定为预设形状，要自定义路径需改源码顶点。
- **标签**：`轮播` `画廊` `图片` `路径`
- **所需素材**：24张图片（image1-24变量，任意比例自动适配），另可调运动速度倍率与背景色；不填则回退内置示例图。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体；示例图为本地 assets/carousel-images/。
- **可编辑变量**（26）：image1=第1张卡片图片（共24槽）、image2=第2张卡片图片（共24槽）、image3=第3张卡片图片（共24槽）、image4=第4张卡片图片（共24槽）、image5=第5张卡片图片（共24槽）、image6=第6张卡片图片（共24槽）、image7=第7张卡片图片（共24槽）、image8=第8张卡片图片（共24槽）、image9=第9张卡片图片（共24槽）、image10=第10张卡片图片（共24槽）、image11=第11张卡片图片（共24槽）、image12=第12张卡片图片（共24槽） …
- **使用方式**：整个HTML合成文件（compositions/carousel-path-1.html）；变量：image1-24、speed、background；编号1-5仅路径形状与参数预设不同，6秒节奏固定。
- **本机实测**：✅ 测试通过

<a id="block-carousel-path-2"></a>
#### 路径图片轮播 2（Path Carousel 2）（carousel-path-2）

- **类型**：场景块　**来源路径**：`registry/blocks/carousel-path-2`　**作者**：Jake Moran
- **规格**：时长 6s　画布 1920x1080
- **用途**：12张图片卡片沿一条开放贝塞尔路径巡游（族内五种线形：弧线/V形/对角线/波浪/S曲线，本编号主参数对应V形线形）：卡片按深度角近大远小缩放并沿路径切线方向旋转，以快-慢-快的AE关键帧节奏推进、错峰入场离场。编号1-5为不同路径形状与运动参数预设。
- **适用场景**：产品介绍、品牌宣传、社媒短视频、电商带货
- **不适用**：需准备12张图片；路径线形固定为预设形状，要自定义路径需改源码顶点。
- **标签**：`轮播` `画廊` `图片` `路径`
- **所需素材**：12张图片（image1-12变量，任意比例自动适配），另可调运动速度倍率与背景色；不填则回退内置示例图。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体；示例图为本地 assets/carousel-images/。
- **可编辑变量**（14）：image1=第1张卡片图片（共12槽）、image2=第2张卡片图片（共12槽）、image3=第3张卡片图片（共12槽）、image4=第4张卡片图片（共12槽）、image5=第5张卡片图片（共12槽）、image6=第6张卡片图片（共12槽）、image7=第7张卡片图片（共12槽）、image8=第8张卡片图片（共12槽）、image9=第9张卡片图片（共12槽）、image10=第10张卡片图片（共12槽）、image11=第11张卡片图片（共12槽）、image12=第12张卡片图片（共12槽） …
- **使用方式**：整个HTML合成文件（compositions/carousel-path-2.html）；变量：image1-12、speed、background；编号1-5仅路径形状与参数预设不同，6秒节奏固定。
- **本机实测**：✅ 测试通过

<a id="block-carousel-path-3"></a>
#### 路径图片轮播 3（Path Carousel 3）（carousel-path-3）

- **类型**：场景块　**来源路径**：`registry/blocks/carousel-path-3`　**作者**：Jake Moran
- **规格**：时长 6s　画布 1920x1080
- **用途**：12张图片卡片沿一条开放贝塞尔路径巡游（族内五种线形：弧线/V形/对角线/波浪/S曲线，本编号主参数对应对角线线形）：卡片按深度角近大远小缩放并沿路径切线方向旋转，以快-慢-快的AE关键帧节奏推进、错峰入场离场。编号1-5为不同路径形状与运动参数预设。
- **适用场景**：产品介绍、品牌宣传、社媒短视频、电商带货
- **不适用**：需准备12张图片；路径线形固定为预设形状，要自定义路径需改源码顶点。
- **标签**：`轮播` `画廊` `图片` `路径`
- **所需素材**：12张图片（image1-12变量，任意比例自动适配），另可调运动速度倍率与背景色；不填则回退内置示例图。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体；示例图为本地 assets/carousel-images/。
- **可编辑变量**（14）：image1=第1张卡片图片（共12槽）、image2=第2张卡片图片（共12槽）、image3=第3张卡片图片（共12槽）、image4=第4张卡片图片（共12槽）、image5=第5张卡片图片（共12槽）、image6=第6张卡片图片（共12槽）、image7=第7张卡片图片（共12槽）、image8=第8张卡片图片（共12槽）、image9=第9张卡片图片（共12槽）、image10=第10张卡片图片（共12槽）、image11=第11张卡片图片（共12槽）、image12=第12张卡片图片（共12槽） …
- **使用方式**：整个HTML合成文件（compositions/carousel-path-3.html）；变量：image1-12、speed、background；编号1-5仅路径形状与参数预设不同，6秒节奏固定。
- **本机实测**：✅ 测试通过

<a id="block-carousel-path-4"></a>
#### 路径图片轮播 4（Path Carousel 4）（carousel-path-4）

- **类型**：场景块　**来源路径**：`registry/blocks/carousel-path-4`　**作者**：Jake Moran
- **规格**：时长 6s　画布 1920x1080
- **用途**：24张图片卡片沿一条开放贝塞尔路径巡游（族内五种线形：弧线/V形/对角线/波浪/S曲线，本编号主参数对应波浪线形）：卡片按深度角近大远小缩放并沿路径切线方向旋转，以快-慢-快的AE关键帧节奏推进、错峰入场离场。编号1-5为不同路径形状与运动参数预设。
- **适用场景**：产品介绍、品牌宣传、社媒短视频、电商带货
- **不适用**：需准备24张图片；路径线形固定为预设形状，要自定义路径需改源码顶点。
- **标签**：`轮播` `画廊` `图片` `路径`
- **所需素材**：24张图片（image1-24变量，任意比例自动适配），另可调运动速度倍率与背景色；不填则回退内置示例图。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体；示例图为本地 assets/carousel-images/。
- **可编辑变量**（26）：image1=第1张卡片图片（共24槽）、image2=第2张卡片图片（共24槽）、image3=第3张卡片图片（共24槽）、image4=第4张卡片图片（共24槽）、image5=第5张卡片图片（共24槽）、image6=第6张卡片图片（共24槽）、image7=第7张卡片图片（共24槽）、image8=第8张卡片图片（共24槽）、image9=第9张卡片图片（共24槽）、image10=第10张卡片图片（共24槽）、image11=第11张卡片图片（共24槽）、image12=第12张卡片图片（共24槽） …
- **使用方式**：整个HTML合成文件（compositions/carousel-path-4.html）；变量：image1-24、speed、background；编号1-5仅路径形状与参数预设不同，6秒节奏固定。
- **本机实测**：✅ 测试通过

<a id="block-carousel-path-5"></a>
#### 路径图片轮播 5（Path Carousel 5）（carousel-path-5）

- **类型**：场景块　**来源路径**：`registry/blocks/carousel-path-5`　**作者**：Jake Moran
- **规格**：时长 6s　画布 1920x1080
- **用途**：24张图片卡片沿一条开放贝塞尔路径巡游（族内五种线形：弧线/V形/对角线/波浪/S曲线，本编号主参数对应S曲线线形）：卡片按深度角近大远小缩放并沿路径切线方向旋转，以快-慢-快的AE关键帧节奏推进、错峰入场离场。编号1-5为不同路径形状与运动参数预设。
- **适用场景**：产品介绍、品牌宣传、社媒短视频、电商带货
- **不适用**：需准备24张图片；路径线形固定为预设形状，要自定义路径需改源码顶点。
- **标签**：`轮播` `画廊` `图片` `路径`
- **所需素材**：24张图片（image1-24变量，任意比例自动适配），另可调运动速度倍率与背景色；不填则回退内置示例图。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体；示例图为本地 assets/carousel-images/。
- **可编辑变量**（26）：image1=第1张卡片图片（共24槽）、image2=第2张卡片图片（共24槽）、image3=第3张卡片图片（共24槽）、image4=第4张卡片图片（共24槽）、image5=第5张卡片图片（共24槽）、image6=第6张卡片图片（共24槽）、image7=第7张卡片图片（共24槽）、image8=第8张卡片图片（共24槽）、image9=第9张卡片图片（共24槽）、image10=第10张卡片图片（共24槽）、image11=第11张卡片图片（共24槽）、image12=第12张卡片图片（共24槽） …
- **使用方式**：整个HTML合成文件（compositions/carousel-path-5.html）；变量：image1-24、speed、background；编号1-5仅路径形状与参数预设不同，6秒节奏固定。
- **本机实测**：✅ 测试通过

<a id="block-carousel-vision-1"></a>
#### 3D环幕图片墙 1（Vision Carousel 1）（carousel-vision-1）

- **类型**：场景块　**来源路径**：`registry/blocks/carousel-vision-1`　**作者**：Jake Moran
- **规格**：时长 6s　画布 1920x1080
- **用途**：大尺寸图片卡组成的环在3D相机下倾斜排成一列（透视近大远小）：整列随轮播推进横移巡游，每张卡在经过中心时朝向中心转动（yAngle3d倾角按预设不同）；卡片错峰入场离场，运动为快-慢-快AE关键帧节奏。编号1-5是倾角/整体缩放/位移/深度角等不同参数预设。
- **适用场景**：产品介绍、品牌宣传、社媒短视频、电商带货
- **不适用**：需准备12张图片；无文字层，不适合以文案为主的叙事。
- **标签**：`轮播` `画廊` `图片` `3D` `环幕`
- **所需素材**：12张图片（image1-12变量，任意比例自动适配），另可调运动速度倍率与背景色；不填则回退内置示例图。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体；示例图为本地 assets/carousel-images/。
- **可编辑变量**（14）：image1=第1张卡片图片（共12槽）、image2=第2张卡片图片（共12槽）、image3=第3张卡片图片（共12槽）、image4=第4张卡片图片（共12槽）、image5=第5张卡片图片（共12槽）、image6=第6张卡片图片（共12槽）、image7=第7张卡片图片（共12槽）、image8=第8张卡片图片（共12槽）、image9=第9张卡片图片（共12槽）、image10=第10张卡片图片（共12槽）、image11=第11张卡片图片（共12槽）、image12=第12张卡片图片（共12槽） …
- **使用方式**：整个HTML合成文件（compositions/carousel-vision-1.html）；变量：image1-12、speed、background；编号1-5仅参数预设不同，6秒节奏固定。
- **本机实测**：✅ 测试通过

<a id="block-carousel-vision-2"></a>
#### 3D环幕图片墙 2（Vision Carousel 2）（carousel-vision-2）

- **类型**：场景块　**来源路径**：`registry/blocks/carousel-vision-2`　**作者**：Jake Moran
- **规格**：时长 6s　画布 1920x1080
- **用途**：大尺寸图片卡组成的环在3D相机下倾斜排成一列（透视近大远小）：整列随轮播推进横移巡游，每张卡在经过中心时朝向中心转动（yAngle3d倾角按预设不同）；卡片错峰入场离场，运动为快-慢-快AE关键帧节奏。编号1-5是倾角/整体缩放/位移/深度角等不同参数预设。
- **适用场景**：产品介绍、品牌宣传、社媒短视频、电商带货
- **不适用**：需准备12张图片；无文字层，不适合以文案为主的叙事。
- **标签**：`轮播` `画廊` `图片` `3D` `环幕`
- **所需素材**：12张图片（image1-12变量，任意比例自动适配），另可调运动速度倍率与背景色；不填则回退内置示例图。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体；示例图为本地 assets/carousel-images/。
- **可编辑变量**（14）：image1=第1张卡片图片（共12槽）、image2=第2张卡片图片（共12槽）、image3=第3张卡片图片（共12槽）、image4=第4张卡片图片（共12槽）、image5=第5张卡片图片（共12槽）、image6=第6张卡片图片（共12槽）、image7=第7张卡片图片（共12槽）、image8=第8张卡片图片（共12槽）、image9=第9张卡片图片（共12槽）、image10=第10张卡片图片（共12槽）、image11=第11张卡片图片（共12槽）、image12=第12张卡片图片（共12槽） …
- **使用方式**：整个HTML合成文件（compositions/carousel-vision-2.html）；变量：image1-12、speed、background；编号1-5仅参数预设不同，6秒节奏固定。
- **本机实测**：✅ 测试通过

<a id="block-carousel-vision-3"></a>
#### 3D环幕图片墙 3（Vision Carousel 3）（carousel-vision-3）

- **类型**：场景块　**来源路径**：`registry/blocks/carousel-vision-3`　**作者**：Jake Moran
- **规格**：时长 6s　画布 1920x1080
- **用途**：大尺寸图片卡组成的环在3D相机下倾斜排成一列（透视近大远小）：整列随轮播推进横移巡游，每张卡在经过中心时朝向中心转动（yAngle3d倾角按预设不同）；卡片错峰入场离场，运动为快-慢-快AE关键帧节奏。编号1-5是倾角/整体缩放/位移/深度角等不同参数预设。
- **适用场景**：产品介绍、品牌宣传、社媒短视频、电商带货
- **不适用**：需准备12张图片；无文字层，不适合以文案为主的叙事。
- **标签**：`轮播` `画廊` `图片` `3D` `环幕`
- **所需素材**：12张图片（image1-12变量，任意比例自动适配），另可调运动速度倍率与背景色；不填则回退内置示例图。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体；示例图为本地 assets/carousel-images/。
- **可编辑变量**（14）：image1=第1张卡片图片（共12槽）、image2=第2张卡片图片（共12槽）、image3=第3张卡片图片（共12槽）、image4=第4张卡片图片（共12槽）、image5=第5张卡片图片（共12槽）、image6=第6张卡片图片（共12槽）、image7=第7张卡片图片（共12槽）、image8=第8张卡片图片（共12槽）、image9=第9张卡片图片（共12槽）、image10=第10张卡片图片（共12槽）、image11=第11张卡片图片（共12槽）、image12=第12张卡片图片（共12槽） …
- **使用方式**：整个HTML合成文件（compositions/carousel-vision-3.html）；变量：image1-12、speed、background；编号1-5仅参数预设不同，6秒节奏固定。
- **本机实测**：✅ 测试通过

<a id="block-carousel-vision-4"></a>
#### 3D环幕图片墙 4（Vision Carousel 4）（carousel-vision-4）

- **类型**：场景块　**来源路径**：`registry/blocks/carousel-vision-4`　**作者**：Jake Moran
- **规格**：时长 6s　画布 1920x1080
- **用途**：大尺寸图片卡组成的环在3D相机下倾斜排成一列（透视近大远小）：整列随轮播推进横移巡游，每张卡在经过中心时朝向中心转动（yAngle3d倾角按预设不同）；卡片错峰入场离场，运动为快-慢-快AE关键帧节奏。编号1-5是倾角/整体缩放/位移/深度角等不同参数预设。
- **适用场景**：产品介绍、品牌宣传、社媒短视频、电商带货
- **不适用**：需准备12张图片；无文字层，不适合以文案为主的叙事。
- **标签**：`轮播` `画廊` `图片` `3D` `环幕`
- **所需素材**：12张图片（image1-12变量，任意比例自动适配），另可调运动速度倍率与背景色；不填则回退内置示例图。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体；示例图为本地 assets/carousel-images/。
- **可编辑变量**（14）：image1=第1张卡片图片（共12槽）、image2=第2张卡片图片（共12槽）、image3=第3张卡片图片（共12槽）、image4=第4张卡片图片（共12槽）、image5=第5张卡片图片（共12槽）、image6=第6张卡片图片（共12槽）、image7=第7张卡片图片（共12槽）、image8=第8张卡片图片（共12槽）、image9=第9张卡片图片（共12槽）、image10=第10张卡片图片（共12槽）、image11=第11张卡片图片（共12槽）、image12=第12张卡片图片（共12槽） …
- **使用方式**：整个HTML合成文件（compositions/carousel-vision-4.html）；变量：image1-12、speed、background；编号1-5仅参数预设不同，6秒节奏固定。
- **本机实测**：✅ 测试通过

<a id="block-carousel-vision-5"></a>
#### 3D环幕图片墙 5（Vision Carousel 5）（carousel-vision-5）

- **类型**：场景块　**来源路径**：`registry/blocks/carousel-vision-5`　**作者**：Jake Moran
- **规格**：时长 6s　画布 1920x1080
- **用途**：大尺寸图片卡组成的环在3D相机下倾斜排成一列（透视近大远小）：整列随轮播推进横移巡游，每张卡在经过中心时朝向中心转动（yAngle3d倾角按预设不同）；卡片错峰入场离场，运动为快-慢-快AE关键帧节奏。编号1-5是倾角/整体缩放/位移/深度角等不同参数预设。
- **适用场景**：产品介绍、品牌宣传、社媒短视频、电商带货
- **不适用**：需准备12张图片；无文字层，不适合以文案为主的叙事。
- **标签**：`轮播` `画廊` `图片` `3D` `环幕`
- **所需素材**：12张图片（image1-12变量，任意比例自动适配），另可调运动速度倍率与背景色；不填则回退内置示例图。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无外部字体；示例图为本地 assets/carousel-images/。
- **可编辑变量**（14）：image1=第1张卡片图片（共12槽）、image2=第2张卡片图片（共12槽）、image3=第3张卡片图片（共12槽）、image4=第4张卡片图片（共12槽）、image5=第5张卡片图片（共12槽）、image6=第6张卡片图片（共12槽）、image7=第7张卡片图片（共12槽）、image8=第8张卡片图片（共12槽）、image9=第9张卡片图片（共12槽）、image10=第10张卡片图片（共12槽）、image11=第11张卡片图片（共12槽）、image12=第12张卡片图片（共12槽） …
- **使用方式**：整个HTML合成文件（compositions/carousel-vision-5.html）；变量：image1-12、speed、background；编号1-5仅参数预设不同，6秒节奏固定。
- **本机实测**：✅ 测试通过

<a id="block-cuboid-carousel"></a>
#### 立方体卡片传送带（cuboid-carousel）

- **类型**：场景块　**来源路径**：`registry/blocks/cuboid-carousel`
- **规格**：时长 6.67s　画布 1920x1080
- **用途**：Three.js 3D 场景：一串带倒角的深色长方体卡片组成传送链，沿行进波浪上下起伏并向左匀速输送（PBR 材质、RoomEnvironment 反射、软阴影）。第 4 张 hero 卡到达镜头前时从链条分离、放大并正对镜头停驻（卡面标题/分类/胶囊清晰可读），随后按可调角度翻滚抛出，相机同时快速降落后手持微动并最终推向 hero。整段 6.67s 循环。
- **适用场景**：产品介绍、发布会、数据展示、行动号召
- **不适用**：需要文字极长的说明内容
- **标签**：`3d-motion` `carousel` `cards` `travelling-wave` `pbr` `shadows`
- **所需素材**：卡片内容：默认内置 8 条任务卡（颜色/分类/标题/状态+日期胶囊），可用 cardsJson 变量传 JSON 数组替换；无图片需求。
- **依赖**：本地 assets/gsap-3.14.2.min.js、three.module.min.js、RoomEnvironment/BufferGeometryUtils addons、cuboid-motion.js（importmap 随包分发）；Google Fonts Inter
- **可编辑变量**（17）：cardsJson=卡片内容 JSON（可选，覆盖源码 CARDS）、heroCard=主角卡序号（1 起）、count=重复卡片数量、gap=卡片间隙、cuboidWidth/Height/Depth=长方体宽/高/厚、cornerRadius=圆角半径、bevelSize/bevelThickness=倒角尺寸/厚度、bodyColor=卡体颜色、roughness/metalness=粗糙度/金属度、heroScale=主角卡放大倍数、heroExitX/Y/Z=主角卡退出旋转角、ambient/top/bottom/key…=四组灯光强度与颜色 …
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/cuboid-carousel.html）。通过 cardsJson 变量传入 [{color,category,title,pills:[…]}] 数组替换卡片，heroCard 指定主角卡序号；另有几何（宽高厚/圆角/倒角）、四灯灯光、阴影、相机起止位与手持强度等 40 余个调参变量。时长 6.67s 锁定（存档相机曲线）。
- **注意事项**：时长 6.67s 与相机曲线存档绑定，勿随意改 duration。
- **本机实测**：✅ 测试通过

<a id="block-hw-frame"></a>
#### 手绘相框媒体展示（hw-frame）

- **类型**：场景块　**来源路径**：`registry/blocks/hw-frame`
- **规格**：时长 8s　画布 1920x1080
- **用途**：手绘风媒体装裱：抖动（wobble）边框以 stroke-dash 描线画出，三处角落的橘色火花涂鸦依次描线，Caveat 手写标题淡入；媒体窗口默认显示渐变占位图“photo”，可换为图片；整个框体微倾 -1.2° 并全程 boil（每 3 帧微抖）模拟手绘帧抖动，结尾整体淡出。
- **适用场景**：口播讲解、教程演示、教育科普、社媒短视频
- **不适用**：块内播放实拍视频（运行时不 seek 子合成内媒体，直播画面应放在宿主层）
- **标签**：`handwritten` `frame` `media`
- **所需素材**：可选：一张图片路径填入 CONFIG.src；标题文案 CONFIG.caption。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；本地 assets/fonts/Caveat-700-latin.woff2
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/hw-frame.html）。参数在源码 CONFIG 对象：src（图片路径，null 为占位渐变）、slot（媒体窗口 x/y/w/h）、caption、doodles、tilt、boil；实拍视频请置于宿主合成并对齐文档化的 slot 位置（可做画中画）；时长 8s。
- **注意事项**：块内仅支持静态图片；视频须放宿主根层。
- **本机实测**：✅ 测试通过

<a id="block-mk-placeholder-grid"></a>
#### 圆角媒体网格（Rounded Media Grid）（mk-placeholder-grid）

- **类型**：场景块　**来源路径**：`registry/blocks/mk-placeholder-grid`
- **规格**：时长 8s　画布 1920x1080
- **用途**：N 宫格圆角媒体网格：支持 2 联、3 联、4 联、3x2、1+2（左主图+右两竖排）五种布局，每格圆角遮罩内媒体按 insideScale 取景，逐格 stagger 入盒（缩放+上浮）后媒体在框内做缓慢沉降（Ken Burns 式）；src 为空时格子显示系列渐变装饰井位。
- **适用场景**：产品介绍、品牌宣传、电商带货、数据展示
- **不适用**：需要不规则拼贴或全屏单图
- **标签**：`网格` `媒体占位` `圆角` `Ken Burns` `多图`
- **所需素材**：需要按格数准备图片（cells 里逐格填 src 路径）；不填则用内置渐变井位占位
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无字体外链
- **使用方式**：整个 HTML 合成文件（compositions/mk-placeholder-grid.html）。无组合变量：CONFIG 改 layout（2up/3up/4up/3x2/1+2）、margin、gap、radius、cells（src 图片路径与 insideScale）、kenBurns、stagger。8s 锁定。
- **注意事项**：图片要在脚本 CONFIG 的 cells 里逐格填；格数必须与所选 layout 匹配，多填会被忽略。
- **本机实测**：✅ 测试通过

<a id="block-orbit-card"></a>
#### 环绕功能卡（Orbit Card，Blender 核准运动）（orbit-card）

- **类型**：场景块　**来源路径**：`registry/blocks/orbit-card`
- **规格**：时长 10s　画布 1920x1080
- **用途**：Three.js 3D 场景：一颗点阵球体在暗色空间自转，一张圆角功能卡（canvas 绘制的标题+描述+accent 色点）绕球体做竖向公转；相机与球体运动来自 Blender 核准的烘焙数据（4.97 秒入场段），4.97 到 5.97 秒之间卡片按 cardOrbitDegrees 变量额外环绕指定角度后保持。整段 10s 逐帧可求解。
- **适用场景**：产品介绍、发布会、卖点强调、品牌宣传
- **不适用**：需要多张卡片轮播的场景（单卡设计）
- **标签**：`3D` `功能卡` `点阵球` `环绕` `Blender 运动`
- **所需素材**：需准备：卡片标题（28 字内）、卡片描述（110 字内）、accent 颜色；其余由内置场景生成
- **依赖**：无 CDN 外链；GSAP 与 three.js 以本地文件打包在 assets/（orbit-scene.js、orbit-motion.js、three.module.min.js、Archivo 字体 ttf），经 importmap 加载
- **可编辑变量**（4）：feature1Title=卡片标题、feature1Desc=卡片描述、feature1Accent=卡片强调色、cardOrbitDegrees=卡片额外环绕角度（度）
- **使用方式**：整个 HTML 合成文件（compositions/orbit-card.html）。4 个变量：feature1Title、feature1Desc、feature1Accent（卡片配色）、cardOrbitDegrees（卡片额外环绕角度，可负可超 360）；改卡片文字即可，3D 运动受保护。
- **注意事项**：卡片文字经 canvas 贴图渲染，超长会被截断（有 maxLength 限制）；运动数据是 Blender 烘焙，勿手改时间线。
- **本机实测**：✅ 测试通过

<a id="block-product-turntable"></a>
#### 产品转台（Product Turntable）（product-turntable）

- **类型**：场景块　**来源路径**：`registry/blocks/product-turntable`
- **规格**：时长 6s　画布 1920x1080
- **用途**：Three.js 产品转台：产品立在圆形基座上匀速旋转一整圈（无缝循环），摄影棚式背景与灯光；默认是程序化生成的饮料罐，标签贴图由 canvas 按 product_name/flavor/label_color/ink_color 实时绘制，也可经 model_url 换成自己的 GLB/gltf 模型；左下角显示 caption 说明文字。
- **适用场景**：产品介绍、电商带货、品牌宣传、发布会
- **不适用**：需要产品多角度特写切换的场景（单转台循环）
- **标签**：`3D` `产品` `转台` `GLB` `three.js` `循环`
- **所需素材**：用内置罐体则无需素材（只填品牌词/口味/颜色）；替换真实产品需提供 GLB 或 gltf 模型 URL
- **依赖**：GSAP 3.14.2（jsdelivr）；three.js 0.184 ESM 版及 GLTFLoader、RoomEnvironment（jsdelivr +esm）；fontsource 的 Inter 字体（jsdelivr）
- **可编辑变量**（8）：model_url=模型 URL（.glb/.gltf，留空用内置罐）、product_name=标签词标、flavor=标签口味行、caption=左下角说明文字、label_color=标签底色、ink_color=标签墨色、background=背景色、turns=每段旋转圈数
- **使用方式**：整个 HTML 合成文件（compositions/product-turntable.html）。8 个变量：model_url（留空用内置罐）、product_name（标签词标，10 字内）、flavor（口味行，28 字内）、caption（左下说明，40 字内）、label_color、ink_color、background、turns（每片循环圈数 1 到 4）。6s 一圈无缝循环。
- **注意事项**：内置罐是程序化几何+canvas 贴图，不能呈现复杂外观；外部模型需自备灯光适配的 PBR 材质。
- **本机实测**：✅ 测试通过

<a id="block-vfx-iphone-device"></a>
#### iPhone 与 MacBook 3D 展示（iPhone & MacBook 3D Showcase）（vfx-iphone-device）

- **类型**：场景块　**来源路径**：`registry/blocks/vfx-iphone-device`
- **规格**：时长 15s　画布 1920x1080
- **用途**：真实 GLTF 模型产品片：iPhone 15 Pro Max 与 MacBook Pro 本地 glb 模型入镜，屏幕内容为实时 HTML 卡片栅格化成的贴图；一块可变形玻璃镜片沿机身滑动并在两块屏幕间滑移（morphing glass）；镜头分幕编排：手机呼吸入场→自转+相机推近→7-9 秒旋出画面左侧→MacBook 入场→11-12.5 秒手机回归双机对位→12.5-15 秒双机 360 度转台收尾。
- **适用场景**：产品介绍、发布会、电商带货
- **不适用**：非 3C 数码类产品展示
- **标签**：`html-in-canvas` `3D` `设备` `iPhone` `MacBook` `GLTF`
- **所需素材**：本地模型 models/iphone.glb、models/macbook.glb 与两张屏幕截图 PNG（hyperframes-mobile/desktop.png）随块分发；要换屏显内容就替换这两张 PNG（或改生成卡片的 HTML）。
- **依赖**：GSAP 3.14.2 与 three.js 0.147（含 DRACOLoader、GLTFLoader）（jsdelivr CDN）；本地 glb 模型资产。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/vfx-iphone-device.html 后嵌入工程（models/ 目录需随行）；无注册变量，屏幕贴图与分幕时长在 HTML/脚本内改；时间线在模型加载完成后才注册。
- **注意事项**：registry 标注 experimental；依赖 three.js CDN 与模型文件齐全，加载失败则时间线不注册；需要支持 html-in-canvas 的渲染环境。
- **本机实测**：✅ 测试通过

### 组件（15）

<a id="component-before-after-wipe"></a>
#### 前后对比擦拭（before-after-wipe）

- **类型**：组件　**来源路径**：`registry/components/before-after-wipe`
- **规格**：时长 4s
- **用途**：两个满幅内容槽位同框对比：before 层全程可见作底，after 层从左缘起以约 1.05s 行程擦扫覆盖其上，常驻分隔线（带把手）最终停在 rest_split% 处；分隔线在擦拭启动时才淡入，落定 sync 点 wipe-land（默认 1.3s）派发 hf:sfx（wipe-land-soft）；HOLD 完全静止便于检视两个状态；槽位留空时渲染令牌风格默认线框。
- **适用场景**：产品介绍、数据展示、卖点强调、电商带货
- **不适用**：两个状态是先后关系而非对比关系的场景（直接切镜头更利落）、内容为需要框架同步的视频（槽内 video 不与时间轴同步）
- **标签**：`compare` `before-after` `wipe` `slots` `ui-props`
- **所需素材**：需准备 before/after 两组画面（截图、图片或 HTML），填入安装副本的 data-slot="before" 与 data-slot="after"；直接的 img/video 子元素自动 cover 铺满。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **可编辑变量**（6）：label_a=前置面板角标（空隐藏）、label_b=后置面板角标（空隐藏）、rest_split=分隔线停驻位置 0-100%、wipe_at=擦拭开始秒（默认 0.25）、accent=把手与 after 角标色 green/blue/violet、exit=退场 none/fade/up
- **使用方式**：挂载式（CATALOG 21 席之一）：安装为 compositions/components/before-after-wipe.html，宿主用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index；变量用 data-variable-values JSON 传入；槽位在安装副本内替换 data-slot 元素的子内容（README 有示例）。
- **注意事项**：CATALOG 提醒：适合一记擦拭讲完视觉改进；两侧共享同一坐标系，槽内容需对位对齐。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-camera-rig-depth-stack"></a>
#### 摄影机景深堆叠（camera-rig-depth-stack）

- **类型**：组件　**来源路径**：`registry/components/camera-rig-depth-stack`
- **规格**：画布 760×430（CSS 固定场景）
- **用途**：900px 透视下的 3D 摄影机机位演示：一块毛玻璃面板从 rotateY -20°/rotateX 12°/Z -80px 的远景姿态，经 power3.out 1.2s 转正落位到 rotateY 10°/rotateX -4°/Z +80px 并淡入，呈现机位推进与焦点转移的景深视差；深色渐变底衬托面板投影。
- **适用场景**：产品介绍、发布会、品牌宣传
- **不适用**：需要多卡片轮换堆叠的场景（内置只有单块面板）、对 3D 变换渲染性能敏感的批量场景
- **标签**：`advanced-motion` `3d` `perspective` `camera`
- **所需素材**：无需素材；面板标题与副文案需改源码。
- **依赖**：GSAP 3.15.0（demo 经 jsdelivr CDN 加载）
- **使用方式**：粘贴式高级原语：复制 markup+CSS 进合成，按片段内 Timeline integration 注释在自己的 paused timeline 里 fromTo .panel 的 --hf-rotate-y/--hf-rotate-x/--hf-z 与 opacity；可按 registry 安装到 compositions/components/camera-rig-depth-stack.html 后引用。
- **注意事项**：无变量、无内置时间线；角度与位移全部写死，改编需手改配方。
- **本机实测**：✅ 测试通过

<a id="component-comparison-split"></a>
#### 前后分屏对比（comparison-split）

- **类型**：组件　**来源路径**：`registry/components/comparison-split`
- **用途**：两块满幅处理画面同框：灰调 before 面板全程可见作底，鲜艳的 after 面板从行进缘擦扫覆盖其上，常驻分隔线停在 split% 处（水平为纵线左→右、垂直为横线上→下）；面板角标 Before/After；wipe-land sync（IN 内 1.3s）派发 hf:sfx（wipe-land-soft），HOLD 完全静止便于检视对比。
- **适用场景**：产品介绍、数据展示、电商带货、卖点强调
- **不适用**：两侧画面需要自定义内容槽位的场景（本组件画面为内置处理效果，可填槽的版本用 before-after-wipe）、状态为先后关系而非对比的场合
- **标签**：`compare` `before-after` `wipe` `split` `ui-props`
- **所需素材**：无需素材：两侧为内置的灰调/鲜调处理画面（演示文字），换真实画面需改编源码。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **可编辑变量**（4）：split=分隔线停驻位置 0-100%、orientation=擦拭方向 horizontal/vertical、labelA=底板角标文案、labelB=揭示板角标文案
- **使用方式**：挂载式：安装为 compositions/components/comparison-split.html，宿主用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index；变量用 data-variable-values JSON 传入。
- **注意事项**：无内容槽位（区别于 before-after-wipe）；IN 固定 1.4s，时长不足时与 OUT 同比压缩。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-grid-card-assemble"></a>
#### 卡片阵列组装（grid-card-assemble）

- **类型**：组件　**来源路径**：`registry/components/grid-card-assemble`
- **规格**：时长 4.5s
- **用途**：N 张能力卡按次序归位拼成网格或竖列：每卡从自身槽位做短促位移+淡入（power3.out 长尾收尾，无中心散开、无过冲），落位即完全静止；卡面含一枚随卡片落定而 dash 描边画出的细线图标（盾/图表/云/闪电/层叠/文档六选一循环）、宽字距 mono 标签与可选一行灰字说明。items 支持 标签:说明 写法；cues 可给每卡指定入场秒数对齐旁白；提供 data-slot=items 内容覆写。
- **适用场景**：产品介绍、卖点强调、教程演示、发布会
- **不适用**：各功能围绕一个中心且关系重要的场景（需要结构图的场合）、需要中途增删卡片的场合
- **标签**：`layout` `grid` `stagger` `功能巡礼` `组装`
- **所需素材**：用变量填卡片文案（3-12项，支持 标签:说明 格式）；或在安装副本 data-slot=items 内自定义卡片内容。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（6）：items=卡片文案列表(逗号分隔)、layout=布局(grid/list)、columns=网格列数(0=自动)、cues=每卡入场秒数、accent=图标描边色(green/blue/violet)、exit=退场(none/fade/up)
- **使用方式**：snippet 安装到 compositions/components/grid-card-assemble.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入；cues 为相对挂载开始的秒数列表。
- **注意事项**：超过12项丢弃；说明文字不能含逗号（是分隔符）；全部落定后完全静止，不适合当持续动效背景。
- **本机实测**：✅ 测试通过

<a id="component-logo-wall"></a>
#### 客户 logo 墙（logo-wall）

- **类型**：组件　**来源路径**：`registry/components/logo-wall`
- **规格**：时长 5s
- **用途**：一面 trusted-by 客户墙：rows x cols 个占位字母标（AX/BL/CY…确定性字母表）按 DOM 顺序逐格淡入+缩放落进网格槽位（每格固定毫秒级 stagger，槽位本地短入场而非中心爆散），顶部一行小标题 Trusted by teams，拼齐后静止保持可读，最后整体干净淡出。用占位标证明信任而不用真实品牌资产。
- **适用场景**：产品介绍、发布会、品牌宣传、电商带货
- **不适用**：需要展示真实客户 logo 的场合（占位标需后期替换）、把墙当功能卡列表用
- **标签**：`social-proof` `logos` `网格` `stagger`
- **所需素材**：默认为占位字母标；要真实 logo 时改安装副本格内容。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（3）：rows=行数2-4、cols=列数3-6、stagger=每格延迟毫秒20-75
- **使用方式**：snippet 安装到 compositions/components/logo-wall.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入；时长不足时进出段等比压缩。
- **注意事项**：拼装约2.5s固定；无 hf:sfx（分布式入场无单点音效）；真实 logo 需改副本。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-marker-checklist-card"></a>
#### 手写清单纸卡（marker-checklist-card）

- **类型**：组件　**来源路径**：`registry/components/marker-checklist-card`　**作者**：Miao Yang
- **规格**：时长 4s
- **用途**：一张手写字纸卡场景（参考广告实拍测量）：Permanent Marker 笔迹大标题分三段淡入（默认 THE POWER / OF / FILE），下划线划过，其中圈选词被一笔椭圆手绘圈住（dash 描边画出）；下方三行清单依次落位——打字机字体（Courier Prime）标签+马克笔数值+一个自己画出来的对勾；纸卡整体先升入，各拍按0.4-2.9s排布。
- **适用场景**：电商带货、卖点强调、教程演示、社媒短视频
- **不适用**：商务干净风（这是纸+马克笔手作风）、行数增减（固定三行清单）
- **标签**：`handwritten` `清单` `纸卡` `马克笔`
- **所需素材**：变量填标题三段、圈选词与三行标签/数值；两套字体随片段资产分发。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）；Permanent Marker(Apache-2.0) 与 Courier Prime(OFL) 经本地 woff2 资产（assets/fonts/）加载。
- **可编辑变量**（10）：top=标题第一行(≤12字符)、mid=标题中行(≤6字符)、circled=圈选词(≤8字符)、rest=标题末行(≤10字符)、l1=第1行标签、v1=第1行数值、l2=第2行标签、v2=第2行数值、l3=第3行标签、v3=第3行数值
- **使用方式**：snippet 安装到 compositions/components/marker-checklist-card.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入。
- **注意事项**：各段文案有长度上限截断；三行清单数量固定；字体为本地资产需随安装分发。
- **本机实测**：✅ 测试通过

<a id="component-offset-path-traveler"></a>
#### 路径旅行者（offset-path-traveler）

- **类型**：组件　**来源路径**：`registry/components/offset-path-traveler`
- **用途**：一枚旅行芯片沿自定 SVG 路径行进并始终对齐路径切线方向：入场 1.2s 沿曲线弯入至路径 72% 处，HOLD 期在同一曲线上做有限的细微漂移，OUT 沿曲线加速冲出画面。进度是 GSAP 补间的单一数值，onUpdate 从同一条 SVG 路径采样位置与切线，任意 seek（含反向）姿态一致。路径同时以细线绘出，芯片默认文字可换。
- **适用场景**：产品介绍、教程演示、卖点强调、教育科普
- **不适用**：旅行体默认是令牌芯片，需要展示复杂自定义内容（如图标+多行）时应替换 data-slot="traveler" 槽内容。
- **标签**：`path` `traveler` `auto-rotate` `motion` `product-demo`
- **所需素材**：准备路径数据（1000x500 视图框的 SVG path 字符串）与芯片文字；旅行体可换槽内容（可选）。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（3）：path=SVG 路径数据（1000x500 路由视图框）、traveler_label=旅行芯片内文字、accent=旅行体与路线颜色（green/blue/violet）
- **使用方式**：挂载式子合成：安装到 compositions/components/offset-path-traveler.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入。替换旅行体：在安装副本的 data-slot="traveler" 元素内放自定义内容。
- **注意事项**：同步点 path-arrive 约 1.2s；路径坐标按 1000x500 视图框等比适配宿主框，超常比例的宿主框会拉伸曲线观感。
- **本机实测**：✅ 测试通过

<a id="component-pan-stations"></a>
#### 横移巡展镜头（pan-stations）

- **类型**：组件　**来源路径**：`registry/components/pan-stations`
- **用途**：横向摇镜浏览一排带标签的功能站台：首站 0.45s 落定入画，随后镜头按 dwell 秒在每站稳定停留再平移到下一站，节奏像展厅巡礼；HOLD 内安排完整的停留-平移段，最后到达的站台保持到结尾淡出。站台是令牌骨架卡+等宽标签，停顿时长是冻结法则、无缓动补间填充间隙。
- **适用场景**：产品介绍、发布会、卖点强调、教程演示
- **不适用**：站台为内置骨架卡，展示真实截图/素材需另建；站台数上限 6。
- **标签**：`camera` `pan` `stations` `features` `exhibit`
- **所需素材**：准备站台标签文字（逗号分隔，缺项补 Station N）；无需图片素材。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（3）：stationCount=站台数量（3-6）、labels=站台标签（逗号分隔）、dwell=每站停留秒数（0.2-2）
- **使用方式**：挂载式子合成：安装到 compositions/components/pan-stations.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入。
- **注意事项**：无同步点：站台到达都在弹性 HOLD 内，勿把配音精确对到某一站；时长不足会减少可达站台数。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-screen-flow-carousel"></a>
#### 屏幕流轨道（screen-flow-carousel）

- **类型**：组件　**来源路径**：`registry/components/screen-flow-carousel`
- **用途**：横向屏幕导览：2-5 张应用屏（每屏是可换槽，默认骨架在列表/卡片/图表/详情四种样式间按序轮换）骑在水平轨道上，中央主屏清晰、邻屏缩小变暗；每次 cue 整条轨道以速度匹配的抛掷快速横移并长尾平滑接住下一屏（无过冲无回弹），轨道下方等宽字体字幕随每次前进切换。
- **适用场景**：产品介绍、教程演示、卖点强调、电商带货
- **不适用**：屏幕上限 5 张；需要自由滚动/缩放单屏细节的场景应改用相机类组件或自建。
- **标签**：`carousel` `screens` `slots` `feature-tour` `product-demo`
- **所需素材**：可选准备每屏截图/静音视频，放 <template data-slot="screen-flow-carousel-screen-N">（N=1..5）；无槽用内置骨架屏。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（5）：screens=屏幕数量（2-5）、captions=每屏字幕（逗号分隔，空项用默认文案）、cues=各次前进时刻（秒，逗号分隔，空用均分节奏）、accent=强调色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：挂载式子合成：安装到 compositions/components/screen-flow-carousel.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入；每屏槽内容放宿主页文档级 <template data-slot="screen-flow-carousel-screen-N">；cues 为每次前进的秒数（前进次数=屏数-1）。
- **注意事项**：cues 会被钳制保持间距、避免抛掷重叠，且最后一屏落定后留出静止尾；字幕只在前进时切换。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-scroll-camera-story"></a>
#### 强制滚动叙事镜头（scroll-camera-story）

- **类型**：组件　**来源路径**：`registry/components/scroll-camera-story`
- **用途**：压缩版强制滚动电影镜头：一座多层深度的长场景自上而下从镜头前驶过，四层景深以不同速率视差移动（远景最慢、前景最快），每章节卡片随镜头抵达缓缓升起，最后整段减速停驻在末章节并完全静止；微漂移走整数正弦周期保证收尾逐字节静止。章节内容为可换槽（2-4 节）。
- **适用场景**：产品介绍、教育科普、品牌宣传、数据展示
- **不适用**：单一主体的场景不需要它（官方 avoid_when：单面 UI 用 ui-focus-zoom 更好）；节数上限 4。
- **标签**：`camera` `scroll` `parallax` `story` `sections` `slot`
- **所需素材**：可选准备各章节内容，放 <template data-slot="scroll-camera-story-sections">（每个直接子元素成一节）；无槽用内置骨架章节。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（5）：sections=章节数（2-4，骨架模式）、travel=滚动行程（cqh）、cues=各节到达时刻（秒，逗号分隔，空用伺服节奏）、accent=强调色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：挂载式子合成：安装到 compositions/components/scroll-camera-story.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入；章节槽放宿主页文档级 template，cues 可指定各节到达时刻。
- **注意事项**：相机为伺服律：所有层变换都是相机状态的纯函数，勿在外部再补间这些层；无槽时节数由 sections 决定。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-split-tilt-cards"></a>
#### 对开双卡对比（split-tilt-cards）

- **类型**：组件　**来源路径**：`registry/components/split-tilt-cards`
- **用途**：对开比较布局：两张等权卡片从左右两翼入场，各带镜像 rotateY 书页开合倾角（左 +18°、右 -18°）共享一个舞台透视，投影随倾角向外张开；随后左、右内缘依次弹出一枚药丸徽章（0.4s spring，唯一允许的过冲），双卡以相位相反的极轻微浮动力保持后再静止。卡身是 data-slot="card-a/card-b" 可换槽，默认骨架线框。
- **适用场景**：产品介绍、卖点强调、教育科普、电商带货
- **不适用**：严格双卡等权结构，三卡以上对比需自建；徽章为短文本药丸，不能放复杂内容。
- **标签**：`compare` `tilt` `book-open` `slots` `layout`
- **所需素材**：可选准备左右卡内容（截图/静音视频/HTML）替换两个卡身槽；默认 Before/After 骨架。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（6）：label_a=左卡等宽标题（空隐藏）、label_b=右卡等宽标题（空隐藏）、badge_a=左卡内缘徽章文字（空禁用弹出）、badge_b=右卡内缘徽章文字（空禁用弹出）、accent=右卡色调与右徽章颜色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：挂载式子合成：安装到 compositions/components/split-tilt-cards.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入；换卡身：替换安装副本内 data-slot="card-a"/"card-b" 的子内容（直连 img/video 自动铺满）。
- **注意事项**：入场编排固定 2.15s（左卡→右卡→徽章 A→B），裁短时长会压缩徽章段；HOLD 的浮动循环按剩余时长整周期裁剪。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-spring-stack-shuffle"></a>
#### 弹簧卡堆洗牌（spring-stack-shuffle）

- **类型**：组件　**来源路径**：`registry/components/spring-stack-shuffle`
- **用途**：实体感卡堆洗牌：3-5 张卡（每张是可换槽，默认编号骨架卡）叠成牌堆，每次 cue 把堆底一张从后向前甩过顶部、带轻微落点过冲地落到最前，其余各卡下移一格并做短暂压缩回弹；cues 密集时飞行中的卡保持瞬时速度被解析重定向（可中断弹簧律），默认节奏 0.9/1.7/1.95 故意让第三次 cue 打断第二次投掷来展示这一点。
- **适用场景**：产品介绍、教程演示、电商带货、数据展示
- **不适用**：浏览/轮换卡堆用；只装配一次并静止的网格应改用 grid-card-assemble 类组件（官方 avoid_when）；卡上限 5。
- **标签**：`physics` `stack` `shuffle` `interruptible-spring` `slots`
- **所需素材**：可选准备各卡内容，替换 data-slot="card-1".."card-5"（直连 img/video 自动铺满）；默认编号骨架卡。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（4）：cards=卡堆张数（3-5）、cues=洗牌时刻（秒，逗号分隔，空用默认 0.9/1.7/1.95）、accent=活动卡描边色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：挂载式子合成：安装到 compositions/components/spring-stack-shuffle.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入；卡身槽在安装副本内 data-slot="card-N" 替换；cues 为每次洗牌的相对秒数（逗号分隔）。
- **注意事项**：抛掷单程 0.85s，更密的 cue 会触发速度重定向（机制本体，勿当 bug 修）；重定向为解析分段，任意 seek 帧一致。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-sticky-mock-swap"></a>
#### 钉住样机交叉切换（sticky-mock-swap）

- **类型**：组件　**来源路径**：`registry/components/sticky-mock-swap`
- **用途**：左侧一张钉住的产品 UI 骨架样机（工具栏红点+状态条+侧栏+内容块，全为 token 单色骨架），右侧一列特性字幕逐条按浅弧线升入、停留、再沿第二段弧线退场；每条字幕切换阈值处，样机内容交叉淡化到对应的强调色骨架状态（三种布局轮换），长停留时骨架强调元素轻微呼吸；字幕数量决定阶段划分，时长只拉伸每阶段的静置段，收尾不额外处理。
- **适用场景**：产品介绍、卖点强调、发布会、教程演示
- **不适用**：需要展示真实产品截图的场合（mock 是纯骨架，用带槽位的舞台类组件替代）、字幕很长或超过一屏宽的文案
- **标签**：`产品演示` `样机` `交叉淡化` `特性巡览`
- **所需素材**：只需特性字幕文字（逗号分隔）；样机为内置骨架。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（2）：captions=特性字幕列表（逗号分隔）、accent=样机强调色（green/blue/violet）
- **使用方式**：组件作为 snippet 安装到 compositions/components/sticky-mock-swap.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。无槽位；accent 三选统一决定骨架强调色。
- **注意事项**：样机内容是程序生成的骨架占位，无法塞入真实 UI 截图；阶段数等于字幕数，字幕过多会压缩每阶段的停留。
- **本机实测**：✅ 测试通过

<a id="component-ui-focus-zoom"></a>
#### 界面特写推镜（ui-focus-zoom）

- **类型**：组件　**来源路径**：`registry/components/ui-focus-zoom`
- **用途**：界面特写运镜：一张完整应用表面（槽位，默认 token 骨架 app：顶栏+侧栏+内容卡）先一次沉降入场，zoom_at（默认 1.4s，钳制在入场与退场之间）时相机在单一世界变换上按伺服定律 translate+scale 推到锚点区域（anchor_x/anchor_y 百分比，缩放 1–3），平移按 |T|≤50×(S-1) 钳制不露底；到位后可选 accent 光晕在锚点柔柔绽开；微漂移用整数正弦周期构造、结束时归零完全静止，hold 保持放大态。
- **适用场景**：产品介绍、教程演示、发布会、卖点强调
- **不适用**：锚点设在极边缘且缩放不足时（会被钳制向中心收）、需要连续多段不同锚点推镜的场合（一次只推一个锚点）
- **标签**：`相机` `产品演示` `推镜` `槽位`
- **所需素材**：应用表面内容：ui-focus-zoom-screen 槽位放截图、静音 video 或 HTML；不放则用内置骨架 app。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（7）：anchor_x=焦点锚点横坐标（%）、anchor_y=焦点锚点纵坐标（%）、zoom=聚焦缩放倍率（1–3）、zoom_at=推镜出发时刻（秒）、halo=锚点光晕（show/hide）、accent=光晕与骨架强调色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：组件作为 snippet 安装到 compositions/components/ui-focus-zoom.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。槽位是宿主页 <template data-slot="ui-focus-zoom-screen">（img/video 子元素自动铺满）；zoom_at 为推镜出发 cue。
- **注意事项**：表面是槽位：真实截图放宿主页 template；锚点过偏会被平移钳制，缩放过小看不到位移。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-velocity-throw-snap"></a>
#### 速度甩动吸附（velocity-throw-snap）

- **类型**：组件　**来源路径**：`registry/components/velocity-throw-snap`
- **用途**：五连拍轨道的速度甩动：整条轨道以 power4.out 快速掠入并急速衰减，冲过头后用 back.out(1.7) 回吸，把选中的 hero 镜头（hero_index 0–4）精确吸附居中，邻卡变暗、hero 卡带 accent 光环；1.4s 完成整套（无 OUT，hero 停留为最终状态），停留期光环轻微呼吸；轨道位置由 CSS 变量（--vts-hero-index/--vts-throw-x）承载，不做像素测量，全弹性。
- **适用场景**：产品介绍、发布会、电商带货、卖点强调
- **不适用**：需要展示五张以上镜头的场合（固定 5 shot）、卡片需要真实图片内容的场合（shot 为编号占位）
- **标签**：`特性巡览` `轨道` `物理` `速度`
- **所需素材**：无需素材；shot 卡为编号占位，前缀文字可改。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（3）：hero_index=居中吸附的镜头序号（0–4）、accent=hero 高亮色（green/blue/violet）、card_label_prefix=镜头编号前缀文字
- **使用方式**：组件作为 snippet 安装到 compositions/components/velocity-throw-snap.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。hero_index 从 0 计；accent 决定 hero 光环与高亮。
- **注意事项**：五张 shot 是占位编号卡，无内容插槽；throw 曲线固定 power4.out+back.out(1.7)。
- **本机实测**：✅ 测试通过

### 示例工程（1）

<a id="example-product-promo"></a>
#### Figma 风格产品宣传（Product Promo）（product-promo）

- **类型**：示例工程　**来源路径**：`registry/examples/product-promo`
- **规格**：时长 20s　画布 1920x1080
- **用途**：20 秒 Figma 风格产品宣传片示例，3 个子合成按时间拼接+内联字幕轨道，共 5 幕：幕1（0–1.5s）Logo 汇聚——5 块 Figma 彩色 Logo 碎片从屏幕四角带 0.05s stagger 飞向中心，back.out 碰撞回弹，白色圆环冲击波扩散，Logo 脉冲后缩小消失；幕2–4（1.5–14s）连续画布——深色点阵 Figma 画布上 Designer 光标入场拉出 1440×900 网页 frame，UI 逐项 stagger 出现（大标题/副标题线/绿色 CTA），浮现尺寸标注与蓝色选中手柄，Engineer、PM 光标先后入场协作，PM 放下评论钉并逐字打出「Let's use the product shot here」，Assets 面板滑入、Engineer 拖组件卡入画布，UI 上移重排为 3 张卡片阵列，评论钉变绿打勾表示解决，面板退出后全体向左擦除，主时间轴再对该场景 blur+scale 收束；幕5（14–20s）Logo 收尾——碎片从右侧涟漪式滑入拼合、1.15 倍扩张+紫色辉光绽放，下方浮现「Nothing great is made alone.」与 figma.com 胶囊。字幕轨道 3 句旁白字幕轮换淡入淡出。
- **适用场景**：产品介绍、品牌宣传、发布会、卖点强调
- **不适用**：长片叙事、深度绑定 Figma 品牌（Logo/配色/评论/网址需全部重做才能用于其他产品）、无设计工具语境的产品（多人协作画布桥段不成立）
- **标签**：`多场景拼接` `Logo汇聚动画` `多人光标协作` `设计工具模拟` `评论打字` `字幕轨道`
- **所需素材**：assets/ 内置 3 个 Figma 风格 SVG：figma-cursors.svg（多人光标）、figma-logo-pieces.svg（Logo 碎片）、figma-logo-pills.svg（胶囊形状）；注意合成代码实际使用的是内嵌 SVG 路径而非直接引用这些文件（可作参考或备用素材）。使用时需替换：Figma Logo 路径与配色、品牌名、评论内容、3 句字幕、figma.com 网址。
- **依赖**：CDN：gsap@3.14.2（jsdelivr，各合成均引）；字体：Google Fonts Inter 400/500/600/800（display=block）。无远程视频或其他外部资源。
- **使用方式**：完整工程（index.html 按 data-start 拼接 scene1 0–1.5s、scene2-4 1.5–14s、scene5 14–20s 三个子合成并内联 captions 轨道；compositions/ 下三个场景文件 + assets/ 三个 SVG + registry-item.json），作为学习/二次开发参考。可复用做法：多子合成按时间段拼接成长片的结构；Logo 碎片汇聚+冲击波+脉冲的片头公式；Figma 画布整套模拟元素（点阵背景/Assets 毛玻璃面板/选中手柄/尺寸标注/多人标签光标/评论钉+打字气泡/卡片拖入与栅格重排）；用代理对象 onUpdate 逐字打出评论文本；字幕 3 句轮换的行内 captions 轨道；主时间轴对场景做 blur+scale+opacity 收尾转场。
- **注意事项**：字幕直接内联在 index.html（无独立 captions 子合成文件）；跨合成衔接时间是硬编码的——scene2-4 在 12.0s 向左擦除、主合成在 13.75s 做 blur 收束、scene5 从 14s 接入，调整节奏需三处一起改。docs/catalog/examples/ 下无该示例的官方文档页。
- **本机实测**：✅ 测试通过

## 品牌片头片尾（16）

### 场景块（4）

<a id="block-extruded-logo"></a>
#### 3D 立体字标（extruded-logo）

- **类型**：场景块　**来源路径**：`registry/blocks/extruded-logo`
- **规格**：时长 5s　画布 1920x1080
- **用途**：Three.js 场景：倒角 3D 字母（Geist Bold typeface）逐个从基线翻起立正（easeOutBack，每个间隔 0.13s），随后整词缓慢摆动，让镜像条纹灯在倒角面上扫出流动高光，最后回正面向镜头停稳供阅读；地面有柔和投影，下方标语文字淡入。材质可选镀铬/金/哑光陶土三种。
- **适用场景**：片头片尾、品牌宣传、发布会、活动开场
- **不适用**：中文或其他非拉丁字符标
- **标签**：`3d-object` `three-js` `webgl` `logo` `title-card`
- **所需素材**：准备品牌词（仅基本拉丁字母/数字/标点，≤8 字符，其他字符显示为 ?）与一行标语；无图片需求。
- **依赖**：GSAP 3.14.2（jsdelivr CDN） + three 0.184（jsdelivr +esm）+ FontLoader/TextGeometry；本地 assets/fonts/Geist-Bold.typeface.json（OFL）；fontsource Inter（jsdelivr CDN woff2）
- **可编辑变量**（5）：text=品牌词（基本拉丁，≤8 字符）、tagline=标语、finish=材质：镀铬/金/哑光、rim_color=轮廓光颜色、background=背景色
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/extruded-logo.html）。用 text 变量填品牌词（≤8 字符）、tagline 填标语，finish 选 chrome/gold/matte，rim_color/background 调光色；时长 5s 固定。
- **注意事项**：仅支持基本 Latin 字符集。
- **本机实测**：✅ 测试通过

<a id="block-frost-sequence-camera-orbit"></a>
#### 冰雕碎裂重组相机环绕序列（frost-sequence-camera-orbit）

- **类型**：场景块　**来源路径**：`registry/blocks/frost-sequence-camera-orbit`
- **规格**：时长 22.5s　画布 1920x1080
- **用途**：大型 WebGPU/Three 冰雕序列 rig（22.5s，多轨道驱动）：SVG logo 先碎裂成冰晶粒子（可调碎裂半径/喷射速度/湍流/重力/聚团），环绕相机沿关键帧轨道飞行（rotationY 从 0 转到约 -1000°，带缓动节拍），冰晶按调度节拍依次重组为两行冰质文字（如“Hard to|break.”→“Easy to|remember.”），再碎裂、淡出收尾。冰材质含透射/吸收/冰霜/裂纹/晶体凸包等完整参数面板；每个对象（logo/两行文字）各有位置/旋转/碎裂%/重组% 独立轨道。
- **适用场景**：发布会、品牌宣传、片头片尾、活动开场
- **不适用**：短视频快节奏场合（22.5s 较长）
- **标签**：`3d-motion` `ice` `frost` `camera-orbit` `logo` `particles` `webgpu`
- **所需素材**：需要：自己的 SVG logo（上传后把路径填入 logoUrl，默认内置示例 logo）；两段文字（| 表示换行）。贴图/字体/噪声资产随包内置。
- **依赖**：本地 assets/gsap-3.14.2.min.js、assets/frost.js（冰材质/粒子引擎）及 shards-atlas.png、bluenoise64.png、ice-inclusions 贴图、Geist 字体（全部随包分发）；需 WebGPU
- **可编辑变量**（9）：headline1=第一段文字（| 换行）、headline2=第二段文字（| 换行）、logoUrl=Logo SVG 资产路径、assemblyMode=重组方式：物理吸引/直接进度/混合、logoBreakAt/formHeadline1At 等=各节拍时刻调度变量、material* / frost* / crack* 等=冰材质与表面细节参数、eject*/turbulence/gravity 等=碎裂喷射物理参数、cameraMode/cameraTrack=相机模式与轨道、bloom*/vignette*/tonemap=后期分级参数
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/frost-sequence-camera-orbit.html）。headline1/headline2 填两段文字，logoUrl 指向自己的 SVG；节拍由 logoBreakAt/formHeadline1At/headline1BreakAt/formHeadline2At/headline2BreakAt/fadeOutAt 等调度变量控制；另有 150+ 材质/碎片/物理/相机/后期调参变量；时长 22.5s 锁定。
- **注意事项**：需 WebGPU；参数极多，建议先沿用默认再微调；时长 22.5s 固定。
- **本机实测**：⚠️ 环境受限：frost-sequence-camera-orbit.html: JS错误:[console] Frost initialization/render failed: Event; 无任何文件呈现动画证据; 存在JS错误（WebGPU 多轨道 rig（源码声明 requires-webgpu），本环境 WebGPU 初始化失败（Frost initialization/render failed））

<a id="block-logo-outro"></a>
#### Logo 收尾揭示（logo-outro）

- **类型**：场景块　**来源路径**：`registry/blocks/logo-outro`
- **规格**：时长 6s　画布 1920x1080
- **用途**：深蓝黑底收尾页：5 块 Figma 风格 logo 碎片从画面右侧以 0.08s 波纹间隔滑入拼合（1.2s power4.out），整体 1.15 倍扩张回弹，径向紫色辉光 bloom 出现后扩散消散（1.2-2.8s），下方 tagline（“Nothing great is made alone.”）与 URL 胶囊（figma.com）先后淡入，稳定收尾。
- **适用场景**：片头片尾、品牌宣传、行动号召
- **标签**：`branding` `outro` `logo`
- **所需素材**：需替换内置 Figma 示例 logo：把源码中 5 个 SVG path 换成自己的 logo 碎片，并改 tagline 与 URL 文字。
- **依赖**：GSAP 3.14.2（jsdelivr CDN） + Google Fonts Inter
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/logo-outro.html）。无运行时变量：logo SVG path、tagline、url-pill 文字均在源码内替换；时长 6s 固定。
- **注意事项**：内置 Figma logo 仅为示例，商用需替换。
- **本机实测**：✅ 测试通过

<a id="block-yt-logo-intro"></a>
#### Logo 片头（Logo Intro Sequence）（yt-logo-intro）

- **类型**：场景块　**来源路径**：`registry/blocks/yt-logo-intro`
- **规格**：时长 6s　画布 1920x1080
- **用途**：频道片头版式：带线板的背景上 logo 图章（图片或文字）以 back.out 落章入场，kicker 小字（如 LET'S DIVE IN）先浮现，2.3 秒处上移让位，大标题换入并弹出强调色箭头章；背景 12 条横线带种子化正弦扭曲（无随机数、可复现）并缓慢呼吸；结尾整体淡出。
- **适用场景**：片头片尾、品牌宣传、社媒短视频
- **不适用**：片尾致谢场景（本块只做开场揭示）
- **标签**：`logo` `片头` `创作者` `图章` `箭头`
- **所需素材**：可选提供 logo 图片路径（CONFIG.logoSrc），留空用文字 logo；kicker 与标题文案在 CONFIG 中改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；系统字体栈。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/yt-logo-intro.html 后嵌入工程；无注册变量，CONFIG 控制 logo 类型/文案/kicker/箭头/线条数与扭曲量、出入场开关。
- **注意事项**：CONFIG 为 HTML 内硬编码；kicker→title 的换字时刻固定在 2.3-2.66 秒。
- **本机实测**：✅ 测试通过

### 组件（12）

<a id="component-cta-close"></a>
#### 行动号召收尾（cta-close）

- **类型**：组件　**来源路径**：`registry/components/cta-close`
- **规格**：时长 3.5s
- **用途**：只讲行动的影片收尾卡：展示级大号行动句逐词落定（按字符数自适应缩放，占据画面宽 70-85%，上下留白充裕），一颗加大的 CTA 胶囊按钮在其下一次克制过冲地弹出（close-settled sync 1.32s），完成的版式随后完全静止直到切镜；整体单色墨调，强调色只给胶囊。
- **适用场景**：行动号召、片头片尾、品牌宣传、电商带货
- **不适用**：影片结尾要落在品牌身份而非动作上（用 logo-brand-close）、需要多个按钮或次级信息的复杂收尾
- **标签**：`cta` `end-card` `close` `ask` `ui-props`
- **所需素材**：无需素材：准备行动句与按钮文案。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **可编辑变量**（4）：action_line=两到四个词的行动句、button_label=胶囊按钮文字、accent=胶囊颜色 green/blue/violet、exit=退场（收尾片建议保持 none 定格）
- **使用方式**：挂载式（CATALOG 21 席之一）：安装为 compositions/components/cta-close.html，宿主用 class="clip" 的 div + data-composition-src 指向它，data-duration 覆盖整段静止保持；变量用 data-variable-values JSON 传入。
- **注意事项**：CATALOG 提醒：作为收尾默认 exit=none；行动句过长会破坏留白构图。
- **本机实测**：✅ 测试通过

<a id="component-cta-lockup"></a>
#### CTA 组合收尾（cta-lockup）

- **类型**：组件　**来源路径**：`registry/components/cta-lockup`
- **规格**：时长 4s
- **用途**：经典收尾版式，固定揭示次序：行动大句先到，CTA 胶囊按钮一次过冲弹出居次，辅助微文案（如 Free while in beta）最后落定，完成的组合以一轮几乎不可察觉的漂移保持（lockup-settled sync 1.6s）；适合产品片、发布片需要一个明确最终动作且不再加第二个视觉点的结尾。
- **适用场景**：行动号召、片头片尾、发布会、品牌宣传
- **不适用**：结尾是纯品牌落版（无行动诉求）的场景、需要价格表或多按钮等复杂收尾的画面
- **标签**：`cta` `end-card` `lockup` `ask`
- **所需素材**：无需素材：准备行动句、按钮文案与微文案。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **可编辑变量**（4）：action_line=主行动句、button_label=CTA 胶囊文字、microcopy=胶囊下方辅助文案、accent=胶囊填充色 green/blue/violet
- **使用方式**：挂载式：安装为 compositions/components/cta-lockup.html，宿主用 class="clip" 的 div + data-composition-src 指向它，data-duration 覆盖整段保持；变量用 data-variable-values JSON 传入。
- **注意事项**：IN 固定 1.6s，时长不足压缩为无保持；无 exit（本组件定格收尾），离场转场交给宿主帧根。
- **本机实测**：✅ 测试通过

<a id="component-facet-morph"></a>
#### 低多边形变形质量（facet-morph）

- **类型**：组件　**来源路径**：`registry/components/facet-morph`
- **规格**：时长 5s
- **用途**：一团36个三角面组成的低多边形活体质量：在 blob（嶙峋岩石）/mark（尖峰碎片）/badge（宽肩盾徽）三种轮廓间连续变形（每步1.45s+0.35s停顿），顶点插值加固定相位正弦抖动使其始终活着，最后抖动衰减定格在最终轮廓（hold_last=true）或在最后两形间缓慢呼吸；每个面片按左上来光实时平直着色——向光面泛起淡 accent 色调、背光面沉向近黑。入场淡入+缩放落定，定格时派发 facet-settle-soft 音效事件。
- **适用场景**：品牌宣传、活动开场、片头片尾、发布会
- **不适用**：需要精确 logo 图形的场合（这是抽象变形质量）、信息密集画面
- **标签**：`intro` `morph` `low-poly` `svg` `确定性`
- **所需素材**：无需素材；轮廓序列由变量在内置三形中选用。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（4）：forms=轮廓序列(逗号分隔 blob/mark/badge)、hold_last=定格后是否死静止(true停/false呼吸)、accent=受光面色(green/blue/violet)、exit=退场(none/fade/up)
- **使用方式**：snippet 安装到 compositions/components/facet-morph.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入；挂载时长不足时进出段等比压缩。
- **注意事项**：变形只在内置三种轮廓之间，不能自定义形状；种子固定（LCG）保证每次渲染一致。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-locked-nucleus-orbit"></a>
#### 锁定核心轨道（locked-nucleus-orbit）

- **类型**：组件　**来源路径**：`registry/components/locked-nucleus-orbit`
- **规格**：时长 4s
- **用途**：中心一颗固定不动的核心（label 文字），卫星环与文案芯片（signal/motion/frames/output/sync/lock 六词循环）沿三条半径的轨道弧线淡入并绕行（每颗按索引确定相位，行程210-350度递减），随后同步减速刹进各自最终方位围合成构图锁定；HOLD 期间只有环的不透明度轻微呼吸。核心永不参与 tween，最终 lockup 即定版。
- **适用场景**：品牌宣传、片头片尾、发布会、活动开场
- **不适用**：卫星内容需要自定义文案的场合（芯片词固定六选）、信息密集图示
- **标签**：`intro` `orbit` `lockup` `确定性`
- **所需素材**：只需变量填核心文字与卫星数量。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（3）：label=核心文字、accent=主动色(green/blue/violet)、satellites=卫星数3-6
- **使用方式**：snippet 安装到 compositions/components/locked-nucleus-orbit.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入；时长不足时入场+绕行压缩。
- **注意事项**：芯片文案是固定六词循环；入场+绕行固定约2.2s。
- **本机实测**：✅ 测试通过

<a id="component-logo-brand-close"></a>
#### 品牌身份收尾（logo-brand-close）

- **类型**：组件　**来源路径**：`registry/components/logo-brand-close`
- **规格**：时长 3.5s
- **用途**：电影收尾的身份定版：品牌词以字符感知缩放适配到约四分之三画宽，字母从左到右逐个升起+淡入级联（带长 expo 尾），同时整体从略大缩放落定；accent 品牌句点最后以一记果断的 pop 压轴；下方 tagline 淡入落位，宽字距 mono URL 行再呼吸进场，然后定版死静止到最后一帧。与 cta-close 相对：这是身份而非行动号召，无按钮无光标。
- **适用场景**：片头片尾、品牌宣传、发布会
- **不适用**：要以按钮/行动结束的结尾（用 cta-close）、需要中途章节卡的场合
- **标签**：`brand` `收尾` `wordmark` `lockup`
- **所需素材**：变量填品牌名/标语/URL；无图形素材。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（5）：wordmark=品牌名(逐字母级联)、tagline=标语(空则隐藏)、url=mono网址行(空则隐藏)、accent=品牌句点色(green/blue/violet)、exit=退场(none/fade/up)
- **使用方式**：snippet 安装到 compositions/components/logo-brand-close.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入；作为片尾件 exit 建议保持 none。
- **注意事项**：accent 句点永远追加在词尾；入场级联固定约2.6s。
- **本机实测**：✅ 测试通过

<a id="component-logo-sting"></a>
#### 品牌冲击定版（logo-sting）

- **类型**：组件　**来源路径**：`registry/components/logo-sting`
- **规格**：时长 2.2s
- **用途**：一次干脆的品牌冲击：词标从1.15倍以 expo.out 砸落到位，撞击瞬间同步炸开一圈 accent 冲击环（0.34→2.4扩散淡出）并闪过恰好一帧全屏白，随后定稿完全静止。入场固定0.95s（撞击点0.55s），其余为 HOLD。
- **适用场景**：片头片尾、品牌宣传、活动开场、社媒短视频
- **不适用**：安静高级调性的收尾（白帧冲击较硬）、需要 tagline/URL 的定版（用 logo-brand-close）
- **标签**：`logo` `sting` `冲击` `定版`
- **所需素材**：只需变量填词标文字。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（2）：wordmark=词标文字、accent=冲击环色(green/blue/violet)
- **使用方式**：snippet 安装到 compositions/components/logo-sting.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入；时长不足仅压缩入场段。
- **注意事项**：白闪恰为一帧（不超过1/30s）；无副文案行。
- **本机实测**：✅ 测试通过

<a id="component-particle-image-reveal"></a>
#### 粒子汇聚揭图（particle-image-reveal）

- **类型**：组件　**来源路径**：`registry/components/particle-image-reveal`
- **用途**：强调色粒子场从四散位置汇聚铺开，同时下方槽图片沿左到右扫掠（ltr）或中心虹膜展开（center）揭示，粒子拖尾随揭示进度逐渐变薄，最后一颗粒子落定后画面完全干净并静止保持；入场 2.8s 固定。无槽时渲染一枚令牌字母牌（表面底+展示字形）。确定性 canvas：粒子属性表挂载时一次算定。
- **适用场景**：片头片尾、品牌宣传、活动开场、发布会
- **不适用**：气场偏炫技，严格沉稳的企业调性建议用更安静的揭示（如 titlecard-lockup）；粒子颜色只有三档令牌色。
- **标签**：`particles` `reveal` `canvas` `logo` `intros`
- **所需素材**：需要一张要揭示的图片/静音视频或任意 HTML，放 <template data-slot="particle-image-reveal-image">；无槽时用内置字母牌。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；画面为 canvas 2D 逐帧重绘；无外部图片/字体。
- **可编辑变量**（4）：density=粒子密度（low/med/high）、direction=揭示方向（ltr 左到右 / center 中心虹膜）、accent=粒子颜色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：挂载式子合成：安装到 compositions/components/particle-image-reveal.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入；素材放宿主页文档级 <template data-slot="particle-image-reveal-image">，直连 img/video 自动铺满。
- **注意事项**：HOLD 期完全静止（任何亚像素漂移都会破坏逐字节一致帧）；素材是槽内容，挂载后不能换图。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-store-badge-lockup"></a>
#### 应用商店结尾卡（store-badge-lockup）

- **类型**：组件　**来源路径**：`registry/components/store-badge-lockup`
- **用途**：移动端下载结尾卡：短标语（默认 Get the app）先沉降落位，随后 App Store 与 Google Play 两枚等高徽章先后升起淡入组成标准下载 lockup；徽章用通用 CSS 字形与 token 上色绘制（非官方素材图）；IN 1.2s 固定，1.0s 处有 lockup-settled 同步点，之后静置保持可读，收尾 0.45s 释放淡出。
- **适用场景**：片头片尾、行动号召、电商带货、社媒短视频
- **不适用**：网页产品需要展示 URL 而非商店徽章的收尾、需要官方品牌规范徽章素材直接投放的正式物料
- **标签**：`道具` `移动端` `下载` `行动号召`
- **所需素材**：只需标语文字；两枚商店徽章为内置通用字形，正式投放如需官方徽章请自备图替换。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（3）：headline=徽章上方的行动标语、showApple=是否显示 App Store 徽章、showGoogle=是否显示 Google Play 徽章
- **使用方式**：组件作为 snippet 安装到 compositions/components/store-badge-lockup.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。showApple/showGoogle 可单独隐藏一枚徽章。
- **注意事项**：徽章是 CSS 绘制的通用示意，非 App Store/Google Play 官方素材，品牌合规场景需自行替换官方徽章图。
- **本机实测**：✅ 测试通过

<a id="component-svg-stroke-trace"></a>
#### SVG 路径描线（svg-stroke-trace）

- **类型**：组件　**来源路径**：`registry/components/svg-stroke-trace`
- **用途**：一段自定 SVG 路径按实测长度描线：标记淡入后约 1.3s 内笔迹从起点画到终点（getTotalLength 实测 dash，属性驱动保证反向 seek 不留残迹）；末尾带 Z 的闭合路径在描完后以描边同色做一次克制的填充，开放路径保持纯描边；停留期整幅做一次轻微垂直漂移，exit 可选淡出/上移。适合签名、logo 线稿、下划线花饰的自绘揭示。
- **适用场景**：片头片尾、品牌宣传、教育科普、发布会
- **不适用**：多笔画、需要笔尖演员的场合（用 whiteboard-ink）、复杂位图插画
- **标签**：`开场揭示` `SVG` `描线` `logo`
- **所需素材**：需要一段 SVG path 数据（1024×520 viewBox 坐标空间），如品牌线稿或签名；没有则用内置波浪线。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（4）：path=SVG 路径数据（1024×520 空间）、stroke_width=描边宽度（viewBox 单位）、accent=描线与填充色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：组件作为 snippet 安装到 compositions/components/svg-stroke-trace.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。path 为逗号安全的字符串变量直接传入；stroke_width 以 viewBox 单位计。
- **注意事项**：路径坐标必须落在 1024×520 viewBox 内，否则会裁切；闭合与否决定是否有填充拍。
- **本机实测**：✅ 测试通过

<a id="component-titlecard-calm"></a>
#### 安静标题卡（titlecard-calm）

- **类型**：组件　**来源路径**：`registry/components/titlecard-calm`
- **用途**：克制型标题卡：小型 mono 眉标先淡入升起，大号 grotesque 主标题随后跟上（IN 共 1.2s），停留期整个 lockup 以几乎不可察觉的速度继续上浮，收尾 0.55s 整体淡出并小幅上升；排版与留白承担画面，无任何多余装饰，适合开场定调或章节间歇。
- **适用场景**：片头片尾、活动开场、品牌宣传、教育科普
- **不适用**：需要高能量开场的场合、需要在卡上持续承载信息的画面（它只是短暂标题卡）
- **标签**：`标题卡` `排版` `安静` `定向`
- **所需素材**：只需主标题与眉标文字（headline/kicker 变量）。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（2）：headline=主标题、kicker=上方小字眉标
- **使用方式**：组件作为 snippet 安装到 compositions/components/titlecard-calm.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。IN 1.2s 固定、HOLD 弹性拉伸，短时长整体压缩。
- **注意事项**：无 accent/rule 等装饰变量，视觉极简是设计意图；需要细线与更多层级用 titlecard-lockup。
- **本机实测**：✅ 测试通过

<a id="component-titlecard-lockup"></a>
#### 呼吸片名 lockup（titlecard-lockup）

- **类型**：组件　**来源路径**：`registry/components/titlecard-lockup`
- **用途**：呼吸式片名卡：可选 mono kicker 先淡入，居中词标以一次克制的动作（scale 0.96→1 平滑 ease-out）落定，一条发丝细线从左到右画出（getTotalLength 实测），mono 标签再在线下淡入，之后真正静止——无漂移无呼吸，静止即姿态；rule 可隐藏，accent 由细线携带，exit 可选淡出/上移。CATALOG 定位为开场卡片、章节间歇与低能量命名揭示。
- **适用场景**：片头片尾、活动开场、品牌宣传、发布会
- **不适用**：需要能量与第二发展阶段的场景（本组件拒绝弹簧链，改用 per-word-rise/scramble-reveal）、需要文字逐词入场的字幕拍
- **标签**：`标题卡` `lockup` `安静` `开场揭示`
- **所需素材**：只需词标与上下标签文字（wordmark/label/kicker 变量，label/kicker 留空即隐藏）。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（6）：wordmark=居中词标、label=细线下方 mono 标签（空则隐藏）、kicker=词标上方 mono 眉标（空则隐藏）、rule=细线开关（show/hide）、accent=细线颜色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：组件作为 snippet 安装到 compositions/components/titlecard-lockup.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。IN 1.8s 顺序：kicker→词标落定→细线画→标签；accent 三选只上细线。
- **注意事项**：设计上拒绝弹簧与二次动效；需要更强能量请改用其他文字组件。
- **本机实测**：✅ 测试通过

<a id="component-wordmark-tiles"></a>
#### 瓷砖波解算词标（wordmark-tiles）

- **类型**：组件　**来源路径**：`registry/components/wordmark-tiles`
- **用途**：词标的栅格波解算：画面先是一片未解析的彩色噪点瓷砖场，一道空间调制的波（相邻行按波次而非逐行扫描）跨过 8–14 列网格，每块瓷砖把自己的噪点面切换成最终词标（默认 LAUNCH，≤12 字符）的正确裁切片段；波后词标静置可读，收尾 0.5s 整组淡出；来源为广播/技术/数字标牌质感的 tile-field 揭示手法（power-reel 源 12）。wave-start 同步点在 IN 内 0.2s。
- **适用场景**：片头片尾、品牌宣传、发布会、活动开场
- **不适用**：超过 12 字符的长词标、需要安静极简揭示的场合（噪点波能量较高）
- **标签**：`词标` `瓷砖` `栅格` `揭示`
- **所需素材**：只需词标文字（text 变量，≤12 字符）。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（3）：text=解算的词标（≤12 字符）、columns=瓷砖列数（8–14）、waveStagger=波次逐块延迟（毫秒，15–50）
- **使用方式**：组件作为 snippet 安装到 compositions/components/wordmark-tiles.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。columns 决定密度（行数按比例派生），waveStagger 15–50ms 控制波速。
- **注意事项**：无 hf:sfx 派发（分布波无单一冲击帧）；IN 基准 4.8s，短时长按比例压缩 stagger。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

## 背景氛围（38）

### 场景块（29）

<a id="block-aurora"></a>
#### 极光（Aurora）（aurora）

- **类型**：场景块　**来源路径**：`registry/blocks/aurora`
- **规格**：时长 2s　画布 1920x1080
- **用途**：WebGPU着色器全屏渲染：绿色与紫色的极光帷幕在夜空中缓慢波动起伏、明暗流转；无GSAP时间线（data-no-timeline），画面由着色器按时间自驱，可作循环背景垫底。
- **适用场景**：背景垫底、活动开场、品牌宣传
- **不适用**：需要WebGPU渲染环境（data-requires-webgpu）；纯背景无前景信息层，不适合单独承载内容。
- **标签**：`WebGPU` `着色器` `背景` `光效` `极光`
- **所需素材**：无需素材，纯着色器生成。
- **依赖**：本地 lib/shaders.iife.js（shaders.com MIT 着色器库）+ WebGPU；无CDN脚本、无字体图片。
- **使用方式**：整个HTML合成文件（compositions/aurora.html）；无变量，2秒着色器循环；用作背景轨叠加在其他内容之下，渲染需WebGPU。
- **本机实测**：⚠️ 环境受限：aurora.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-blob"></a>
#### 软体色块（Blob）（blob）

- **类型**：场景块　**来源路径**：`registry/blocks/blob`
- **规格**：时长 2s　画布 1920x1080
- **用途**：WebGPU着色器全屏渲染：黑底上一团珊瑚粉/粉色的柔软色块带暖色高光，缓慢蠕动变形；无GSAP时间线，画面由着色器按时间自驱，可无缝循环作背景。
- **适用场景**：背景垫底、品牌宣传、活动开场
- **不适用**：需要WebGPU渲染环境；纯抽象背景，无前景信息层。
- **标签**：`WebGPU` `着色器` `背景` `抽象` `有机形态`
- **所需素材**：无需素材，纯着色器生成。
- **依赖**：本地 lib/shaders.iife.js（shaders.com MIT）+ WebGPU；无CDN脚本。
- **使用方式**：整个HTML合成文件（compositions/blob.html）；无变量，2秒着色器循环；作背景垫底轨使用，渲染需WebGPU。
- **本机实测**：⚠️ 环境受限：blob.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-color-wheel"></a>
#### 色轮渐变背景（color-wheel）

- **类型**：场景块　**来源路径**：`registry/blocks/color-wheel`
- **规格**：时长 2s　画布 1920x1080
- **用途**：全屏 WebGPU shader：一条超宽渐变缓慢滑过彩虹色谱，形成整屏流动的彩虹色带，2 秒无缝循环。
- **适用场景**：背景垫底、社媒短视频、品牌宣传
- **不适用**：标题压字时对比度可能不足
- **标签**：`webgpu` `webgpu-shader` `shader`
- **所需素材**：无需素材，纯 shader 程序化生成。
- **依赖**：本地 lib/shaders.iife.js（Shaders 库运行时，随包分发）；需 WebGPU；无 GSAP、无外链字体
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/color-wheel.html）。单 canvas + shader，无变量、无 GSAP 时间线（data-no-timeline），2 秒循环；作背景垫底时直接在宿主合成中置于底层并按需延长片段。
- **注意事项**：需支持 WebGPU 的渲染环境；时长固定 2s 循环。
- **本机实测**：⚠️ 环境受限：color-wheel.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-cosmic-orb"></a>
#### 虹彩星云行星（cosmic-orb）

- **类型**：场景块　**来源路径**：`registry/blocks/cosmic-orb`
- **规格**：时长 10s　画布 1920x1080
- **用途**：黑底中央一颗“肥皂泡行星”：WebGL fragment shader 绘制的缓慢自转球体，表面有星云色带与尘埃带纹理、闪烁星点，边缘包裹折射玻璃圈并带彩虹色散；10 秒连续运动。支持 pulseEnvelope：按逗号分隔的 0-1 包络采样在节拍处收缩脉冲（闭式采样，无音频分析），适合配乐卡点。
- **适用场景**：背景垫底、品牌宣传、活动开场、发布会
- **不适用**：写实天文演示
- **标签**：`webgl` `shader` `background` `3d`
- **所需素材**：无需素材；配色乐时可准备 pulseEnvelope 包络字符串（如 0,0.2,1,0.4,0）。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）（内置 WebGL fragment shader，无 three.js）
- **可编辑变量**（9）：hue=星云色相、accent=点缀色相、spin=自转速率、stars=星点密度、glow=辉光强度、size=球体大小、pulse=恒定节拍脉冲、pulseEnvelope=节拍包络（逗号分隔 0-1 采样）、backdrop=背景色
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/cosmic-orb.html）。hue/accent 定色相，spin/stars/glow/size 调运动与形态，pulse 或 pulseEnvelope 做节拍脉冲，backdrop 改背景；10s 匀速循环，可循环垫底。
- **本机实测**：✅ 测试通过

<a id="block-falling-lines"></a>
#### 下落线条背景（falling-lines）

- **类型**：场景块　**来源路径**：`registry/blocks/falling-lines`
- **规格**：时长 2s　画布 1920x1080
- **用途**：全屏 WebGPU shader：白色细线以不同速度从画面上方落下，每条拖出渐隐尾迹，如单色雨丝，2 秒循环。
- **适用场景**：背景垫底、社媒短视频、品牌宣传
- **标签**：`webgpu` `webgpu-shader` `shader`
- **所需素材**：无需素材，纯 shader 程序化生成。
- **依赖**：本地 lib/shaders.iife.js（Shaders 库运行时，随包分发）；需 WebGPU；无 GSAP、无外链字体
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/falling-lines.html）。单 canvas + shader，无变量、无 GSAP 时间线（data-no-timeline），2 秒循环；作背景垫底时直接在宿主合成中置于底层并按需延长片段。
- **注意事项**：需支持 WebGPU 的渲染环境；时长固定 2s 循环。
- **本机实测**：⚠️ 环境受限：falling-lines.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-flowing-gradient"></a>
#### 流动渐变背景（flowing-gradient）

- **类型**：场景块　**来源路径**：`registry/blocks/flowing-gradient`
- **规格**：时长 2s　画布 1920x1080
- **用途**：全屏 WebGPU shader：橙色与紫色两条宽色带以平滑渐变形态横穿画面缓慢流动，色彩交融过渡，2 秒循环，适合作为文字或卡片的底衬。
- **适用场景**：背景垫底、社媒短视频、品牌宣传
- **标签**：`webgpu` `webgpu-shader` `gradient`
- **所需素材**：无需素材，纯 shader 程序化生成。
- **依赖**：本地 lib/shaders.iife.js（Shaders 库运行时，随包分发）；需 WebGPU；无 GSAP、无外链字体
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/flowing-gradient.html）。单 canvas + shader，无变量、无 GSAP 时间线，2 秒循环；作背景垫底时置于宿主合成底层并按需延长。
- **注意事项**：需 WebGPU 支持；时长固定 2s 循环。
- **本机实测**：⚠️ 环境受限：flowing-gradient.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-fractal-noise"></a>
#### 分形噪声云雾背景（fractal-noise）

- **类型**：场景块　**来源路径**：`registry/blocks/fractal-noise`
- **规格**：时长 2s　画布 1920x1080
- **用途**：全屏 WebGPU shader：柔和灰色分形噪声像慢速云层一样在画面上漂移，单色低对比纹理，2 秒循环。
- **适用场景**：背景垫底、社媒短视频、品牌宣传
- **标签**：`webgpu` `webgpu-shader` `shader`
- **所需素材**：无需素材，纯 shader 程序化生成。
- **依赖**：本地 lib/shaders.iife.js（Shaders 库运行时，随包分发）；需 WebGPU；无 GSAP、无外链字体
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/fractal-noise.html）。单 canvas + shader，无变量、无 GSAP 时间线（data-no-timeline），2 秒循环；作背景垫底时直接在宿主合成中置于底层并按需延长片段。
- **注意事项**：需支持 WebGPU 的渲染环境；时长固定 2s 循环。
- **本机实测**：⚠️ 环境受限：fractal-noise.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-gabor-noise"></a>
#### Gabor 条纹噪声背景（gabor-noise）

- **类型**：场景块　**来源路径**：`registry/blocks/gabor-noise`
- **规格**：时长 2s　画布 1920x1080
- **用途**：全屏 WebGPU shader：灰色定向条纹噪声如移动的指纹般在画面上漂移变形，单色纹理，2 秒循环。
- **适用场景**：背景垫底、社媒短视频、品牌宣传
- **标签**：`webgpu` `webgpu-shader` `shader`
- **所需素材**：无需素材，纯 shader 程序化生成。
- **依赖**：本地 lib/shaders.iife.js（Shaders 库运行时，随包分发）；需 WebGPU；无 GSAP、无外链字体
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/gabor-noise.html）。单 canvas + shader，无变量、无 GSAP 时间线（data-no-timeline），2 秒循环；作背景垫底时直接在宿主合成中置于底层并按需延长片段。
- **注意事项**：需支持 WebGPU 的渲染环境；时长固定 2s 循环。
- **本机实测**：⚠️ 环境受限：gabor-noise.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-gallery-tunnel"></a>
#### 画廊隧道穿梭（gallery-tunnel）

- **类型**：场景块　**来源路径**：`registry/blocks/gallery-tunnel`
- **规格**：时长 12s　画布 1920x1080
- **用途**：Three.js 方形隧道向灭点无限延伸：地面、天花板与四面墙铺满高饱和色板槽位与图片槽位（按调用方图片哈希分配、contain 适配），整条走廊以可调速度向镜头飞来并从身后掠过，远端溶解进雾色，边缘有细描线。无图片时为纯色彩抽象隧道，可无限循环。
- **适用场景**：背景垫底、社媒短视频、产品介绍、活动开场
- **标签**：`webgl` `3d` `background` `depth` `loop`
- **所需素材**：可选：若干图片文件放入项目 assets/ 并以逗号路径列表填入 images 变量（如 assets/shot-1.png,assets/shot-2.png）；不填则纯色板运行。
- **依赖**：GSAP 3.14.2（jsdelivr CDN） + three 0.147（jsdelivr CDN）
- **可编辑变量**（10）：images=图片槽位（逗号分隔路径）、imageMix=图片占填充槽位比例 0-1、speed=飞行速度、palette=色板（逗号分隔 hex）、grid=每面墙每轴槽位数、fill=槽位填充率、fog=雾距离、edgeColor=描边颜色、edgeOpacity=描边不透明度、backdrop=背景/雾颜色
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/gallery-tunnel.html）。images 变量传图片路径列表，imageMix 控制图片/色板占比，speed/fill/grid/fog 调穿梭节奏与密度，palette 为逗号分隔 hex 色板，backdrop/fog 颜色可配；12s 内匀速穿梭，可循环。
- **本机实测**：✅ 测试通过

<a id="block-godrays"></a>
#### 体积光束背景（godrays）

- **类型**：场景块　**来源路径**：`registry/blocks/godrays`
- **规格**：时长 2s　画布 1920x1080
- **用途**：全屏 WebGPU shader：深蓝底色上一束光从角落扇形展开成体积光束，缓慢漂移闪烁，2 秒循环。
- **适用场景**：背景垫底、社媒短视频、品牌宣传
- **标签**：`webgpu` `webgpu-shader` `shader`
- **所需素材**：无需素材，纯 shader 程序化生成。
- **依赖**：本地 lib/shaders.iife.js（Shaders 库运行时，随包分发）；需 WebGPU；无 GSAP、无外链字体
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/godrays.html）。单 canvas + shader，无变量、无 GSAP 时间线（data-no-timeline），2 秒循环；作背景垫底时直接在宿主合成中置于底层并按需延长片段。
- **注意事项**：需支持 WebGPU 的渲染环境；时长固定 2s 循环。
- **本机实测**：⚠️ 环境受限：godrays.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-halftone-field"></a>
#### 半色调光场（LED 墙等离子）（halftone-field）

- **类型**：场景块　**来源路径**：`registry/blocks/halftone-field`
- **规格**：时长 10s　画布 1920x1080
- **用途**：WebGL 半色调点阵光场：全屏点阵网格的圆点大小与颜色追踪一个缓慢流动的 3D simplex 噪声场，宽幅光带如巨型 LED 墙上的等离子扫过近黑画面；gamma 压暗中间调只露出波峰，四段色板定义低值到峰值的色带，可开关 30fps 量化获得阶梯感。专为压在文字下方设计的暗底背景。
- **适用场景**：背景垫底、发布会、品牌宣传、社媒短视频
- **不适用**：需要明亮底色时
- **标签**：`webgl` `shader` `background` `halftone`
- **所需素材**：无需素材，纯参数化 shader；调 palette1-4 与背景色即可适配品牌色。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）（内置 WebGL fragment shader，无 three.js）
- **可编辑变量**（11）：frequency=噪声场频率、speed=流动速度、cellSize=点阵单元大小、gamma=中间调压缩、paletteBias=色板偏置、palette1=低值色、palette2=色板第 2 档、palette3=色板第 3 档、palette4=峰值色、background=背景色、quantize=量化到 30fps（阶梯感）
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/halftone-field.html）。frequency/speed/cellSize/gamma/paletteBias/palette1-4/background/quantize 全部为运行时变量，可从宿主合成以 CSS 自定义属性或变量注入覆盖；10s 匀速循环。
- **本机实测**：✅ 测试通过

<a id="block-lens-flare"></a>
#### 镜头光晕（lens-flare）

- **类型**：场景块　**来源路径**：`registry/blocks/lens-flare`
- **规格**：时长 2s　画布 1920x1080
- **用途**：黑底上一处镜头光晕：明亮的星芒核心与一圈淡淡彩虹光环，整体缓慢闪烁呼吸，2 秒循环。
- **适用场景**：背景垫底、社媒短视频、品牌宣传
- **标签**：`webgpu` `webgpu-shader` `shader`
- **所需素材**：无需素材，纯 shader 程序化生成。
- **依赖**：本地 lib/shaders.iife.js（Shaders 库运行时，随包分发）；需 WebGPU；无 GSAP、无外链字体
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/lens-flare.html）。单 canvas + shader，无变量、无 GSAP 时间线（data-no-timeline），2 秒循环；作背景垫底时直接在宿主合成中置于底层并按需延长片段。
- **注意事项**：需支持 WebGPU 的渲染环境；时长固定 2s 循环。
- **本机实测**：⚠️ 环境受限：lens-flare.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-marble"></a>
#### 大理石纹（Marble，WebGPU 着色器）（marble）

- **类型**：场景块　**来源路径**：`registry/blocks/marble`
- **规格**：时长 2s　画布 1920x1080
- **用途**：白底上墨黑色脉络纹理的大理石花纹全帧铺满，纹路随时间缓慢流动变形；来自 shaders.com Shaders 库的 WebGPU 着色器，无 GSAP 时间线（data-no-timeline），循环渲染。
- **适用场景**：背景垫底、品牌宣传、教育科普、社媒短视频
- **不适用**：不支持 WebGPU 的环境（画面为黑屏）
- **标签**：`WebGPU` `着色器` `大理石` `纹理` `背景`
- **所需素材**：无需素材，纯着色器生成
- **依赖**：无 CDN 外链；加载本块自带 lib/shaders.iife.js（Shaders 库，MIT）；需支持 WebGPU 的浏览器
- **使用方式**：整个 HTML 合成文件（compositions/marble.html）。canvas data-shader 属性指定 Marble 效果，无变量、无 GSAP 时间线，时长 2s 主要作为循环背景垫底使用。
- **注意事项**：依赖 WebGPU，录制环境不支持时只有黑底；无时间线，节奏控制靠裁剪。
- **本机实测**：⚠️ 环境受限：marble.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-mesh-gradient"></a>
#### 网格渐变（Mesh Gradient，WebGPU 着色器）（mesh-gradient）

- **类型**：场景块　**来源路径**：`registry/blocks/mesh-gradient`
- **规格**：时长 2s　画布 1920x1080
- **用途**：珊瑚橙、橙色与紫罗兰色的柔和色域在全帧互相融合并缓慢漂移，形成流动的网格渐变背景；WebGPU 着色器实现，无 GSAP 时间线。
- **适用场景**：背景垫底、品牌宣传、产品介绍、社媒短视频
- **不适用**：不支持 WebGPU 的环境
- **标签**：`WebGPU` `着色器` `渐变` `柔和` `背景`
- **所需素材**：无需素材，纯着色器生成
- **依赖**：无 CDN 外链；加载本块自带 lib/shaders.iife.js（Shaders 库，MIT）；需支持 WebGPU 的浏览器
- **使用方式**：整个 HTML 合成文件（compositions/mesh-gradient.html）。无变量无时间线，2s 循环背景；颜色不可配，需改配色时需改着色器库。
- **注意事项**：依赖 WebGPU；颜色固定为珊瑚/橙/紫组合。
- **本机实测**：⚠️ 环境受限：mesh-gradient.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-mk-background"></a>
#### 极简渐变背景（Minimal Gradient Background）（mk-background）

- **类型**：场景块　**来源路径**：`registry/blocks/mk-background`
- **规格**：时长 10s　画布 1920x1080
- **用途**：极简演示风背景板：浅灰舞台上铺一张白色圆角卡（默认全屏），卡内两团超大径向渐变色斑（粉、青）以正弦往复缓慢漂移，形成程序化柔光渐变；入场整层淡入+色斑从放大沉降，中段卡片收成悬浮圆角卡再复原（demo 演示），结尾淡出。支持深浅两套皮肤与压在实拍上的磨砂玻璃模式。
- **适用场景**：背景垫底、品牌宣传、数据展示、教育科普
- **不适用**：需要复杂纹理/摄影级背景的场景
- **标签**：`背景` `渐变` `色斑` `极简` `演示风`
- **所需素材**：无需素材，纯 CSS 渐变生成
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无字体/图片外链
- **使用方式**：整个 HTML 合成文件（compositions/mk-background.html）。无组合变量：CONFIG 对象在脚本内，可改 scheme（light/dark）、色斑位置/半径/透明度、bar 卡片尺寸与圆角、frostBlur 磨砂等；mk 系列通过 --mk-* CSS 变量统一换肤。10s 锁定，3.8s 起 bar 收放演示。
- **注意事项**：参数要改脚本内 CONFIG 而非组合变量；bar.demo 为 true 时中段会演示全屏-卡片-全屏的收放，纯背景用途应关掉。
- **本机实测**：✅ 测试通过

<a id="block-plasma"></a>
#### 等离子体（Plasma，WebGPU 着色器）（plasma）

- **类型**：场景块　**来源路径**：`registry/blocks/plasma`
- **规格**：时长 2s　画布 1920x1080
- **用途**：深紫色等离子体褶皱在全帧翻滚涌动，质地浓稠流动；WebGPU 着色器背景，无 GSAP 时间线，循环渲染。
- **适用场景**：背景垫底、活动开场、品牌宣传、音乐可视化
- **不适用**：不支持 WebGPU 的环境
- **标签**：`WebGPU` `着色器` `等离子` `紫色` `背景`
- **所需素材**：无需素材，纯着色器生成
- **依赖**：无 CDN 外链；加载本块自带 lib/shaders.iife.js（Shaders 库，MIT）；需支持 WebGPU 的浏览器
- **使用方式**：整个 HTML 合成文件（compositions/plasma.html）。无变量无时间线，2s 循环背景。
- **注意事项**：依赖 WebGPU；颜色固定深紫调。
- **本机实测**：⚠️ 环境受限：plasma.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-prism"></a>
#### 棱镜色散（Prism，WebGPU 着色器）（prism）

- **类型**：场景块　**来源路径**：`registry/blocks/prism`
- **规格**：时长 2s　画布 1920x1080
- **用途**：一束白光穿过棱镜色散成一道缓慢转动的彩虹光谱，铺在黑底上；WebGPU 着色器背景，无 GSAP 时间线，循环动画。
- **适用场景**：背景垫底、活动开场、品牌宣传、发布会
- **不适用**：不支持 WebGPU 的环境
- **标签**：`WebGPU` `着色器` `棱镜` `彩虹` `光` `背景`
- **所需素材**：无需素材，纯着色器生成
- **依赖**：无 CDN 外链；加载本块自带 lib/shaders.iife.js（Shaders 库，MIT）；需支持 WebGPU 的浏览器
- **使用方式**：整个 HTML 合成文件（compositions/prism.html）。无变量无时间线，2s 循环；适合科技/创意主题开场垫底。
- **注意事项**：依赖 WebGPU；彩虹角度与色彩不可经变量调整。
- **本机实测**：⚠️ 环境受限：prism.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-ripples"></a>
#### 同心涟漪（Ripples，WebGPU 着色器）（ripples）

- **类型**：场景块　**来源路径**：`registry/blocks/ripples`
- **规格**：时长 2s　画布 1920x1080
- **用途**：黑底上一圈圈同心圆环从中心不断向外扩散，白色单色极简；WebGPU 着色器背景，无 GSAP 时间线，循环渲染。
- **适用场景**：背景垫底、音乐可视化、教育科普、社媒短视频
- **不适用**：不支持 WebGPU 的环境
- **标签**：`WebGPU` `着色器` `圆环` `涟漪` `单色` `背景`
- **所需素材**：无需素材，纯着色器生成
- **依赖**：无 CDN 外链；加载本块自带 lib/shaders.iife.js（Shaders 库，MIT）；需支持 WebGPU 的浏览器
- **使用方式**：整个 HTML 合成文件（compositions/ripples.html）。无变量无时间线，2s 循环背景。
- **注意事项**：依赖 WebGPU；黑白单色不可调。
- **本机实测**：⚠️ 环境受限：ripples.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-sine-wave"></a>
#### 正弦波（Sine Wave，WebGPU 着色器）（sine-wave）

- **类型**：场景块　**来源路径**：`registry/blocks/sine-wave`
- **规格**：时长 2s　画布 1920x1080
- **用途**：黑底上一条发光的白色正弦波横向行进，线条带辉光，极简科技感；WebGPU 着色器背景，无 GSAP 时间线，循环渲染。
- **适用场景**：背景垫底、音乐可视化、教育科普、数据展示
- **不适用**：不支持 WebGPU 的环境
- **标签**：`WebGPU` `着色器` `正弦波` `辉光` `线条` `背景`
- **所需素材**：无需素材，纯着色器生成
- **依赖**：无 CDN 外链；加载本块自带 lib/shaders.iife.js（Shaders 库，MIT）；需支持 WebGPU 的浏览器
- **使用方式**：整个 HTML 合成文件（compositions/sine-wave.html）。无变量无时间线，2s 循环背景。
- **注意事项**：依赖 WebGPU；白色单色不可调。
- **本机实测**：⚠️ 环境受限：sine-wave.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-spiral"></a>
#### 黑白螺旋（Spiral，WebGPU 着色器）（spiral）

- **类型**：场景块　**来源路径**：`registry/blocks/spiral`
- **规格**：时长 2s　画布 1920x1080
- **用途**：黑底上一组粗大的黑白螺旋纹样在画面中旋转，催眠式极简图形；WebGPU 着色器背景，无 GSAP 时间线，循环渲染。
- **适用场景**：背景垫底、教育科普、社媒短视频、音乐可视化
- **不适用**：不支持 WebGPU 的环境、需要柔和低对比背景的场景
- **标签**：`WebGPU` `着色器` `螺旋` `黑白` `图案` `背景`
- **所需素材**：无需素材，纯着色器生成
- **依赖**：无 CDN 外链；加载本块自带 lib/shaders.iife.js（Shaders 库，MIT）；需支持 WebGPU 的浏览器
- **使用方式**：整个 HTML 合成文件（compositions/spiral.html）。无变量无时间线，2s 循环；高对比黑白图形，适合强风格化段落。
- **注意事项**：依赖 WebGPU；黑白高对比，压字时注意可读性。
- **本机实测**：⚠️ 环境受限：spiral.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-spiral-galaxy"></a>
#### 旋涡星系（Spiral Galaxy，WebGPU 粒子）（spiral-galaxy）

- **类型**：场景块　**来源路径**：`registry/blocks/spiral-galaxy`
- **规格**：时长 10s　画布 1920x1080
- **用途**：从外侧视角看一座旋涡星系：约 2 万颗加色混合的 GPU 精灵星点构成核球与旋臂，做真实差速旋转——内侧星体转得比外侧快，旋臂随时间逐渐缠绕而非刚性旋转；星点位置由着色器从时间直接求解，任意帧可独立渲染。星数、臂数、转速、核心亮度、星色等可调。
- **适用场景**：背景垫底、活动开场、品牌宣传、发布会、教育科普
- **不适用**：需要写实天文摄影质感的场景（程序化星系）
- **标签**：`星系` `粒子` `太空` `WebGL` `差速旋转` `背景`
- **所需素材**：无需素材，程序化生成星点
- **依赖**：GSAP 3.14.2 与 three.js 0.147（均 jsdelivr CDN）；WebGL 渲染，无图片外链
- **可编辑变量**（7）：stars=星点数量、arms=旋臂数量、rate=旋转速率、glow=核心亮度、size=星点大小、core=核心颜色、rim=边缘颜色
- **使用方式**：整个 HTML 合成文件（compositions/spiral-galaxy.html）。7 个变量：stars（星数 2000 到 40000）、arms（旋臂 2 到 8）、rate（转速 rad/s）、glow（核心亮度）、size（星点大小）、core/rim（核心与边缘颜色）。10s 内持续旋转，seek 安全。
- **注意事项**：星数调到 4 万时低端设备可能掉帧；颜色变量改变整体观感，双色调搭配需自测。
- **本机实测**：✅ 测试通过

<a id="block-strands"></a>
#### 光带交织（Strands，WebGPU 着色器）（strands）

- **类型**：场景块　**来源路径**：`registry/blocks/strands`
- **规格**：时长 2s　画布 1920x1080
- **用途**：黑底上粉色与蓝色的细长光带如丝带般交织流动，形成柔和的光线编织质感；WebGPU 着色器背景，无 GSAP 时间线，循环渲染。
- **适用场景**：背景垫底、品牌宣传、音乐可视化、活动开场
- **不适用**：不支持 WebGPU 的环境
- **标签**：`WebGPU` `着色器` `光带` `丝带` `粉蓝` `背景`
- **所需素材**：无需素材，纯着色器生成
- **依赖**：无 CDN 外链；加载本块自带 lib/shaders.iife.js（Shaders 库，MIT）；需支持 WebGPU 的浏览器
- **使用方式**：整个 HTML 合成文件（compositions/strands.html）。无变量无时间线，2s 循环背景。
- **注意事项**：依赖 WebGPU；颜色固定粉蓝组合。
- **本机实测**：⚠️ 环境受限：strands.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-stripes"></a>
#### 斜条纹（Stripes）（stripes）

- **类型**：场景块　**来源路径**：`registry/blocks/stripes`
- **规格**：时长 2s　画布 1920x1080
- **用途**：WebGPU 全屏着色器：黑白相间的斜向条纹在画面上持续横向滑动，纯图案背景，无 GSAP 时间线（data-no-timeline），整段为循环流动质感。
- **适用场景**：背景垫底、品牌宣传、社媒短视频、活动开场
- **不适用**：需要在背景上阅读大量文字的说明画面
- **标签**：`WebGPU` `着色器` `背景` `图案` `条纹` `黑白`
- **所需素材**：无需素材，纯内置着色器图形。
- **依赖**：本地 lib/shaders.iife.js（shaders.com 的 WebGPU 着色器库，随块分发，MIT）；渲染环境需支持 WebGPU。
- **使用方式**：场景块是整个 HTML 合成文件，上游安装到 compositions/stripes.html 后整体嵌入合成工程；无任何变量，条纹样式由着色器库内置，直接作背景帧使用，时长可按工程需要截取。
- **注意事项**：块带 data-requires-webgpu，渲染环境不支持 WebGPU 时会黑屏。
- **本机实测**：⚠️ 环境受限：stripes.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-sun-burst"></a>
#### 太阳光芒（Sun Burst）（sun-burst）

- **类型**：场景块　**来源路径**：`registry/blocks/sun-burst`
- **规格**：时长 2s　画布 1920x1080
- **用途**：WebGPU 全屏着色器：米白与黑色的放射状光条从画面中心呈扇形展开并缓慢旋转，复古印刷质感，无 GSAP 时间线。
- **适用场景**：背景垫底、活动开场、品牌宣传
- **不适用**：需要低调不抢眼的暗背景场景
- **标签**：`WebGPU` `着色器` `背景` `光线` `放射`
- **所需素材**：无需素材，纯内置着色器图形。
- **依赖**：本地 lib/shaders.iife.js（shaders.com 的 WebGPU 着色器库，随块分发，MIT）；渲染环境需支持 WebGPU。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/sun-burst.html 后嵌入工程；无变量，直接当旋转光芒背景使用。
- **注意事项**：需要 WebGPU 支持；米白底色较亮，压字时注意对比度。
- **本机实测**：⚠️ 环境受限：sun-burst.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-swirl"></a>
#### 漩涡流动（Swirl）（swirl）

- **类型**：场景块　**来源路径**：`registry/blocks/swirl`
- **规格**：时长 2s　画布 1920x1080
- **用途**：WebGPU 全屏着色器：橙色与蓝色两团色彩场互相卷入、流动交融，覆盖整个画面形成抽象流动渐变，无 GSAP 时间线。
- **适用场景**：背景垫底、品牌宣传、社媒短视频
- **不适用**：需要单色低干扰背景的数据画面
- **标签**：`WebGPU` `着色器` `背景` `渐变` `流动` `抽象`
- **所需素材**：无需素材，纯内置着色器图形。
- **依赖**：本地 lib/shaders.iife.js（shaders.com 的 WebGPU 着色器库，随块分发，MIT）；渲染环境需支持 WebGPU。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/swirl.html 后嵌入工程；无变量，颜色组合由着色器内置，直接当流动背景使用。
- **注意事项**：需要 WebGPU 支持；橙蓝高饱和配色较抢眼，适合短时点缀。
- **本机实测**：⚠️ 环境受限：swirl.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-vfx-liquid-background"></a>
#### 液态背景（Liquid Background）（vfx-liquid-background）

- **类型**：场景块　**来源路径**：`registry/blocks/vfx-liquid-background`
- **规格**：时长 12s　画布 1920x1080
- **用途**：三.js 细分平面（100x60 网格）顶点位移液体：三层正弦波（大慢波、斜向中波、细碎涟漪）持续起伏，两块 HTML 面板内容栅格化为贴图铺在液面上，5-7 秒波浪强度拉高时面板 A 交叉溶解为面板 B，相机轻微倾斜，随后波浪回落至完全静止。
- **适用场景**：背景垫底、发布会、品牌宣传
- **不适用**：需要严格平面文字可读性的信息版面（液面会扭动内容）
- **标签**：`html-in-canvas` `液态` `WebGL` `顶点位移` `背景`
- **所需素材**：无需图片素材；面板 A/B 的标题与文案硬编码在 HTML 中。
- **依赖**：GSAP 3.14.2 与 three.js 0.147（jsdelivr CDN）；Google Fonts：Inter；需支持 html-in-canvas 的渲染环境。
- **可编辑变量**（2）：--bg-color=背景色、--text-color=文字颜色
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/vfx-liquid-background.html 后嵌入工程；提供两个 CSS 参数（背景色/文字色），面板文案改 DOM。
- **注意事项**：registry 标注 experimental；过渡时段文字随液面明显变形，不适合密集正文。
- **本机实测**：⚠️ 环境受限：vfx-liquid-background.html: 帧无变化; 无任何文件呈现动画证据（依赖 three.js WebGL 渲染（源码引 three@0.147），无头软件渲染下 WebGL 不可用，画布静止）

<a id="block-voronoi"></a>
#### 沃罗诺伊细胞（Voronoi）（voronoi）

- **类型**：场景块　**来源路径**：`registry/blocks/voronoi`
- **规格**：时长 2s　画布 1920x1080
- **用途**：WebGPU 全屏着色器：品红色沃罗诺伊细胞铺满画面，细胞中心发蓝光并缓慢漂移、边界不断重组变形，抽象生物质感背景，无 GSAP 时间线。
- **适用场景**：背景垫底、发布会、品牌宣传、科技感开场
- **不适用**：需要低饱和干净背景的数据画面
- **标签**：`WebGPU` `着色器` `背景` `图案` `细胞` `voronoi`
- **所需素材**：无需素材，纯内置着色器图形。
- **依赖**：本地 lib/shaders.iife.js（shaders.com 的 WebGPU 着色器库，随块分发，MIT）；渲染环境需支持 WebGPU。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/voronoi.html 后嵌入工程；无变量，直接当动态背景使用。
- **注意事项**：需要 WebGPU 支持；品红+蓝配色强烈。
- **本机实测**：⚠️ 环境受限：voronoi.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-worley-noise"></a>
#### Worley 噪声细胞（Worley Noise）（worley-noise）

- **类型**：场景块　**来源路径**：`registry/blocks/worley-noise`
- **规格**：时长 2s　画布 1920x1080
- **用途**：WebGPU 全屏着色器：单色 Worley 噪声细胞场缓慢漂移，细胞中心亮、边缘暗，形成柔和的有机纹理背景，无 GSAP 时间线。
- **适用场景**：背景垫底、品牌宣传、教育科普
- **不适用**：需要彩色视觉焦点的画面（本块为单色纹理）
- **标签**：`WebGPU` `着色器` `背景` `纹理` `噪声` `细胞` `单色`
- **所需素材**：无需素材，纯内置着色器图形。
- **依赖**：本地 lib/shaders.iife.js（shaders.com 的 WebGPU 着色器库，随块分发，MIT）；渲染环境需支持 WebGPU。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/worley-noise.html 后嵌入工程；无变量，直接作低干扰动态纹理背景。
- **注意事项**：需要 WebGPU 支持。
- **本机实测**：⚠️ 环境受限：worley-noise.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-yt-lcd-background"></a>
#### 扫描线展板背景（Scanline Board Background）（yt-lcd-background）

- **类型**：场景块　**来源路径**：`registry/blocks/yt-lcd-background`
- **规格**：时长 10s　画布 1920x1080
- **用途**：纸质展板质感背景：CSS 生成的扫描线整面缓慢漂移，可选像素网格与静态颗粒叠加；中央展示文字带红/蓝色差棱边（prism 副本），以重模糊对焦方式入场并保持轻微呼吸模糊，标题成分为创作者频道版式。
- **适用场景**：背景垫底、标题字幕、社媒短视频
- **不适用**：需要干净无纹理的现代简约背景
- **标签**：`背景` `纹理` `创作者` `扫描线` `颗粒`
- **所需素材**：无需素材；标题/副标题/配色/方案在 HTML 内 CONFIG 中改。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；系统字体栈，无外链字体。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/yt-lcd-background.html 后嵌入工程；无注册变量，CONFIG 控制标题、副标题、明暗方案、模糊量、棱边、网格与扫描线漂移开关。
- **注意事项**：CONFIG 为 HTML 内硬编码；扫描线漂移为持续性氛围动画，无叙事节点。
- **本机实测**：✅ 测试通过

### 组件（9）

<a id="component-aurora-drift"></a>
#### 极光漂移背景（aurora-drift）

- **类型**：组件　**来源路径**：`registry/components/aurora-drift`
- **规格**：时长 4s
- **用途**：三块超尺寸、重模糊的强调色极光光场在深色底上缓慢漂移，上方压一层浅晕影；相位代理在整个时长内恰好走完一个正弦周期，且相位 2π 归一化到 0，保证 t=0 与 t=duration 完全同姿态——精确无缝的环境循环；加长挂载只拉长这一个氛围周期，不改运动速率。
- **适用场景**：背景垫底、品牌宣传、发布会、播客访谈
- **不适用**：需要前景主体被强光聚焦的高对比场景、需要随节拍脉动的背景（用 beat-pulse-background）
- **标签**：`background` `aurora` `gradient` `ambient` `loopable`
- **所需素材**：无需素材，纯内置渐变光场。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **可编辑变量**（2）：accent=派生极光色相的强调色 green/blue/violet、mood=基底亮度与光场强度 deep/bright
- **使用方式**：挂载式：安装为 compositions/components/aurora-drift.html，宿主用 class="clip" 的 div + data-composition-src 指向它，垫在最底层轨道（data-track-index 靠后），data-duration 即循环长度；变量用 data-variable-values JSON 传入。
- **注意事项**：无声；IN/OUT 为 0、全程即 HOLD，只拉长周期不改变运动曲线。
- **本机实测**：✅ 测试通过

<a id="component-beat-pulse-background"></a>
#### 节拍脉动背景（beat-pulse-background）

- **类型**：组件　**来源路径**：`registry/components/beat-pulse-background`
- **规格**：时长 4s
- **用途**：深色强调色背景按外部提供的节拍时刻表脉动：每个保留的节拍触发一次快速增亮的辉光/饱和度攻击与较慢衰减，脉动克制到能承载前景内容、不似频闪；节拍是传入数据而非音频分析，时长延长只扩展 HOLD、不改变节拍时刻本身。
- **适用场景**：背景垫底、社媒短视频、活动开场、电商带货
- **不适用**：没有明确节拍表的场景（脉冲会显得无因）、需要强烈频闪夜店风的场合（subtle 档刻意克制）
- **标签**：`background` `beat` `pulse` `rhythmic` `reactive`
- **所需素材**：无需素材；需要一份以秒为单位的节拍时刻表（可与音乐对齐后填入）。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **可编辑变量**（3）：beats=逗号分隔的节拍秒数（默认 0.5-3.5 每 0.5s）、accent=脉冲色系 green/blue/violet、intensity=强度 subtle/club
- **使用方式**：挂载式：安装为 compositions/components/beat-pulse-background.html，宿主用 class="clip" 的 div + data-composition-src 垫在底层轨道，data-duration 覆盖整段音乐；节拍经 data-variable-values 的 beats 字段传入（逗号分隔秒数，非法项忽略、数值钳制到时长内）。
- **注意事项**：无声：节拍为纯数据，不含音频分析；密集高频节拍请确认不致闪烁不适。
- **本机实测**：✅ 测试通过

<a id="component-dynamic-grid"></a>
#### 动态网格背景（dynamic-grid）

- **类型**：组件　**来源路径**：`registry/components/dynamic-grid`
- **用途**：粘贴式动态网格背景：半透明网格线（双向 repeating linear-gradient）铺满场景，宿主按 recipe 缓慢滚动 --hf-grid-x/y（如6秒平移一个格距、ease:none）形成无尽漂移的坐标纸感；格距可选细44px/标准72px/粗112px，线宽1-3px，线色中性白或品牌三色。
- **适用场景**：背景垫底、数据展示、教育科普、产品介绍
- **不适用**：需要具体画面内容的背景、暖调或自然质感的内容
- **标签**：`背景` `网格` `ui` `SaaS`
- **所需素材**：无需素材，纯 CSS 网格。
- **依赖**：片段本体无外部依赖；滚动动画由宿主 GSAP 按内置 recipe 驱动。
- **可编辑变量**（3）：density=格距(fine/standard/coarse)、weight=线宽(hairline/standard/bold)、tone=线色(neutral/green/blue/violet)
- **使用方式**：粘贴式片段：作为场景子元素放入宿主合成，宿主 GSAP timeline 按文件内 recipe 驱动 --hf-grid-x/y/opacity；JS 把 data-variable-values 变量写为 CSS 自定义属性。
- **注意事项**：宿主不跑滚动 recipe 时为静态网格。
- **本机实测**：✅ 测试通过

<a id="component-grain-field"></a>
#### 颗粒点田（grain-field）

- **类型**：组件　**来源路径**：`registry/components/grain-field`
- **规格**：时长 4s
- **用途**：一层清晰可见的点状颗粒田在深色微光渐变底上缓慢漂移：点阵尺寸/间距由密度档决定，点色与底色晕染同一 accent；漂移按整段时长恰好一个正弦周期执行、端点相位归零（首尾帧完全一致，可无缝循环）。点径刻意保持肉眼可辨，读作设计过的表面而非噪点。
- **适用场景**：背景垫底、品牌宣传、社媒短视频、播客访谈
- **不适用**：前景信息不可被干扰的画面（点阵可辨识）、写实摄影风内容
- **标签**：`背景` `颗粒` `点阵` `环境动效` `可循环`
- **所需素材**：无需素材，纯内置点阵。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（2）：density=点阵密度(fine/coarse)、accent=点与底晕颜色(green/blue/violet)
- **使用方式**：snippet 安装到 compositions/components/grain-field.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入；任意时长都恰好一个漂移周期。
- **注意事项**：无进出段（IN=OUT=0）；点为装饰性可辨颗粒，不适合放在文字正后方。
- **本机实测**：✅ 测试通过

<a id="component-mesh-gradient-bg"></a>
#### 网格渐变背景（mesh-gradient-bg）

- **类型**：组件　**来源路径**：`registry/components/mesh-gradient-bg`
- **用途**：粘贴式网格渐变背景：三层大半径径向渐变色斑叠成 mesh gradient 质感，外加一道高光点与若干漂浮微粒；官方 recipe 用4s sine.inOut 缓移三层色斑中心坐标（--hf-x1..y3）、3s 平移高光、微粒以函数式目标值错峰漂移淡入——低频流动的极光布背景；颜色与层数改粘贴进去的 CSS。
- **适用场景**：背景垫底、品牌宣传、发布会、社媒短视频
- **不适用**：前景有怕干扰的锐利内容、写实摄影风
- **标签**：`背景` `渐变` `mesh` `氛围`
- **所需素材**：无需素材，纯 CSS 渐变。
- **依赖**：片段本体无外部依赖；动画由宿主 GSAP 按内置 recipe 驱动。
- **使用方式**：粘贴式片段：markup+CSS 粘进宿主合成作为背景层，宿主 GSAP timeline 按文件内 recipe 驱动 --hf-* 变量。
- **注意事项**：无自动动画、无变量；色板写死在 CSS 中，换色需改安装副本。
- **本机实测**：✅ 测试通过

<a id="component-overwhelm-surround"></a>
#### 过载围拢（overwhelm-surround）

- **类型**：组件　**来源路径**：`registry/components/overwhelm-surround`
- **用途**：任务、标签页、@提醒、通知气泡等芯片从画面四缘加速飞入，围拢中央一个保持静止的主体（默认文字 You，可清空只留形状），把信息过载变成空间化的压力：中央不动，四周越挤越满；HOLD 期人群在峰值密度刻意冻结，结尾整个压力场一次干净淡出释放。芯片数量与压迫强度可调。
- **适用场景**：社媒短视频、口播讲解、背景垫底、招聘
- **不适用**：只营造压迫氛围，芯片是匿名占位不传递具体任务语义；需要展示具体消息内容时另建。
- **标签**：`overwhelm` `pressure` `notifications` `agitate` `surround`
- **所需素材**：无需素材，纯内置芯片与中心主体；中心文字可自定义（空串隐藏）。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（3）：count=飞入芯片数量（8-24）、centerLabel=中心主体文字（默认 You，空串隐藏）、intensity=压迫强度（0.5-2，越高休息环越近、行程越短）
- **使用方式**：挂载式子合成：安装到 compositions/components/overwhelm-surround.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入。
- **注意事项**：入场固定 2.2s 加速级联，无同步点；裁短时长会压缩级联节奏。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-radial-surround"></a>
#### 环形包围（问题铺垫）（radial-surround）

- **类型**：组件　**来源路径**：`registry/components/radial-surround`
- **用途**：一圈细边标签芯片在椭圆环上围绕中心主体错峰落位（缩放+淡入、power3.out 无过冲），开启 close_in 后整环向中心收拢、画面边缘暗角同步压暗，中央主体（默认令牌卡，文字可换）始终不动——被包围而非被推近；芯片最多 12 枚，入场时刻可经 cues 对齐口播。
- **适用场景**：口播讲解、背景垫底、社媒短视频、教育科普
- **不适用**：芯片是匿名标签骨架，不能承载真实截图/富内容；中央内容复杂时应替换 data-slot="center" 槽或自建。
- **标签**：`surround` `problem-setup` `chips` `pressure` `ring`
- **所需素材**：准备中心标签与芯片标签文字（如 Docs,Tickets,Dashboards…）；可选替换中心槽内容。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（6）：center_label=中心主体文字（默认 Your team）、chips=环绕芯片标签（逗号分隔，最多 12）、close_in=是否向内合拢（true 收拢+边缘压暗 / false 保持宽环）、cues=各芯片入场秒数（逗号分隔，空用 0.3s 级联）、accent=中心卡色调（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：挂载式子合成：安装到 compositions/components/radial-surround.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入；换中心主体：在安装副本 data-slot="center" 内放自定义子元素（有子元素时不生成默认卡）。
- **注意事项**：默认收敛在约 4.5s 完成，cues 与收敛窗口都会被钳制不越界；时长紧张时入场起点自动压缩但收敛窗口优先保留。
- **本机实测**：✅ 测试通过

<a id="component-scroll-feed"></a>
#### 末日刷屏信息流（scroll-feed）

- **类型**：组件　**来源路径**：`registry/components/scroll-feed`
- **用途**：末日刷屏循环：一列内容各异（索引运算变化尺寸/条数）的骨架帖子卡向上滚动，每卡一次拇指快 flick——急起、power3 衰减、停顿阅读——两张低透明度拖尾副本营造运动模糊；列回收无缝循环，doom/frantic 两档节奏（frantic 同时长滚更多卡）。cues 可改为每 cue 恰好前进一张卡的步进节奏。
- **适用场景**：背景垫底、社媒短视频、口播讲解
- **不适用**：卡片为匿名骨架，不能承载真实帖子/证言内容（官方 avoid_when）；循环保证仅在 cues 为空且 exit=none 时成立。
- **标签**：`scroll` `feed` `loop` `agitation` `doomscroll`
- **所需素材**：无需素材，纯内置骨架卡；无需文字（卡片为线条占位）。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（4）：speed=滚动节奏（doom 末日 / frantic 狂乱）、card_count=单循环卡片数（4-10）、cues=逐卡推进时刻（秒，逗号分隔；空=连续 flick 循环）、exit=退场方式（none/fade/up）
- **使用方式**：挂载式子合成：安装到 compositions/components/scroll-feed.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入；作为'问题铺垫'垫底时建议 exit=none 且 cues 留空以保循环。
- **注意事项**：IN/OUT 默认 0 长度，首末帧循环兼容；一旦填 cues 或启用 exit 就放弃循环保证。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据; 存在JS错误（片段为宿主驱动形态（独立解包后报语法/依赖错误），需完整运行时验证）

<a id="component-vignette"></a>
#### 电影感暗角（vignette）

- **类型**：组件　**来源路径**：`registry/components/vignette`
- **用途**：电影感径向暗角覆盖层：纯 CSS radial-gradient 使四角按 --vignette-color（默认 rgba(0,0,0,0.7)）变暗、透明中心默认止于 45%、终色止于 100%，形状可选 ellipse/circle；默认 z-index 90、pointer-events none，盖在全帧内容之上不阻挡交互（与 grain-overlay 的 z-100 分层约定配合）。无时间线、无变量、无动画，是纯静态叠加。
- **适用场景**：背景垫底、口播讲解、品牌宣传、新闻播报
- **不适用**：需要动态暗角呼吸或跟踪主体的场合、需要提亮而非压暗边缘的场合
- **标签**：`暗角` `覆盖层` `电影感` `氛围`
- **所需素材**：无需素材，纯 CSS 渐变；按需调四个 CSS 变量。
- **依赖**：无外部依赖（纯 CSS）。
- **使用方式**：组件作为 snippet 安装到 compositions/components/vignette.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。该组件是覆盖层片段：粘进合成的定位舞台内铺满视口，通过 --vignette-color/--vignette-size/--vignette-edge/--vignette-shape 自定义；无 clip 时间线，不需要变量 JSON。
- **注意事项**：默认 z-index 90：与 grain-overlay（100）等叠层共存时注意层级约定；无动画，需动效自行补间。
- **本机实测**：✅ 测试通过

## 微交互组件（41）

### 场景块（1）

<a id="block-gooey-split"></a>
#### 黏液分裂图标动画（gooey-split）

- **类型**：场景块　**来源路径**：`registry/blocks/gooey-split`
- **规格**：时长 4.7s　画布 1920x1080
- **用途**：黄色底上的 SVG 黏液（gooey）元动画：一个圆点先分裂成带粘连颈部的三点菜单（SVG blur+alpha 阈值滤镜），三点再旋转收拢成一个漩涡标志——旋转全程叠加方向性快门运动模糊（子帧采样真实轨迹，拖影跟随旋转方向），随后破回三点、颈部拉伸并合并回一个点；过程中浅色圆角 tile 淡入淡出提示。CustomEase 自定义缓动。
- **适用场景**：产品介绍、教程演示、社媒短视频
- **不适用**：作为通用素材叠加（内容固定）
- **标签**：`effect` `gooey` `metaball` `motion-blur` `morph` `logo`
- **所需素材**：无需素材，纯内置 SVG 图形演示。
- **依赖**：GSAP 3.14.2（jsdelivr CDN） + GSAP CustomEase（jsdelivr CDN）
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/gooey-split.html）。无变量，展示的是“点→菜单→旋涡标→合并”的完整演示；复用其 gooey 滤镜与运动模糊机制需改源码中的点位与缓动。时长 4.7s 固定。
- **注意事项**：演示型组件，换品牌图形需改源码。
- **本机实测**：✅ 测试通过

### 组件（40）

<a id="component-arc-motion-path"></a>
#### 弧线运动路径（arc-motion-path）

- **类型**：组件　**来源路径**：`registry/components/arc-motion-path`
- **规格**：画布 760×430（CSS 固定场景）
- **用途**：760×430 演示场景：中央深色圆角核心块，两条浅色虚线弧形 SVG 路径横贯画面；两枚带圆点的标签芯片（Plan、Render）分别沿两条路径飞行——MotionPathPlugin 将芯片对齐路径并 autoRotate 随切线转向（第一枚 power1.inOut 2.4s 全程，第二枚 sine.inOut 2.1s、延迟 0.25s 且只走路径 0.1→0.92 段），演示把标注沿弧线运送到位的基础运动原语。
- **适用场景**：产品介绍、教程演示、卖点强调
- **不适用**：不需要沿路径运动的简单位移（直接 tween 位移更轻）、Three.js 等 3D 路径场景（本组件是 2D SVG 路径）
- **标签**：`motionpath` `gsap-plugin` `advanced-motion` `callout`
- **所需素材**：无需素材，纯内置占位芯片与路径；芯片标签文字需改源码。
- **依赖**：GSAP 3.15.0 + MotionPathPlugin（均经 jsdelivr CDN）
- **使用方式**：粘贴式高级原语：复制 markup+CSS 进合成，在自己的 paused GSAP timeline 里对 .chip-a/.chip-b 调 motionPath tween（片段注释含参考写法）；可按 registry 安装到 compositions/components/arc-motion-path.html 后引用。
- **注意事项**：MotionPathPlugin 必须先 registerPlugin；路径 id 与芯片类名写死，替换内容需同步改选择器。
- **本机实测**：✅ 测试通过

<a id="component-badge-pop"></a>
#### 通知徽标弹出（badge-pop）

- **类型**：组件　**来源路径**：`registry/components/badge-pop`
- **用途**：一枚白色铃铛圆角按钮先从下方 18px 淡入落位（power2.out 0.34s），随后红色计数徽标从 scale 0 以 back.out(2.4) 弹性爆出（0.42s），并在 1.15s 处做一次 1.18 倍 yoyo 脉冲强调；铃铛用内置 SVG 线条绘制，徽标文字可自定义，模拟 app 通知角标的弹性出现。
- **适用场景**：产品介绍、社媒短视频、教程演示
- **不适用**：需要连续多条通知堆叠的场景、作为画面主视觉（它是小尺寸微交互道具）
- **标签**：`badge` `notification` `microinteraction` `bell`
- **所需素材**：无需素材，纯内置 SVG 铃铛与徽标；准备徽标文字（最多 4 字符，如 3、99+、NEW）。
- **依赖**：GSAP 3.14.2（demo 经 jsdelivr CDN 加载）
- **可编辑变量**（3）：count=徽标文字（最多 4 字符）、accent=徽标色系 red/blue/green/violet（非红走主题 token）、surface=按钮与描环明暗 light/dark
- **使用方式**：粘贴式组件：复制 markup+CSS+script 进合成，demo 时间线为参考配方（按钮入场 0.35s、徽标弹出 0.7s、脉冲 1.15s），驱动自己的 paused timeline；变量由脚本读取后写入自定义属性与徽标文字。
- **注意事项**：无内置时间线与时长声明；徽标默认红色为通知惯例，其他三色回落到墨色。
- **本机实测**：✅ 测试通过

<a id="component-card-resize"></a>
#### 卡片展开（card-resize）

- **类型**：组件　**来源路径**：`registry/components/card-resize`
- **用途**：transitions.dev 风卡片变形：330×132 紧凑卡片（缩略图+标题+副文）从下方 24px、透明中淡入，并以 power3.inOut 0.68s 展开为 560×210 详情面板，随后正文段落再上浮淡入（0.28s）；缩略图板、明暗表面与投影海拔均可配置，布局动画只动宽高与透明度。
- **适用场景**：产品介绍、教程演示、数据展示、新闻播报
- **不适用**：需要真实图片缩略图的场景（内置为墨色纹理板）、需要卡片间堆叠轮换的场景
- **标签**：`card` `layout` `expand` `microinteraction`
- **所需素材**：无需素材：缩略图为内置墨色板（可换 ember 档的地平线+圆盘照片示意纹）；卡片文案需改 markup。
- **依赖**：GSAP 3.14.2（demo 经 jsdelivr CDN 加载）
- **可编辑变量**（3）：surface=卡面配色 paper/ink、accent=缩略图处理 ocean（素板）/forest（细斜纹）/ember（照片示意纹）、elevation=投影海拔 flat/raised/floating
- **使用方式**：粘贴式组件：复制 markup+CSS+script 进合成，demo 时间线给出参考（0.35s 起展开、0.82s 段落浮入），驱动自己的 paused timeline；变量由脚本写入 CSS 自定义属性。
- **注意事项**：accent 三档名字沿用旧色系命名但渲染皆为无彩色墨阶（刻意的单色占位策略）；无内置时间线。
- **本机实测**：✅ 测试通过

<a id="component-cursor-annotate"></a>
#### 标注笔光标（cursor-annotate）

- **类型**：组件　**来源路径**：`registry/components/cursor-annotate`
- **规格**：时长 2.95s
- **用途**：一支马克笔滑入画面到目标区域，落笔后手绘一个标注——松圈、下划线或箭头（三选一），笔迹以锥形马克笔触呈现（慢处粗、快处细），且墨迹严格在笔尖下方按同一路径长度揭示；画完抬笔、侧步离开标注区保持画面，最后 0.35s 退场；默认总长 2.95s，短宿主各拍等比压缩。
- **适用场景**：教程演示、产品介绍、卖点强调、教育科普
- **不适用**：需要几何精确框选标注的场景（手绘感是刻意的）、一幅画面要标多处（一次一笔一标）
- **标签**：`cursor` `pen` `annotation` `draw-on` `highlight`
- **所需素材**：无需素材：笔与墨迹为内置绘制；准备标注区域坐标（宿主画框百分比）与墨色。
- **依赖**：GSAP 3.14.2（demo 经 jsdelivr CDN 加载）
- **可编辑变量**（6）：shape=标注形状 circle/underline/arrow、color=墨色、target_x=标注区左缘（宿主框百分比）、target_y=标注区上缘、target_w=标注区宽、target_h=标注区高
- **使用方式**：挂载式：安装为 compositions/components/cursor-annotate.html，宿主用 class="clip" 的 div + data-composition-src 指向它叠在被标注画面上方，配 data-start/data-duration/data-track-index；变量用 data-variable-values JSON 传入；registry 声明 ink-down（0.7s）与 ink-done（1.8s）sync 点。
- **注意事项**：区域坐标按宿主画框百分比，需先确认目标在画面中的位置；无音效事件。
- **本机实测**：✅ 测试通过

<a id="component-dart-cursor"></a>
#### 飞镖光标（dart-cursor）

- **类型**：组件　**来源路径**：`registry/components/dart-cursor`
- **规格**：时长 3.6s
- **用途**：一枚粗描边箭头形飞镖光标的完整表演：从画面外指定边俯冲入场，以大于1的缩放自镜头纵深扑向落点，飞行中机头实时转向速度方向、并按行进方向拉伸 SVG 高斯模糊形成运动模糊拖尾；沿二次贝塞尔弧线落在第一个点按压一次（挤压变形），再滑弧到第二个落点再按一次，最后加速甩出画面。默认3.6s，时长不足各拍等比压缩。
- **适用场景**：教程演示、产品介绍、口播讲解、卖点强调
- **不适用**：需要拟真系统光标的界面演示（这是夸张的表演性箭头）、安静克制的内容
- **标签**：`光标` `指针` `点击` `运动模糊` `景深`
- **所需素材**：无需素材（内置SVG箭头光标）；两个点击落点用宿主盒百分比坐标指定。
- **依赖**：片段本体不含 script 标签，GSAP 由宿主页面提供（演示页经 jsdelivr 加载 gsap 3.14.2）；无字体与外部素材。
- **可编辑变量**（8）：tone=光标配色(dark/light)、target_x=第一个点击落点X(%)、target_y=第一个点击落点Y(%)、target2_x=第二个点击落点X(%)、target2_y=第二个点击落点Y(%)、enter_from=进入边(left/right/top/bottom)、exit_to=离开边(left/right/top/bottom)、blur=运动模糊强度0-1.5
- **使用方式**：snippet 安装到 compositions/components/dart-cursor.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。
- **注意事项**：不提供内容槽位；落点按挂载盒百分比换算，宿主缩放舞台时坐标仍按盒比例生效。
- **本机实测**：✅ 测试通过

<a id="component-drift-hold"></a>
#### 微漂移保持（drift-hold）

- **类型**：组件　**来源路径**：`registry/components/drift-hold`
- **规格**：时长 4s
- **用途**：居中内容卡整段永不完全静止：亚度级旋转（约0.6度）、克制的缩放呼吸与一道缓慢斜向扫过的高光各按一个完整正弦周期运行，端点相位显式归零保证首帧等于末帧（可无缝循环）；whisper 档把三组振幅再压小。卡片本身只有一行标签文字。
- **适用场景**：口播讲解、品牌宣传、背景垫底、卖点强调
- **不适用**：需要明确入场/退场动画的段落（IN=OUT=0，只有持续微动）、作为信息密集载体
- **标签**：`环境动效` `漂移` `保持` `可循环`
- **所需素材**：只需变量填卡片文字；无需素材。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（2）：text=卡片文字、intensity=摆动强度(whisper/standard)
- **使用方式**：snippet 安装到 compositions/components/drift-hold.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）；任意时长都恰好一个完整周期。
- **注意事项**：无独立进出段，切换交给宿主帧根；整段持续微动，不适合要求完全静止的画面。
- **本机实测**：✅ 测试通过

<a id="component-focus-rack"></a>
#### 焦点变焦（rack）（focus-rack）

- **类型**：组件　**来源路径**：`registry/components/focus-rack`
- **规格**：时长 3.5s
- **用途**：两张不同景深的卡片：A 卡初始清晰放大在前景（微旋转-3度），B 卡失焦模糊、压暗缩在后方；0.62s 处一次0.7s的焦点变焦——模糊、亮度、缩放、位移与旋转同步交换，焦点干净地移到 B 卡；HOLD 期间两卡以极小反向位移维持景深感，最后整体淡出。
- **适用场景**：产品介绍、卖点强调、教程演示、口播讲解
- **不适用**：两个以上焦点的场景（只有一次 rack）、需要自定义卡片内容的场合（内置 Workspace 线框卡）
- **标签**：`相机` `焦点` `景深` `parallax` `强调`
- **所需素材**：只需变量填两卡标题文字；卡内其余为内置骨架线。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（3）：label_a=前景卡A标题、label_b=后景卡B标题、accent=焦点高亮色(green/blue/violet)
- **使用方式**：snippet 安装到 compositions/components/focus-rack.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入；挂载时长不足时固定段等比压缩。
- **注意事项**：固定一次 rack（0.7s），卡片版式固定不可塞自定义内容。
- **本机实测**：✅ 测试通过

<a id="component-focus-swap"></a>
#### 焦点对调（focus-swap）

- **类型**：组件　**来源路径**：`registry/components/focus-swap`
- **规格**：时长 1.5s
- **用途**：两张并排卡片间的注意力交接：0.2s可读停顿后，0.7s内失焦卡缩到0.92、按 blurPx 模糊、降到 dim 透明度，同时另一卡放大回1、变清晰、不透明度回1，两边同步完成一次干净的焦点对调，随后定格不动；可指定最终焦点在 A 还是 B。
- **适用场景**：产品介绍、教程演示、数据展示、口播讲解
- **不适用**：两卡都需保持可读对比的版面（失焦卡会被模糊压暗）
- **标签**：`focus` `blur` `注意力` `UI道具`
- **所需素材**：卡片文案为内置示例（Shape the idea/Ship the result），使用时改安装副本内容。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（3）：focus=最终聚焦的卡(a/b)、blurPx=失焦模糊像素0-20、dim=失焦不透明度0-1
- **使用方式**：snippet 安装到 compositions/components/focus-swap.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入。
- **注意事项**：无退场（exit 概念不存在，切镜交给宿主）；卡内文字为写死示例，需改安装副本。
- **本机实测**：✅ 测试通过

<a id="component-gesture-tap"></a>
#### 指尖点按手势（gesture-tap）

- **类型**：组件　**来源路径**：`registry/components/gesture-tap`
- **规格**：时长 3s
- **用途**：内置手机资料卡场景：拇指接触圆在胶囊按钮上方淡现，垂直下压（按钮压暗缩小到0.93），松开瞬间按钮以 back.out 弹回并切换为 accent 底色与新标签（如 Follow→Following），一圈响应脉冲扩散，接触圆上浮消散；标签交换、accent 填色与脉冲共享同一松开时间戳——按下即响应。HOLD 期间卡片轻微漂浮，最后干净淡出。
- **适用场景**：产品介绍、教程演示、电商带货、社媒短视频
- **不适用**：非移动端交互演示、需要真实截图UI的场景（卡片是内置重建的资料卡）
- **标签**：`手势` `tap` `交互` `UI道具`
- **所需素材**：只需变量填按钮前后文案；卡片头像/姓名为内置占位。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（3）：tap_label=按压前按钮文字、response_label=松开后按钮文字、accent=响应色(green/blue/violet)
- **使用方式**：snippet 安装到 compositions/components/gesture-tap.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入；挂载时长不足时进出段等比压缩。
- **注意事项**：手机卡内容固定（内置资料卡），只能换按钮文案与颜色。
- **本机实测**：✅ 测试通过

<a id="component-gloss-sweep"></a>
#### 高光扫过徽章（gloss-sweep）

- **类型**：组件　**来源路径**：`registry/components/gloss-sweep`
- **规格**：时长 2.5s
- **用途**：一枚紧凑徽章卡从上方5cqh以 expo.out 克制砸落（1.06→1缩放），随后一道按 sweep_angle 角度倾斜的镜面高光斜扫过卡面一次后熄灭，之后完全静止——庆祝感全部来自这一道高光；无脉冲、无彩带、无退场。
- **适用场景**：卖点强调、电商带货、活动开场、品牌宣传
- **不适用**：需要持续庆祝动效的场合、卡片需要复杂内容的场景
- **标签**：`高光` `徽章` `卡片` `payoff` `庆祝`
- **所需素材**：只需变量填徽章文字（如 Pro/Studio）。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（3）：text=徽章文字、accent=配色(green/blue/violet 内置表面+描边色板)、sweep_angle=高光角度-60~60度
- **使用方式**：snippet 安装到 compositions/components/gloss-sweep.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入；时长不足时落定与扫光段压缩。
- **注意事项**：落定后死静止（无退场）；高光只扫一次。
- **本机实测**：✅ 测试通过

<a id="component-hw-arrow"></a>
#### 手绘箭头（hw-arrow）

- **类型**：组件　**来源路径**：`registry/components/hw-arrow`
- **用途**：手绘标注工具件：一枚手工抖动的箭头被画出来（hwDrawOn 沿笔速缓动做 dash 描边），三种姿态 straight 直线/gentle 缓弯/swoop 大弧由种子抖动数学生成；笔触走四档纹理矩阵 plain 素描/soft 轻模糊/sharp 干马克笔微dash/spray 确定性喷点（后两者经蒙版克隆上色，纹理本身不动）；箭头到达时头部沿行进方向拉伸脉冲并以弹簧回弹；停留期间以 hwBoil 做手绘沸腾抖动（每3帧重摆，off/calm/lively）。宿主把片段内 helper 复制进自己脚本，包一层定位容器后 hwArrowBuild+hwArrowOn/hwArrowOff 接线。
- **适用场景**：教程演示、教育科普、口播讲解、产品介绍
- **不适用**：精确几何制图（箭头路径带种子抖动）、只挂 HTML 不复制 helper 的用法（不会动）
- **标签**：`handwritten` `标注` `箭头` `overlay`
- **所需素材**：无需素材；箭头颜色/粗细经 --hw-arrow-color/--hw-arrow-w CSS 变量控制。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）；Caveat 手写字体经本地 woff2 资产（assets/fonts/Caveat-700-latin.woff2）加载。
- **可编辑变量**（3）：arrowStyle=箭头姿态(构建期变体: straight/gentle/swoop)、strokeType=笔触纹理(plain/soft/sharp/spray)、boil=沸腾抖动档(off/calm/lively)
- **使用方式**：工具件（非模板挂载）：把片段内 CSS+markup 模式与全套 helper（hwOnUpdate/hwHash/hwBoil/hwBoilPose/springEase/hwStrokeApply/hwDrawOn/hwArrowBuild/hwArrowOn/hwArrowOff）复制进宿主脚本，宿主在自己的 timeline 上按位置接线；片段注册的 timeline 仅为自演示。
- **注意事项**：以上为构建期 CONFIG 变体（hwArrowBuild opts），不是 data-variable-values 运行时变量；必须复制 helper 才能工作。
- **本机实测**：✅ 测试通过

<a id="component-hw-boil"></a>
#### 手绘沸腾工具箱（hw-boil）

- **类型**：组件　**来源路径**：`registry/components/hw-boil`
- **用途**：手绘工具箱核心件：一套 seek 安全的沸腾与笔触 helper——hwBoil(tl,target,opts) 让任意标注元素每 N 帧重摆一次（frameDrop 3-4=经典 boiling，1=狂躁；姿态来自量化时间+种子哈希，任意 seek 顺序结果一致）；hwWobbleEllipse 生成抖动椭圆路径；hwPenEase 曲率自适应笔速缓动；hwStrokeTypes/hwStrokeApply/hwDrawOn 实现四档笔触纹理（plain/soft/sharp 干马克 dash/spray 种子喷点；纹理化笔触经蒙版克隆 draw-on，纹理永不动画）。控件 boil/strokeType 映射到各 helper 的成对参数；自演示画了一枚抖动椭圆标注。
- **适用场景**：教程演示、教育科普、口播讲解
- **不适用**：想要整体即插即用动画的人（这是给宿主脚本用的 helper 库）
- **标签**：`handwritten` `boiling` `笔触` `工具库`
- **所需素材**：无需素材。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）；Caveat 字体经本地 woff2 资产。
- **可编辑变量**（2）：boil=沸腾档(构建期变体: off/calm/lively)、strokeType=笔触纹理(plain/soft/sharp/spray)
- **使用方式**：工具件：把片段内 helper 复制进宿主脚本，按位置接线，例如 hwBoil(tl,#my-annotation,{amp,rot,frameDrop,seed}) 与 hwStrokeApply+hwDrawOn 的笔触管线；控件经 hwBoilPose(tl,target,CONFIG.boil) 映射。
- **注意事项**：构建期变体而非运行时变量；helper 必须复制进宿主脚本；sharp/spray 经蒙版克隆实现，同一 id 前缀需唯一。
- **本机实测**：✅ 测试通过

<a id="component-hw-box-label"></a>
#### 手绘框标签（hw-box-label）

- **类型**：组件　**来源路径**：`registry/components/hw-box-label`
- **用途**：手绘圆角框+马克笔标签（地图标注风）：框线用 hwWobbleRect 抖动生成、按四档笔触纹理 draw-on 画出（entrance=draw），标签在框上方或框内居中淡入；或选 drop 入场——整框落下并以 hwImpactSquash 做体积真实的接触压扁、标签反向缩放保持净 identity，随后弹簧回弹（springEase）；停留期间沸腾抖动，hwBoxOff 收场。宿主复制 helper 后 hwBoxBuild(#box,{seed,label})+hwBoxOn/hwBoxOff 接线。
- **适用场景**：教程演示、教育科普、数据展示、口播讲解
- **不适用**：需要精确矩形框的图示（抖动手绘风）、不复制 helper 的挂载
- **标签**：`handwritten` `标注` `手绘框` `地图标签`
- **所需素材**：无需素材；标签文字经 hwBoxBuild opts 的 label 传入。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）；Caveat 字体经本地 woff2 资产。
- **可编辑变量**（4）：entrance=入场方式(构建期变体: draw/drop)、strokeType=笔触纹理(plain/soft/sharp/spray)、labelPos=标签位置(above/inside)、boil=沸腾档(off/calm/lively)
- **使用方式**：工具件：复制片段内包装结构（定位容器>deform>boil>svg+标签）、CONFIG 块与 helper 进宿主脚本，hwBoxBuild/hwBoxOn/hwBoxOff 按位置接线；多实例可用 opts 覆写控件值。
- **注意事项**：构建期 CONFIG 变体；drop 入场的行程与时长由体积推导，不暴露原始 tween 参数。
- **本机实测**：✅ 测试通过

<a id="component-hw-callout-circle"></a>
#### 手绘圈选标注（hw-callout-circle）

- **类型**：组件　**来源路径**：`registry/components/hw-callout-circle`
- **用途**：完整的手绘标注解剖：抖动椭圆圈围着目标画出来（可选 scribble 涂鸦填充），一支细连接线按 labelAt 方向（left/right/below，控制起点/绕向/标签锚位共6个几何参数）延伸，手写标签末端以小弹出落位；圈与线走四档笔触纹理（涂鸦填充恒为素笔触），整体沸腾抖动，hwCalloutOff 淡出收场。宿主复制 boil/deform/conn-layer/pop 包装栈与 helper 后 hwCalloutBuild(#co,{scribble,seed,label,labelAt,...})+hwCalloutOn/hwCalloutOff 接线。
- **适用场景**：教程演示、教育科普、口播讲解、产品介绍
- **不适用**：多目标批量标注（一次一个 callout）、正式商务风内容
- **标签**：`handwritten` `标注` `圈选` `callout`
- **所需素材**：无需素材；标签文字与方位经 hwCalloutBuild opts 传入。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）；Caveat 字体经本地 woff2 资产。
- **可编辑变量**（3）：labelAt=标签方位(构建期变体: left/right/below)、strokeType=笔触纹理(plain/soft/sharp/spray)、boil=沸腾档(off/calm/lively)
- **使用方式**：工具件：复制片段内包装栈与 helper 进宿主脚本，hwCalloutBuild/hwCalloutOn/hwCalloutOff 按位置接线。
- **注意事项**：包装栈缺层会错位；hwCalloutOn 已内置沸腾，宿主不要再对同一元素调 hwBoil（会双重沸腾）。
- **本机实测**：✅ 测试通过

<a id="component-hw-underline"></a>
#### 手绘波浪线标记（hw-underline）

- **类型**：组件　**来源路径**：`registry/components/hw-underline`
- **用途**：手绘标记工具件：hwMarkPath(w,h,style,seed) 确定性生成三种标记路径——underline 波浪下划线、strike 双笔删除线、bracket 侧括号；hwMarkOn(tl,target,at,dur) 以 dash 描边把标记画上，hwMarkOff 淡出；配合 hw-boil 的 hwBoil 让标记停留期间沸腾抖动。无控件声明，样式经 CSS 变量与路径尺寸参数控制。
- **适用场景**：教育科普、教程演示、口播讲解、卖点强调
- **不适用**：精细排版下划线（波浪手工感强）、不复制 helper 的场合
- **标签**：`handwritten` `下划线` `删除线` `括号` `文字装饰`
- **所需素材**：无需素材；标记尺寸/样式/种子由 hwMarkPath 参数决定。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）；Caveat 字体经本地 woff2 资产（自演示用）。
- **使用方式**：工具件：复制 .hw-mark CSS+markup 模式与 hwMarkPath/hwMarkOn/hwMarkOff 及 hw-boil helper 进宿主脚本，按位置接线（setAttribute d 后 hwMarkOn）。
- **注意事项**：helper 需复制进宿主脚本；路径由函数参数生成，非运行时变量。
- **本机实测**：✅ 测试通过

<a id="component-icon-morph-beat"></a>
#### 图标形变节拍（icon-morph-beat）

- **类型**：组件　**来源路径**：`registry/components/icon-morph-beat`
- **规格**：时长 2.5s
- **用途**：一个图标完成一次状态切换节拍：先以可读的前状态停留（麦克风/播放/闭合锁三选一轮廓），0.35s 处图标沿同构路径（命令结构与点数一致）以 GSAP attr d 补间形变为后状态（对勾/对勾/开锁），同步把描边色转为 accent；形变完成一刻外壳1.08倍脉冲+光环闪烁标记完成，HOLD 期间光环缓慢呼吸。纯内置 SVG。
- **适用场景**：产品介绍、教程演示、卖点强调、社媒短视频
- **不适用**：自定义图标对（路径必须同构，只能选内置三对）
- **标签**：`图标` `morph` `状态切换` `完成脉冲`
- **所需素材**：无需素材（三对内置图标轮廓）。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（2）：pair=图标对(mic-check/play-check/lock-unlock)、accent=完成色(green/blue/violet)
- **使用方式**：snippet 安装到 compositions/components/icon-morph-beat.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入；时长不足时整段节拍等比压缩。
- **注意事项**：只有内置三对轮廓可选；一次性节拍，HOLD 期光环呼吸很轻。
- **本机实测**：✅ 测试通过

<a id="component-icon-swap"></a>
#### 图标切换（icon-swap）

- **类型**：组件　**来源路径**：`registry/components/icon-swap`
- **用途**：粘贴式图标状态切换：旧图标0.18s内缩小到0.55、模糊8px、反转-18度淡出，新图标从1.35倍+8px模糊+18度反转以 back.out(1.7) 弹回原位（0.26s，与前者重叠0.12s）——工具栏按钮换图标的标准节拍。按钮底色/图标色、尺寸（44/58/76px）、圆角形状（圆角/圆/方）与模糊倍率由 CSS 变量控制。
- **适用场景**：产品介绍、教程演示、社媒短视频
- **不适用**：语义差别大的图标切换（无图形适配逻辑）、需要字符级形变的场合
- **标签**：`图标` `切换` `转场` `toolbar`
- **所需素材**：图形内容由宿主放进 .from/.to 两个容器（默认字母占位）。
- **依赖**：片段本体无外部依赖；动画由宿主 GSAP 按内置 recipe 驱动。
- **可编辑变量**（4）：tone=配色(dark/light/accent)、size=尺寸(small/standard/large)、shape=容器形状(rounded/circle/square)、blur=模糊倍率(soft/standard/heavy)
- **使用方式**：粘贴式片段：markup+CSS 粘进宿主合成，宿主 GSAP timeline 按文件内 recipe 驱动 --hf-icon-* 变量；JS 把变量写为 CSS 自定义属性。
- **注意事项**：无自动动画；.from/.to 内容需宿主自备。
- **本机实测**：✅ 测试通过

<a id="component-input-feedback"></a>
#### 表单输入反馈（input-feedback）

- **类型**：组件　**来源路径**：`registry/components/input-feedback`
- **用途**：粘贴式表单输入反馈组：输入行从下方22px淡入上浮就位；校验失败时输入壳水平抖动5次（±12px，0.06s yoyo），状态徽标显示叹号；校验通过时对勾徽标以 back.out(2) 弹现，下方提示语淡入。value/hint/status 变量控制文本与状态，动画由 recipe 驱动。
- **适用场景**：教程演示、产品介绍、教育科普
- **不适用**：非表单类 UI 叙事、需要真实用户输入的交互（这是预排动画）
- **标签**：`input` `feedback` `表单` `校验`
- **所需素材**：只需变量填输入值与提示文案。
- **依赖**：片段本体无外部依赖；动画由宿主 GSAP 按内置 recipe 驱动。
- **可编辑变量**（3）：status=校验状态(valid/error)、value=输入框值文本、hint=提示语文本
- **使用方式**：粘贴式片段：markup+CSS 粘进宿主合成，宿主 GSAP timeline 按文件内 recipe 驱动（入场0.3s/抖动0.72s/对勾1.18s/提示1.28s）；JS 把变量写为 CSS 自定义属性与文本。
- **注意事项**：无自动动画；各拍时点固定在 recipe 中，改时序需改 recipe。
- **本机实测**：✅ 测试通过

<a id="component-keyframe-scrub-stack"></a>
#### 关键帧卡堆（keyframe-scrub-stack）

- **类型**：组件　**来源路径**：`registry/components/keyframe-scrub-stack`
- **用途**：粘贴式卡堆编排：一组卡片以 back.out(1.6) 依次入场（0.48s，间隔0.12s stagger），每张按索引偏移落位——第 i 张停在 y=i*26px、缩放 1-0.04i——形成层叠错位的牌堆构图，透明度同步从0到1；位置由 --hf-card-y/scale/opacity 变量驱动，落定即静止。
- **适用场景**：产品介绍、教程演示、数据展示
- **不适用**：需要完整读出每张卡内容的场景（堆叠互相遮挡）
- **标签**：`卡片堆` `stagger` `编排` `advanced-motion`
- **所需素材**：卡片内容由宿主 markup 提供；无需素材。
- **依赖**：片段本体无 JS；动画由宿主 GSAP（演示页用 3.15.0）按内置 recipe 驱动。
- **使用方式**：粘贴式片段：卡片 markup+CSS 粘进宿主合成，宿主 GSAP timeline 按文件内 recipe 驱动 --hf-card-* 变量（目标值为按索引的函数式偏移）。
- **注意事项**：纯 CSS+recipe 片段（无自动动画、无变量）；堆叠偏移量写在 recipe 里，可按需改。
- **本机实测**：✅ 测试通过

<a id="component-magnetic-cursor"></a>
#### 磁性光标（magnetic-cursor）

- **类型**：组件　**来源路径**：`registry/components/magnetic-cursor`
- **规格**：时长 3.6s
- **用途**：平板笔式磁性光标演员：一枚半透明软点在编辑器工具栏上滑行，接近按钮时被磁吸进去并形变为该按钮的圆角悬停板（SVG rect 尺寸位置同步），图标向指尖微倾、悬停板微微胀起；按 visits 列表依次拜访按钮（每站0.48s滑行+形变+停留），其中一站执行按压（板压扁、图标下沉并转 accent 色）后回弹，最后缩回一点离开。工具栏与六枚线性图标按钮为内置场景，浅/深两套配色。
- **适用场景**：产品介绍、教程演示、发布会
- **不适用**：任意自定义 UI 的悬停演示（工具栏是内置的）、需要真实系统光标录屏感的场景
- **标签**：`cursor` `pointer` `hover` `morph` `toolbar`
- **所需素材**：无需素材（内置工具栏）；由变量指定访问顺序与按压站。
- **依赖**：片段本体不含 script 标签，GSAP 由宿主提供（演示页经 jsdelivr 加载 gsap 3.14.2）。
- **可编辑变量**（4）：accent=按压激活色(color)、tone=配色(light/dark)、visits=依次拜访的按钮索引(0-5,最多3个)、press=第几次拜访执行按压(1-3)
- **使用方式**：snippet 安装到 compositions/components/magnetic-cursor.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入；节拍随时长等比压缩。
- **注意事项**：几何在加载时一次读取（用偏移而非 clientRect，宿主缩放舞台不影响目标计算）；无效索引回退默认访问序列。
- **本机实测**：✅ 测试通过

<a id="component-menu-morph"></a>
#### 汉堡菜单形变（menu-morph）

- **类型**：组件　**来源路径**：`registry/components/menu-morph`
- **用途**：粘贴式汉堡菜单形变：圆形按钮先从0.72缩放以 back.out(1.8) 弹现；触发后三条横线形变为加号（上线 y+8 并旋转45度、中线淡出、下线 y-8 旋转-45度），随后动作胶囊（Text/Image/Audio 等，最多6个）以0.06s stagger 自下而上 back.out 弹出；按钮尺寸52-112px、色调 ink 或品牌三色。
- **适用场景**：产品介绍、教程演示、社媒短视频
- **不适用**：展开层级复杂的菜单（单层胶囊）、需要真实交互的 UI
- **标签**：`menu` `morph` `汉堡` `plus`
- **所需素材**：只需变量填动作项文案。
- **依赖**：片段本体无外部依赖；动画由宿主 GSAP 按内置 recipe 驱动。
- **可编辑变量**（3）：actions=动作项逗号列表(≤6)、tone=按钮色(ink/green/blue/violet)、size=按钮尺寸px52-112
- **使用方式**：粘贴式片段：markup+CSS 粘进宿主合成，宿主 GSAP timeline 按文件内 recipe 驱动（按钮0.3s弹现/形变0.78s/胶囊0.96s起）；JS 负责生成动作胶囊并写 CSS 变量。
- **注意事项**：无自动动画；形变与弹出时点固定在 recipe 中。
- **本机实测**：✅ 测试通过

<a id="component-micro-transitions"></a>
#### UI 微转场六件套（micro-transitions）

- **类型**：组件　**来源路径**：`registry/components/micro-transitions`
- **用途**：粘贴式 UI 微转场包（badge 徽标弹出、下拉、模态、页签滑动、tooltip 提示、成功对勾）：整套由两个进度标量驱动——--hf-micro-progress（0.5s power3.out 推进第一组，如铃铛徽标弹出+tooltip 现身）与 --hf-micro-tab（0.35s 推进页签/下拉等第二组），宿主按 recipe 在两个时点各推一次；徽标文案/色调（红/琥珀/紫）、tooltip 文案与位移幅度可调。
- **适用场景**：产品介绍、教程演示、社媒短视频
- **不适用**：作为叙事主体（这是装饰性 UI 细节层）、需要单项独立调时长的场合
- **标签**：`微交互` `ui` `badge` `tooltip`
- **所需素材**：只需变量填徽标与提示文案。
- **依赖**：片段本体无外部依赖；动画由宿主 GSAP 按内置 recipe 驱动。
- **可编辑变量**（4）：badge=徽标数字文本、tooltip=提示文案、tone=徽标色(red/amber/violet)、travel=位移幅度(close/standard/far)
- **使用方式**：粘贴式片段：markup+CSS 粘进宿主合成，宿主 GSAP timeline 按文件内 recipe 在两个时点驱动 --hf-micro-progress/--hf-micro-tab；JS 写文本与颜色变量。
- **注意事项**：六件套共享两个进度变量，时点由 recipe 决定；无自动动画。
- **本机实测**：✅ 测试通过

<a id="component-modal-morph"></a>
#### 共享元素模态展开（modal-morph）

- **类型**：组件　**来源路径**：`registry/components/modal-morph`
- **规格**：时长 4s
- **用途**：FLIP 式共享元素展开：小卡在 expand_at 秒长大为全屏面板——卡/面板两套真实布局在挂载时各测一次，此后每帧都是时间的纯函数：容器矩形差值只以 translate+scaleX/Y 施加（永不 tween 宽高），带 data-morph-key 的子元素在两套布局间反向缩放并平移到各自目标矩形（内容回流而非拉伸），卡片专属家具早淡出、面板家具晚淡入；calm 平滑 cubic，snappy 更快带不超过1.02的微 settle。卡内容为槽位（modal-morph-card，克隆进两套布局，无键内容包成一个键块）。
- **适用场景**：产品介绍、教程演示、发布会
- **不适用**：需要中途反向折叠的场合（单向展开）、槽内容无键且结构复杂（会被包成单块整体回流）
- **标签**：`结构` `flip` `共享元素` `modal`
- **所需素材**：卡/面板共用内容经宿主页面级 template[data-slot=modal-morph-card] 提供；不填用内置 token 默认（圆点+标题行+meta行）。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（5）：from_scale=卡片初始缩放0.5-1.5、expand_at=展开起始秒、register=节奏(calm/snappy)、accent=点缀色(green/blue/violet)、exit=退场(none/fade/up)
- **使用方式**：snippet 安装到 compositions/components/modal-morph.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入；槽模板放宿主页面文档级。
- **注意事项**：实验件（Wave M9）；布局测量一次完成，挂载后宿主再改尺寸不会重测。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-multiplayer-cursors"></a>
#### 多人协作光标（multiplayer-cursors）

- **类型**：组件　**来源路径**：`registry/components/multiplayer-cursors`
- **用途**：2-6 个带名字芯片的协作者光标（SVG 指针+同色名字标签+柔色光晕）从四散位置按固定错峰依次显现，随后滑入共享的中心区域，在若干段正弦缓动的路径腿之间持续缓慢漂移，把'多人实时在线协作'的在场感变成可见画面；结尾整层加速淡出。颜色由令牌派生，无随机性、可循环。
- **适用场景**：产品介绍、发布会、社媒短视频、教程演示
- **不适用**：纯氛围证明件，光标不执行任何具体 UI 操作；需要展示具体协作行为细节时应自建场景。
- **标签**：`cursor` `multiplayer` `collaboration` `presence` `loop`
- **所需素材**：无需素材，纯内置光标与名字芯片；变量里填协作者名字即可。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（2）：cursorCount=光标数量（2-6）、labels=光标名字列表（逗号分隔，缺失补 Guest 名）
- **使用方式**：挂载式子合成：安装到 compositions/components/multiplayer-cursors.html，宿主用 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入。loop 型片段，适合垫在较长段落里循环使用。
- **注意事项**：profile 为 loop：入场 0.7s、出场 0.5s 固定，中间是可伸缩的漂移段，裁短时长会挤压漂移段。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-outline-draw"></a>
#### 描边证明框（outline-draw）

- **类型**：组件　**来源路径**：`registry/components/outline-draw`
- **用途**：一个圆角描边框以锥形渐变扇区顺时针绘出（0.8s），用 border-box 与 padding-box 两层不透明遮罩相减把中心挖成真正镂空，可叠加在任意已有内容上作'证明/圈选/认证'标记；progress 控制最终画到百分之几，画满后静置保持，结尾 0.4s 淡出。叠加层不拦截指针。
- **适用场景**：卖点强调、产品介绍、教育科普、电商带货
- **不适用**：只画一次描边，无循环重复绘制；描边颜色跟随主题令牌，不能直接指定任意色值。
- **标签**：`outline` `border` `mask` `proof` `callout`
- **所需素材**：无需素材，纯内置遮罩图形；把它叠在要强调的已有内容上方即可。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（3）：progress=描边完成百分比（0-100）、thickness=描边粗细（0.1cqw 单位，默认 6）、radius=圆角（0.1cqmin 单位，默认 24）
- **使用方式**：挂载式子合成：安装到 compositions/components/outline-draw.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index，叠放在要圈选的内容层之上；变量经 data-variable-values JSON 传入。
- **注意事项**：同步点 draw-complete 在 0.8s；宿主时长不足 1.2s 时入出场按比例压缩、HOLD 归零。
- **本机实测**：✅ 测试通过

<a id="component-oversized-cursor"></a>
#### 放大光标点击（oversized-cursor）

- **类型**：组件　**来源路径**：`registry/components/oversized-cursor`
- **用途**：3.5 倍大的 macOS 箭头指针作为'看这里'主角：从画外滑入（0.5s）、瞄准目标（0.2s）、针尖落在目标按钮上完成一次点击（按钮点亮，0.32s），随后指针下移停在按钮下方让结果留在视野中；HOLD 保持点亮态，最后指针加速退出画外。点击时刻发出一声 UI 点击音效事件。exit 可让整个舞台（含目标）一起退场。
- **适用场景**：产品介绍、教程演示、卖点强调、行动号召
- **不适用**：需要常规尺寸光标按压自己内容并确认的场景用 press-ripple；本组件目标按钮是内置药丸而非宿主槽。
- **标签**：`cursor` `pointer` `interaction` `actor` `click`
- **所需素材**：准备被点击按钮的标签文字（click_label）与落点坐标；无需图片素材。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（5）：cursor_variant=指针明暗（light/dark）、target_x=针尖落点 X（宿主框百分比）、target_y=针尖落点 Y（宿主框百分比）、click_label=被点击按钮文字、exit=退场方式（none/fade/up，fade/up 连目标一起离场）
- **使用方式**：挂载式子合成：安装到 compositions/components/oversized-cursor.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入，target_x/target_y 为宿主框百分比落点。
- **注意事项**：入场三拍固定在 0-1.02s，点击时刻在 CLICK_AT 固定偏移；被点击的是内置 Generate 药丸，不是宿主内容。
- **本机实测**：✅ 测试通过

<a id="component-pendulum-swing"></a>
#### 钟摆入位（pendulum-swing）

- **类型**：组件　**来源路径**：`registry/components/pendulum-swing`
- **用途**：内容像挂牌一样从顶部挂点垂下入场：绕挂点做重力阻尼摆动，首摆 18°/34°/52°（按档位）逐次收窄，几次穿过中立位后静止摆正；pivot 决定挂点（顶中/顶左/顶右，顶边始终钉住不漂移），direction 决定从左还是右摆入。角度经单一无单位自定义属性插值，逐帧 seek 下依然平滑。
- **适用场景**：标题字幕、卖点强调、电商带货、教育科普
- **不适用**：摆动结束即完全静止，无持续摇摆循环；需要无限摆动的挂件氛围另建。
- **标签**：`physics` `swing` `settle` `reveal` `pendulum`
- **所需素材**：准备要摆入的内容元素（加 class="hf-catalog-pendulum-swing" 的容器内放置自身内容）；无需图片素材。
- **依赖**：片段自身无 <script> 外链；需宿主合成加载 GSAP 3.14 并按注释驱动 --hf-swing-angle 1→0；无外部图片/字体。
- **可编辑变量**（4）：pivot=挂点（top-center/top-left/top-right）、amplitude=首摆幅度（gentle 18°/standard 34°/wide 52°）、direction=入摆方向（right 顺时针入 / left 镜像）、tone=内容颜色（ink/paper/accent）
- **使用方式**：粘贴式片段：安装到 compositions/components/pendulum-swing.html，把 markup/CSS/脚本并入宿主合成；给要摆动的内容挂类名，宿主时间线按注释补间摆动值衰减到 0；变量脚本写入挂点/幅度/方向/颜色自定义属性。
- **注意事项**：摆动速度由宿主补间时长决定；首摆角度大时注意容器 overflow 是否裁切。
- **本机实测**：✅ 测试通过

<a id="component-press-ripple"></a>
#### 按压涟漪确认（press-ripple）

- **类型**：组件　**来源路径**：`registry/components/press-ripple`
- **用途**：点击回报镜头：光标以 power3.out 减速从画外到位（只到达不穿过），落在目标按钮中心偏几像素处，目标与光标同步压缩，松开时指针尖端绽出两圈小涟漪、按钮文字换成对勾+确认文案，随后光标原路退出；画面停在已确认状态直到切镜。目标按钮是 data-slot="target" 槽，可换成宿主自己的内容（槽壳在按压时翻转 data-state 供自定义样式）。
- **适用场景**：产品介绍、教程演示、行动号召、卖点强调
- **不适用**：需要剧场化超大光标当主角的镜头用 oversized-cursor；槽未替换时按的是内置令牌药丸而非宿主真实按钮。
- **标签**：`cursor` `press` `ripple` `payoff` `product-demo`
- **所需素材**：准备按钮文字与确认文字（替换槽时可省）；落点坐标按宿主框百分比。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（8）：label=默认药丸文字（槽替换后忽略）、done_label=按下后对勾旁的确认文字、target_x=目标中心 X（宿主框百分比）、target_y=目标中心 Y（宿主框百分比）、press_at=按下时刻（秒，默认 0.9）、cursor=指针明暗（light/dark）、accent=涟漪与对勾颜色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：挂载式子合成：安装到 compositions/components/press-ripple.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入；换按钮：替换安装副本内 data-slot="target" 元素的子内容。
- **注意事项**：press_at 是同步点，会被钳制保证整个手势在时长内完成；press_at 之后光标即退出，别指望光标停驻。
- **本机实测**：✅ 测试通过

<a id="component-separator"></a>
#### 结构分隔线（separator）

- **类型**：组件　**来源路径**：`registry/components/separator`
- **用途**：极简结构性分隔线：一条 1/2/4px（hairline/medium/bold）的直线按进度值 0→1 从左到右（horizontal，默认 360px 宽）或自上而下（vertical，180px 高）擦出，颜色三选——中性灰、主题强调（--hf-ui-accent）或警示色；带 role="separator" 语义标记，靠宿主时间线驱动进度（0.42s power3.out 配方）。
- **适用场景**：标题字幕、数据展示、口播讲解
- **不适用**：纯装饰排版件，不承载内容；无循环或往复绘制。
- **标签**：`separator` `layout` `rule` `wipe`
- **所需素材**：无需素材，纯内置线条；颜色走令牌。
- **依赖**：片段自身无 <script> 外链；需宿主合成加载 GSAP 3.14 并按注释驱动 --hf-separator-progress；无外部图片/字体。
- **可编辑变量**（3）：orientation=方向（horizontal 左到右 / vertical 上到下）、thickness=粗细（hairline 1px / medium 2px / bold 4px）、tone=颜色（neutral 灰 / accent 强调 / warning 警示）
- **使用方式**：粘贴式片段：安装到 compositions/components/separator.html，把 markup/CSS/脚本并入宿主合成；宿主时间线按注释补间 .hf-ui-separator 的进度自定义属性；变量脚本写入方向/粗细/颜色。
- **注意事项**：默认 360px/180px 的固定长度适配窄宿主框时需自行缩放；擦出方向与线方向绑定。
- **本机实测**：✅ 测试通过

<a id="component-spotlight-card"></a>
#### 聚光卡（spotlight-card）

- **类型**：组件　**来源路径**：`registry/components/spotlight-card`
- **用途**：聚光效果卡：深色圆角卡面上叠加三团缓慢漂移的高斯模糊彩色 mesh 光晕，一枚 260px 圆形聚光（screen 混合）由宿主时间线驱动从左上扫到右下，边框与卡面随光位提亮，一群彩色小粒子从中心错峰散开上浮；demo 即官方时间线配方（mesh 漂移 4s + 聚光 3s + 粒子 0.8s）。
- **适用场景**：产品介绍、卖点强调、发布会、教育科普
- **不适用**：卡面文案内置（Spotlight Card 标题+副文案），真实内容需改源；聚光是单次编排路径，不跟随真实指针。
- **标签**：`spotlight` `cursor-light` `mesh` `glow` `card`
- **所需素材**：无需素材（内置光晕与粒子）；标题/副文案中文化需改安装副本。
- **依赖**：无外部依赖（内置 CSS 渐变），需宿主合成加载 GSAP 3.14 驱动聚光与粒子；无外链字体/图片。
- **使用方式**：粘贴式片段：安装到 compositions/components/spotlight-card.html，把 markup/CSS 并入宿主合成（官方 demo 直接内嵌）；宿主时间线按片段底部 Timeline integration 注释补间 mesh 光心、--hf-spot-x/y 聚光位移与粒子散开。无声明变量。
- **注意事项**：固定 760x428 观感尺寸，其他比例宿主框需自行缩放；深色底设计，浅色帧上观感会失效。
- **本机实测**：✅ 测试通过

<a id="component-spring-pop"></a>
#### 弹簧徽章弹出（spring-pop）

- **类型**：组件　**来源路径**：`registry/components/spring-pop`
- **用途**：克制的物理弹出：徽章从 0.9 倍（可调 0.8-0.97）、透明度 0 出发，经 back.out(overshoot) 越过全尺寸一次（过冲强度默认 1.7，可调 1.1-2.0）再稳稳落回 1 倍，0.6s 完成后完全静止；用于单个值得强调的徽章、小卡、图标或产品细节的一次性亮相。
- **适用场景**：卖点强调、电商带货、社媒短视频、行动号召
- **不适用**：单枚徽章单次弹出，无循环；每场景只给一个元素用（强调唯一性），多元素齐弹会失去重点。
- **标签**：`spring` `overshoot` `pop` `badge` `reveal`
- **所需素材**：准备徽章文字（默认 New）；无需图片素材。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖。
- **可编辑变量**（3）：overshoot=过冲强度（back.out 参数，1.1-2.0）、fromScale=起始缩放（0.8-0.97）、text=徽章文字
- **使用方式**：挂载式子合成：安装到 compositions/components/spring-pop.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入。
- **注意事项**：入场固定 0.6s，不足 0.6s 的时长会压缩入场且无保持；同步点 pop-settle 在 0.6s。
- **本机实测**：✅ 测试通过

<a id="component-stagger-cascade"></a>
#### 级联交错入场网格（stagger-cascade）

- **类型**：组件　**来源路径**：`registry/components/stagger-cascade`
- **用途**：响应式网格里的 3–12 张纯色占位瓦片卡按 DOM 顺序逐张入场：每张从透明度 0、沿所选方向（上/下/左/右）的容器相对偏移处淡入并滑到原位，GSAP 均匀 stagger（默认 60ms，可调 20–150ms）；入场完成后整组静置，结束前 0.4s 整体淡出。唯一机制就是这套有序级联入场，不引入其他主角运动。
- **适用场景**：产品介绍、发布会、卖点强调、品牌宣传
- **不适用**：需要单张卡片承担主视觉运动的主角镜头、瓦片内容需要真实图片/文字的场合（默认为纯占位色块）
- **标签**：`入场` `网格` `stagger` `特效` `展示`
- **所需素材**：无需素材：瓦片是内置纯色占位卡；要展示真实内容需在安装副本里替换瓦片内部结构。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（3）：itemCount=瓦片数量（3–12）、stagger=相邻瓦片入场间隔（毫秒）、direction=入场行进方向
- **使用方式**：组件作为 snippet 安装到 compositions/components/stagger-cascade.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。demo 用 itemCount=8/stagger=90/direction=left 验证变量透传。
- **注意事项**：瓦片默认是纯占位色块，不含标题/图标等内容，正式使用需改安装副本填充实际卡片内容。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-stagger-lattice"></a>
#### 网格中心波纹交错（stagger-lattice）

- **类型**：组件　**来源路径**：`registry/components/stagger-lattice`
- **用途**：8×5 共 40 个圆角色块组成的网格，按 Anime.js v4 stagger 思路从网格中心向外波纹式入场：每格从下方 24px、缩放 0.72、透明度 0 升到原位（单格 0.28s、power2.out），中心起点、按 grid [5,8] 空间交错、每格约 0.018s。片段只提供 markup/CSS 与 CSS 变量通道，动画由宿主 GSAP 时间线按文件尾部配方驱动。
- **适用场景**：背景垫底、品牌宣传、发布会、社媒短视频
- **不适用**：需要每格承载不同内容的场合（格子是纯装饰色块）、不想自己写宿主时间线、希望组件自带完整编排的场合
- **标签**：`高级动效` `anime 风格` `网格` `stagger`
- **所需素材**：无需素材，纯内置占位色块。
- **依赖**：片段本体不带 <script src>，需宿主合成已有 GSAP 3 时间线（demo 页经 jsdelivr CDN 加载 gsap）；无字体与图片外链
- **使用方式**：组件作为 snippet 安装到 compositions/components/stagger-lattice.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。无变量；安装后需在宿主暂停 GSAP 时间线里按文件尾部的 timeline integration 配方（fromTo .cell，from center/grid [5,8]）驱动。
- **注意事项**：组件无变量、无自建时间线，网格 8×5 固定；不接宿主时间线则完全静止。
- **本机实测**：✅ 测试通过

<a id="component-success-check"></a>
#### 成功对勾弹出（success-check）

- **类型**：组件　**来源路径**：`registry/components/success-check`
- **用途**：成功确认强调：淡色光环圆盘（small/standard/large 对应 60/82/110px）内的 SVG 对勾先以 -18° 旋转、0.72 缩放、7px 模糊弹入（0.34s back.out(1.8)）转正清晰，0.12s 后描边路径 0.42s 画出对勾；光环内圆透明度 subtle/standard/bold 三档，spin 变量等比放大或缩小入场摆动，最终都摆正落定；tint 可选 green/amber 直译色或 blue/violet 走主题 token。
- **适用场景**：产品介绍、教程演示、卖点强调、数据展示
- **不适用**：需要错误/警告等非成功状态的提示（只做成功语义）
- **标签**：`成功` `对勾` `状态` `转场移植`
- **所需素材**：无需素材，内置 SVG 圆环与对勾。
- **依赖**：片段本体不带 <script src>，需宿主合成已有 GSAP 3 时间线（demo 页经 jsdelivr CDN 加载 gsap）；无字体与图片外链
- **可编辑变量**（4）：tint=配色对（green/blue/violet/amber）、size=尺寸（small/standard/large）、ring=内圈透明度（subtle/standard/bold）、spin=入场摆动幅度（subtle/standard/bold）
- **使用方式**：组件作为 snippet 安装到 compositions/components/success-check.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。时间线配方：svg 弹入（0.34s back.out）+ path 描边画出（0.42s，起于 +0.12s）。
- **注意事项**：片段无自建时间线，需宿主按配方驱动；描边 dasharray 固定 36，仅适配当前对勾形状。
- **本机实测**：✅ 测试通过

<a id="component-swipe-rail"></a>
#### 滑动卡片轨道（swipe-rail）

- **类型**：组件　**来源路径**：`registry/components/swipe-rail`
- **用途**：移动端滑动卡片轨道演示：一枚半透明触点圆落在一排 3–5 张编号卡片上，拖动轨道快速横移，松手后动量再带一段，随即以物理回弹把下一张卡吸附居中聚焦（卡片与触点用 accent 高亮），选中卡静置时轻微呼吸；IN 2.2s 完成整套手势（揭示→触点→拖动→动量→吸附），收尾 0.45s 整体淡出上移。
- **适用场景**：产品介绍、教程演示、社媒短视频、电商带货
- **不适用**：需要展示真实卡片内容的场合（卡片是编号占位）、纵向滚动列表的演示
- **标签**：`交互` `手势` `滑动` `卡片`
- **所需素材**：无需素材；卡片标签前缀文字可改（默认 Feature 1…N）。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（3）：card_count=卡片数量（3–5）、accent=聚焦与触点高亮色（green/blue/violet）、card_label_prefix=卡片编号前缀文字
- **使用方式**：组件作为 snippet 安装到 compositions/components/swipe-rail.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。card_count 3–5；accent 同时作用于聚焦卡与触点圆。
- **注意事项**：卡片为纯占位编号，无插槽塞入真实内容；手势节奏固定 2.2s，短时长按比例压缩。
- **本机实测**：✅ 测试通过

<a id="component-tabs-slide-indicator"></a>
#### 页签滑动指示器（tabs-slide-indicator）

- **类型**：组件　**来源路径**：`registry/components/tabs-slide-indicator`
- **用途**：三枚（labels 可重建为 2 个以上）86px 页签排成胶囊轨道，近黑活动胶囊连同白色活动标签用 0.42s power3.inOut 从当前页签滑到下一个页签；tab 宽度三档（72/86/104px）且滑动距离同比缩放保证精确落位，轨道与胶囊支持 pill/圆角/方角三种形状；胶囊填充可选直译近黑或走主题 token。运动只有这一步滑动，由宿主时间线按配方驱动。
- **适用场景**：产品介绍、教程演示、口播讲解
- **不适用**：需要多次连续切换页签的场合（配方只滑一次，可自行重复）、需要真实可交互网页组件的场合
- **标签**：`页签` `指示器` `微交互` `转场移植`
- **所需素材**：只需页签名称文字（labels，逗号分隔，≥2 个）。
- **依赖**：片段本体不带 <script src>，需宿主合成已有 GSAP 3 时间线（demo 页经 jsdelivr CDN 加载 gsap）；无字体与图片外链
- **可编辑变量**（4）：accent=滑动胶囊填充色（ink/green/blue/violet）、width=单页签宽度（compact/standard/wide）、shape=轨道与胶囊形状（pill/rounded/square）、labels=页签名称（逗号分隔）
- **使用方式**：组件作为 snippet 安装到 compositions/components/tabs-slide-indicator.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。时间线配方：--hf-tab-x 0→86px（随宽度档位同比缩放）。
- **注意事项**：只编排一次滑到下一页签的动作；labels 少于 2 个时保留原始标记不动。
- **本机实测**：✅ 测试通过

<a id="component-tilt-card"></a>
#### 3D 倾斜特性卡（tilt-card）

- **类型**：组件　**来源路径**：`registry/components/tilt-card`
- **用途**：一张带眉标+大标题的特性卡片从下方 30px 淡入升起（0.38s）后，整卡以 3D 透视倾斜到 rotateX -7°/rotateY 10°（0.72s power3.inOut），角落辉光同步按自身盒子百分比漂移（xPercent 12/yPercent 10）形成视差；辉光覆盖 tight/standard/wide 三档（越宽静止扩散越大、漂移也越远），indigo/emerald/violet 三套配色统一驱动卡片渐变、辉光、眉标与投影。
- **适用场景**：产品介绍、卖点强调、发布会、品牌宣传
- **不适用**：需要卡片承载大量正文的场合（版面为眉标+标题的演示卡）、需要真实悬停交互的网页场景（这是预编排的影片动作）
- **标签**：`卡片` `3D 倾斜` `视差` `转场移植`
- **所需素材**：只需眉标与标题文字（eyebrow/headline 变量）。
- **依赖**：片段本体不带 <script src>，需宿主合成已有 GSAP 3 时间线（demo 页经 jsdelivr CDN 加载 gsap）；无字体与图片外链
- **可编辑变量**（4）：eyebrow=眉标小字、headline=卡片大标题、glow=辉光范围（tight/standard/wide）、accent=配色族（indigo/emerald/violet）
- **使用方式**：组件作为 snippet 安装到 compositions/components/tilt-card.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。时间线配方：0.3s 起升起、0.75s 起倾斜与辉光漂移两段并行。
- **注意事项**：片段无自建时间线需宿主驱动；卡片正文区为演示占位，长文案需改安装副本。
- **本机实测**：✅ 测试通过

<a id="component-toggle-flip"></a>
#### 实体感开关翻转（toggle-flip）

- **类型**：组件　**来源路径**：`registry/components/toggle-flip`
- **用途**：放大版 UI 开关道具的实体翻转：轨道先有一次按压预压缩，随后旋钮带轻微过冲滑到另一端，轨道颜色在 surface 与 brand 间交叉淡化，落位后停留期环境辉光轻微呼吸；direction 决定目标态（on 从关翻到开，off 反之），翻转到点（未压缩 IN 内 0.5s）派发 hf:sfx click-soft 事件供混音层配音（组件本身不发声）；开关元素带 data-anchor="toggle-flip"，供光标/触点道具对位操作。
- **适用场景**：产品介绍、教程演示、卖点强调、口播讲解
- **不适用**：需要多种控件形态的场合（只有开关一种道具）、非二值状态的设置项
- **标签**：`道具` `开关` `交互` `参考道具`
- **所需素材**：无需素材；开关下方可选说明文字（label 变量）。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（3）：direction=翻转目标态（on/off）、label=开关下方说明文字（空则隐藏）、size=开关宽度占宿主宽百分比
- **使用方式**：组件作为 snippet 安装到 compositions/components/toggle-flip.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。与 oversized-cursor/press-ripple/touch-indicator 等指针道具组合时，让其对位 data-anchor="toggle-flip"；hf:sfx CustomEvent（{id:"click-soft", t}）由场景混音层监听。
- **注意事项**：音效以事件派发、不内置音频；size 按容器查询宽度计算，宿主 box 决定实际大小。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-touch-indicator"></a>
#### 触点手势指示（touch-indicator）

- **类型**：组件　**来源路径**：`registry/components/touch-indicator`
- **用途**：指尖触屏的半透明触点圆盘（iOS 显示触摸样式，约宿主宽 18cqw）：tap 模式 0.067s 内按亮、弹性驻留后 0.2s 原地抬起消散；swipe 模式按 41%/59% 加减速滑到目标位置后抬起；触点落下同帧宿主目标必须给出响应（宿主时间线排在该挂载 data-start+0.067s），并派发 touch-down/lift-off 两个音效 cue；targetX/targetY 以宿主百分比定位。这是移动端手势演员，服从触屏物理而非鼠标悬停。
- **适用场景**：产品介绍、教程演示、电商带货、口播讲解
- **不适用**：鼠标指针场景（用 cursor 类道具）、手势轨迹本身是主角的画面（用轨迹类组件）
- **标签**：`触控` `手势` `移动端` `指针`
- **所需素材**：无需素材；只需目标坐标（百分比）。
- **依赖**：片段本体不带 <script src>，运行依赖宿主合成已加载的 GSAP 3（demo 经 jsdelivr 加载）；无字体图片外链。
- **可编辑变量**（4）：gesture=手势类型（tap/swipe）、polarity=触点明暗（light/dark）、targetX=触点横坐标（宿主宽百分比）、targetY=触点纵坐标（宿主高百分比）
- **使用方式**：组件作为 snippet 安装到 compositions/components/touch-indicator.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。自驱动子组合：以 data-composition-id="touch-indicator" + data-composition-src 挂载；目标反应排在宿主时间线 data-start+0.067s，与触点同帧触发。
- **注意事项**：组件只做触点本身，按钮按下/列表滚动等反应必须由宿主在 +0.067s 排布；音效同样只派发事件不播放。
- **本机实测**：✅ 测试通过

<a id="component-yt-circle-pointer"></a>
#### 圈注与倒计时（yt-circle-pointer）

- **类型**：组件　**来源路径**：`registry/components/yt-circle-pointer`
- **用途**：圈注工具对：ytCircleOn/Off 让一颗手绘感红圈（内倾 6° 椭圆、6px 圆头描边）在目标区域按 dash 描边画出并在用时后擦除；ytCountIn/ytCountdown 让一枚倒计时胶囊淡入并从 5（或指定数）逐秒递减、每跳一下脉冲一次；均为挂到宿主时间线的辅助函数，实例用 top/left 加显式宽高定位到目标区域，默认演示时序为计数→倒数→画圈→保持→擦除。
- **适用场景**：教程演示、教育科普、口播讲解、社媒短视频
- **不适用**：需要跟随鼠标移动的指针（圈是静态定位的标注）、多种标注形状（只有椭圆圈与倒计时两种）
- **标签**：`标注` `圈选` `倒计时` `辅助函数`
- **所需素材**：无需素材：圈与倒计时胶囊定位到宿主已有画面之上。
- **依赖**：GSAP 3.14.2 经 jsdelivr CDN（文件头部加载）；无字体图片外链。
- **使用方式**：组件作为 snippet 安装到 compositions/components/yt-circle-pointer.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。复制 window.ytCircleOn/Off、ytCountIn/ytCountdown 与相应 CSS 到宿主脚本，按 top/left+宽高定位实例后在各时刻调用；文件内时间线为演示时序。
- **注意事项**：辅助函数库性质：无 data-variable-values 变量，参数通过函数 opts（at/from/dur）传入；圈色默认 --yt-red 可在 CSS 改。
- **本机实测**：✅ 测试通过

## 人物头像（2）

### 场景块（1）

<a id="block-lottie-character-walk"></a>
#### Lottie 吉祥物走入指向（lottie-character-walk）

- **类型**：场景块　**来源路径**：`registry/blocks/lottie-character-walk`
- **规格**：时长 7.5s　画布 1920x1080
- **用途**：浅色舞台上一个关节平面吉祥物（Lottie 文件驱动：迈步走入→停步→抬手指向→待机）从左侧沿地面线走入画面，5.2s 指向右侧时卡片同步淡入滑入（x40→0），标题与正文 stagger 上浮，橙色圆角短横线 scaleX 展开；角色表演由 Lottie 承担，运行时统一 seek 播放头。
- **适用场景**：教育科普、教程演示、口播讲解、产品介绍
- **不适用**：需要真实人物形象时
- **标签**：`character` `character-animation` `mascot` `walk-cycle` `lottie` `explainer`
- **所需素材**：准备卡片标题（≤28 字符）与正文（≤90 字符）两个变量；吉祥物形象为内置 Lottie 文件。
- **依赖**：GSAP 3.14.2（jsdelivr CDN） + lottie-web 5.12.2（jsdelivr CDN）+ Google Fonts Inter；本地 assets/mascot.json（Lottie 动画）
- **可编辑变量**（2）：title=卡片标题、body=卡片正文
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/lottie-character-walk.html）。title/body 为运行时字符串变量（有 maxLength），其余角色表演与节奏固定；时长 7.5s。
- **本机实测**：✅ 测试通过

### 组件（1）

<a id="component-avatar-group-hover"></a>
#### 头像组悬浮起伏（avatar-group-hover）

- **类型**：组件　**来源路径**：`registry/components/avatar-group-hover`
- **用途**：四枚渐变字母圆头像（A-D）带白描边依次叠压排列；演示时间线让整组以中心为起点逐个错峰上浮 18px（0.035s stagger、back.out(1.8) 弹性过头），再以 bounce.out 回弹落位，模拟指针划过时按距离衰减的悬浮起伏；脚本仅按变量写出尺寸/叠压/渐变色自定义属性。
- **适用场景**：品牌宣传、社媒短视频、招聘、产品介绍
- **不适用**：需要真实照片头像（内置为字母渐变占位）、需要成员逐一入场介绍的场景
- **标签**：`avatar` `hover` `microinteraction`
- **所需素材**：无需素材：头像为内置字母渐变占位；字母内容需改 markup。
- **依赖**：GSAP 3.14.2（demo 经 jsdelivr CDN 加载）
- **可编辑变量**（3）：size=头像直径 small/standard/large（42/54/70px，首字母随之缩放）、overlap=叠压深度 tight/standard/loose（直径的 1/2、1/3、约 1/8）、accent=渐变收尾色 blue/violet/green
- **使用方式**：粘贴式组件：把 markup+CSS+script 复制进合成；demo 提供从中心 stagger 上浮/回弹的参考时间线（对 span 的 --hf-avatar-y 做 tween），挂在自己的 paused timeline 上；变量经 data-composition-variables 声明、脚本读取后写入 CSS 自定义属性。
- **注意事项**：片段本身只做变量应用、无内置时间线，起伏动画需按 demo 配方自行驱动。
- **本机实测**：✅ 测试通过

## 时间线流程（8）

### 场景块（3）

<a id="block-flowchart"></a>
#### 手绘风决策流程图（横版）（flowchart）

- **类型**：场景块　**来源路径**：`registry/blocks/flowchart`
- **规格**：时长 12s　画布 1920x1080
- **用途**：点阵纸底上的决策树演示（“Should I learn to code?”）：根节点缩放弹入，SVG 连线 stroke-dash 描线延伸并浮现 Yes/Not sure 标签，第二、三级便签色节点以 back.out 依次弹入；红色手绘波浪线出现在“Pythom”下；带“You”标签的鼠标光标漂入点击选中（蓝框），双击高亮并逐键改正为“Python”，点选取消后 👍 emoji 弹出，最后白色遮罩淡出结束。
- **适用场景**：教育科普、教程演示、口播讲解、产品介绍
- **不适用**：严谨风格的企业图表
- **标签**：`diagram` `flowchart` `interactive`
- **所需素材**：无需外部素材；节点文案写死在源码 HTML 中，替换需直接编辑节点 div。
- **依赖**：GSAP 3.14.2（jsdelivr CDN） + Google Fonts Inter
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/flowchart.html）。无运行时变量：节点文字、连线坐标与改正打字序列都在源码内；时长 12s 固定。
- **注意事项**：内容为内置演示（学编程决策树），换主题需改源码布局。
- **本机实测**：✅ 测试通过

<a id="block-flowchart-vertical"></a>
#### 手绘风决策流程图（竖版）（flowchart-vertical）

- **类型**：场景块　**来源路径**：`registry/blocks/flowchart-vertical`
- **规格**：时长 12s　画布 1440x2560
- **用途**：与 flowchart 完全相同的决策树动画（节点弹入、连线描线、光标点击改正“Pythom→Python”、👍 弹出、白场淡出），重排为 1440x2560 竖版布局，适配手机全屏/竖版社媒。
- **适用场景**：教育科普、教程演示、社媒短视频
- **不适用**：横版场合
- **标签**：`diagram` `flowchart` `interactive` `portrait`
- **所需素材**：无需外部素材；节点文案写死在源码 HTML 中。
- **依赖**：GSAP 3.14.2（jsdelivr CDN） + Google Fonts Inter
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/flowchart-vertical.html）。无运行时变量，内容需改源码；时长 12s 固定。
- **注意事项**：竖版专用（1440x2560），横版请用 flowchart。
- **本机实测**：✅ 测试通过

<a id="block-hw-pipeline"></a>
#### 手绘流程管线（hw-pipeline）

- **类型**：场景块　**来源路径**：`registry/blocks/hw-pipeline`
- **规格**：时长 7s　画布 1920x1080
- **用途**：手绘风流程图：wobble 方框 + Caveat 手写标签 + 带箭头的弧形连接线，按节点顺序依次描线（方框描完→标签淡入→连接线画向下一框），全部元素持续 boil 抖动，结尾整体淡出。节点数量、框宽高与字号均可配置。
- **适用场景**：教育科普、教程演示、口播讲解
- **不适用**：层级复杂的多分支流程（仅单向管线）
- **标签**：`handwritten` `diagram` `data-viz` `overlay`
- **所需素材**：准备各节点标签文字（源码 CONFIG.nodes 数组）。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；本地 assets/fonts/Caveat-700-latin.woff2
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/hw-pipeline.html）。参数在源码 CONFIG：nodes（[{label}] 数组）、boxW/boxH/gap/y/fontSize/seed/boil；时长 7s 固定。
- **注意事项**：单行横向管线布局，节点在源码数组内改。
- **本机实测**：✅ 测试通过

### 组件（4）

<a id="component-beat-timeline"></a>
#### 节拍时间线骨架（beat-timeline）

- **类型**：组件　**来源路径**：`registry/components/beat-timeline`
- **用途**：可见的编排脊柱：若干带标题的节拍行（编号徽标+标题）钉在等距命名的 master timeline 标签上，每到自己的标签刻（默认 0.6s 间隔）该行才入场，全部落位后共同保持，结尾 0.4s 齐淡出；每个节拍标签同步派发 hf:sfx（beat-tick，末拍 beat-tick-final），让序列的发生时刻在画面上可读、可对齐口播。
- **适用场景**：教程演示、产品介绍、教育科普、新闻播报
- **不适用**：节拍内容需要复杂子动画的场景（它只做行级入场编排）、需要非线性或循环顺序的序列
- **标签**：`orchestration` `timeline` `sequencing` `bridge`
- **所需素材**：无需素材；准备各节拍标题（如步骤名）。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **可编辑变量**（3）：beatCount=节拍行数（2-6，默认 4）、interval=相邻节拍基础间隔秒（0.2-2，默认 0.6）、labels=逗号分隔的节拍标题（缺失回落 Beat N）
- **使用方式**：挂载式：安装为 compositions/components/beat-timeline.html，宿主用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index；变量用 data-variable-values JSON 传入；节拍标签为 IN 内固定偏移，可对齐口播步骤节点。
- **注意事项**：时长不足以容纳全序列时 interval 与各行入场时长同比压缩；音效同样只派发 hf:sfx 事件不播放音频。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-constellation-hub"></a>
#### 星座枢纽功能图（constellation-hub）

- **类型**：组件　**来源路径**：`registry/components/constellation-hub`
- **规格**：时长 4.5s
- **用途**：功能节点环绕一个固定中心枢纽构成星座：连接线从枢纽按叙述顺序逐条画出（读取真实 SVG getTotalLength 做 dash 描画），每条线到达时对应节点点亮，全部落定后收拢为一个可读 lockup（lockup-settled sync 2.4s）；HOLD 期节点绕固定枢纽做细微轨道漂移；cues 可把每个节点的亮相对齐口播。
- **适用场景**：产品介绍、发布会、教育科普、数据展示
- **不适用**：功能彼此独立、不需要表达与中心关系的场景（平铺清单用 grid-card-assemble）、节点很多的画面（线条易拥挤）
- **标签**：`feature-tour` `hub` `nodes` `network` `reveal`
- **所需素材**：无需素材：节点为内置标签点；准备枢纽名与功能名列表。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **可编辑变量**（5）：hub_label=中心枢纽文字、nodes=逗号分隔的功能节点名（按序点亮）、cues=每个节点亮相时刻（秒，空则内置均匀节奏）、accent=高亮色 green/blue/violet、exit=退场 none/fade/up
- **使用方式**：挂载式：安装为 compositions/components/constellation-hub.html，宿主用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index；变量用 data-variable-values JSON 传入（cues 为逗号秒数，空则均匀铺开）。
- **注意事项**：强调与中心的关系时才用它；cues 拉长揭示段可能越过 IN_BASE，注意 data-duration 给足。
- **本机实测**：✅ 测试通过

<a id="component-state-chip-rail"></a>
#### 状态胶囊推进轨道（state-chip-rail）

- **类型**：组件　**来源路径**：`registry/components/state-chip-rail`
- **用途**：一排等宽字体状态胶囊组成的状态机轨道：芯片自 0.12s 起级联淡入升起后，时间线按 cue（times 变量或默认均分节奏）用 tl.set 逐个翻转 data-state——当前芯片变实底加亮点、已完成的芯片按色变暗、未到的保持空心描边；可在指定状态（badge_state）旁弹出最多 4 个徽章；状态表现纯 CSS 属性驱动，正反方向 seek 都精确落帧，最后静置收尾（exit 可选淡出/上移）。
- **适用场景**：产品介绍、教程演示、数据展示、发布会
- **不适用**：需要连续进度条渐变的场合（这是离散 snap 状态机）、状态超过 8 个的流程
- **标签**：`产品演示` `状态机` `状态胶囊` `流程`
- **所需素材**：只需状态名与徽章文字（逗号分隔），无需图片素材。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（6）：states=状态名列表（逗号分隔，2–8 个）、times=各次推进的激活时刻（秒，逗号分隔）、badge_state=徽章依附的状态序号、badges=徽章文字列表（≤4，空则禁用）、accent=当前态强调色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：组件作为 snippet 安装到 compositions/components/state-chip-rail.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。times 为每次推进的秒 cue（相对挂载起点，空项走默认均分节奏）；accent 三选映射 --brand/--accent/--accent-2。
- **注意事项**：状态多于 8 个会被丢弃、徽章最多 4 个；推进是瞬时 snap 而非补间，属设计特性。
- **本机实测**：✅ 测试通过

<a id="component-tracing-beam"></a>
#### 光束走流程（tracing-beam）

- **类型**：组件　**来源路径**：`registry/components/tracing-beam`
- **用途**：注意力光束走流程：一枚发光短划沿一条预设 SVG 路径依次穿过三个 UI 元素（默认 Search/Preview/Export，labels 可换），每到一处该元素增亮并抬起、光束离开后回落，最后一个元素保持激活直至结束；3.0s 完成 IN（舞台入场+三站巡访），停留期光束在终点轻微垂直漂移，0.55s 收尾淡出。
- **适用场景**：产品介绍、教程演示、数据展示、口播讲解
- **不适用**：流程超过三步的画面（路径与元素数固定为 3）、需要展示真实 UI 截图的场合（元素为占位骨架）
- **标签**：`产品演示` `注意力` `光束` `流程`
- **所需素材**：只需三站标签文字（labels，逗号分隔三个）；元素为内置占位。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（2）：labels=三站标签（逗号分隔）、accent=光束与激活色（cyan/violet/amber）
- **使用方式**：组件作为 snippet 安装到 compositions/components/tracing-beam.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。accent 可选 cyan/violet/amber 三色，决定光束与激活态。
- **注意事项**：三个 UI 元素是内置占位骨架，无法替换为真实截图；路径固定，改流程需改安装副本。
- **本机实测**：✅ 测试通过

### 示例工程（1）

<a id="example-decision-tree"></a>
#### 决策树流程图动画（Decision Tree）（decision-tree）

- **类型**：示例工程　**来源路径**：`registry/examples/decision-tree`
- **规格**：时长 10s　画布 1920x1080
- **用途**：单屏 10 秒流程图动画示例（白底点阵画布，仿白板/Figma Jam 风格）：①根节点便利贴「Should I learn to code?」从中心弹入；②两条折角连接线用 stroke-dashoffset 描边画出，Yes / Not sure 标签在线中点浮现；③第二层两个彩色便利贴节点先后弹入；④再画 4 条连接线，第三层 4 个叶子节点带 stagger 弹入，其中「Start with Pythom」带红色波浪下划线（刻意拼错）；⑤程序光标从右下角飘入，点击节点出现蓝色选中框，双击选中「Pythom」蓝色高亮后逐字改打成「Python」并撤掉下划线；⑥点击空白处取消选中，👍 表情弹出，最后整屏淡白收尾。整体演示节点+连线类图表动画与光标交互编排。
- **适用场景**：教程演示、教育科普、数据展示
- **不适用**：实拍/真人内容、3D 场景、多分支大数据图（节点为手工固定布局，分支多需重排版）
- **标签**：`流程图` `便利贴` `白板点阵背景` `光标交互` `打字修正` `SVG描边动画`
- **所需素材**：无 assets 目录：便利贴节点、SVG 连接线、光标、波浪下划线均为内嵌 DOM/SVG，点阵背景为 CSS radial-gradient；使用时只需替换节点文字与 6 种便利贴配色 class。
- **依赖**：CDN：gsap@3.14.2（jsdelivr，index 与子合成各引一次）；字体：Google Fonts Inter 400/500/600（display=block）。无其他外部资源。
- **使用方式**：完整工程（index.html 主合成 main 10s，引用 compositions/decision_tree.html 子合成 + registry-item.json），作为学习/二次开发参考。可复用做法：SVG path 折线用 stroke-dasharray/dashoffset 描边画出连接线并配白底文字标签；节点 scale 0→1 配 back.out 弹入与 stagger；SVG 程序光标（箭头+人名标签）模拟移动/点击/双击、JS 动态插入选中边框；用 tl.add 回调逐帧替换 innerHTML 实现选中高亮+打字改错；红色波浪 SVG 下划线与 👍 表情点缀；结尾整屏白色 fade-overlay 淡出。
- **注意事项**：子合成内部 data-duration=12 与主合成/registry 的 10s 不一致（时间轴末尾动作约在 10.3s、白幕淡入完成于约 9.9s），按 10s 渲染会截掉尾部少量内容；「Pythom」为刻意拼错用于演示改错动画，勿当 bug 修掉。docs/catalog/examples/ 下无该示例的官方文档页。
- **本机实测**：✅ 测试通过

## 社媒营销（15）

### 场景块（8）

<a id="block-blue-sweater-intro-video"></a>
#### 蓝毛衣创作者开场（Blue Sweater Intro Video）（blue-sweater-intro-video）

- **类型**：场景块　**来源路径**：`registry/blocks/blue-sweater-intro-video`　**作者**：Joe Sai
- **规格**：时长 12s　画布 1920x1080
- **用途**：暖色调AI创作者开场序列：Logo预热标记闪现→"Introducing"标题入场→光标拖选提示词文本（选框拉伸+文字碎裂成残片飞散）→色块爆裂与星形闪光接力到品牌段→切到X（Twitter）搜索结果页→落版社交关注卡：头像、@_blue_sweater_ handle、Follow按钮翻转为Following并勾出对勾；内置音效混音轨同步。
- **适用场景**：社媒短视频、品牌宣传、片头片尾
- **不适用**：文案、handle与头像全部固定（无变量），是围绕 @_blue_sweater_ 定制的开场；改作他牌需直接改源码并替换头像图片文件。
- **标签**：`创作者` `AI` `社媒` `音效`
- **所需素材**：内置头像图（assets/joe-sai-avatar.png）与音效；无变量，定制需编辑HTML文案并替换头像图片。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；本地 assets/joe-sai-avatar.png 头像与 assets/sfx/integrated-melodic-tech-mix.wav 音频；无外部字体。
- **使用方式**：整个HTML合成文件（compositions/blue-sweater-intro-video.html）；无声明变量，文案与handle在源码DOM中直接改；12秒序列锁定。
- **本机实测**：✅ 测试通过

<a id="block-heygen-avatar-promo-card"></a>
#### HeyGen 数字人促销卡（heygen-avatar-promo-card）

- **类型**：场景块　**来源路径**：`registry/blocks/heygen-avatar-promo-card`　**作者**：HeyGen
- **规格**：时长 10s　画布 1080x1920
- **用途**：竖版 1080x1920 促销卡：双排“传送带”tile 以 93.6px/s 匀速左移，tile 中嵌入 5 段数字人视频窗口、品牌 logo tile、衬线大字 25% 优惠 tile 与 CODE GEN25 促销码深色 tile；开场时顶部瀑布依次淡入品牌 logo、双行标题“Your avatar, by HeyGen.”、副标题与两枚特性胶囊；bgm.m4a 背景音乐整段铺底。编辑契约见 TEMPLATE.md。
- **适用场景**：电商带货、社媒短视频、行动号召、卖点强调
- **不适用**：长文案促销（文案长度需保持原文 ±20%）
- **标签**：`showcase` `avatar` `promotion` `vertical`
- **所需素材**：需要：品牌横向透明 wordmark Logo（替换 assets/heygen-logo.svg 的 brandLogo 变量）+ 促销文案（标题两行/副标/两枚胶囊/优惠值/促销码前后缀）；数字人视频与 BGM 内置不可换。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；本地 Inter/EB Garamond woff2 字体、5 段头像视频 mp4、bgm.m4a、heygen-logo.svg（随包分发）
- **可编辑变量**（17）：brandLogo=品牌横向透明 Logo、titleLine1=主标题第 1 行、titleLine2=主标题第 2 行、subhead=副标题、pill1=特性胶囊 1、pill2=特性胶囊 2、offerValue=优惠数值（如 25%）、offerSuffix=优惠后缀（如 OFF）、codeLabel=促销码小标签、promoPrefix=促销码前缀（强调色）、promoSuffix=促销码后缀、canvasColor=卡片底色 …
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/heygen-avatar-promo-card.html）。仅 data-composition-variables 声明的文案、Logo 与颜色变量可改（文案保持原长 ±20%，Logo 须横向透明 wordmark）；头像视频、音乐、传送带几何、时长 10s 与时序缓动全部保护，不得增删媒体。
- **注意事项**：编辑契约（TEMPLATE.md）：只改声明变量；视频/音乐/几何/时长/时序保护。
- **本机实测**：✅ 测试通过

<a id="block-instagram-follow"></a>
#### Instagram 关注动效（instagram-follow）

- **类型**：场景块　**来源路径**：`registry/blocks/instagram-follow`
- **规格**：时长 4.5s　画布 1080x1920
- **用途**：竖版 1080x1920：黑底圆角关注卡（圆形头像 + 蓝色认证徽章 SVG + 显示名 + @handle + 粉丝数 + 蓝色 Follow 大按钮）从画面下方滑入（0.1-0.6s），1.0s 按钮按压缩放后弹性回弹，同时背景由 IG 蓝变深灰、Follow 文字切换为 Following+下拉箭头，3.8s 整卡下滑退出。
- **适用场景**：社媒短视频、行动号召、口播讲解
- **标签**：`social` `overlay` `instagram`
- **所需素材**：替换头像图片（assets/avatar.jpg）与文案（显示名/@handle/粉丝数，写死在源码 HTML）。
- **依赖**：GSAP 3.14.2（jsdelivr CDN） + Google Fonts DM Sans；本地 assets/avatar.jpg（示例头像）
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/instagram-follow.html）。无运行时变量：头像 src 与文案需在源码 HTML 中直接替换；时长 4.5s 固定。
- **注意事项**：文字无变量入口。
- **本机实测**：✅ 测试通过

<a id="block-message-thread-reveal"></a>
#### 短信对话逐条揭示（Message Thread Reveal，竖屏广告模板）（message-thread-reveal）

- **类型**：场景块　**来源路径**：`registry/blocks/message-thread-reveal`　**作者**：Miao Yang
- **规格**：时长 25.7667s　画布 1080x1920
- **用途**：1080x1920 竖屏完整聊天广告：手机短信界面里对话逐条弹出——对方提问、正在输入指示点、已发送回复、带图链接分享卡（图+标题+域名）、对方震惊回应与 emoji、多条卖点对话，整条会话随节拍向上滚动，最后切到品牌结束卡（logo+证明行+三条卖点+CTA 按钮）。约 25.8s。
- **适用场景**：社媒短视频、产品介绍、电商带货、品牌宣传、行动号召
- **不适用**：横屏项目（本块为竖屏 1080x1920）、不想做成聊天体广告的内容
- **标签**：`聊天` `UI模拟` `竖屏` `广告模板` `链接卡片` `结束卡`
- **所需素材**：需准备：联系人名、11 条对话文案、链接卡图片（cardImage）+标题+真实域名、emoji、结束卡的透明品牌横版 logo、证明行与三条卖点、CTA 文案
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；本地资产 assets/card-image.jpg 与 assets/hyperframes-logo-black.svg（变量默认值）
- **可编辑变量**（21）：contactName=联系人名（头像显示首字母）、questionMessage=开场提问（对方）、teaserMessage=悬念回复（自己）、cardImage=链接卡预览图、cardTitle=链接卡标题（品牌名）、cardDomain=链接卡域名（真实域名）、reactionMessage=链接后的回应（对方）、reactionEmoji=纯 emoji 回应、benefitMessage=卖点回复（自己）、discoveryMessage=在哪发现的提问（对方）、sourceMessage=渠道回复（自己）、workflowMessage=工作流回复（自己） …
- **使用方式**：整个 HTML 合成文件（compositions/message-thread-reveal.html），共 21 个变量。编辑契约（TEMPLATE.md）：只能改 data-composition-variables 里声明的默认值（经 set_template_variable_defaults），不得直接改 HTML 或变量声明；替换文案长度控制在默认的 ±20%；短信界面外观、气泡样式、回执、配色、时长与节奏全部受保护不可改。
- **注意事项**：默认对话是 HyperFrames 自己的广告文案，给其他品牌用必须整段重写；链接卡要放品牌真实名称与域名。
- **本机实测**：✅ 测试通过

<a id="block-notes-reveal"></a>
#### 手写笔记揭示（Notes Reveal，竖屏广告模板）（notes-reveal）

- **类型**：场景块　**来源路径**：`registry/blocks/notes-reveal`　**作者**：Miao Yang
- **规格**：时长 24.85s　画布 1080x1920
- **用途**：1080x1920 竖屏：备忘录应用里一篇个人笔记逐字打出（光标随行、页面按沉降曲线逐行上滚），约 20 秒打完七行正文后切到手写纸片结束卡——马克笔体三段大标题（尾词下划线、首词圈注）加三项已勾选清单，底部署名条放品牌 logo 与域名。总长约 24.9s。
- **适用场景**：社媒短视频、品牌宣传、产品介绍、教育科普、行动号召
- **不适用**：横屏项目（竖屏 1080x1920）、非第一人称叙事的内容
- **标签**：`笔记` `打字机` `手写体` `竖屏` `广告模板` `清单`
- **所需素材**：需准备：笔记标题 2 行、正文 7 行（第一人称从痛点到转折到收益）、结束卡三段标题、3 组清单标签与值、品牌透明 logo（brandLogo）、署名域名
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；本地资产：Permanent Marker 与 Courier Prime 的 woff2 字体、hyperframes-logo-black.svg 占位 logo
- **可编辑变量**（20）：titleL1=笔记标题第 1 行、titleL2=笔记标题第 2 行、noteLine1=正文第 1 行（痛点）、noteLine2=正文第 2 行（痛点）、noteLine3=正文第 3 行（痛点）、noteLine4=正文第 4 行（品牌转折）、noteLine5=正文第 5 行（收益）、noteLine6=正文第 6 行（收益）、noteLine7=正文第 7 行（收尾）、cardTop=结束卡标题上段（末词加下划线）、cardMid=结束卡标题中段（一到两个连接词）、cardBottom=结束卡标题下段（首词加圈注） …
- **使用方式**：整个 HTML 合成文件（compositions/notes-reveal.html），共 20 个变量。编辑契约（TEMPLATE.md）：只改变量默认值（set_template_variable_fields 机制），不改 HTML 与变量声明；正文 7 行是广告主体必须按品牌重写；cardTop 末词会加下划线、cardBottom 首词会加圈注；文字长度不锁定（自动缩放适配盒子），打字速度按行自适应，总时长不变。
- **注意事项**：默认笔记是 HyperFrames 自述文案，必须整体重写；没有真实 logo 时宁可用默认占位也不要随便替换成不相干的图标。
- **本机实测**：✅ 测试通过

<a id="block-notification-cascade"></a>
#### 通知连击堆叠（Notification Cascade，竖屏广告模板）（notification-cascade）

- **类型**：场景块　**来源路径**：`registry/blocks/notification-cascade`　**作者**：Miao Yang
- **规格**：时长 14s　画布 1080x1920
- **用途**：1080x1920 竖屏：书桌背景（本地图）上一部手机屏幕接连落下多条通知横幅，每条新通知把已堆叠的通知整体往下推，形成连击压迫感；最后整叠通知上抬清场，切到品牌结束卡（居中 logo + 两行大标题，第二行强调色 + 底部说明）。14s。
- **适用场景**：社媒短视频、产品介绍、品牌宣传、行动号召
- **不适用**：横屏项目、需要展示通知细节长文的场景（每条一句话）
- **标签**：`通知` `堆叠` `UI模拟` `竖屏` `广告模板` `结束卡`
- **所需素材**：需准备：通知标题、4 条消息文案、应用名、结束卡两行标题（第二行为强调词）与底部说明、品牌透明 logo
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；本地资产 assets/desk-backdrop.jpg 背景图与 assets/hyperframes-logo-white.svg 占位 logo
- **可编辑变量**（10）：notifTitle=通知标题、message1=消息 1、message2=消息 2、message3=消息 3、message4=消息 4、appName=应用名、headlineTop=结束卡标题第 1 行、headlineAccent=结束卡标题第 2 行（强调色）、footerText=结束卡底部说明、brandLogo=结束卡品牌 logo
- **使用方式**：整个 HTML 合成文件（compositions/notification-cascade.html），共 10 个变量。广告模板契约：只改变量默认值，不直接改 HTML；通知条样式、堆叠节奏、时长受保护。
- **注意事项**：默认 logo 为 HyperFrames 白色标，换成品牌标时需透明底横版；背景图为固定书桌场景。
- **本机实测**：✅ 测试通过

<a id="block-share-sheet-carousel"></a>
#### 分享面板轮播（Share-Sheet Carousel，竖屏广告模板）（share-sheet-carousel）

- **类型**：场景块　**来源路径**：`registry/blocks/share-sheet-carousel`　**作者**：Miao Yang
- **规格**：时长 7.2333s　画布 1080x1920
- **用途**：1080x1920 竖屏：iOS 风格分享面板从手机底部弹起，面板卡片内的预览图按快剪节奏轮播四张图，背后的毛玻璃背景随之切换模糊内容；收尾落在「接受」按钮的点击反馈上，品牌条露出品牌 logo。约 7.2s。
- **适用场景**：社媒短视频、产品介绍、电商带货、行动号召
- **不适用**：横屏项目、非分享/投递语境的内容
- **标签**：`分享面板` `iOS` `轮播` `UI模拟` `竖屏` `广告模板`
- **所需素材**：需准备：面板标题、发送人名、物品名（补全「想分享…」句式）、品牌条文字、接受/拒绝按钮文案、4 张轮播图（第一张兼作模糊背景）、品牌透明横版 logo
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；本地资产 assets/slide-01 到 04.jpg 与 hyperframes-logo-black.svg（变量默认值）
- **可编辑变量**（11）：shareTitle=面板标题、senderName=发送人、itemLabel=分享物品名、stripText=品牌条文字、acceptLabel=接受按钮文案、declineLabel=拒绝按钮文案、slideImage1=轮播图 1（兼作背景）、slideImage2=轮播图 2、slideImage3=轮播图 3、slideImage4=轮播图 4、brandLogo=品牌 logo
- **使用方式**：整个 HTML 合成文件（compositions/share-sheet-carousel.html），共 11 个变量。广告模板契约：只改变量默认值，不直接改 HTML；分享面板外观、轮播节奏与时长受保护。
- **注意事项**：四张图比例需接近竖屏预览比例；第一张图同时决定毛玻璃背景色调。
- **本机实测**：✅ 测试通过

<a id="block-slack-notification-ad"></a>
#### Slack 通知轰炸广告（Slack Notification Ad，竖屏广告模板）（slack-notification-ad）

- **类型**：场景块　**来源路径**：`registry/blocks/slack-notification-ad`　**作者**：HeyGen
- **规格**：时长 12s　画布 1080x1920
- **用途**：1080x1920 竖屏：手机锁屏（时钟、锁图标、手电/相机入口）亮起后，11 条 Slack 风视频制作请求通知以递减间隔连环砸入堆满屏幕，营造需求轰炸的压迫感；最后一条 payoff 通知带着品牌名与品牌图标落地解围，完成「用品牌解决」的叙事。12s。
- **适用场景**：社媒短视频、产品介绍、品牌宣传、行动号召
- **不适用**：横屏项目、非痛点-解决叙事的内容
- **标签**：`Slack` `通知` `锁屏` `UI模拟` `竖屏` `广告模板`
- **所需素材**：需准备：11 组通知发送人+消息文案、payoff 品牌名与一句话文案、品牌图标（透明 mark）
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；本地资产：assets/fonts 的 Inter woff2 字体与 assets/img/heygen-mark.svg 占位 payoff 图标
- **可编辑变量**（25）：request1Title=请求 1 发送人、request1Text=请求 1 消息、request2Title=请求 2 发送人、request2Text=请求 2 消息、request3Title=请求 3 发送人、request3Text=请求 3 消息、request4Title=请求 4 发送人、request4Text=请求 4 消息、request5Title=请求 5 发送人、request5Text=请求 5 消息、request6Title=请求 6 发送人、request6Text=请求 6 消息 …
- **使用方式**：整个 HTML 合成文件（compositions/slack-notification-ad.html），共 25 个变量（registry-item 未列，以 HTML 声明为准）。广告模板契约：只改变量默认值；锁屏 UI、通知样式、连环节奏与时长受保护；payoff 通知承载品牌真实名称与图标。
- **注意事项**：11 条消息默认是「视频做不完」的痛点语境，改文案需保持同样的递进轰炸感；payoff 品牌名要写真实品牌。
- **本机实测**：✅ 测试通过

### 组件（3）

<a id="component-avatar-cloud"></a>
#### 头像云网络（avatar-cloud）

- **类型**：组件　**来源路径**：`registry/components/avatar-cloud`
- **用途**：字母占位头像（lettermark，无照片）级联落入环绕中心证明标签的松散椭圆云：中心枢纽先落定，头像错峰涌入，随后细 SVG 连线从枢纽画向每个头像、并在部分头像之间互连（网络成形 sync 点 2.15s）；HOLD 阶段整个网络做异相正弦微漂移保持活力，收尾整体加速淡出，表达社区连接而非单纯数量。
- **适用场景**：品牌宣传、产品介绍、社媒短视频、发布会
- **不适用**：需要真实用户照片头像的场景（内置为字母渐变占位）、需要逐一介绍成员身份的场合
- **标签**：`avatars` `community` `network` `social-proof`
- **所需素材**：无需素材：头像为内置字母占位；准备头像数量与中心证明文案（如 50k builders）。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **可编辑变量**（3）：avatarCount=头像数量（6-16，默认 10）、showLinks=是否显示连线 yes/no、label=中心证明文案
- **使用方式**：挂载式：安装为 compositions/components/avatar-cloud.html，宿主用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index；变量用 data-variable-values JSON 传入；registry 声明 network-formed（2.15s）sync 点可对齐口播。
- **注意事项**：IN 固定 2.2s、OUT 0.5s，时长不足时 IN/OUT 同比压缩；无 hf:sfx 音效事件（多元素汇聚无单点真实冲击音）。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-social-proof-card"></a>
#### 社证收尾卡（social-proof-card）

- **类型**：组件　**来源路径**：`registry/components/social-proof-card`　**作者**：Miao Yang
- **用途**：应用商店式收尾整卡：品牌字标、五颗星、社证行（如 12,000+ creators）、三个两行特性图标与 CTA 胶囊按安静节奏错峰建场并保持——节奏测自参考广告实拍， composed 不抢戏；衬线体暖底令牌配色，六个文字位全部变量化。作为整支片子的收尾/转化场景一次挂载即成。
- **适用场景**：行动号召、电商带货、社媒短视频、片头片尾
- **不适用**：结构固定（字标/星/社证/三特性/CTA），需要引言式证言卡用 testimonial-proof-card、动态星星扫过用 star-rating-fill、纯 CTA 用 cta-lockup。
- **标签**：`social-proof` `end-card` `cta` `stars` `conversion`
- **所需素材**：准备品牌名、社证行、CTA 文案与三个特性短句（| 换行）共六段文字；无需图片素材。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；无外部图片/字体依赖（衬线字体走系统栈）。
- **可编辑变量**（6）：brand=顶部品牌字标、proof=星级下的社证行、cta=收尾 CTA 胶囊文字、f1=特性一（| 换行）、f2=特性二（| 换行）、f3=特性三（| 换行）
- **使用方式**：挂载式子合成：安装到 compositions/components/social-proof-card.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入。
- **注意事项**：默认时长 4s，六段文字变长时检查溢出；建场后静止保持，无自带退场（靠帧根转场或 exit 类组件接管）。
- **本机实测**：✅ 测试通过

<a id="component-x-follow-card"></a>
#### X 关注卡（x-follow-card）

- **类型**：组件　**来源路径**：`registry/components/x-follow-card`
- **用途**：X（Twitter）风格关注卡：头像+名称+简介的卡头在场，粉丝数（默认 30.6K）以 back.out(1.6) 从下方弹升强调（0.46s），随后一排 6 颗彩色头像点从下方以 0.05s 间隔升起（0.28s/颗），读作新粉丝涌来的社交证明；卡片视觉为占位样式与 token 色块，无变量，文案与配色需改安装副本。
- **适用场景**：社媒短视频、品牌宣传、电商带货、口播讲解
- **不适用**：需要展示真实头像图片的场合（头像点是色块占位）、非 X 风格的其他平台帖子复刻
- **标签**：`社交` `关注` `粉丝` `覆盖层`
- **所需素材**：无变量；名称、简介、粉丝数与头像配色都要改安装副本的固定标记。
- **依赖**：片段本体不带 <script src>，需宿主合成已有 GSAP 3 时间线（demo 页经 jsdelivr CDN 加载 gsap）；无字体与图片外链
- **使用方式**：组件作为 snippet 安装到 compositions/components/x-follow-card.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。时间线配方：.stat 弹升（0.46s back.out）+ .avatars span 逐颗升起（+0.22s 起，stagger 0.05）。
- **注意事项**：片段无自建时间线需宿主驱动；内容全部硬编码占位，套用真实账号信息必须编辑副本。
- **本机实测**：✅ 测试通过

### 示例工程（4）

<a id="example-play-mode"></a>
#### 活泼弹性口播模板（Play Mode）（play-mode）

- **类型**：示例工程　**来源路径**：`registry/examples/play-mode`
- **规格**：时长 10s　画布 1920x1080
- **用途**：活泼弹性风格的口播宣传片模板示例，全工程用 __VIDEO_SRC__/__VIDEO_DURATION__ 占位符接入口播视频，5 层结构：①白色背景层在 4.659s 随分镜切成品牌蓝、8.88s 切回白；②A-roll 视频以圆角白边投影卡片形式 elastic 弹入，并按 1.839/4.659/8.88s 三个机位缩放移位（居中→偏左放大→偏右缩小→居中）；③intro 层粉色倾斜 180px HYPERFRAMES 大标题 back.out 弹入、yoyo 摆动后退场，14.619s 再弹回作片尾卡；④stats 层 3 张贴纸堆叠风统计卡（47% NEED MOTION GRAPHICS / 62% STRUGGLE WITH STATIC CONTENT / 75% LACK EDITING SKILLS）按逐词 transcript 时间戳 elastic 弹入、back.in 弹出，四周彩色圆形/胶囊/不规则 blob 装饰持续小幅浮动；⑤captions 层把 transcript 按 5 词一组生成粉色圆角字幕盒，随语音 pop 入出场。内部时间轴覆盖约 16 秒。
- **适用场景**：社媒短视频、口播讲解、卖点强调、品牌宣传
- **不适用**：无口播视频的纯图形项目、严肃/商务冷调风格、不换文案直接商用（贴纸文案为硬编码英文调查数据）
- **标签**：`弹性动画` `贴纸风` `逐词字幕` `A-roll多分镜` `统计贴片` `背景换色`
- **所需素材**：无 assets 目录：贴纸卡、装饰形状、字幕盒均为 DOM/CSS；使用时需替换：__VIDEO_SRC__ 指向的口播视频、__VIDEO_DURATION__ 时长、stats.html 与 captions.html 中逐词 TRANSCRIPT 时间戳（换口播必须重新对时）、3 张统计卡文案与蓝/粉/黄绿配色。
- **依赖**：CDN：gsap@3.14.2（jsdelivr）；字体：Google Fonts Nunito 900；媒体：口播视频通过 __VIDEO_SRC__ 占位符注入（构建/渲染时需替换为真实文件）。
- **使用方式**：完整工程（index.html 五层轨道：背景层/A-roll 层/intro/stats/captions 子合成，后三者在 compositions/ 下 + registry-item.json），作为学习/二次开发参考。可复用做法：__VIDEO_SRC__/__VIDEO_DURATION__ 占位符模板化接入口播；逐词 TRANSCRIPT 数组驱动贴纸卡与字幕精确对时（getWordTime 帮助函数）；elastic.out/back.out 弹性出入场体系；A-roll 圆角白框卡片式多机位调度；背景色随分镜变化；贴纸堆叠（双层错位旋转）+装饰形状循环浮动；captions 按 5 词一组自动分盒。
- **注意事项**：registry duration=10，但内部时间轴覆盖约 16s（transcript 到 15.42s、片尾卡 14.619s），实际时长由 __VIDEO_DURATION__ 决定；stats.html 与 captions.html 各持一份相同 TRANSCRIPT，改口播需多处同步；captions 盒 white-space:nowrap，长句可能溢出。docs/catalog/examples/ 下无该示例的官方文档页。
- **本机实测**：✅ 测试通过

<a id="example-swiss-grid"></a>
#### 瑞士网格口播模板（Swiss Grid）（swiss-grid）

- **类型**：示例工程　**来源路径**：`registry/examples/swiss-grid`
- **规格**：时长 10s　画布 1920x1080
- **用途**：瑞士国际主义风格的口播统计宣传片模板示例（与 play-mode 同一份 HyperFrames 调查文案），用 __VIDEO_SRC__/__VIDEO_DURATION__ 占位符接入口播视频：①0–1.86s 片头——assets/swiss-grid.svg 网格铺底，藏蓝 180px 大标题 HYPERFRAMES 与细体副标题以 0.2s 机械节奏从左硬切滑入，网格参考线横向展开；②–④三段统计时刻（1.86/4.68/8.88s 切换）——A-roll 视频卡片在网格机位间以 expo.out 快速移动（居中→右侧→右侧微放大→左侧→14.2s 居中放大收尾），图形层在 12 列网格上同步出现 3 张金色左边条统计卡：47% NEED MOTION GRAPHICS 横滑入出、62% LOSING ATTENTION 从下滑入并线性填至 62% 的进度条、3 OF 4 LACK EDITING SKILLS 从右滑入并以 3 金 1 藏蓝方块阵列示意比例；captions 层按 5 词一组生成藏蓝底、直角、大写的硬切字幕（display 切换、无淡入淡出）。总编排约 16 秒。
- **适用场景**：社媒短视频、口播讲解、数据展示、卖点强调
- **不适用**：无口播视频的纯图形项目、暖调/可爱/圆润风格（此示例刻意直角硬切冷调）、不换文案直接商用（统计文案为硬编码英文调查数据）
- **标签**：`瑞士国际主义` `12列网格版式` `机械节奏硬切` `进度条示意` `方块比例图` `硬切字幕`
- **所需素材**：assets/swiss-grid.svg 为背景网格图，index.html 以 <img> 直接引用；使用时需替换：__VIDEO_SRC__ 口播视频、__VIDEO_DURATION__、graphics.html 三张统计卡文案与数值（进度条 62%、方块 3/4）、captions.html 逐词 TRANSCRIPT。
- **依赖**：CDN：gsap@3.14.2（jsdelivr，各合成均引）；字体：系统 Helvetica/Arial（无 webfont）；媒体：口播视频通过 __VIDEO_SRC__ 占位符注入。
- **使用方式**：完整工程（index.html master 主合成调度 A-roll 卡片 5 个机位 + intro/graphics/captions 三个子合成 + assets/swiss-grid.svg + registry-item.json），作为学习/二次开发参考。可复用做法：CSS Grid 12 列排版统计卡并按行列为 A-roll 留位；常量时间表（S1_START/S1_END…）统一驱动图形与字幕；0.2–0.25s 机械节奏位移（power2/expo）；进度条按数值线性填充、方块阵列示意比例；captions 用 tl.set display 硬切（无动画）的瑞士式字幕；A-roll 视频框在网格机位间 fromTo/to 链式调度。
- **注意事项**：registry duration=10，master 时间轴实际编排到约 16s（结语 14.2–16.04s），实际时长由 __VIDEO_DURATION__ 决定；graphics 子合成自带 data-duration=15；A-roll 视频放在 body 直属节点以规避 video_nested_in_timed_element 限制。docs/catalog/examples/ 下无该示例的官方文档页。
- **本机实测**：✅ 测试通过

<a id="example-vignelli"></a>
#### Vignelli 竖版口播模板（Vignelli）（vignelli）

- **类型**：示例工程　**来源路径**：`registry/examples/vignelli`
- **规格**：时长 10s　画布 1080x1920
- **用途**：Massimo Vignelli 风格竖版（1080×1920）口播统计宣传片模板示例：Helvetica 黑体大字、红色 #cc0000 点缀、隐藏的 6 列网格系统，用 __VIDEO_SRC__/__VIDEO_DURATION__ 占位符接入口播视频：①1.199–3.759s「47% Motion Graphics」白底红边统计卡（红竖条+120px 数字）从左滑入底部占 3 列再滑出；②3.799–7.299s 全屏时刻——黑色幕布 wipe 遮住 A-roll，炭黑底 400px 巨号「62% Static Content」+右侧整列红条入场（背景/红条/数字/标签依次入场），整屏左滑出场后红色幕布揭开恢复口播画面；③7.319–12.239s「3 out of 4 lack editing skills」右栏白底文字块（红色高亮 3 out of 4+黑色边条）滑入滑出，布局刻意避开人脸区域；④12.84s 起 HYPERFRAMES 品牌字（粗细混排+字距）与红色下划线 scaleX 展开收尾。captions 层按 transcript 以 3 词/停顿>0.15s/句末智能分行，生成白底红顶边黑字字幕条 expo.out 出入场；index 主时间轴负责黑/红双层幕布的开合。
- **适用场景**：社媒短视频、口播讲解、卖点强调、品牌宣传
- **不适用**：横版 16:9 项目（画布固定 1080×1920）、柔和手绘/插画风、无口播视频的纯图形项目
- **标签**：`竖版9:16` `Helvetica排版` `红色色块点缀` `幕布转场` `全屏数字时刻` `智能分行字幕`
- **所需素材**：无 assets 目录：统计卡、幕布、品牌字、字幕均为 DOM/CSS；使用时需替换：__VIDEO_SRC__ 口播视频、__VIDEO_DURATION__、overlays.html 三段统计文案与 transcript、branding 品牌名；6 列网格仅作布局参考（opacity:0 隐藏）。
- **依赖**：CDN：gsap@3.14.2（jsdelivr，各合成均引）；字体：系统 Helvetica/Helvetica Neue/Arial（无 webfont）；媒体：口播视频通过 __VIDEO_SRC__ 占位符注入。
- **使用方式**：完整工程（index.html：黑/红双层幕布 + overlays/captions 子合成 + 隐藏 6 列网格，A-roll 放 body 直属节点；compositions/overlays.html、captions.html + registry-item.json），作为学习/二次开发参考。可复用做法：竖版 A-roll+多段统计卡叠层结构；双层幕布（黑遮出/红揭回）实现全屏数字时刻的转场公式；6 列网格约束下的极简排版（左红条卡/全屏巨字/右栏文字块）；groupTranscript 按词数+停顿+句末自动分行；字幕白盒红顶边的品牌化样式；A-roll 隐藏/恢复用 opacity 0 时长切换。
- **注意事项**：registry duration=10，overlays 子合成自带 data-duration=16.88、编排到约 13.8s 结束，实际由 __VIDEO_DURATION__ 决定；幕布时刻（3.5/7.1s）与统计卡时刻硬编码，换口播需对时；62% 全屏卡期间 A-roll 被隐藏，音频连续但画面中断属刻意设计。docs/catalog/examples/ 下无该示例的官方文档页。
- **本机实测**：✅ 测试通过

<a id="example-warm-grain"></a>
#### 暖色纸感颗粒口播模板（Warm Grain）（warm-grain）

- **类型**：示例工程　**来源路径**：`registry/examples/warm-grain`
- **规格**：时长 10s　画布 1920x1080
- **用途**：暖色纸感+动态胶片颗粒风格的口播统计宣传片模板示例（同一份 HyperFrames 调查文案的第三种风格）：奶油底色 #f5f0e0 上叠加 transparenttextures.com 纸纹 PNG，用 steps(1) 抖动 keyframes 做全屏动态颗粒层，用 __VIDEO_SRC__/__VIDEO_DURATION__ 占位符接入口播视频：①0–1.8s 森林绿圆角说话人卡片「Hyperframes / Design simplified.」从左滑入、1.8s 退出；②A-roll 视频按 5 段构图移动（开场 60%→80% 放大偏右、1.8s 移左、4.6s 移中下、8.8s 移右、14s 放大回全屏收尾）；③图形层 3 个有机形状统计时刻依次 back.out 落位、缩小退场：森林绿大圆「47% Need Motion Graphics」、赭黄胶囊「62%」、赤陶红圆角矩形「Editing Skills」配白色波浪 blob 图标；④captions 层按 5 词一组以暖棕圆角字幕盒在底部淡入淡出。主时间轴编排到约 17 秒。
- **适用场景**：社媒短视频、口播讲解、品牌宣传、卖点强调
- **不适用**：冷色调/科技感/暗黑风项目、无口播视频的纯图形项目、离线环境（纸纹为外链，需先本地化）
- **标签**：`纸张质感` `胶片颗粒` `有机形状` `暖色系` `A-roll五段构图` `说话人卡片`
- **所需素材**：无本地 assets 目录：颗粒纹理为外链 transparenttextures.com 纸纹 PNG（渲染时需网络或下载后改为本地路径）；使用时需替换：__VIDEO_SRC__ 口播视频、__VIDEO_DURATION__、graphics.html 三个统计形状文案、captions.html transcript、intro.html 说话人卡片文案与配色（森林绿/赭黄/赤陶红）。
- **依赖**：CDN：gsap@3.14.2（jsdelivr）；字体：Google Fonts Outfit 与 Inter（index 引 Outfit，intro/captions 子合成内再 @import Inter）；纹理：https://www.transparenttextures.com/patterns/natural-paper.png；媒体：口播视频通过 __VIDEO_SRC__ 占位符注入。
- **使用方式**：完整工程（index.html：颗粒纹理层 + A-roll + intro/graphics/captions 三个子合成；compositions/ 三文件 + registry-item.json），作为学习/二次开发参考。可复用做法：外链纸纹 PNG+@keyframes grain-noise steps(1) 抖动做动态胶片颗粒的全局质感层；暖色系（奶油/森林绿/赭黄/赤陶红）与圆形/胶囊/圆角矩形等有机形状统计卡；A-roll 相对构图（xPercent/yPercent 居中后按 x/y/scale 五段移动）的柔和调度；圆角说话人卡片开场；暖棕字幕盒 5 词分组的淡入淡出字幕。
- **注意事项**：registry duration=10，主时间轴实际编排到 17s，实际时长由 __VIDEO_DURATION__ 决定；纸纹 PNG 为外链、字体在子合成内用 @import 二次加载，离线渲染需本地化；transcript 在 graphics 时间点与 captions 中各有一份口径（graphics 用绝对秒、captions 用逐词表），改口播需核对两处。docs/catalog/examples/ 下无该示例的官方文档页。
- **本机实测**：✅ 测试通过

## 音频节拍（2）

### 场景块（1）

<a id="block-waveform"></a>
#### 音频波形条（Waveform）（waveform）

- **类型**：场景块　**来源路径**：`registry/blocks/waveform`
- **规格**：时长 2s　画布 1920x1080
- **用途**：WebGPU 着色器单体：画面中部一排均衡器柱状条，蓝到粉的渐变配色，按音频可视化方式持续起伏脉冲，无 GSAP 时间线。
- **适用场景**：背景垫底、播客访谈、社媒短视频
- **不适用**：需要与真实音频数据联动的精确频谱（本块为程序化脉冲）
- **标签**：`WebGPU` `着色器` `音频` `音乐` `可视化` `柱条`
- **所需素材**：无需素材；波形为程序化生成，不读取真实音频。
- **依赖**：本地 lib/shaders.iife.js（shaders.com 的 WebGPU 着色器库，随块分发，MIT）；渲染环境需支持 WebGPU。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/waveform.html 后嵌入工程；无变量，作音乐/播客内容的律动背景使用。
- **注意事项**：需要 WebGPU 支持；跳动与配乐节拍无自动同步。
- **本机实测**：⚠️ 环境受限：waveform.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

### 组件（1）

<a id="component-beat-accent"></a>
#### 节拍重音冲击（beat-accent）

- **类型**：组件　**来源路径**：`registry/components/beat-accent`
- **用途**：单次音乐重音视觉标点：中央词语随冲击瞬间放大弹起，背后爆发一圈径向冲击闪光，画面轻微抖动后立即衰减归静（IN 0.9s：铺垫-冲击-闪光-抖动-衰减）；只打一次、绝不循环，HOLD 刻意静止；冲击点固定在 IN 内 0.25s，并对外派发 hf:sfx CustomEvent（id=impact-hard）供宿主混音对接。
- **适用场景**：卖点强调、活动开场、标题字幕、社媒短视频
- **不适用**：环境循环或反复律动可视化（它是一次性冲击）、安静叙事段落（硬冲击显得突兀）
- **标签**：`burst` `sting` `emphasize` `impact` `beat`
- **所需素材**：无需素材；准备冲击词（如 BOOM）；音效由宿主混音层按 hf:sfx 事件自行配置。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **可编辑变量**（3）：text=被冲击强调的词、flashColor=径向闪光色调（accent 派生）、intensity=冲击强度 0.5-2（同时缩放脉冲/闪光/抖动）
- **使用方式**：挂载式：安装为 compositions/components/beat-accent.html，宿主用 class="clip" 的 div + data-composition-src 叠在被强调主体上方（或以中央词为主体），data-start 对准音乐重音；变量用 data-variable-values JSON 传入；registry 声明 impact-hard sync（IN 内 0.25s）。
- **注意事项**：不播放音频，仅派发 hf:sfx 事件；时长小于约 1.3s 时 IN/OUT 同比压缩，冲击点随比例移动。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

## 引用证言（3）

### 组件（3）

<a id="component-testimonial-card"></a>
#### 客户证言卡（testimonial-card）

- **类型**：组件　**来源路径**：`registry/components/testimonial-card`
- **用途**：客户证言证明拍：星级评分与引言先升至阅读位（0.82s quote-readable 同步点），随后头像圆盘、作者名、社交 handle 以小 stagger 沉降到卡片下方（1.5s attribution-settled 完成）；引言按阅读节奏整段揭示，停留供阅读，收尾 0.45s 释放淡出；评分 0–5 星，引言/作者/handle 全部可变量替换，token 化配色不绑定任何平台样式。
- **适用场景**：产品介绍、电商带货、卖点强调、品牌宣传
- **不适用**：需要复刻特定社交平台帖子样式的场合（这是平台中立的证言卡）、多证言轮播（一次只放一条）
- **标签**：`道具` `证言` `社会证明` `引言`
- **所需素材**：引言、作者名、handle 文字；头像为内置占位圆盘，真实头像需改安装副本。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（4）：quote=证言引言、author=作者姓名、handle=身份或社交 handle、rating=星级评分（0–5）
- **使用方式**：组件作为 snippet 安装到 compositions/components/testimonial-card.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。rating 决定可见星数（0–5）。
- **注意事项**：头像是占位样式，不能通过变量放照片；多条证言需多次挂载。
- **本机实测**：✅ 测试通过

<a id="component-testimonial-proof-card"></a>
#### 逐行证言证明卡（testimonial-proof-card）

- **类型**：组件　**来源路径**：`registry/components/testimonial-proof-card`
- **用途**：引言卡按渲染行逐行经软遮罩升起（每行 0.6s、行间 0.18s），头像圆盘默认显示姓名首字母（可经 avatar 槽位换成照片），mono 姓名与职位、可选宽字距公司名依次淡入；引言落定后，匹配的强调子串（emphasis，大小写不敏感、扩展到整词）手绘式画出一道 accent 下划线（getTotalLength dash）；完成后完全静止，exit 可选退场。
- **适用场景**：产品介绍、卖点强调、品牌宣传、发布会
- **不适用**：需要星级评分的证言卡（无星评元素，用 testimonial-card）、emphasis 在引言中不存在时下划线自动关闭
- **标签**：`证明` `证言` `引言` `确定性`
- **所需素材**：证言全文、姓名/职位/公司文字、要强调的子串；头像照片（可选，avatar 槽位放 <img>）。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（7）：quote=证言全文（自动按行揭示）、name=署名（同时生成头像首字母）、role=职位（空则隐藏）、company=公司文字标（空则隐藏）、emphasis=要画下划线的强调子串（空则不画）、accent=下划线与图形墨色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：组件作为 snippet 安装到 compositions/components/testimonial-proof-card.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。data-slot="avatar" 的默认首字母 span 在安装副本里替换为 <img> 即显示照片。
- **注意事项**：emphasis 必须能在 quote 中匹配到才生效；姓名同时决定头像首字母。
- **本机实测**：✅ 测试通过

<a id="component-trust-strip"></a>
#### 单色信任行（trust-strip）

- **类型**：组件　**来源路径**：`registry/components/trust-strip`
- **用途**：单色信任行：3–7 个宽字距大写 mono 文字商标排成居中单行（无框无底），按从左到右纯透明度 stagger 淡入（首个 0.2s、间隔 0.15s，可用 cues 逐个指定），超过五枚宽度不够时优雅换行为第二居中行且阅读顺序不变；字色 muted/ink 二选并混入 10% accent 色调贴合场景，落定后完全静止，exit 可选淡出/上移。
- **适用场景**：品牌宣传、发布会、产品介绍、电商带货
- **不适用**：需要彩色官方 logo 图片的场合（此处是文字标，非图形 logo）、商标数量超过 7 个的墙
- **标签**：`证明` `信任` `文字标` `客户`
- **所需素材**：只需各品牌名文字（marks，逗号分隔，建议 3–7 个）。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（5）：marks=品牌文字标列表（逗号分隔）、tone=字色（muted/ink）、cues=逐个揭示时刻（秒，逗号分隔）、accent=混入色调（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：组件作为 snippet 安装到 compositions/components/trust-strip.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。cues 为每个文字标的揭示起点（秒，逗号分隔，留空走 authored 节奏）；accent 只做 10% 混色仍读作单色。
- **注意事项**：品牌以纯文字呈现，没有官方 logo 图形；超过 7 个会截断。
- **本机实测**：✅ 测试通过

## 地图地点（8）

### 场景块（8）

<a id="block-north-korea-locked-down"></a>
#### 朝鲜封锁地图注解（North Korea Locked Down）（north-korea-locked-down）

- **类型**：场景块　**来源路径**：`registry/blocks/north-korea-locked-down`　**作者**：Stronkter
- **规格**：时长 7s　画布 1920x1080
- **用途**：编辑部风格地图注解：以朝鲜地图图片为底，镜头从 0.92 倍 expo 缓动推近至约 2.2 倍聚焦朝鲜区域，随后红色手绘双圈以描线动画画出，黑色 LOCKED DOWN 标签弹出压在圈上方，红色晕染与扫描线淡入、四角取景框角标出现，镜头再缓慢漂移保持紧张感。
- **适用场景**：教育科普、新闻播报、口播讲解、社媒短视频
- **不适用**：其他国家的地图（底图与注解位置为本主题定制）
- **标签**：`地图` `注解` `手绘圈` `镜头推近` `时事`
- **所需素材**：无需额外素材（内置 assets/korea-map.png 底图）；标签文字 LOCKED DOWN 可在 HTML 中改
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；本地资产 assets/korea-map.png；底图版权署名 © OpenStreetMap contributors © CARTO
- **使用方式**：整个 HTML 合成文件（compositions/north-korea-locked-down.html）。无变量：地图图片、标签文本、注解位置都写死在 HTML/CSS，需要换主题需改 assets 与 annotation 坐标；7s 锁定（0 到 3.18s 推近、3.24s 起画圈）。
- **注意事项**：底图来自 OpenStreetMap/CARTO，画面保留了署名行，商用注意地图数据许可；换底图后注解坐标需重新对位。
- **本机实测**：✅ 测试通过

<a id="block-nyc-paris-flight"></a>
#### 纽约—巴黎航线动画（NYC Paris Flight）（nyc-paris-flight）

- **类型**：场景块　**来源路径**：`registry/blocks/nyc-paris-flight`　**作者**：Stronkter
- **规格**：时长 6s　画布 1920x1080
- **用途**：苹果风地图飞行动画：纽约到巴黎地图图上，三层 SVG 航线（辉光/主线/虚线）从 JFK 向 CDG 画出，内置 SVG 小飞机沿贝塞尔曲线飞行旋转朝向，途经刻度点依次点亮，两端大头针弹出；到达时手绘双圈画出、脉冲扩散、ARRIVED 徽章弹出，左侧标题组（眉题+NEW YORK TO PARIS 大标题+距离说明）入场，末尾白屏闪切；自带本地音效 wav 在独立音轨播放。
- **适用场景**：教育科普、品牌宣传、社媒短视频、活动开场
- **不适用**：其他城市对（航线坐标为纽约—巴黎定制）
- **标签**：`地图` `航线` `飞机` `SVG 路径动画` `音效` `旅行`
- **所需素材**：无需额外素材（内置地图图与音效）；城市名/标题/距离文案直接改 HTML
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；本地资产 assets/map-nyc-paris.png 与 assets/sfx-mix.wav（音轨 1，音量 0.95）；底图署名 © OpenStreetMap contributors © CARTO
- **使用方式**：整个 HTML 合成文件（compositions/nyc-paris-flight.html）。无变量：标题组、城市标签、ARRIVED 徽章改 HTML；换航线需重算 SVG path 与飞机关键帧；6s 锁定，音画同步依赖内置 wav。
- **注意事项**：地图与航线坐标硬编码，换城市工作量大；音效为内置文件，替换需同名 assets/sfx-mix.wav。
- **本机实测**：✅ 测试通过

<a id="block-spain-map"></a>
#### 西班牙分级填色地图（Spain Map，D3）（spain-map）

- **类型**：场景块　**来源路径**：`registry/blocks/spain-map`
- **规格**：时长 12s　画布 1920x1080
- **用途**：D3 地理可视化：运行时从 jsDelivr 拉取西班牙自治区 topojson，geoConicConformal 投影绘制 17 个自治区 SVG 路径，区域按 stagger 依次填色浮现并标注缩写标签，配渐变色图例说明数值区间；整体是一幅动画 choropleth。
- **适用场景**：数据展示、教育科普、新闻播报、发布会
- **不适用**：其他国家/地区（地理数据为西班牙定制）、离线环境（运行时需联网拉取 topojson）
- **标签**：`地图` `choropleth` `D3` `西班牙` `地理数据` `数据可视化`
- **所需素材**：无需素材；区域数值映射在脚本内配置，改配色/数据需编辑脚本
- **依赖**：GSAP 3.14.2、d3@7、topojson-client 3.1（均 jsdelivr CDN）；Google Fonts 的 Inter；运行时 fetch es-atlas@0.6.0 的 autonomous_regions.json（jsDelivr）
- **使用方式**：整个 HTML 合成文件（compositions/spain-map.html）。无变量：topojson 数据与投影固定为西班牙；区域填色逻辑与图例在脚本中，改数值范围需同步改渐变。12s 锁定（区域逐个显示）。
- **注意事项**：依赖外网拉取地理数据，离线渲染会失败；choropleth 数值与颜色为示例映射，非真实统计数据。
- **本机实测**：✅ 测试通过

<a id="block-us-map"></a>
#### 美国分级统计地图（US Map）（us-map）

- **类型**：场景块　**来源路径**：`registry/blocks/us-map`
- **规格**：时长 12s　画布 1920x1080
- **用途**：美国州级分级统计地图（示例数据为人口密度）：标题以 clip-path 从左擦除入场，各州路径按数值排序、从中心以 back.out 错位回弹浮现，州缩写标签错位淡入，蓝紫粉渐变图例与数据来源淡入，最后 CA/NY/TX/FL/NJ 五个重点州依次做亮度+白描边脉冲高亮。州界运行时从 CDN 拉取 us-atlas topojson，D3 geoAlbersUsa 投影绘制 SVG。
- **适用场景**：数据展示、新闻播报、教育科普
- **不适用**：非美国地域的数据可视化
- **标签**：`数据` `地图` `地理` `美国` `分级统计`
- **所需素材**：无需图片素材；各州数值硬编码在 HTML 的 stateData 中，换数据需改源码并同步 maxDensity 色阶上限。
- **依赖**：GSAP 3.14.2、D3 v7、topojson-client 3.1.0（均为 jsdelivr CDN）；Google Fonts：Inter；运行时 fetch us-atlas@3 states-10m.json（CDN）。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/us-map.html 后嵌入工程；无注册变量，标题/副标题/来源文字与州数据都在 HTML 内直接改；重点州列表（highlightStates）也在脚本中。
- **注意事项**：依赖两个在线资源（库 CDN 与州界 topojson），离线渲染会失败；数据为 2024 人口密度示例，需替换成真实数据。
- **本机实测**：⚠️ 环境受限：us-map.html: 帧无变化; 无任何文件呈现动画证据（运行时从 CDN fetch topojson 地理数据，无头测试环境未取回数据，地图静止）

<a id="block-us-map-bubble"></a>
#### 美国气泡地图（US Bubble Map）（us-map-bubble）

- **类型**：场景块　**来源路径**：`registry/blocks/us-map-bubble`
- **规格**：时长 12s　画布 1920x1080
- **用途**：淡显的美国州界底图上叠加前 20 大城市人口气泡：气泡按人口比例定半径、从第一个开始 back.out 逐个弹出，随后引线标注卡（城市名+人口数）从右侧 20px 错位滑入，虚线连接线以 strokeDashoffset 描画连通，纽约位置有扩散脉冲圆环重复 2 次；标题擦除入场，来源行淡入。
- **适用场景**：数据展示、新闻播报、教育科普
- **不适用**：非城市点位类数据（气泡绑定经纬度）
- **标签**：`数据` `地图` `美国` `气泡` `城市`
- **所需素材**：无需图片素材；城市列表（名称/经纬度/人口）硬编码在 HTML 的 cities 数组中。
- **依赖**：GSAP 3.14.2、D3 v7、topojson-client 3.1.0（jsdelivr CDN）；Google Fonts：Inter；运行时 fetch us-atlas@3 states-10m.json。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/us-map-bubble.html 后嵌入工程；无注册变量，改 cities 数组即可换城市与数值，气泡半径比例尺在脚本内。
- **注意事项**：与 us-map 可组合但本块自含底图；依赖 CDN 在线资源；标题/数据需手改。
- **本机实测**：✅ 测试通过

<a id="block-us-map-flow"></a>
#### 美国流向地图（US Flow Map）（us-map-flow）

- **类型**：场景块　**来源路径**：`registry/blocks/us-map-flow`
- **规格**：时长 12s　画布 1920x1080
- **用途**：美国底图上的城市间流向图：12 条硬编码起讫城市对绘制为上拱二次贝塞尔弧线（线宽与透明度随流量 40-100 缩放），弧线以 strokeDashoffset 依次描画，12 个城市圆点与错位标签先后浮现，并有光点沿弧线运动表现流向；标题擦除入场。
- **适用场景**：数据展示、新闻播报、产品介绍
- **不适用**：需要真实 OD 数据热度的分析图（流量为示例数据）
- **标签**：`数据` `地图` `美国` `流向` `弧线` `OD`
- **所需素材**：无需图片素材；flows 数组（from/to/volume）与城市经纬度硬编码在 HTML 中。
- **依赖**：GSAP 3.14.2、D3 v7、topojson-client 3.1.0（jsdelivr CDN）；Google Fonts：Inter；运行时 d3.json 拉取 us-atlas@3 states-10m.json。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/us-map-flow.html 后嵌入工程；无注册变量，改 flows 数组即可换线路与流量；弧线拱高、线宽映射在脚本内可调。
- **注意事项**：依赖 CDN 在线资源；流向为演示数据。
- **本机实测**：⚠️ 环境受限：us-map-flow.html: 帧无变化; 无任何文件呈现动画证据（运行时从 CDN fetch topojson 地理数据，无头测试环境未取回数据，地图静止）

<a id="block-us-map-hex"></a>
#### 美国六边形网格地图（US Hex Grid Map）（us-map-hex）

- **类型**：场景块　**来源路径**：`registry/blocks/us-map-hex`
- **规格**：时长 10s　画布 1920x1080
- **用途**：六边形瓦片版美国地图：每州一枚等权重六边形，按预设列行坐标拼出美国轮廓（无需州界地理数据），瓦片按家庭收入中位数示例数据着色，六边形从中心向外按距离 back.out 错位浮现，缩写标签与数值随后错位淡入；标题擦除入场。
- **适用场景**：数据展示、教育科普、新闻播报
- **不适用**：需要真实地理形状的地图展示（六边形为示意布局）
- **标签**：`数据` `地图` `美国` `六边形` `瓦片网格`
- **所需素材**：无需图片素材；每州数据与网格坐标（col/row）硬编码在 HTML 中。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；Google Fonts：Inter；不依赖 topojson/州界数据。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/us-map-hex.html 后嵌入工程；无注册变量，改州数据表即可换指标与配色映射。
- **注意事项**：六边形布局是固定网格示意，不是真实投影；数据需手改。
- **本机实测**：✅ 测试通过

<a id="block-world-map"></a>
#### 世界地图（World Map）（world-map）

- **类型**：场景块　**来源路径**：`registry/blocks/world-map`
- **规格**：时长 14s　画布 1920x1080
- **用途**：世界分级统计地图（示例数据为人均 GDP）：标题 clip-path 擦除入场，各国路径从中心以 0.02 秒/国错位浮现，渐变图例与来源行淡入，GDP 前五国家依次做亮度+白描边脉冲高亮；含 hover tooltip（视频渲染中不触发）；国家边界运行时从 CDN 拉取 world-atlas countries-110m.json，D3 投影绘制 SVG。
- **适用场景**：数据展示、新闻播报、教育科普
- **不适用**：需要精确投影量算的专业制图
- **标签**：`数据` `地图` `地理` `世界` `分级统计`
- **所需素材**：无需图片素材；国家数值硬编码在 HTML 的数据表中，换指标需改源码。
- **依赖**：GSAP 3.14.2、D3 v7、topojson-client 3.1.0（jsdelivr CDN）；Google Fonts：Inter；运行时 d3.json 拉取 world-atlas@2 countries-110m.json。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/world-map.html 后嵌入工程；无注册变量，标题/副标题/来源与国家数据在 HTML 内直接改；重点国家列表在脚本中。
- **注意事项**：registry 描述提到"旋转地球插图"，但源码中并无该元素（仅有 hover tooltip），以实际代码为准；依赖 CDN 在线资源，离线会失败。
- **本机实测**：⚠️ 环境受限：world-map.html: 帧无变化; 无任何文件呈现动画证据（运行时从 CDN fetch topojson 地理数据，无头测试环境未取回数据，地图静止）

## 特效质感（53）

### 场景块（28）

<a id="block-camera-dolly-zoom"></a>
#### 推轨变焦（Dolly Zoom / Vertigo）（camera-dolly-zoom）

- **类型**：场景块　**来源路径**：`registry/blocks/camera-dolly-zoom`
- **规格**：时长 4s　画布 1920x1080
- **用途**：希区柯克推轨变焦：相机向主体推近或拉远的同时视场角反向变化，每帧由距离d解算焦距（d·tan(FOV/2)=常数，CSS 3D中即 perspective/distance 恒定），因此主体在画面中大小锁死不动，而背景纵深塌缩或涌入；内置五重拱门+后墙的多层translateZ占位场景演示该约束，方向/强度/初始距离/缓动为变量。
- **适用场景**：品牌宣传、活动开场、发布会、产品介绍
- **不适用**：只对多层深度内容有效：单层平面元素放进rig看不到效果；要求主体在z=0平面、背景至少两三个translateZ深度层，且保持preserve-3d不被overflow裁剪。
- **标签**：`相机` `景深` `3D` `电影感`
- **所需素材**：内置拱门占位深度场景；替换自己的内容需按契约分层（主体translateZ(0)，背景translateZ负值多层），无图片变量。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；纯CSS 3D实现，无外部图片/字体。
- **可编辑变量**（4）：direction=变焦方向（in/out）、strength=移动强度（末/始距离比）、subjectDistance=初始相机-主体距离、easing=推轨缓动
- **使用方式**：整个HTML合成文件（compositions/camera-dolly-zoom.html）；变量：direction（in推近/out拉远）、strength（末始距离比1.1-4）、subjectDistance（初始距离600-3000px）、easing；放入#dz-rig的内容必须保持多层深度结构。
- **本机实测**：✅ 测试通过

<a id="block-chrome-orb"></a>
#### 铬面球体（Chrome Orb）（chrome-orb）

- **类型**：场景块　**来源路径**：`registry/blocks/chrome-orb`
- **规格**：时长 2s　画布 1920x1080
- **用途**：WebGPU着色器渲染：黑底上一颗镜面铬质球体反射明亮的工作室灯光，金属高光随视角流动；无GSAP时间线，画面由着色器按时间自驱循环。
- **适用场景**：背景垫底、品牌宣传、活动开场
- **不适用**：需要WebGPU渲染环境（data-requires-webgpu）；纯物体特写，无前景信息层。
- **标签**：`WebGPU` `着色器` `铬` `金属` `材质`
- **所需素材**：无需素材，纯着色器生成。
- **依赖**：本地 lib/shaders.iife.js（shaders.com MIT）+ WebGPU；无CDN脚本。
- **使用方式**：整个HTML合成文件（compositions/chrome-orb.html）；无变量，2秒着色器循环；渲染需WebGPU。
- **本机实测**：⚠️ 环境受限：chrome-orb.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-cinemagraph"></a>
#### 局部动态照片（Cinemagraph）（cinemagraph）

- **类型**：场景块　**来源路径**：`registry/blocks/cinemagraph`
- **规格**：时长 10s　画布 1920x1080
- **用途**：CSS绘制的静物照（桌面、杯托、咖啡杯、书本、光带、窗格）整体定格，仅一个羽化窗口内保持动态：Canvas上的14缕蒸汽按各自种子随机参数升起摇曳，每缕周期数整除总时长，使末帧等于首帧、渲染无缝循环；描述建议把占位静物换成"定格帧+蒙版循环视频"即可做成实拍cinemagraph。
- **适用场景**：背景垫底、品牌宣传、社媒短视频、产品介绍
- **不适用**：占位场景是内置CSS咖啡静物，实拍素材需自行合成定格帧与循环视频；不适合需要全画面运动的画面。
- **标签**：`局部动态` `定格` `照片` `无缝循环`
- **所需素材**：无需素材（内置咖啡静物占位）；实拍用法需自备定格帧图片与短循环视频并替换动态窗口区域。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；Canvas 2D（mulberry32种子随机、全程无Math.random）；无外部图片。
- **使用方式**：整个HTML合成文件（compositions/cinemagraph.html）；无变量，动态窗口位置/尺寸在DOM与样式中改；10秒无缝循环锁定。
- **本机实测**：✅ 测试通过

<a id="block-code-3d-extrude"></a>
#### 代码3D浮雕（Code 3D Extrude）（code-3d-extrude）

- **类型**：场景块　**来源路径**：`registry/blocks/code-3d-extrude`
- **规格**：时长 8s　画布 1920x1080
- **用途**：语法高亮代码先烘焙到离屏2D画布（字体加载后取最终字形度量），作为CanvasTexture驱动Three.js渲染的带光照、斜切边的3D板：代码板在真实三维空间中旋转翻越（WebGL真实深度与光照，非2D变换），最终落定到正对镜头的可读视角。
- **适用场景**：教程演示、口播讲解、产品介绍、发布会
- **不适用**：需要WebGL环境；代码内容为脚本常量（无变量），换代码需改源码。
- **标签**：`代码` `3D` `WebGL` `开发者`
- **所需素材**：无需素材；展示的代码在脚本 code 常量中直接改。
- **依赖**：GSAP 3.14.2 + Three.js 0.147（均 jsdelivr CDN）；WebGL canvas 渲染。
- **使用方式**：整个HTML合成文件（compositions/code-3d-extrude.html）；无声明变量，代码文本与旋转时序在脚本内改；8秒固定。
- **本机实测**：✅ 测试通过

<a id="block-code-particle-assemble"></a>
#### 代码粒子聚合（Code Particle Assemble）（code-particle-assemble）

- **类型**：场景块　**来源路径**：`registry/blocks/code-particle-assemble`
- **规格**：时长 8s　画布 1920x1080
- **用途**：数千个GPU粒子（Three.js WebGL点云）先在空间中散布游动，随后飞向代码每个字形的像素位置聚拢，最终解析成可读的语法高亮文本——粒子采样字形像素成字，不是token补间动画。
- **适用场景**：发布会、产品介绍、教程演示、品牌宣传
- **不适用**：需要WebGL与较高GPU负载；代码为脚本常量，换代码需改源码。
- **标签**：`代码` `粒子` `GPU` `WebGL` `开发者`
- **所需素材**：无需素材；目标代码在脚本 code 常量中改。
- **依赖**：GSAP 3.14.2 + Three.js 0.147（jsdelivr CDN）；WebGL点云渲染。
- **使用方式**：整个HTML合成文件（compositions/code-particle-assemble.html）；无变量，代码在脚本内改；8秒固定。
- **本机实测**：✅ 测试通过

<a id="block-code-shader-dissolve"></a>
#### 代码着色器溶解（Code Shader Dissolve）（code-shader-dissolve）

- **类型**：场景块　**来源路径**：`registry/blocks/code-shader-dissolve`
- **规格**：时长 7s　画布 1920x1080
- **用途**：代码像被"编译"出来一样显现：GPU片段着色器从带种子的噪声中解析出代码，溶解前沿带色差分离与边缘辉光扫过字形，完成后保持清晰定格；代码先烘焙为纹理再走WebGL管线（Three.js）。
- **适用场景**：发布会、教程演示、产品介绍
- **不适用**：需要WebGL环境；代码为脚本常量，换代码需改源码。
- **标签**：`代码` `着色器` `WebGL` `溶解` `开发者`
- **所需素材**：无需素材；代码在脚本 code 常量中改。
- **依赖**：GSAP 3.14.2 + Three.js 0.147（jsdelivr CDN）；WebGL片段着色器。
- **使用方式**：整个HTML合成文件（compositions/code-shader-dissolve.html）；无变量，代码在脚本内改；7秒固定。
- **本机实测**：✅ 测试通过

<a id="block-editorial-flash-overlay"></a>
#### 杂志感闪光叠加层（editorial-flash-overlay）

- **类型**：场景块　**来源路径**：`registry/blocks/editorial-flash-overlay`
- **规格**：时长 4s　画布 1920x1080
- **用途**：透明底叠加层：在约 58% 时长处触发一次快门闪光——0.04s 内中性偏暖白洗层冲到 0.92 不透明度，径向核心层（screen 混合，带轻微旋转）从 0.86 放大弹入，斜向扫光带横向掠过；随后 0.18-0.34s 分层退散。适合盖在剪辑硬切点或人物定格上做相机闪光/社媒 reveal。
- **适用场景**：社媒短视频、卖点强调、标题字幕
- **标签**：`flash` `editorial` `social` `light` `overlay`
- **所需素材**：无需素材，纯内置三层渐变叠加。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/editorial-flash-overlay.html），透明背景直接叠在宿主画面上。无变量；闪光时刻按 data-duration 的 58% 自动对齐，改宿主片段时长即可挪闪光点；颜色可通过源码中 --hf-editorial-flash-* CSS 变量微调。
- **注意事项**：纯叠加层，本体无画面内容，需压在素材上方使用。
- **本机实测**：❌ 失败：editorial-flash-overlay.html: 帧无变化; 无任何文件呈现动画证据

<a id="block-freeze-frame-dressing"></a>
#### 定格手账装饰叠加层（freeze-frame-dressing）

- **类型**：场景块　**来源路径**：`registry/blocks/freeze-frame-dressing`
- **规格**：时长 4s　画布 1920x1080
- **用途**：透明底叠加层：约 24% 时长处白闪 0.06s（快门感），随后碎纸拼贴底纸（左上红角、右上黄角、米色纸面，多边形 clip-path，screen 混合）淡入至 0.64，两条半透明胶带先后从 1.18 倍缩放贴到画面右上与左下角；结尾前纸与胶带整体淡出。为定格画面或抠像人物加 scrapbook 手账质感。
- **适用场景**：社媒短视频、口播讲解、卖点强调
- **标签**：`freeze-frame` `cutout` `scrapbook` `paper` `overlay`
- **所需素材**：无需素材，纯内置纸片/胶带/闪光图形。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/freeze-frame-dressing.html），透明背景叠加在宿主定格画面上。无变量；触发点按 data-duration 的 24% 自动对齐，退出点取 max(hit+0.7, 时长-0.3)。
- **注意事项**：纯叠加层，需压在人物/画面素材上方使用。
- **本机实测**：✅ 测试通过

<a id="block-frost"></a>
#### 冰霜球（frost）

- **类型**：场景块　**来源路径**：`registry/blocks/frost`
- **规格**：时长 2s　画布 1920x1080
- **用途**：黑底中央一颗冰冻蓝色球体，霜晶从球体边缘持续向内蔓延生长，冰面质感细腻，2 秒循环。
- **适用场景**：背景垫底、社媒短视频、活动开场
- **标签**：`webgpu` `webgpu-shader` `shader`
- **所需素材**：无需素材，纯 shader 程序化生成。
- **依赖**：本地 lib/shaders.iife.js（Shaders 库运行时，随包分发）；需 WebGPU；无 GSAP、无外链字体
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/frost.html）。单 canvas + shader，无变量、无 GSAP 时间线（data-no-timeline），2 秒循环；作背景垫底时直接在宿主合成中置于底层并按需延长片段。
- **注意事项**：需支持 WebGPU 的渲染环境；时长固定 2s 循环。
- **本机实测**：⚠️ 环境受限：frost.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-goo"></a>
#### 绿色液态黏液球（goo）

- **类型**：场景块　**来源路径**：`registry/blocks/goo`
- **规格**：时长 2s　画布 1920x1080
- **用途**：黑底中央一颗高光泽绿色液态球，表面像湿黏液一样鼓包、起伏、涟漪，有机形体持续蠕动，2 秒循环。
- **适用场景**：背景垫底、社媒短视频、活动开场
- **标签**：`webgpu` `webgpu-shader` `shader`
- **所需素材**：无需素材，纯 shader 程序化生成。
- **依赖**：本地 lib/shaders.iife.js（Shaders 库运行时，随包分发）；需 WebGPU；无 GSAP、无外链字体
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/goo.html）。单 canvas + shader，无变量、无 GSAP 时间线（data-no-timeline），2 秒循环；作背景垫底时直接在宿主合成中置于底层并按需延长片段。
- **注意事项**：需支持 WebGPU 的渲染环境；时长固定 2s 循环。
- **本机实测**：⚠️ 环境受限：goo.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-heatmap"></a>
#### 热成像发光球（heatmap）

- **类型**：场景块　**来源路径**：`registry/blocks/heatmap`
- **规格**：时长 2s　画布 1920x1080
- **用途**：黑底中央一颗发光球体，热成像色带（红橙黄蓝）在球面持续流动变换，2 秒循环。
- **适用场景**：背景垫底、社媒短视频、活动开场
- **标签**：`webgpu` `webgpu-shader` `shader`
- **所需素材**：无需素材，纯 shader 程序化生成。
- **依赖**：本地 lib/shaders.iife.js（Shaders 库运行时，随包分发）；需 WebGPU；无 GSAP、无外链字体
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/heatmap.html）。单 canvas + shader，无变量、无 GSAP 时间线（data-no-timeline），2 秒循环；作背景垫底时直接在宿主合成中置于底层并按需延长片段。
- **注意事项**：需支持 WebGPU 的渲染环境；时长固定 2s 循环。
- **本机实测**：⚠️ 环境受限：heatmap.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-hologram"></a>
#### 全息投影球（hologram）

- **类型**：场景块　**来源路径**：`registry/blocks/hologram`
- **规格**：时长 2s　画布 1920x1080
- **用途**：黑底中央一颗淡蓝色全息球体，表面有扫描环上下掠过并伴随全息闪烁抖动，科幻感，2 秒循环。
- **适用场景**：背景垫底、社媒短视频、活动开场
- **标签**：`webgpu` `webgpu-shader` `shader`
- **所需素材**：无需素材，纯 shader 程序化生成。
- **依赖**：本地 lib/shaders.iife.js（Shaders 库运行时，随包分发）；需 WebGPU；无 GSAP、无外链字体
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/hologram.html）。单 canvas + shader，无变量、无 GSAP 时间线（data-no-timeline），2 秒循环；作背景垫底时直接在宿主合成中置于底层并按需延长片段。
- **注意事项**：需支持 WebGPU 的渲染环境；时长固定 2s 循环。
- **本机实测**：⚠️ 环境受限：hologram.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-holographic"></a>
#### 虹彩箔球（holographic）

- **类型**：场景块　**来源路径**：`registry/blocks/holographic`
- **规格**：时长 2s　画布 1920x1080
- **用途**：黑底中央一颗全息虹彩箔球，表面彩虹光泽随视角缓慢流转变化，2 秒循环。
- **适用场景**：背景垫底、社媒短视频、活动开场
- **标签**：`webgpu` `webgpu-shader` `shader`
- **所需素材**：无需素材，纯 shader 程序化生成。
- **依赖**：本地 lib/shaders.iife.js（Shaders 库运行时，随包分发）；需 WebGPU；无 GSAP、无外链字体
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/holographic.html）。单 canvas + shader，无变量、无 GSAP 时间线（data-no-timeline），2 秒循环；作背景垫底时直接在宿主合成中置于底层并按需延长片段。
- **注意事项**：需支持 WebGPU 的渲染环境；时长固定 2s 循环。
- **本机实测**：⚠️ 环境受限：holographic.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-light-edge"></a>
#### 边缘流光球（light-edge）

- **类型**：场景块　**来源路径**：`registry/blocks/light-edge`
- **规格**：时长 2s　画布 1920x1080
- **用途**：黑底一颗球体，紫色与青色光带沿球体边缘持续竞速环绕，霓虹描边效果，2 秒循环。
- **适用场景**：背景垫底、社媒短视频、活动开场
- **标签**：`webgpu` `webgpu-shader` `shader`
- **所需素材**：无需素材，纯 shader 程序化生成。
- **依赖**：本地 lib/shaders.iife.js（Shaders 库运行时，随包分发）；需 WebGPU；无 GSAP、无外链字体
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/light-edge.html）。单 canvas + shader，无变量、无 GSAP 时间线（data-no-timeline），2 秒循环；作背景垫底时直接在宿主合成中置于底层并按需延长片段。
- **注意事项**：需支持 WebGPU 的渲染环境；时长固定 2s 循环。
- **本机实测**：⚠️ 环境受限：light-edge.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-liquid-metal"></a>
#### 液态金属球（liquid-metal）

- **类型**：场景块　**来源路径**：`registry/blocks/liquid-metal`
- **规格**：时长 2s　画布 1920x1080
- **用途**：黑底一颗铬金属球，表面如熔融金属般波纹流动、反射扭曲，2 秒循环。
- **适用场景**：背景垫底、社媒短视频、活动开场
- **标签**：`webgpu` `webgpu-shader` `shader`
- **所需素材**：无需素材，纯 shader 程序化生成。
- **依赖**：本地 lib/shaders.iife.js（Shaders 库运行时，随包分发）；需 WebGPU；无 GSAP、无外链字体
- **使用方式**：场景块为完整 HTML 合成文件（安装到 compositions/liquid-metal.html）。单 canvas + shader，无变量、无 GSAP 时间线（data-no-timeline），2 秒循环；作背景垫底时直接在宿主合成中置于底层并按需延长片段。
- **注意事项**：需支持 WebGPU 的渲染环境；时长固定 2s 循环。
- **本机实测**：⚠️ 环境受限：liquid-metal.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-nebula"></a>
#### 球状星云（Nebula，WebGPU 着色器）（nebula）

- **类型**：场景块　**来源路径**：`registry/blocks/nebula`
- **规格**：时长 2s　画布 1920x1080
- **用途**：黑底上一个球体内部旋转着粉色与蓝色的气体漩涡，如同一颗微缩星云星球；WebGPU 着色器渲染的主体物，无 GSAP 时间线，循环动画。
- **适用场景**：背景垫底、品牌宣传、教育科普、活动开场
- **不适用**：不支持 WebGPU 的环境
- **标签**：`WebGPU` `着色器` `星云` `太空` `球体`
- **所需素材**：无需素材，纯着色器生成
- **依赖**：无 CDN 外链；加载本块自带 lib/shaders.iife.js（Shaders 库，MIT）；需支持 WebGPU 的浏览器
- **使用方式**：整个 HTML 合成文件（compositions/nebula.html）。无变量无时间线，2s 循环；作为太空/科技主题的视觉主体或背景垫底。
- **注意事项**：依赖 WebGPU；颜色与形态不可经变量调整。
- **本机实测**：⚠️ 环境受限：nebula.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-obsidian"></a>
#### 黑曜石玻璃球（Obsidian，WebGPU 着色器）（obsidian）

- **类型**：场景块　**来源路径**：`registry/blocks/obsidian`
- **规格**：时长 2s　画布 1920x1080
- **用途**：黑底上一颗深色玻璃球体，表面流动着粉色与青色的虹彩反射光；WebGPU 着色器渲染的质感主体，无 GSAP 时间线，循环动画。
- **适用场景**：背景垫底、品牌宣传、活动开场、发布会
- **不适用**：不支持 WebGPU 的环境
- **标签**：`WebGPU` `着色器` `玻璃` `虹彩` `球体` `暗色`
- **所需素材**：无需素材，纯着色器生成
- **依赖**：无 CDN 外链；加载本块自带 lib/shaders.iife.js（Shaders 库，MIT）；需支持 WebGPU 的浏览器
- **使用方式**：整个 HTML 合成文件（compositions/obsidian.html）。无变量无时间线，2s 循环；适合做高端/科技质感的视觉主体或转场垫底。
- **注意事项**：依赖 WebGPU；颜色不可配。
- **本机实测**：⚠️ 环境受限：obsidian.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-organic-light-leak-overlay"></a>
#### 有机漏光叠加层（Organic Light Leak Overlay）（organic-light-leak-overlay）

- **类型**：场景块　**来源路径**：`registry/blocks/organic-light-leak-overlay`
- **规格**：时长 4s　画布 1920x1080
- **用途**：一次性漏光效果叠加层：琥珀、红、金三层大型径向渐变以 screen 混合压在画面上，4 秒内从 0 升到 0.9 再回落 0.46 最后归零（有限次、不循环），三层各自横移旋转错速，形成胶片漏光的呼吸感。用于回忆段落或动机性转场。
- **适用场景**：品牌宣传、社媒短视频、片头片尾、背景垫底
- **不适用**：需要持续循环漏光的场景（本块单次进出）
- **标签**：`漏光` `胶片` `叠加层` `screen 混合` `转场垫`
- **所需素材**：无需素材，纯 CSS 渐变生成
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无其他外链
- **使用方式**：整个 HTML 合成文件（compositions/organic-light-leak-overlay.html）。无变量：颜色与时长写死（时长会读取 data-duration 自适应）；使用时叠在目标素材之上，透明背景不遮挡下层。4s 锁定。
- **注意事项**：叠加层只有效果无内容，需与底下的画面素材组合使用；想要循环需手动拼接多次。
- **本机实测**：✅ 测试通过

<a id="block-plastic"></a>
#### 塑料球（Plastic，WebGPU 着色器）（plastic）

- **类型**：场景块　**来源路径**：`registry/blocks/plastic`
- **规格**：时长 2s　画布 1920x1080
- **用途**：黑底上一颗高光白色塑料球，表面带柔和棚拍反射与高光点，缓慢转动展示材质；WebGPU 着色器主体物，无 GSAP 时间线。
- **适用场景**：产品介绍、品牌宣传、发布会、背景垫底
- **不适用**：不支持 WebGPU 的环境
- **标签**：`WebGPU` `着色器` `塑料` `材质` `球体` `白色`
- **所需素材**：无需素材，纯着色器生成
- **依赖**：无 CDN 外链；加载本块自带 lib/shaders.iife.js（Shaders 库，MIT）；需支持 WebGPU 的浏览器
- **使用方式**：整个 HTML 合成文件（compositions/plastic.html）。无变量无时间线，2s 循环；可作极简产品/材质展示主体。
- **注意事项**：依赖 WebGPU；材质与颜色不可配。
- **本机实测**：⚠️ 环境受限：plastic.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-rack-focus"></a>
#### 焦点转移（Rack Focus，WebGL 景深）（rack-focus）

- **类型**：场景块　**来源路径**：`registry/blocks/rack-focus`
- **规格**：时长 6s　画布 1920x1080
- **用途**：带真实光圈散景的焦点拉动：块内自带一套夜景外景双深度场景（近处一排实用灯与远处主体灯），焦点平面从近景距离拉到远景距离，失焦一侧炸开成多边形光斑并向画面边角收敛成猫眼形；光斑形状、拉动时序等全部由变量控制，12 个参数可调。
- **适用场景**：品牌宣传、活动开场、发布会、社媒短视频
- **不适用**：想对自己的实拍素材做焦点拉动（本块只能拍内置场景，不处理外部视频）
- **标签**：`景深` `散景` `焦点拉动` `WebGL` `夜景` `电影感`
- **所需素材**：无需素材；场景为程序化点云夜景，焦点/光圈等参数经变量调整
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；WebGL 着色器渲染，无图片外链
- **可编辑变量**（11）：nearfocus=近景对焦距离、farfocus=远景对焦距离、focallength=焦距、aperture=光圈 f 值、blades=光圈叶片数（光斑形状）、catseye=边角猫眼收敛程度、pullstart=拉动开始时间、pullduration=拉动时长、pullease=拉动缓动（GSAP ease）、bokeh=散景曝光、backdrop=背景色
- **使用方式**：整个 HTML 合成文件（compositions/rack-focus.html）。11 个变量：nearfocus/farfocus（起止焦距）、focallength（焦距）、aperture（光圈 f 值）、blades（光圈叶片数=光斑边数）、catseye（边角猫眼程度）、pullstart/pullduration/pullease（拉动时序与缓动）、bokeh（光斑曝光）、backdrop（背景色）。6s 锁定。
- **注意事项**：场景内容是内置夜景（灯串+主体），不能替换成自己的素材；参数组合不当可能出现全画面失焦。
- **本机实测**：✅ 测试通过

<a id="block-snow"></a>
#### 雪花叠加层（Snow）（snow）

- **类型**：场景块　**来源路径**：`registry/blocks/snow`
- **规格**：时长 6s　画布 1920x1080
- **用途**：seek 安全的落雪叠加层：雪花按一次深度抽取同时决定大小、速度与透明度（近处的又大又柔又半透明，远处的细小缓慢），整层从上方循环飘落；中心 rad­ial-mask 镂空约 230px 保证主角或字幕区域干净。density/speed 两档可调。
- **适用场景**：品牌宣传、社媒短视频、片头片尾、背景垫底、电商带货
- **不适用**：非冬季/寒冷主题的内容（会显得违和）
- **标签**：`雪花` `冬天` `粒子` `叠加层` `氛围` `可循环`
- **所需素材**：无需素材，CSS 生成雪花
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无图片/字体外链
- **可编辑变量**（2）：density=密度（稀疏/密集）、speed=下落速度（慢/快）
- **使用方式**：整个 HTML 合成文件（compositions/snow.html）。2 个枚举变量：density（sparse 稀疏/dense 密集）、speed（slow 慢速/fast 快速）；叠加在目标素材上使用，透明背景，中心镂空区不落雪。6s 循环可拼接。
- **注意事项**：画面中心约 230px 半径内无雪花，主体或字幕放中央会完全没有雪覆盖；时长短，循环拼接即可延长。
- **本机实测**：❌ 失败：snow.html: 帧无变化; 无任何文件呈现动画证据

<a id="block-starfield"></a>
#### 星空叠加层（Starfield）（starfield）

- **类型**：场景块　**来源路径**：`registry/blocks/starfield`
- **规格**：时长 6s　画布 1920x1080
- **用途**：seek 安全的夜空星星叠加层：星星按三档大小生成，两层视差缓慢漂移并各自闪烁（twinkle），中心 radial-mask 镂空保持画面中央干净；density/tone/speed 三个枚举变量控制密度、色调（暖/冷/白）与闪烁速度。
- **适用场景**：品牌宣传、片头片尾、背景垫底、社媒短视频、教育科普
- **不适用**：白天/明亮场景
- **标签**：`星空` `星星` `闪烁` `粒子` `叠加层` `视差`
- **所需素材**：无需素材，CSS 生成星星
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；无图片/字体外链
- **可编辑变量**（3）：density=密度（稀疏/密集）、tone=色调（暖/冷/白）、speed=闪烁速度（慢/快）
- **使用方式**：整个 HTML 合成文件（compositions/starfield.html）。3 个枚举变量：density（sparse/dense）、tone（warm/cool/white）、speed（slow/fast 变量名 twinkle 速度）；叠在素材上使用，中心镂空区不布星。6s 循环可拼接。
- **注意事项**：中心约 230px 半径镂空，正中央不放星星；深色底上效果最佳。
- **本机实测**：✅ 测试通过

<a id="block-thin-film"></a>
#### 薄膜干涉（Thin Film）（thin-film）

- **类型**：场景块　**来源路径**：`registry/blocks/thin-film`
- **规格**：时长 2s　画布 1920x1080
- **用途**：WebGPU 着色器单体：黑色背景上一颗球体，边缘泛起肥皂泡式的彩虹薄膜干涉色并持续闪动流转，物体类展示画面，无 GSAP 时间线。
- **适用场景**：背景垫底、品牌宣传、发布会
- **不适用**：需要具体产品实拍图的主展示画面
- **标签**：`WebGPU` `着色器` `物体` `虹彩` `泡泡`
- **所需素材**：无需素材，纯内置着色器图形。
- **依赖**：本地 lib/shaders.iife.js（shaders.com 的 WebGPU 着色器库，随块分发，MIT）；渲染环境需支持 WebGPU。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/thin-film.html 后嵌入工程；无变量，球体与虹彩由着色器内置，可作科技/美妆类点缀镜头。
- **注意事项**：需要 WebGPU 支持。
- **本机实测**：⚠️ 环境受限：thin-film.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

<a id="block-vfx-anamorphic-flare"></a>
#### 变形宽银幕光斑（Anamorphic Streak Flare）（vfx-anamorphic-flare）

- **类型**：场景块　**来源路径**：`registry/blocks/vfx-anamorphic-flare`
- **规格**：时长 10s　画布 1920x1080
- **用途**：Canvas 2D 特效层：约 140 个亮点在画面上缓慢漂移，每个亮点拖出变形宽银幕电影镜头特有的长条水平光斑（蓝紫色调）；实现为高通阈值过滤 + 1/4 分辨率水平条纹缓冲（80 taps）+ samples/3 增益，经 GSAP 驱动的属性 setter 重绘以保证逐帧 seek 一致。
- **适用场景**：背景垫底、品牌宣传、发布会
- **不适用**：需要与实拍镜头光学完全一致合成的严谨场景
- **标签**：`特效` `背景` `光学` `光斑` `canvas`
- **所需素材**：无需素材；光斑为程序化生成。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；本地 Canvas 2D，无 WebGL/WebGPU 要求。
- **可编辑变量**（8）：intensity=条纹强度、threshold=高通阈值、streakLength=条纹长度增益、tint=条纹色调、bloomRadius=辉光半径（px）、timeScale=漂移速率、emitters=发射点数量、backdrop=背景底色
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/vfx-anamorphic-flare.html 后嵌入工程；带 8 个合成变量（强度/阈值/条纹长度/色调/辉光半径/漂移速率/发射点数量/底色），调参即可改观感。
- **注意事项**：registry 标注 stability=experimental；强度过高（max 20）可能出现大面积过曝。
- **本机实测**：✅ 测试通过

<a id="block-vfx-liquid-glass"></a>
#### 液态玻璃（Liquid Glass）（vfx-liquid-glass）

- **类型**：场景块　**来源路径**：`registry/blocks/vfx-liquid-glass`
- **规格**：时长 20s　画布 1920x1080
- **用途**：磨砂玻璃质感展示：背景大字（Ship videos 10x faster）栅格化为贴图置于深处，前景漂浮多块圆角玻璃板（自定义折射着色器 + 白/青/粉三色描边），UnrealBloom 辉光后处理；脚本化的指针在玻璃后移动产生折射扭曲与视差，玻璃组随视点微倾，roughness/透明度随时间微调。总长 20 秒。
- **适用场景**：背景垫底、品牌宣传、发布会
- **不适用**：需要信息高密度可读的画面（玻璃折射会扰动文字）
- **标签**：`html-in-canvas` `WebGL` `玻璃` `折射` `辉光`
- **所需素材**：无需图片素材；背景文案硬编码在 HTML 中。
- **依赖**：GSAP 3.14.2 与 three.js 0.147 及其后处理链（CopyShader、LuminosityHighPassShader、EffectComposer、RenderPass、ShaderPass、UnrealBloomPass）（jsdelivr CDN）；Google Fonts：Inter。
- **可编辑变量**（2）：--bg-color=背景色、--accent-color=强调色
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/vfx-liquid-glass.html 后嵌入工程；提供背景色与强调色两个 CSS 参数，文案改 DOM。
- **注意事项**：registry 标注 experimental；依赖多个 three.js 后处理脚本 CDN 可用。
- **本机实测**：✅ 测试通过

<a id="block-vfx-magnetic"></a>
#### 磁性扭曲（Magnetic）（vfx-magnetic）

- **类型**：场景块　**来源路径**：`registry/blocks/vfx-magnetic`
- **规格**：时长 15s　画布 1920x1080
- **用途**：WebGL2 全屏扭曲效果：着色器把画面每个像素朝光标位置位移（含色差采样），像磁铁把铁屑吸向一点；光标圆点按脚本化路径（近似 8 字）移动，8 秒处触发一次排斥反转（repel 1→0）；页面文字面板在形变下保持可读，DOM 经 html-in-canvas 由浏览器原生栅格化为纹理。
- **适用场景**：背景垫底、品牌宣传、发布会
- **不适用**：静态排版画面（效果完全依赖光标运动）
- **标签**：`html-in-canvas` `WebGL2` `磁性` `扭曲` `光标`
- **所需素材**：无需素材；页面文案（说明文字与提示）硬编码在 HTML 中。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；WebGL2 与 html-in-canvas 渲染环境；无 three.js。
- **可编辑变量**（2）：--bg-color=背景色、--text-color=文字颜色
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/vfx-magnetic.html 后嵌入工程；提供背景色/文字色两个 CSS 参数，光标路径与吸/斥时间点在时间线脚本内。
- **注意事项**：registry 标注 experimental；WebGL2 不可用时无降级画面。
- **本机实测**：✅ 测试通过

<a id="block-vfx-shatter"></a>
#### 玻璃碎裂（Shatter）（vfx-shatter）

- **类型**：场景块　**来源路径**：`registry/blocks/vfx-shatter`
- **规格**：时长 12s　画布 1920x1080
- **用途**：玻璃面板破坏三阶段：0 段面板 A（营销文案+柱状图表）完整显示；中段裂纹着色器从撞击点扩散龟裂；随后整面按 Voronoi 凸多边形碎裂成碎片，碎片带重力下落、地面反弹、摩擦减速与翻滚的简易物理，露出后方面板 B（HTML is Video），结尾碎片淡出、面板 B 独占画面。总长 12 秒。
- **适用场景**：转场衔接、发布会、品牌宣传
- **不适用**：安静、极简风格的画面衔接
- **标签**：`html-in-canvas` `WebGL` `碎裂` `物理` `玻璃`
- **所需素材**：无需图片素材；面板 A/B 文案硬编码在 HTML 中。
- **依赖**：GSAP 3.14.2 与 three.js 0.147（jsdelivr CDN）；Google Fonts：Inter；需 html-in-canvas 渲染环境。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/vfx-shatter.html 后嵌入工程；无注册变量，裂纹起点、碎裂时刻与物理参数在脚本常量中（CRACK_START/SHATTER_START 等）。
- **注意事项**：registry 标注 experimental；每帧重新栅格化面板贴图，性能开销较大。
- **本机实测**：⚠️ 环境受限：vfx-shatter.html: 帧无变化; JS错误:InvalidStateError: Failed to execute 'drawElementImage' on 'CanvasRenderingConte; 无任何文件呈现动画证据; 存在JS错误（使用 GPU Canvas API（drawElementImage 报 InvalidStateError），无头软件渲染不支持）

<a id="block-water"></a>
#### 水球（Water）（water）

- **类型**：场景块　**来源路径**：`registry/blocks/water`
- **规格**：时长 2s　画布 1920x1080
- **用途**：WebGPU 着色器单体：黑色背景上一颗水面球体，表面有风吹涟漪起伏并倒映蓝天，材质随时间流动，无 GSAP 时间线。
- **适用场景**：背景垫底、品牌宣传、产品介绍
- **不适用**：需要写实水面大场景（本块为单球体特写）
- **标签**：`WebGPU` `着色器` `球体` `水` `材质`
- **所需素材**：无需素材，纯内置着色器图形。
- **依赖**：本地 lib/shaders.iife.js（shaders.com 的 WebGPU 着色器库，随块分发，MIT）；渲染环境需支持 WebGPU。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/water.html 后嵌入工程；无变量，直接作科技/环保主题点缀镜头。
- **注意事项**：需要 WebGPU 支持。
- **本机实测**：⚠️ 环境受限：water.html: 帧无变化（疑似依赖 WebGPU：无头环境可能不支持）; 无任何文件呈现动画证据（依赖 WebGPU，本无头环境不支持（navigator.gpu 缺失））

### 组件（24）

<a id="component-ascii-render-pass"></a>
#### ASCII 渲染通道（ascii-render-pass）

- **类型**：组件　**来源路径**：`registry/components/ascii-render-pass`
- **规格**：时长 4s
- **用途**：把槽位场景栅格化为活字 ASCII 画布：挂载时源内容经 SVG foreignObject 快照到离屏 canvas，按亮度网格逐格从密度渐变字符集（默认 " .:-=+*#%@"）取字绘制；画面先以最粗格距淡入 0.5s，到 resolve_at（默认 1.4s）起 1.2s 内沿 sqrt(2) 幂次五级格距由粗到细对焦，伴随逐格哈希微闪并在末级归零，然后定格为清晰可读的细网格；DOM 源本身永不显示，canvas 即全部画面，全帧为时间的纯函数、可逆 seek。
- **适用场景**：发布会、品牌宣传、教育科普、活动开场
- **不适用**：槽位内容含外部图片或字体的场景（快照内不加载外部资源，仅 data-URI 图与已激活字体）、需要彩色真实画面的场合（输出为单色字符网格）
- **标签**：`ascii` `texture` `quantize` `effects` `slot`
- **所需素材**：需要一个槽位场景：自包含 HTML（内联样式+data-URI 图片），放宿主页 <template data-slot="ascii-render-pass-scene">；不填槽位时自动渲染令牌风格字母徽章瓦片。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **可编辑变量**（5）：charset=密度渐变字符集（暗到亮，前导空格让暗格留空）、grid=最终格距 coarse/med/fine、resolve_at=由粗到细对焦的起始秒、accent=字符墨色 green/blue/violet、exit=退场方式，默认 none 定格
- **使用方式**：挂载式：安装为 compositions/components/ascii-render-pass.html，宿主用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index；变量用 data-variable-values JSON 传入；场景槽由宿主页任意位置的 template data-slot 提供。
- **注意事项**：槽内容必须自包含（外部资源在快照中不加载）；canvas 逐帧全量重绘，勿在宿主叠加运行时随机状态。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据; 存在JS错误（片段依赖宿主提供的挂载 DOM（独立解包后 querySelector 为 null 报错），需完整运行时验证）

<a id="component-camera-shake"></a>
#### 程序化镜头抖动（camera-shake）

- **类型**：组件　**来源路径**：`registry/components/camera-shake`
- **规格**：画布 1920×1080（内置预览画布）
- **用途**：可复用的程序化摄影机抖动库：九种实测预设（手持/标准·广角·长焦 × mild/strong/extreme）以每轴三倍频噪声合成旋转（俯仰/偏航/滚转）与位移，长焦振幅按焦距比例放大；闭式函数逐帧求值、任意 seek 结果一致；按镜头视场自动解算 overscan 防穿帮，带 [data-cs-z] 的深度层自动补偿缩放产生真实视差。片段对外暴露 window.cameraShake(tl, target, opts)，自身附带 #cs-rig 预览画面与参数读数。
- **适用场景**：口播讲解、新闻播报、产品介绍、社媒短视频
- **不适用**：需要逐帧手调关键帧抖动的场合（程序化噪声）、目标元素不含深度层时视差效果有限
- **标签**：`camera` `shake` `handheld` `cinematic`
- **所需素材**：无需素材：把自己要抖的画面放进目标容器即可（子元素标 data-cs-z 增强视差）。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）
- **可编辑变量**（4）：shakeProfile=抖动预设（九种，默认 handheld-normal-mild）、shakeIntensity=振幅倍率、shakeFrequency=频率倍率、shakeRotation=是否含滚转+俯仰/偏航（false 为云台稳定感）
- **使用方式**：库式组件：安装到 compositions/components/camera-shake.html 后既可挂载看预览，也可把其脚本并入合成，在自己的 timeline 里调 window.cameraShake(tl, #your-target, { profile, intensity, frequency, rotation, duration, at })；data-variable-values 变量驱动的是内置预览。
- **注意事项**：变量只作用于片段自带预览；接到自己素材上要走 cameraShake() API；勿用 tl.eventCallback onUpdate 驱动（seek 时会被 GSAP 抑制）。
- **本机实测**：✅ 测试通过

<a id="component-confetti"></a>
#### 彩带礼花（confetti）

- **类型**：组件　**来源路径**：`registry/components/confetti`
- **规格**：画布 760×428（CSS 固定场景）
- **用途**：庆祝爆发：深色场景中央一张聚光卡片，22 枚五色圆角纸屑从卡片后按 seeded 余弦/正弦图案径向斜上爆出（0.8s power2.out，逐枚 0.015s 错峰）并各自旋转，背景三团重模糊色雾缓慢漂移、一道聚光扫过画面；确定性可复现，适合落在行动号召或成功瞬间。
- **适用场景**：活动开场、行动号召、社媒短视频、电商带货
- **不适用**：需要物理级真实纸屑（重力下落、风力）的场合、安静收尾画面（礼花抢戏）
- **标签**：`confetti` `celebration` `particles` `effect`
- **所需素材**：无需素材：纸屑为内置彩色 CSS 粒子；中央卡片文案需改 markup。
- **依赖**：GSAP 3.14.2（demo 经 jsdelivr CDN 加载）
- **使用方式**：粘贴式组件：复制 markup+CSS 进合成，按 demo 时间线在自己的 paused timeline 上驱动（粒子 fromTo 在起始+0.2s 处）；无变量，色值走 --accent。
- **注意事项**：爆发图案由索引公式生成（伪 seeded），角度分布均匀而非真随机；中央卡片为演示底板，可替换为自己的成果画面。
- **本机实测**：✅ 测试通过

<a id="component-echo-smear"></a>
#### 回声拖影（echo-smear）

- **类型**：组件　**来源路径**：`registry/components/echo-smear`
- **用途**：距离自适应的运动拖影工具：attach 时对宿主 timeline 做一次前向烘焙扫描，逐子帧记录每个目标元素真实的 transform 矩阵与透明度轨迹；渲染时按 AE Echo 公式在元素后方铺开时间滞后副本——移动快则副本多、呈拖影糊，慢或静止则副本数为0、轮廓保持锐利；副本以 lighten 混合收入独立隔离组，旋转体外缘用 edgeSpacing 补足间距避免断裂。参数：length 拖影长度、threshold 触发阈值、maxEchoes 上限等。
- **适用场景**：产品介绍、社媒短视频、卖点强调、教程演示
- **不适用**：完全静止的画面（无位移则无拖影）、SVG 内部元素（需 attach 到 svg 根元素）
- **标签**：`特效` `拖影` `echo` `运动模糊` `AE风格`
- **所需素材**：无需素材；作用于宿主已有元素。
- **依赖**：片段本体不含 script 标签，GSAP 由宿主提供（演示页经 jsdelivr 加载 gsap 3.14.2）。
- **使用方式**：工具件（非模板挂载）：把片段 JS 引入宿主脚本，在所有 tween 之后、注册 timeline 之前调用 attachEchoSmear(selector, tl, {length, threshold, ...})；片段无 data-variable-values 变量，参数经 opts 传入。
- **注意事项**：attach 会真实 seek 整条 timeline 烘焙（回调默认静默，onUpdate 驱动的运动需 callbacks:true）；选择器不得匹配到已生成的副本；媒体元素会被惰性占位块替代。
- **本机实测**：✅ 测试通过

<a id="component-echo-trail"></a>
#### 洋葱皮拖尾（echo-trail）

- **类型**：组件　**来源路径**：`registry/components/echo-trail`
- **规格**：时长 3.5s
- **用途**：通用洋葱皮拖尾：沿预定路径（sweep 左右浅S线/rise 垂直上升/arc 弧线）完成一次行进，行进体身后跟 N 个深克隆幽灵——各自显示 t-i*delta 时刻的位置，透明度阶梯递减、随与本体拉开距离而显现；行进体减速落定后所有幽灵收拢重合、透明度精确归零，留下干净的静止定格。主体是槽位：宿主页面级 template[data-slot=echo-trail-subject] 提供任意内容，不填用内置 token 卡片。
- **适用场景**：产品介绍、社媒短视频、标题字幕、卖点强调
- **不适用**：需要连续多次穿梭的段落（只安排一次行进）、噪杂背景（重影会糊）
- **标签**：`拖尾` `洋葱皮` `幽灵` `确定性`
- **所需素材**：主体内容经槽位模板放图片/HTML；不填用内置占位卡。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（5）：echoes=幽灵数量2-6、delta=每幽灵时间滞后秒数(0.03-0.3)、path=行进路径(sweep/rise/arc)、accent=主色(green/blue/violet)、exit=退场(none/fade/up)
- **使用方式**：snippet 安装到 compositions/components/echo-trail.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入；主体槽模板放宿主页面文档级。
- **注意事项**：幽灵是主体的深克隆（去 id）；时长不足时整段等比压缩；每幽灵还有轻微递减缩放制造纵深。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-extended-keyframe"></a>
#### 延展关键帧缓动库（extended-keyframe）

- **类型**：组件　**来源路径**：`registry/components/extended-keyframe`
- **用途**：永不完全落定的入场缓动工具库：window.EK 提供预计算双指数缓动表——元素在前20%时长走完87%路程，剩余路程以长尾指数蠕行延续到最后一帧，速度曲线经内置数值闸门校验（单峰、无台阶）；attachExtendedArrival(target, tl, opts) 一次调用完成编排：自任意一侧或缩放入场+淡入、在其时长60%处沿来路镜像方向退场，并附240度快门32采样的快门运动模糊（位移走 feOffset 滤镜、缩放走中心距离模糊）。EK.ease 也可单独用作任意 tween 的缓动。
- **适用场景**：产品介绍、标题字幕、社媒短视频、发布会
- **不适用**：每帧都要完全静止的画面（尾部永远在蠕行）、大量元素逐个调用（一次调用管一个元素）
- **标签**：`缓动` `入场` `kinetic-type` `运动模糊` `AE风格`
- **所需素材**：无需素材。
- **依赖**：片段本体不含 script 标签，GSAP 由宿主提供（演示页经 jsdelivr 加载 gsap 3.14.2）；模糊 helper 已捆绑在片段内。
- **使用方式**：工具件：把片段 JS 引入宿主脚本，宿主在自己 timeline 上调用 attachExtendedArrival(target, tl, {at, duration, from, exit, blur, ease}) 接线；EK.ease/build/next/gate 亦可独立取用。
- **注意事项**：opts.at 为入场起始时刻；下一拍最早在其时长60%处接续（尾巴仍在动）；blur:false 可关模糊；from 决定来向（x/y 数值或 scale）。
- **本机实测**：✅ 测试通过

<a id="component-filmed-screen"></a>
#### 实拍屏幕镜头（filmed-screen）

- **类型**：组件　**来源路径**：`registry/components/filmed-screen`
- **用途**：把 DOM 场景实拍成对着一台显示器拍摄的镜头：WebGL 片元着色器对页面截图做透视旋转（俯仰/偏航/滚转）、桶形屏幕弯曲、跟随指定元素的景深对焦（focus 回调返回 Element 或矩形）、散景+色散、LED 亚像素网格、暗角、逐镜头五色调色板调色（可 invert 反相）、辉光、扫描线闪烁与颗粒；多镜头间默认 glide 缓动滑移（可 orbit 到新倾角）或 tear 撕裂硬切，焦点在元素间平滑变焦（rack），末尾默认0.4s淡黑。场景 DOM 放进 canvas[layoutsubtree] 内的 .hf-filmed-screen-scene，并编辑底部 HFFilmedScreen.mount() 的 shots 分镜配置。
- **适用场景**：产品介绍、发布会、教程演示、品牌宣传
- **不适用**：无 Chrome HTML-in-Canvas 能力的渲染环境（镜头自动让位）、追求快速渲染的项目（走 worker 截图，渲染较慢）
- **标签**：`实拍屏幕` `显示器` `LED` `景深` `调色` `WebGL`
- **所需素材**：准备放进 .hf-filmed-screen-scene 的页面内容（UI/图文），以及 mount() 里的 shots 分镜配置（until/tilt/tiltTo/zoom/palette/invert/focus/transition/glide）。
- **依赖**：无外部库与素材依赖（WebGL 内置）；依赖 HyperFrames 渲染器的 HTML-in-Canvas 能力。
- **使用方式**：粘贴式工具件：把片段粘进合成、场景内容放入 .hf-filmed-screen-scene，然后按需修改文件尾部 HFFilmedScreen.mount({canvas, shots, rack, vignette, aberration, led, curve, fadeOut, zIndex}) 配置；无 data-variable-values 变量流程。
- **注意事项**：必须保留 canvas 的 layoutsubtree 属性（脚本创建会拍到空白）；.hf-filmed-screen-scene 需显式像素尺寸（inset:0 量出0）；每实例只接管第一个未占用 canvas。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-grain-overlay"></a>
#### 胶片颗粒覆盖层（grain-overlay）

- **类型**：组件　**来源路径**：`registry/components/grain-overlay`
- **用途**：纯 CSS 动态胶片颗粒：feTurbulence 分形噪声的 SVG data-URI 平铺为200%超出画面的纹理层，以0.5s steps(1)的10帧位移关键帧逐帧跳变位置模拟颗粒闪烁；默认0.15不透明度、pointer-events:none、z-index 100 盖在所有内容上。无 JS、无 GSAP 依赖。
- **适用场景**：背景垫底、品牌宣传、新闻播报、社媒短视频
- **不适用**：需要帧级确定噪点种子的精确渲染
- **标签**：`纹理` `颗粒` `overlay` `胶片`
- **所需素材**：无需素材。
- **依赖**：无外部依赖（内置 SVG 噪点 data URI + CSS keyframes；不依赖 GSAP）。
- **使用方式**：粘贴式片段：把 div+style 粘贴进宿主合成即生效；文件头注释指导调整 opacity/速度/纹理URL/z-index。
- **注意事项**：CSS 无限循环动画与渲染器 seek 机制不联动，导出时颗粒相位可能不确定；层叠顺序靠 z-index 100，必要时自行调整。
- **本机实测**：✅ 测试通过

<a id="component-ink-bleed-reveal"></a>
#### 墨水洇开揭示（ink-bleed-reveal）

- **类型**：组件　**来源路径**：`registry/components/ink-bleed-reveal`
- **规格**：时长 4s
- **用途**：液态墨水在纸上洇开揭示一枚标志：4-6颗墨滴从中心向外洇染，在高斯模糊+alpha硬阈值的粘液链（在低分辨率画布工作缓冲按 SVG goo 公式逐帧重算，保证 seek 确定性）中互相融合成液体边缘，然后墨泊收缩消散，其下 crisp 的标志槽内容清晰浮现；全程叠一层固定种子、永不动画的纸张颗粒。标志为槽位（ink-bleed-reveal-mark），不填渲染内置单字符 monogram；浅色纸感为主调性。
- **适用场景**：品牌宣传、片头片尾、活动开场、社媒短视频
- **不适用**：深色科技调性优先的片子（纸感偏暖）、需要秒级精确 logo 轮廓的场景
- **标签**：`纹理` `ink` `gooey` `揭示` `确定性`
- **所需素材**：标志内容经宿主页面级 template[data-slot=ink-bleed-reveal-mark] 提供；不填用内置字母牌。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（3）：blobs=墨滴数量4-6、accent=墨色(green/blue/violet)、exit=退场(none/fade/up)
- **使用方式**：snippet 安装到 compositions/components/ink-bleed-reveal.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入；标志槽模板放宿主页面文档级。
- **注意事项**：入场固定约2.8s（洇开-融合-收缩），时长不足时压缩；纸张颗粒为静态（设计即如此）。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-light-sweep-pass"></a>
#### 行进主光扫场（light-sweep-pass）

- **类型**：组件　**来源路径**：`registry/components/light-sweep-pass`
- **规格**：时长 4s
- **用途**：一道行进的主光重着色整个场景：一条柔和的对角渐变光带按 angle 角度（默认115=左上主光）从画外横穿到画外一次（1.6s），同时所有标记 data-lit 的元素（内联 --lsp-x 声明其在扫光轴上的位置）的高光、阴影偏移与环境提亮全部由同一个 --light-x 标量经 calc()/clamp() 联动——像打光师推着一盏灯扫过置景；扫完后光线停驻为上三分之一静息主光并定格；落定派发 light-settle-soft 音效事件。场景为槽位（data-slot=scene），不填渲染内置 hero+三卡默认。
- **适用场景**：产品介绍、发布会、品牌宣传、电商带货
- **不适用**：元素未标 data-lit 的任意场景（不标则只有光带经过、无联动重着色）、快节奏剪辑
- **标签**：`光` `sweep` `照明` `overlay` `确定性`
- **所需素材**：场景内容放入安装副本 data-slot=scene；要联动重着色的元素加 data-lit 与内联 --lsp-x（元素中心在扫光轴上的百分比）。
- **依赖**：片段内置 GSAP 3.14.2（jsdelivr CDN）。
- **可编辑变量**（5）：angle=光带角度60-160、sweep_at=扫光开始秒数、strength=强度(subtle/standard)、accent=光带暖色(green/blue/violet)、exit=退场(none/fade/up)
- **使用方式**：snippet 安装到 compositions/components/light-sweep-pass.html；宿主用 class=clip 的 div 加 data-composition-src 挂载，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入；时长不足时进出段等比压缩。
- **注意事项**：场景本身不动，只有光在动；联动重着色依赖逐元素手工标注位置。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-motion-blur"></a>
#### 运动模糊（AE 式快门积分）（motion-blur）

- **类型**：组件　**来源路径**：`registry/components/motion-blur`
- **用途**：效果增强片段而非独立画面：给元素加 data-hf-motion-blur 后，片段把宿主 GSAP 时间线在每个渲染帧的快门窗口内做子帧采样（默认 16 份、720° 快门、中心对齐），克隆出 N+1 份副本按各自采样时刻的 transform 叠放，各以 1/N 不透明度经 plus-lighter 混合求平均，合成沿真实轨迹的速度拖影；元素本体清晰画在拖影之上（sharp:0 可只留模糊），元素静止时副本组自动隐藏。位移、缩放、旋转、3D 旋转、斜切全部驱动拖影。
- **适用场景**：产品介绍、发布会、社媒短视频、品牌宣传
- **不适用**：只对 transform 驱动的 GSAP 动画生效，left/top 动画无效；不补偿已变换的祖先；不产生单边衰减拖尾；指向含大量子树的容器会有明显性能开销。
- **标签**：`motion-blur` `shutter` `after-effects` `velocity` `effect`
- **所需素材**：无需素材，作用于合成里任意已用 GSAP transform 动画的元素。
- **依赖**：宿主必须先经 CDN 加载 GSAP 3.14（demo 用 jsdelivr 的 gsap@3.14.2）；片段本身无外部图片/字体，纯 JS 实现。
- **使用方式**：粘贴式效果片段：安装到 compositions/components/motion-blur.html，把片段脚本并入宿主合成；给要拖影的元素加 data-hf-motion-blur（空值=默认，或双引号键的 JSON 选项 shutterAngle/shutterPhase/samplesPerFrame/fps/sharp），声明式目标在其合成时间线注册时自动附着；命令式用 attachMotionBlur(selector, tl, options)。宿主需逐帧 seek 时间线，否则首帧无模糊。
- **注意事项**：每次 attach 代价是目标的 N+1 份整子树副本并每帧重变换，应指向真正移动的元素而非容器；副本保留 class 但丢失 id，选择器请用 id 或引用；同一元素重复 attach 不会叠加。
- **本机实测**：✅ 测试通过

<a id="component-ordered-dither-pass"></a>
#### 有序抖动（Bayer）转场（ordered-dither-pass）

- **类型**：组件　**来源路径**：`registry/components/ordered-dither-pass`
- **用途**：Bayer 矩阵有序抖动整场转场：挂载时把槽场景一次性光栅到降分辨率离屏缓冲，之后每帧由（源像素、Bayer 阈值、动画抖动量）三参数重推每个输出像素——direction=in 时画面从纯双色噪点（主题底色 vs 强调色）经海报化逐级浮现到完全清晰，out 反向溶成噪点并保持；0.25s 淡入起始态、1.6s power1.inOut 扫过抖动量，之后完全静止。像素故意粗颗粒复古，非误差扩散。
- **适用场景**：片头片尾、品牌宣传、社媒短视频、背景垫底
- **不适用**：槽内容必须自包含（内联样式、data-URI 图片、已激活字体），依赖宿主页面样式或外链图片的内容会被丢弃；不适合照片级平滑渐变诉求。
- **标签**：`dither` `texture` `quantize` `transition` `canvas` `experiment`
- **所需素材**：可选准备要处理的场景内容放入 <template data-slot="ordered-dither-pass-scene">；无槽时渲染内置令牌字母牌。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；画面为 canvas 2D 逐帧重绘；无外部图片/字体。
- **可编辑变量**（5）：matrix=Bayer 矩阵尺寸（2/4/8，越粗越十字网纹）、direction=方向（in 噪点变清晰 / out 清晰变噪点并保持）、levels=抖动相位每通道量化级数（2-6）、accent=双色噪点主色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：挂载式子合成：安装到 compositions/components/ordered-dither-pass.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入；槽内容放宿主页文档级 <template data-slot="ordered-dither-pass-scene">。
- **注意事项**：确定性 canvas 律：源缓冲与色表挂载时固定，时长只伸缩 HOLD；不要指望中途换图。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据; 存在JS错误（片段依赖宿主提供的挂载 DOM（独立解包后 querySelector 为 null 报错），需完整运行时验证）

<a id="component-segmentation-flood"></a>
#### AI 分割蒙版扫描（segmentation-flood）

- **类型**：组件　**来源路径**：`registry/components/segmentation-flood`
- **用途**：机器视觉 HUD 读数：半透明强调色分割蒙版按扫描行量子化（2-3 帧一步）地涌入槽主体的 2-4 个区域（左上到右下错峰），每区随后落一枚细边角括号与等宽字体标签芯片；过程伴随确定的 2 帧 HUD 亮度闪烁，扫描完成瞬间闪烁停止，定格为干净的标注读数。参考 gmunk 分割表的红色蒙版质感，令牌化配色。
- **适用场景**：产品介绍、发布会、教育科普、卖点强调
- **不适用**：实验性 HUD 风格，与干净简约/传统企业调性相冲；区域几何由种子表固定，不能手动指定区域坐标。
- **标签**：`ai` `hud` `segmentation` `canvas` `experiment`
- **所需素材**：可选准备被读数的主体（图片/静音视频/HTML）放 <template data-slot="segmentation-flood-subject">；无槽时用内置令牌场景。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；canvas 2D 逐帧重绘；无外部图片/字体。
- **可编辑变量**（5）：regions=区域标签（逗号分隔，取 2-4 个，如 Figure,Signal,Ground）、flood_at=扫描开始时刻（秒，默认 0.8）、flicker=HUD 闪烁开关（on/off）、accent=蒙版颜色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：挂载式子合成：安装到 compositions/components/segmentation-flood.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入；主体槽放宿主页文档级 template，直连 img/video 自动铺满。
- **注意事项**：蒙版几何与分步来自固定 LCG 种子表，逐帧为纯函数；flood_at 会被钳制保证扫描与出场都在片长内。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-shimmer-sweep"></a>
#### 高光扫过（shimmer-sweep）

- **类型**：组件　**来源路径**：`registry/components/shimmer-sweep`
- **用途**：高光扫过效果：给任意 class="shimmer-sweep-target" 的元素自动注入一层斜向线性渐变高光遮罩（overlay 混合，默认 120°、带宽 20%），宿主时间线驱动 --shimmer-pos 从 -20% 扫到 120% 让光带掠过文字或元素表面；颜色/带宽/角度均可经 CSS 变量定制，适合 AI 感、高级感的文字提亮。
- **适用场景**：品牌宣传、标题字幕、卖点强调、发布会
- **不适用**：扫光位置由宿主时间线驱动，非自动循环；对大面积图形区块效果弱于文字。
- **标签**：`shimmer` `highlight` `gradient-mask` `effect` `text`
- **所需素材**：无需素材：把类名挂到自己的文字/元素上即可；可选调 --shimmer-color/--shimmer-width/--shimmer-angle。
- **依赖**：无外部依赖（内置 CSS+注入脚本），需宿主合成加载 GSAP 3.14 驱动扫光位置；无外部图片/字体。
- **使用方式**：粘贴式片段：安装到 compositions/components/shimmer-sweep.html，把样式与注入脚本放到目标元素之后；目标元素加 class="shimmer-sweep-target"，宿主时间线按注释补间 .shimmer-sweep-target 的 --shimmer-pos（demo 配方：1.2s power2.inOut，可错峰多目标）。
- **注意事项**：无 data-composition-variables：全部定制走 --shimmer-* CSS 变量；遮罩是 overlay 混合，极浅底色上高光可能不明显。
- **本机实测**：✅ 测试通过

<a id="component-slit-scan-reveal"></a>
#### slit-scan 时间切片揭示（slit-scan-reveal）

- **类型**：组件　**来源路径**：`registry/components/slit-scan-reveal`
- **用途**：时间切片揭示：画面按行（或列）切成窄带，每带采样主体在 t-偏移(i) 时刻的状态——主体（强调色圆环+轨道点的令牌标记）从侧翼以衰减正弦摆入时，各带因偏移不同而把到达抹成时间拖影，近带先至、远带尾随；resolve_at 时刻偏移一次收敛归零（0.6s 缓动），拖影拉合、主体定格居中并完全静止。确定性 canvas：偏移抖动表挂载时一次算定。
- **适用场景**：片头片尾、品牌宣传、活动开场、社媒短视频
- **不适用**：主体是内置令牌标记（圆环+轨道点），不能换成任意图片或文字；实验性时间变形，写实叙事场景慎用。
- **标签**：`slit-scan` `time` `canvas` `reveal` `experiment`
- **所需素材**：无需素材，主体为内置令牌标记；只需选轴与偏移参数。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；canvas 2D 逐帧重绘；无外部图片/字体。
- **可编辑变量**（5）：axis=切片轴（rows 行切片 / cols 列切片）、spread=最大采样偏移（秒，默认 0.45）、resolve_at=偏移开始收敛时刻（秒，默认 2.2）、accent=标记颜色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：挂载式子合成：安装到 compositions/components/slit-scan-reveal.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入。
- **注意事项**：每帧对每条切片整体重绘主体，条带多时渲染成本高；resolve_at 会被钳制保证收敛与出场都在片长内。
- **本机实测**：✅ 测试通过

<a id="component-soft-blob-touch"></a>
#### 软体触点（soft-blob-touch）

- **类型**：组件　**来源路径**：`registry/components/soft-blob-touch`
- **用途**：AI 感软体登场：一颗由层叠径向渐变加种子颗粒场构成的软球（无任何硬边）缓慢内部漂移待机；一枚触点减速落到指定位置，软体朝触点方向鼓出吸附凸起（attack 前 75% 行程），触点抬起时以解析衔接、速度守恒的欠阻尼弹簧回弹恢复——中途重定向不掉速度。颗粒粗细与主体颜色可调。
- **适用场景**：产品介绍、发布会、品牌宣传、社媒短视频
- **不适用**：单次触点互动编排，不做连续跟随指针或多次点击；软体形态是抽象球，不能替换成产品图。
- **标签**：`blob` `material` `touch` `spring` `grain`
- **所需素材**：无需素材，软体与触点全内置；只需定触点坐标与接触时刻。
- **依赖**：组件片段内经 jsdelivr CDN 引入 GSAP 3.14.2；canvas 2D 逐帧重绘（颗粒表固定种子）；无外部图片/字体。
- **可编辑变量**（6）：touch_x=触点落点 X（宿主框百分比）、touch_y=触点落点 Y（宿主框百分比）、touch_at=触点接触时刻（秒，默认 1.6）、grain=颗粒粗细（fine/coarse）、accent=软体颜色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：挂载式子合成：安装到 compositions/components/soft-blob-touch.html，宿主 class="clip" 的 div + data-composition-src 指向该文件，配 data-start/data-duration/data-track-index；变量经 data-variable-values JSON 传入。
- **注意事项**：HOLD 期完全静止（漂移整数周期归零）；touch_at 会被钳制保证形变与回弹尾都在片长内。
- **本机实测**：✅ 测试通过

<a id="component-stop-motion-cadence"></a>
#### 定格动画节奏（stop-motion-cadence）

- **类型**：组件　**来源路径**：`registry/components/stop-motion-cadence`
- **用途**：定格动画法则的演示件：一个驱动器先把时间量化为 floor(t×fps)/fps 再喂给所有运动，四只 token 剪纸形状依次抛掷落地，落地瞬间以接触点为轴压扁、随后几步回弹；所有形体边缘叠加按 floor(step/2) 帧哈希的 2 帧沸腾抖动（boil 可关），落点处闪现恰好 2–3 步生命、大小帧交替的星光；fps 可选 8/10/12，量化基于绝对时间，压缩时长时 fps 网格本身不缩放。
- **适用场景**：社媒短视频、教育科普、品牌宣传、活动开场
- **不适用**：需要平滑连续运动的画面（这是刻意的步进质感）、boil 关闭后期望彻底静止之外的循环动画
- **标签**：`时间法则` `定格动画` `步进` `boil` `实验`
- **所需素材**：无需素材，纯内置剪纸形状与星光。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（4）：fps=步进帧率（8/10/12）、boil=2 帧边缘沸腾（on/off）、accent=主形状颜色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：组件作为 snippet 安装到 compositions/components/stop-motion-cadence.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。accent 决定主形色，其余形状按明度降档而非换色。
- **注意事项**：IN 基准 3.0s，短时长会压缩编排但 fps 网格保持绝对；无 Math.random，全部种子化，可复现。
- **本机实测**：✅ 测试通过

<a id="component-svg-line-draw-loader"></a>
#### SVG 描线加载器（svg-line-draw-loader）

- **类型**：组件　**来源路径**：`registry/components/svg-line-draw-loader`
- **用途**：Anime.js 风格的线条自绘加载器：一条 S 形贝塞尔曲线预置 stroke-dasharray 900，宿主时间线把 CSS 变量 --hf-dash 从 900 补到 0（1.35s power3.inOut），线条从起点画到终点；曲线放在一张圆角卡片容器中居中展示，无入场/退场编排，适合作为循环或单次的加载指示。
- **适用场景**：教程演示、产品介绍、背景垫底
- **不适用**：需要具体图形/logo 描线的场合（路径硬编码为一条曲线）、需要完整入场退场编排的场合
- **标签**：`高级动效` `anime 风格` `描线` `加载`
- **所需素材**：无需素材；如需换图形要改安装副本里的 path 并重设 dasharray。
- **依赖**：片段本体不带 <script src>，需宿主合成已有 GSAP 3 时间线（demo 页经 jsdelivr CDN 加载 gsap）；无字体与图片外链
- **使用方式**：组件作为 snippet 安装到 compositions/components/svg-line-draw-loader.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。无变量；宿主按尾部配方 tl.fromTo(path, {'--hf-dash':900}→0) 驱动。
- **注意事项**：路径与 900 的 dasharray 均为硬编码占位，替换路径需同步改 dasharray 与容器尺寸。
- **本机实测**：✅ 测试通过

<a id="component-texture-mask-text"></a>
#### 纹理遮罩文字（texture-mask-text）

- **类型**：组件　**来源路径**：`registry/components/texture-mask-text`
- **用途**：66 种内置明度遮罩（来自 ambientCG PBR 色图，按砖石/石材/地面道路/木材/金属/有机软质六组）以 CSS mask-image 在文字字形上开出纹理孔洞：给任意文字元素加 hf-texture-text hf-texture-{名称} 类即可让字面呈现砖墙、大理石、沥青、木纹、金属板等质感镂空；片段本体是类库加样式块，无时间线与动画编排，是否动效由宿主决定。
- **适用场景**：标题字幕、品牌宣传、社媒短视频、电商带货
- **不适用**：需要文字入场动画的场合（本体是静态遮罩类库）、需要彩色贴图填充的场合（遮罩只按明度镂空）
- **标签**：`文字` `纹理` `遮罩` `质感`
- **所需素材**：无需额外素材：选 66 个内置遮罩类之一；遮罩 PNG 由安装步骤放入 assets/texture-mask-text/masks 并以 /assets/… URL 引用。
- **依赖**：无外部依赖（纯 CSS mask-image）；遮罩 PNG 属于项目资产路径，非 CDN。
- **使用方式**：组件作为 snippet 安装到 compositions/components/texture-mask-text.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。该组件目标路径为 compositions/components/texture-mask-text/texture-mask-text.html；用法是把文件底部样式块粘进合成、给文字元素加对应类，无需 clip 挂载时间线。
- **注意事项**：本仓库检出的 masks 目录为空，CSS 引用的 /assets/texture-mask-text/masks/*.png 需依赖正式安装流程带入，否则文字被完全遮蔽；confidence 降为 medium。
- **本机实测**：⚠️ 环境受限：无任何文件呈现动画证据（条目文件均正常加载且无JS错误，但不自行运动（组件/示例设计上由 HyperFrames 运行时挂载驱动），独立浏览器环境无法验证动画）

<a id="component-three-orbiting-cards"></a>
#### Three.js 轨道卡片（three-orbiting-cards）

- **类型**：组件　**来源路径**：`registry/components/three-orbiting-cards`
- **用途**：Three.js WebGL 轨道场景：9 块薄卡片网格绕环分布（半径 2.15、椭圆压扁 0.55、深度起伏 0.7），整组随进度公转 360°、俯仰做 0.22 幅度弦调，相机同时做正弦推拉；由宿主 GSAP 时间线把 adapter 的 state.progress 从 0 补到 1（示例 4s 线性）并在 onUpdate 里调 render，完全确定性、无自由运行的 rAF 循环；画布上叠标题与说明文字层。
- **适用场景**：品牌宣传、发布会、活动开场、背景垫底
- **不适用**：不支持 WebGL 的渲染环境、需要卡片承载可读内容的场合（卡片是占位几何）
- **标签**：`Three.js` `WebGL` `3D` `轨道`
- **所需素材**：无需素材，纯 WebGL 占位卡片；标题与说明文字在安装副本中修改。
- **依赖**：Three.js 0.184.0 以 ES module 从 jsdelivr CDN 引入；GSAP 由宿主提供（demo 经 jsdelivr 加载）；需支持 module script 与 WebGL 的环境。
- **使用方式**：组件作为 snippet 安装到 compositions/components/three-orbiting-cards.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。片段暴露 window.__hfThreeRender_three_orbiting_cards = {state, render}；宿主时间线对 state.progress 做 to(1) 补间并挂 onUpdate render，生产环境应复制 adapter 一次并在合成移除时释放 renderer 资源。
- **注意事项**：依赖 WebGL 与 ESM 加载；示例 adapter 内定 760×430 画布尺寸，嵌入不同比例宿主时需调整 renderer 尺寸；卡片为占位几何。
- **本机实测**：✅ 测试通过

<a id="component-whiteboard-ink"></a>
#### 白板手绘（whiteboard-ink）

- **类型**：组件　**来源路径**：`registry/components/whiteboard-ink`
- **用途**：白板手绘：预设简笔（bulb 灯泡/flow 流程/rocket 火箭）或 strokes 槽位自定义多笔画路径按实测长度一笔一笔顺序画出（3.25s 顺序绘制），笔尖 nib 用 getPointAtLength 骑在当前笔迹前端、换笔间小幅抬笔跳步；data-ink="accent" 的笔画走 accent 色（每个预设有一笔强调笔画），画完后笔尖退场、短行说明浮现，锁定画面静置；适合边讲边画的概念解释。
- **适用场景**：教育科普、教程演示、产品介绍、口播讲解
- **不适用**：单笔 logo/签名类揭示（用更轻的 svg-stroke-trace）、需要真实手写笔迹质感的场合（笔迹是 SVG 线条）
- **标签**：`白板` `手绘` `描线` `槽位`
- **所需素材**：免素材可直达三选预设；自绘需在 data-slot="strokes" 组里放自己的 <path> 元素（安装副本内）。
- **依赖**：片段内置 <script src> 从 jsdelivr CDN 加载 GSAP 3.14.2；无字体与图片外链（字体经主题 token 回退 Inter/system-ui）
- **可编辑变量**（5）：sketch=预设简笔（bulb/flow/rocket）、caption=画完后的说明行（空则隐藏）、pen=笔尖演员（show/hide）、accent=强调笔画颜色（green/blue/violet）、exit=退场方式（none/fade/up）
- **使用方式**：组件作为 snippet 安装到 compositions/components/whiteboard-ink.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。strokes 槽位有路径时 sketch 变量被忽略；pen=hide 隐藏笔尖演员，caption 留空隐藏完成后的说明行。
- **注意事项**：自定笔画必须编辑安装副本的 SVG 组；IN 基准 3.55s，短时长会压缩绘制节奏。
- **本机实测**：✅ 测试通过

<a id="component-yt-camera-move"></a>
#### 口播推镜工具箱（yt-camera-move）

- **类型**：组件　**来源路径**：`registry/components/yt-camera-move`
- **用途**：创作者口播视频的推镜工具箱：提供 ytCameraMove/ytCameraReset/ytDefocusPulse 三个 GSAP 辅助函数——对任意包装层（视频、子合成 include、图卡）做缩放（默认 11% zoom）+位移（px）+3D 倾斜/摇移/滚转（自动设 perspective 1200、power2.inOut、1.2s），并让一层径向遮罩的边缘失焦叠层（backdrop blur 7px 只糊边缘）在运镜期间先入后出脉冲，制造 3D 纵深感；文件自带演示时间线（0.4s 推入带 tilt/pan、2.5s 复位）。
- **适用场景**：口播讲解、教程演示、社媒短视频、产品介绍
- **不适用**：希望组件自带画面内容的场合（它只作用于宿主已有层）、不使用 GSAP 时间线的工作流
- **标签**：`相机` `推镜` `口播` `辅助函数`
- **所需素材**：无需素材：作用于宿主已有的视频/图片包装层；失焦叠层 div 需按注释自行放置。
- **依赖**：GSAP 3.14.2 经 jsdelivr CDN（文件头部加载）；无字体图片外链。
- **使用方式**：组件作为 snippet 安装到 compositions/components/yt-camera-move.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。该片段是辅助函数库而非完整剪辑：把 ytCameraMove/ytCameraReset/ytDefocusPulse 与 .yt-cm-defocus CSS 复制进宿主脚本，在宿主时间线上按 at 时刻调用；文件内自预览时间线仅作演示。
- **注意事项**：必须复制 helper 到宿主脚本才会生效；defocus 叠层要与运动层同区域、置于其上方，否则 3D 感丢失。
- **本机实测**：✅ 测试通过

<a id="component-yt-feather-highlight"></a>
#### 羽化聚光灯（yt-feather-highlight）

- **类型**：组件　**来源路径**：`registry/components/yt-feather-highlight`
- **用途**：羽化聚光灯：全帧暗化层（默认 rgba(6,8,12,0.55)）经 radial-gradient 遮罩开一个羽化椭圆孔，孔的位置/半径/暗度全是 CSS 变量（--yt-hl-x/y/rx/ry/dim）；ytHighlightIn 把聚光开在指定目标，ytHighlightTo 把孔平滑滑移到下一个目标（默认 0.9s），ytHighlightOut 整体撤掉暗层——用于口播画面里逐个点亮讲解对象，遮罩从透明中心 52% 过渡到 88% 全黑形成羽化。
- **适用场景**：口播讲解、教程演示、产品介绍、教育科普
- **不适用**：需要硬边聚光或聚光内高亮的场合（羽化椭圆是唯一形态）、需要多个孔同时存在的画面（单孔设计）
- **标签**：`聚光` `遮罩` `口播` `辅助函数`
- **所需素材**：无需素材：作用于宿主已有画面；孔参数以百分比传入函数。
- **依赖**：GSAP 3.14.2 经 jsdelivr CDN（文件头部加载）；无字体图片外链。
- **使用方式**：组件作为 snippet 安装到 compositions/components/yt-feather-highlight.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。复制 ytHighlightIn/ytHighlightTo/ytHighlightOut 与 .yt-hl CSS 到宿主脚本，全屏铺一层 .yt-hl 后按时刻调用；默认演示为 0.5s 开在左目标、2.2s 移到右目标、4.2s 撤除。
- **注意事项**：辅助函数库性质：孔的位置/大小通过函数 opts 传 CSS 变量，无 data-variable-values；遮罩参数用百分比、换容器尺寸无需改值。
- **本机实测**：✅ 测试通过

<a id="component-yt-screen-warp"></a>
#### 屏幕显示质感（yt-screen-warp）

- **类型**：组件　**来源路径**：`registry/components/yt-screen-warp`
- **用途**：让素材读作物理屏幕显示：给媒体包装层加 .yt-screen-warp3d（perspective 1400px、rotateY -3.5°、rotateX 1.6° 的微倾 3D），内部叠 .yt-screen-fx 覆盖层——115° 斜向高光 sheen、3px 周期水平扫描线、4px 像素网格与内阴影暗角，ytScreenOn/ytScreenOff 把这层质感淡入淡出；给录屏/界面素材加 CRT 式实体屏幕氛围。
- **适用场景**：产品介绍、教程演示、社媒短视频、口播讲解
- **不适用**：需要屏幕内容随之变形扭曲的场合（warp 只是固定微倾+覆盖质感）、亮色调、干净现代 UI 的展示（叠加偏暗）
- **标签**：`屏幕质感` `扫描线` `覆盖层` `辅助函数`
- **所需素材**：无需素材：作用于宿主的录屏/界面素材包装层。
- **依赖**：GSAP 3.14.2 经 jsdelivr CDN（文件头部加载）；无字体图片外链。
- **使用方式**：组件作为 snippet 安装到 compositions/components/yt-screen-warp.html，宿主合成里用 class="clip" 的 div + data-composition-src 指向它，配 data-start/data-duration/data-track-index，变量用 data-variable-values JSON 传入（只传要改的）。复制 .yt-screen-warp3d/.yt-screen-fx CSS 与 ytScreenOn/Off 到宿主：warp3d 加在媒体包装层、fx 覆盖层放其内部，再按时刻调用；默认演示 0.8s 开、3.1s 关。
- **注意事项**：辅助函数库性质：透视角度与覆盖层样式在 CSS 里改；fx 需放在 warp 层内部才能随之倾斜。
- **本机实测**：✅ 测试通过

### 示例工程（1）

<a id="example-path-traced-3d"></a>
#### 光线追踪 3D 渲染示例（Path-Traced 3D）（path-traced-3d）

- **类型**：示例工程　**来源路径**：`registry/examples/path-traced-3d`
- **规格**：时长 6s　画布 1920x1080
- **用途**：6 秒 3D 渲染技术示例（1920×1080，data-no-timeline，无 GSAP 时间轴）：深色摄影棚场景中，金色 TorusKnot 结环悬浮并自转微浮动，陶瓷球体、红漆立方体、镀铬小球三个物体以不同相位绕其公转自转，PhysicalSpotLight 暖色聚光（软阴影）+冷色轮廓光+程序生成的双灯带工作室环境贴图提供反射与氛围；相机由纯函数 poseAt(t) 以 smoothstep 缓动推近并环绕（距离 7.4→5.8、高度 2.7→2.1），每帧像素完全由 seek 时间决定、可乱序重绘。核心演示双渲染模式：raster（逐帧光栅化，毫秒级，供预览）与 path（three-gpu-pathtracer 光线追踪，可调每像素采样数与反弹次数，供导出），并用种子随机包裹场景与噪声纹理构建，保证任意渲染 worker/重载的颗粒完全一致；渲染协议为 window.__hf.buildReady 就绪承诺 + hf-seek 事件 event.detail.waitUntil 挂帧，setup 先画一张丢弃帧再就绪。
- **适用场景**：产品展示、品牌宣传、背景垫底、片头片尾
- **不适用**：需要快速出片的预览流程（path 模式逐帧采样极慢）、常规 keyframe 时间轴动画（data-no-timeline，只能程序化 poseAt 驱动）、低端/无 WebGL GPU 环境
- **标签**：`3D` `three.js` `光线追踪` `PBR材质` `确定性渲染` `canvas逐帧`
- **所需素材**：assets/render.js（渲染驱动：双模式切换、种子随机、buildReady/hf-seek 协议）、assets/scene.js（场景：地面/底座/结环/三个公转体、5 种 PBR 材质、聚光+轮廓光、studioEnvironment 程序环境贴图、poseAt 动画，注释标明可自由修改）、assets/vendor/three-path-tracer.min.js 本地打包库与 3 份 MIT LICENSE、vendor/README.md（版本与 SHA-256）；source/ 目录（package.json、build.mjs、verify-render.mjs、测试）为仓库维护源码，hyperframes init 不安装。使用时改 scene.js 即可换模型/材质/运动。
- **依赖**：无 CDN、无网络请求：three.js 0.180.0 + three-gpu-pathtracer 0.0.24 + three-mesh-bvh 0.9.5 已本地打包为 assets/vendor/three-path-tracer.min.js（ES module，MIT 许可证随附）；需要支持 WebGL 的 GPU；path 模式首次 shader 编译较慢（软件 GPU 约 1 分钟）。
- **可编辑变量**（3）：renderer=渲染模式（raster 快速预览 / path 光线追踪导出）、samples=每像素路径采样数（默认 64，1–1024）、bounces=光线反弹次数（默认 4，1–12）
- **使用方式**：完整工程（index.html：data-composition-variables 声明 3 个变量 + data-no-timeline 的 canvas 轨道挂 assets/render.js module + registry-item.json），作为学习/二次开发参考。可复用做法：canvas 作为 .clip 元素由模块脚本逐帧渲染；用 data-composition-variables 暴露 renderer/samples/bounces 变量；window.__hf.buildReady[key] 声明构建就绪、hf-seek 的 event.detail.waitUntil 挂起取帧、同时间戳跳过重绘；withSeededRandom 临时替换 Math.random 保证对象 uuid 与噪声纹理跨 worker 一致；raster/path 双模式共享同一 scene.js；gl.readPixels 读回像素确认 GPU 真正完成。
- **注意事项**：未登记进 registry.json 清单（registry/examples/ 下目录与 registry-item.json 存在，但 registry.json 未收录该条目）；data-no-timeline：动画只能由 poseAt(t) 程序化驱动，不能用常规 keyframe 轨道编辑；path 模式逐帧采样导出极慢（软件 GPU 首次编译约 1 分钟），预览请用 raster 模式；tracer 升级可能改动 _compilePromise 内部接口（代码内已注）。
- **本机实测**：❌ 失败：无测试记录

## 其他（1）

### 场景块（1）

<a id="block-yt-vertical-fill"></a>
#### 竖版素材填充（Vertical Media Filler）（yt-vertical-fill）

- **类型**：场景块　**来源路径**：`registry/blocks/yt-vertical-fill`
- **规格**：时长 8s　画布 1920x1080
- **用途**：竖版图片适配横屏的填充工具：把竖版媒体放进 16:9 框架，三种填充模式——scale（大尺寸模糊副本垫底）、mirror（两侧镜像补边）、copy（两侧直拷补边）；叠加细网格纹理，并对前景层做对比度/亮度/饱和度提亮；素材图片放在块内，实拍 footage 建议留在宿主层。
- **适用场景**：背景垫底、社媒短视频、标题字幕
- **不适用**：直接承载视频素材（本块只处理静态图片，动态素材应放宿主）
- **标签**：`占位` `竖版` `媒体` `填充`
- **所需素材**：需准备一张竖版图片路径填入 CONFIG.src；无图时显示提示占位。
- **依赖**：GSAP 3.14.2（jsdelivr CDN）；系统字体栈。
- **使用方式**：场景块是整个 HTML 合成文件，安装到 compositions/yt-vertical-fill.html 后嵌入工程；无注册变量，CONFIG 控制 src 路径、填充模式（scale/mirror/copy）、网格开关与前景滤镜参数。
- **注意事项**：仅支持静态图片；官方说明建议实拍素材留在宿主工程而非嵌入本块。
- **本机实测**：✅ 测试通过

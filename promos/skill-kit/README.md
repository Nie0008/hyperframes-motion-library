# 推广视频 · 讲解我们自己的开源模板库

三支成片（`*/renders/preview.mp4`），同时也是 **genres 模板跨主题复用的验证实例**：

| 成片 | 复用模板 | 时长 | 内容 |
| --- | --- | --- | --- |
| `promo-knowledge` | knowledge-s3（S3 贴纸） | 27s | AI 能出片吗→规模→离线→质检→GitHub |
| `promo-product` | product-s4（S4 玻璃） | 28s | 痛点→三条卖点→单文件工程→CTA |
| `promo-personalip` | personal-ip-s5（S5 综艺+人物框） | 21s | 我做了开源模板→实拍→场景→CTA |

内容只含已验证事实：规模数字（六风格/十四场景）来自仓库实况；"机器检查+逐帧目检"对应
L1+抽帧记录；配音=edge-tts 男声 YunxiNeural（2026-11-12 用户定版：开源内容统一男声）。渲染/合成/
检查流程与 genres 相同。

复用时的两个坑（已在本批修掉，复制模板时注意）：
1. 目录比 `templates/genres/` 深一层，gsap 相对路径需多退一级（`../../../templates/styles/...`）；
2. 删除场景时要把其 CSS/HTML/JS 一起处理干净，否则残留元素失去样式或引用报错。

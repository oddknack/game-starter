---
name: create-game-assets
description: Plan consistent sprites and optional Gen-image jobs. 规划美术家族与可选 Gen-image 任务。
---

# Asset pass · 素材验收

1. Lock a reference in DESIGN.md. Record camera, light, palette roles, proportions, pivot, output dimensions and displayed size. Preserve the same seed for all variants.
   在 DESIGN.md 锁定参考图、镜头、光照、色板角色、比例、锚点、输出尺寸和显示尺寸。所有变体复用同一基准图。

2. Assign an ID across docs/design/art-prompts.md, docs/assets/images/jobs and assets/asset-manifest.json. Store source, rights, status and approved path. Keep text and numbers in code.
   提示词、任务和素材清单共用同一 ID。记录来源、使用权、状态和正式路径。文字与数字由代码排版。

3. If the external Gen-image CLI is available, read the starter's Gen-image section and run a dry run. Verify the exact references and count. Preserve receipts across interruptions and avoid duplicate paid submissions.
   如有外部 Gen-image CLI，按 starter 的生图章节预览，核对参考图与数量。中断后保留回执，避免重复付费。

4. Check actual alpha on dark and light surfaces, silhouette at game size, pivot stability per frame and a 3×3 repeat for tiles. Ship only reviewed assets.
   在明暗底检查真实透明度、游戏尺寸轮廓、逐帧锚点和地砖 3×3 拼接。只发布已验收素材。

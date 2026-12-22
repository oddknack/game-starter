---
name: game-ui-and-hud
description: Create legible game HUDs, menus and touch controls. 设计易读的 HUD、菜单和触摸控件。
---

# Screen contract · 界面契约

Complete the UI design handoff in AGENTS.md. Pair each preview with matching layout JSON and verify bounds, layers, assets and hit areas against the approved reference.
按 AGENTS.md 交付 UI。每张预览图附同版布局 JSON，逐项对照批准稿核验坐标、图层、素材与热区。

1. Read DESIGN.md and the token file. Rank information by urgency. Keep only in-play decisions in the HUD and put secondary information in a panel.
   读 DESIGN.md 和令牌文件，按紧急程度排序。HUD 只留影响当前操作的信息，其余收入面板。

2. Start at 375×667 with safe insets. Test 48 CSS px touch areas, longest translations and the busiest background. Pair color with a shape, label or count.
   从 375×667 和安全区开始，检查 48 CSS 像素热区、最长译文与最繁忙背景。颜色配合形状、标签或数字。

3. Reuse one button family. Check pressed, disabled, selected, loading and visible keyboard focus. On dialog close restore focus to the invoking control and prevent tap-through.
   复用按钮组件，检查按下、禁用、选中、加载与键盘焦点。关闭弹窗恢复触发控件焦点，防止点击穿透。

4. Compare the same game state at all target sizes. Report collisions, clipped text and action reachability, then retest the smallest viewport.
   各尺寸对照同一局面，记录碰撞、截字和操作可达性，修复后回测最小视口。

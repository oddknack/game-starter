---
name: ego-browser
description: Playtest a local game with the optional ego-browser CLI. 使用可选 ego-browser CLI 试玩本地游戏。
---

# Browser checks · 浏览器验收

1. Use the local preview URL printed by Vite. Run ego-browser skill and follow the installed CLI guide. This checklist does not install a browser. If unavailable, use an authorized browser and name it in the report.
   使用 Vite 输出的本地预览地址。运行 ego-browser skill 并按本机指南操作。此清单不安装浏览器。缺少 CLI 时采用可用且已授权的浏览器并注明。

2. At 375×667 and 390×844 simulate touch. At 1280×900 use a mouse and keyboard. Record viewport, input, overflow and whether the primary action stays reachable.
   375×667、390×844 模拟触摸，1280×900 检查鼠标和键盘。记录尺寸、输入、溢出和主操作可达性。

3. For the starter, activate the button four times and assert 0 → 1 → 2 → 3 → 0. For a real game, test win, loss, retry, reload and background recovery.
   模板连续操作四次应为 0 → 1 → 2 → 3 → 0。正式游戏验证胜负、重试、刷新和前后台恢复。

4. Capture failing states and exact steps. Preserve user tabs and saves. Separate desktop emulation from device results and finish the test session according to the CLI guide.
   保留失败截图和复现步骤，保护用户标签页与存档。区分桌面模拟和真机，按 CLI 指南结束测试会话。

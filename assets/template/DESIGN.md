# Visual contract

The input test uses a centered portrait layout with safe insets. --paper, --ink and --accent define surface, text and action colors. Buttons use an 18px radius, 16px gap, 52px minimum height and 4px pressed offset. Pair filled or empty lights with a counter. Replace these defaults with your own art direction, references, camera and lighting. Update src/styles/tokens.css in the same change. Compare screens at the same state, including long translations and grayscale.

# 项目视觉规范

当前仅为输入自检。开发第一屏时，按本作主题替换下列基线，并同步 src/styles/tokens.css。记录主角轮廓、镜头、光向、材质、主交互区和同一组参考图路径。

| 语义 | 初始约定 |
| --- | --- |
| 画面 | 竖屏，中央主操作区，四边保留安全区 |
| 配色 | 纸面 --paper，文字与轮廓 --ink，主操作和点亮状态 --accent |
| 控件 | 18px 圆角，间距 16px，主按钮高至少 52px，按下沉降 4px，键盘焦点有外框 |
| 识别 | 空心与实心配合计数，文字和数字由代码排版 |

首页、游戏页、结算页用同一组件和令牌。对照同关卡同状态的截图检查小屏、长文案、灰阶与明暗背景，再扩展资产家族。

# Game Starter

[English](README.md) · [中文开发技能](SKILL.zh-CN.md) · [贡献指南](CONTRIBUTING.md) · [安全反馈](SECURITY.md) · [MIT 许可](LICENSE)

面向竖屏 2D 小游戏的 严格模式 TypeScript、Canvas 和 Vite 脚手架。执行一次命令即可创建输入示例、安装依赖、运行测试、构建网页，并安装 **11 个项目级技能**。需要原生端时可以加上 Capacitor。

仓库自带八份原创中英双语游戏指南和两份基于 [pstack](https://github.com/backnotprop/pstack/tree/8dc8b6a4d148e04599f0f09ea5043e7a8f87a343/skills) 的 MIT 授权 TypeScript 指南。新项目 AGENTS.md 要求先读类型建模与 TypeScript 最佳实践，按职责和依赖方向分层，校验严格类型、模块边界和运行时循环依赖。生成项目自带全部资料，无需其他游戏仓库。技能是给 Agent 阅读的 Markdown。浏览器、原生 SDK、生图服务及其凭据需要单独准备。

## 快速开始

脚手架使用 Bun 1.5.0+。请安装 Git 以及游戏模板使用的 Node.js 24、pnpm 11 和 Vite（随游戏依赖安装）。首次安装需要能访问 npm 仓库。进入存放项目的父目录，下面会生成两个同级文件夹。

```sh
git clone https://github.com/oddknack/game-starter.git
bun game-starter/scripts/create.ts ./Moon-Post
cd Moon-Post
pnpm dev
```

打开 Vite 输出的地址。触摸、鼠标点击或聚焦按钮后按空格，计数依次为 0 → 1 → 2 → 3 → 0。示例界面和生成的项目模板统一使用英文，不随浏览器语言切换。Agent 技能指南保留中英文。开发时将点灯示例和测试替换成首关玩法。

## 自动发现工具

新建项目时自动执行一次只读检查。AI 开始开发或验收时依照 AGENTS.md 运行 `pnpm --silent run kit`，根据需求组合工具。GEMINI.md、CLAUDE.md 指向同一份规则。JSON 列出命令参数、工具说明、运行依赖和构建状态。检查过程不会启动外部工具、读取密钥或提交生成任务。

优先使用 `GAME_KIT_ROOT`，其次在项目上级目录逐层查找最近的 game-kit，最后检查 ~/.local/bin/gen-assets 指向的工具目录。项目离开工具库仍可独立构建。发现工具后需要实际运行相应命令才能判定该项通过。

## 已有游戏怎么补装？

如果原项目只有 starter，在两个目录所在的父目录运行下列命令。把 My-Game 换成含 package.json 的游戏目录。

```sh
bun game-starter/scripts/install-skills.ts ./My-Game
```

补装可离线重复执行，只写 .agents/。已有技能保留原样。目录不完整时会提示检查。新建命令拒绝覆盖已有项目。

## 安装清单

| .agents/skills 下的目录 | 用途 |
| --- | --- |
| [game-starter](SKILL.zh-CN.md) | 初始化、架构、技术选型与验收 |
| [principle-type-system-discipline](companions/principle-type-system-discipline.md) | 状态建模与外部数据校验 |
| [typescript-best-practices](companions/typescript-best-practices.md) | 严格模式 TypeScript 和模块边界 |
| [game-design](companions/game-design.md) | 玩法、反馈和教学 |
| [level-design](companions/level-design.md) | 路线和关卡节奏 |
| [puzzle](companions/puzzle.md) | 求解、回放与撤销 |
| [game-ui-and-hud](companions/game-ui-and-hud.md) | 触控、可读性和视觉一致性 |
| [create-game-assets](companions/create-game-assets.md) | 美术规范、来源登记与可选 gen-assets 流程 |
| [game-feel](companions/game-feel.md) | 操作响应与动效 |
| [audio-design](companions/audio-design.md) | 混音与音频中断 |
| [ego-browser](companions/ego-browser.md) | 浏览器试玩验收清单 |

Codex 用户可把完整仓库放进 `~/.codex/skills/game-starter` 或自定义的技能目录。其他 Agent 直接读 SKILL.md 或 SKILL.zh-CN.md。进入生成的游戏后先读 AGENTS.md。可以这样下达任务：

> 使用 $game-starter 创建一款竖屏送信解谜游戏。把三对相同图案连接起来，路线不能交叉。先做一个可解关卡、撤销、重试和通关画面，使用占位图，报告实际测试结果。

AI 先检索可复用素材。gen-assets 新生成的图片、音效、背景音乐均附带可检索的 `.asset.json`。每张 UI 设计稿都须配套同页面、同状态、同版本的布局 JSON。详见[素材交接规则](SKILL.zh-CN.md#6-gen-assets-图片和音效)。

## 参数和验证

- 新目录以字母开头，允许英文字母、数字和单词间的连字符。
- 新建时添加 `--ios`、`--android` 或两者，创建独立 mobile/ 依赖并同步原生工程。发行前替换示例调试标识。编译与签名要另行准备[原生工具链](https://capacitorjs.com/docs/getting-started/environment-setup)。
- `--skills /可信项目/.agents` 优先使用同名自定义技能，缺少的项目由内置指南补齐。使用前检查脚本、素材与许可证。默认包含解谜技能。
- 游戏目录内用 `pnpm verify` 检查、测试和构建，`pnpm preview` 试玩。原生同步先执行 `pnpm build:mobile`，再进入 mobile/ 运行 `pnpm exec cap sync ios` 或对应 Android 命令。
- 分开记录浏览器模拟和真机结果。开发脚手架本身时，在本仓库执行 `bun run verify`。

脚手架与原创技能使用 [MIT 许可证](LICENSE)。分发脚手架代码时请保留许可声明。外部依赖、自备素材和第三方服务遵循各自条款。

项目创建、Capacitor 配置和技能安装分别位于 `src/project`、`src/mobile`、`src/skills`。手动复制脚手架时请一并保留 `src/` 和 `scripts/`。

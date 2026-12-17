# Game development handoff

Read the [starter](.agents/skills/oddknack-game-starter/SKILL.md), [current work](docs/roadmap/CURRENT.md) and [visual contract](DESIGN.md). Inspect changes before editing. Use the relevant project skills under .agents/skills. Keep rules independent of the DOM, storage, audio and native services. Update tests and applicable design notes together. Run pnpm verify. Report commands, device type, untested areas and next steps. Use paid services and publish only within the request.

# 游戏项目交接

先读 [开发技能](.agents/skills/oddknack-game-starter/SKILL.md)、[当前进度](docs/roadmap/CURRENT.md) 和 [视觉规范](DESIGN.md)。按开发技能的路由读取本项目已有的配套技能。检查工作树，保留其他人的改动。新增项目时才运行建项目脚本。

- 用 pnpm 和现有锁文件。开发运行 `pnpm dev`，交付前运行 `pnpm verify`。原生工程存在时另执行 `pnpm build:mobile`，进入 mobile 后按目标平台执行 `pnpm exec cap sync ios` 或 `pnpm exec cap sync android`。
- 规则放在 src/game，隔离 DOM、渲染、音频、存档与原生桥。入口 src/app.js 编排调用。图片走工作区 generate-image，先登记再预览。
- 修改规则或视觉时同步维护对应文档和测试。交接写明路径、命令、结果、未测项和下一步。发布、上传与真实付费任务遵守本次授权范围。

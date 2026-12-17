# Local development

Use Node 24 and pnpm 11. Restore dependencies with `pnpm install --frozen-lockfile`, then run `pnpm dev`, `pnpm verify` and `pnpm preview`. For native builds restore mobile/ separately, run `pnpm build:mobile` from the root and sync from mobile/. Read [AGENTS.md](AGENTS.md) before editing. Keep LICENSE.starter.txt with the starter code.

# 开发入口

Node 24 和 pnpm 11。用 `pnpm install --frozen-lockfile` 恢复依赖，`pnpm dev` 本地开发，`pnpm verify` 检查、测试和构建，`pnpm preview` 预览构建。若有 mobile 目录，另在该目录执行一次冻结安装。

[协作入口](AGENTS.md) · [项目技能](.agents/skills/oddknack-game-starter/SKILL.md) · [视觉规范](DESIGN.md) · [当前任务](docs/roadmap/CURRENT.md) · [美术台账](docs/design/art-prompts.md)

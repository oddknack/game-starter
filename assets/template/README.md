# Local development

Use strict TypeScript, Node.js 24 and pnpm 11. Group modules by responsibility as described in [AGENTS.md](AGENTS.md). Run these commands from the game directory.

| Command | Purpose |
| --- | --- |
| `pnpm install --frozen-lockfile` | Restore dependencies from the lockfile |
| `pnpm --silent run kit` | Discover local tools and task workflows without running them |
| `pnpm dev` | Start the development server |
| `pnpm typecheck` | Type-check the project and the rules without browser or Node globals |
| `pnpm check` | Check types, dependency direction and runtime import cycles |
| `pnpm verify` | Check the source, run tests and build the game |
| `pnpm preview` | Preview the production build |

Open the URL printed by Vite. Tap or click the button four times to light three lamps and reset the counter. For keyboard input, focus the button and press Space or Enter.

For native builds, restore dependencies separately in `mobile/`. Run `pnpm build:mobile` from the game root, then run `pnpm exec cap sync ios` or `pnpm exec cap sync android` from `mobile/`.

Read [AGENTS.md](AGENTS.md) before editing. Keep LICENSE.starter.txt with the starter code.

[Project skill](.agents/skills/game-starter/SKILL.md) · [Visual contract](DESIGN.md) · [Current work](docs/roadmap/CURRENT.md) · [Art log](docs/design/art-prompts.md)

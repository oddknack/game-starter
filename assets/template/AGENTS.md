# Game development handoff

Read the [starter guide](.agents/skills/game-starter/SKILL.md), [current work](docs/roadmap/CURRENT.md) and [visual contract](DESIGN.md). Preserve existing edits and read the relevant game skills under `.agents/skills/`.

## Choose tools from the request

At the start of development, asset work or review, run `pnpm --silent run kit` from the game root. Use the JSON inventory and the user's goal to select and **run** the relevant steps. Do not ask the user to name a skill, tool, command or file path that you can discover. Combine routes when needed. Skip unrelated steps.

| User intent | Route | Expected work |
| --- | --- | --- |
| Menu, shop, HUD, dialog or screen | ui | Plan with game-ui-compiler, reuse or generate art, implement, then check the result with game-ui-qa |
| Sprite, icon, environment | art | Preview gen-assets image jobs, inspect and integrate approved assets |
| Effects or music | audio | Use gen-assets with --sfx or --music, respect audition requirements |
| Drag lag, impact, combos, timing | feel | Check game-feel-kit recipes, bind feedback and measure recordings with game-feel-qa. Add audio only if needed |
| Rules, levels, difficulty | gameplay | Use applicable gameplay skills and deterministic tests |
| Compare or verify | review | Capture the requested state and run the relevant visual or timing checks. Keep inspection-only requests read-only |

Read the selected project skills and the trusted tools' guides. Use each tool's `argv` array with the task arguments and absolute input paths. Respect the host runtime. A found entry still needs a successful command. For a trusted source marked `needs-build`, follow its local build guide and rediscover. If a dependency is unavailable, continue independent work and report the exact coverage gap. Never execute an unknown tool just because a path exists.

Discovery reads no credentials. Keep provider keys outside the game. Preview jobs first, use existing authorization for paid work and respect user approval checkpoints before integration or release. Do not treat discovery as permission to purchase or publish.

## TypeScript

Before writing or reviewing TypeScript, read [type system discipline](.agents/skills/principle-type-system-discipline/SKILL.md), then [TypeScript best practices](.agents/skills/typescript-best-practices/SKILL.md). Use strict TypeScript for gameplay, localization, tests, tooling and Vite configuration. Keep the starter's strict checks enabled.

Model game phases, actions and one-shot events with discriminated unions where their fields differ. Handle variants exhaustively. Parse unknown data at save, configuration and platform boundaries. Use type-only imports for contracts. Fix type errors at the source and avoid unchecked assertions and broad any types.

## Responsibility and dependency direction

- Keep `src/main.ts` thin. Coordinate input, lifecycle and effects in `src/app/`. Feature modules must not import the entry point or coordinator.
- Keep `src/game/` deterministic and platform-independent. Pass inputs and seeded randomness explicitly. Split mechanics, board, scoring or progression into their own folders as each develops independent rules and tests.
- Draw scenes in `src/render/`, bind controls and focus in `src/ui/`, and play cues in `src/audio/`. Consume state and events without deciding scores, rewards or legal moves.
- Put storage and platform adapters in `src/services/`, translations in `i18n/` and styles in `src/styles/`. Keep native work behind a platform boundary.
- Group related code by responsibility, state ownership and reasons to change. Use file length as a review signal only. Avoid numbered fragments, central catch-all files and circular dependencies.

## Asset reuse

Before creating UI art, sound effects or background music, search the project's approved asset folders with `gen-assets --catalog DIR --search TERMS`. Reuse suitable licensed assets directly. Keep each source with its matching `<filename>.asset.json` and record description, usage and tags per job. Use screen and element IDs, gameplay events or music scenes as usage. For variants preview `--reuse FILE.asset.json --folder NEW_DIR --dry-run` before any authorized submission. Keep private receipts out of the game. UI layouts remain required.

## UI design handoff

Pair every UI design image with layout JSON for the same screen, state and revision. Before generating assets, define design size, stable IDs, parent-relative boxes, layers, asset references, typography, button actions and hit areas in `screen.json`. Use Game UI Compiler to produce `layout.json` and `agent.json`, or use the project's equivalent layout format. Deliver these with the matching preview and assets. Image jobs and receipts cannot replace layout data. Verify the implementation against the approved reference at the same size and state. Mark reconstructed coordinates as estimates until checked.

## Verification and delivery

- Use Node 24, pnpm 11 and the existing lockfile. See the [development commands](README.md).
- Run `pnpm verify` for strict type checks, isolated game rules, dependency checks, tests and production build. Add behavior tests for changed rules and save migrations. Report commands, results, device, gaps and next steps in the work log.
- Record references and prompts in the [art log](docs/design/art-prompts.md) before previewing image jobs. Use paid services and publish only within the scope of the request.

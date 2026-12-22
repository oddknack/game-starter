# Game development handoff

Read the [starter guide](.agents/skills/game-starter/SKILL.md), [current work](docs/roadmap/CURRENT.md) and [visual contract](DESIGN.md). Preserve existing edits and read the relevant game skills under `.agents/skills/`.

## TypeScript

Before writing or reviewing TypeScript, read [type system discipline](.agents/skills/principle-type-system-discipline/SKILL.md), then [TypeScript best practices](.agents/skills/typescript-best-practices/SKILL.md). Use strict TypeScript for gameplay, localization, tests, tooling and Vite configuration. Keep the starter's strict checks enabled.

Model game phases, actions and one-shot events with discriminated unions where their fields differ. Handle variants exhaustively. Parse unknown data at save, configuration and platform boundaries. Use type-only imports for contracts. Fix type errors at the source and avoid unchecked assertions and broad any types.

## Responsibility and dependency direction

- Keep `src/main.ts` thin. Coordinate input, lifecycle and effects in `src/app/`. Feature modules must not import the entry point or coordinator.
- Keep `src/game/` deterministic and platform-independent. Pass inputs and seeded randomness explicitly. Split mechanics, board, scoring or progression into their own folders as each develops independent rules and tests.
- Draw scenes in `src/render/`, bind controls and focus in `src/ui/`, and play cues in `src/audio/`. Consume state and events without deciding scores, rewards or legal moves.
- Put storage and platform adapters in `src/services/`, translations in `i18n/` and styles in `src/styles/`. Keep native work behind a platform boundary.
- Group related code by responsibility, state ownership and reasons to change. Use file length as a review signal only. Avoid numbered fragments, central catch-all files and circular dependencies.

## Verification and delivery

- Use Node 24, pnpm 11 and the existing lockfile. See the [development commands](README.md).
- Run `pnpm verify` for strict type checks, isolated game rules, dependency checks, tests and production build. Add behavior tests for changed rules and save migrations. Report commands, results, device, gaps and next steps in the work log.
- Record references and prompts in the [art log](docs/design/art-prompts.md) before previewing image jobs. Use paid services and publish only within the scope of the request.

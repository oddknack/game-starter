# Game development handoff

Read the [starter guide](.agents/skills/game-starter/SKILL.md), [current work](docs/roadmap/CURRENT.md) and [visual contract](DESIGN.md). Check the working tree and preserve existing edits. Read the relevant skills under `.agents/skills/` for each task.

- Use pnpm and the existing lockfiles. See the [development commands](README.md) for Web and native builds.
- Coordinate input and rendering in `src/app.js`. Keep rules in `src/game/` independent of the DOM, storage, audio and native services.
- Record references and prompts in the [art log](docs/design/art-prompts.md) before previewing an image job.
- Update tests and design notes when changing behavior or visuals. Run `pnpm verify` and report commands, device type, results, untested areas and next steps.
- Use paid services and publish only within the scope of the request.

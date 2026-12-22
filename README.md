# Game Starter

[简体中文](README.zh-CN.md) · [Agent guide](SKILL.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [MIT](LICENSE)

Build a portrait 2D game with strict TypeScript, Canvas and Vite. One command creates a working input demo, installs dependencies, runs tests, produces a Web build and installs **eleven project skills**. Add iOS or Android with Capacitor when needed.

The starter includes eight original bilingual game guides and two TypeScript guides adapted from [pstack](https://github.com/backnotprop/pstack/tree/8dc8b6a4d148e04599f0f09ea5043e7a8f87a343/skills) under MIT. Generated AGENTS.md requires both type-system discipline and TypeScript best practices. The game checks types, layer boundaries and runtime cycles without file-length limits. A fresh clone works without any other game repository. Skills are Markdown instructions for an agent. Browser binaries, native SDKs, image generation services and credentials are separate.

## Quick start

Use Bun 1.5.0+ for the starter. The generated game uses Node.js 24, pnpm 11 and Vite. Install Git before cloning. The first project install needs npm registry access. Run from a parent directory that will hold the starter and the game side by side.

```sh
git clone https://github.com/oddknack/game-starter.git
bun game-starter/scripts/create.ts ./Moon-Post
cd Moon-Post
pnpm dev
```

Open the URL printed by Vite. Tap, click or focus the button and press Space. The counter should cycle through 0 → 1 → 2 → 3 → 0. The demo and generated project files use English in every browser locale. The agent guides remain bilingual. Replace the lights mechanic and its test with your first level.

## Discover local tools

Creation runs a read-only inventory. Agents repeat `pnpm --silent run kit` when starting work and select workflows from the goal. AGENTS.md contains the routing rules. GEMINI.md and CLAUDE.md point to the same instructions. The JSON includes CLI arguments, guides, missing runtimes and build status. It does not run the tools, read keys or submit jobs.

Discovery honors `GAME_KIT_ROOT` first, then looks for the nearest game-kit under an ancestor directory, then checks the local gen-assets launcher in ~/.local/bin. Standalone games still build without Game Kit. A successful inventory only confirms discovery. Verify each selected workflow on the target project.

## Already have a game?

If the project only has the starter, run this from the parent directory with both folders present. Substitute the path to the game containing package.json.

```sh
bun game-starter/scripts/install-skills.ts ./My-Game
```

This offline command writes only under .agents/. It preserves existing skill folders and reports incomplete ones for review. You can run it repeatedly. The initial creator refuses an existing destination.

## What is installed?

| Folder in .agents/skills | Use it for |
| --- | --- |
| [game-starter](SKILL.md) | Project setup, architecture, delivery and verification |
| [principle-type-system-discipline](companions/principle-type-system-discipline.md) | Model valid states and parse external data |
| [typescript-best-practices](companions/typescript-best-practices.md) | Strict TypeScript and module boundaries |
| [game-design](companions/game-design.md) | Goals, feedback and onboarding |
| [level-design](companions/level-design.md) | Routes and pacing |
| [puzzle](companions/puzzle.md) | Solvers, replay and undo |
| [game-ui-and-hud](companions/game-ui-and-hud.md) | Touch, accessibility and visual consistency |
| [create-game-assets](companions/create-game-assets.md) | Art direction, provenance and optional gen-assets workflow |
| [game-feel](companions/game-feel.md) | Input response and animation |
| [audio-design](companions/audio-design.md) | Mixing and interruptions |
| [ego-browser](companions/ego-browser.md) | A browser playtest checklist |

For Codex, place the complete repository in `~/.codex/skills/game-starter` or your configured skills directory. Other agents can read SKILL.md directly. In a generated project start with AGENTS.md. Example request:

> Use $game-starter to create a portrait delivery puzzle. Connect three pairs of matching symbols without crossing routes. Build one solvable level, undo, restart and a win screen. Use placeholders and report the checks you ran.

Each new image, effect and music file from gen-assets includes a searchable `.asset.json`. Agents check for reusable assets before generating variants. Every UI preview needs matching layout JSON for the same screen, state and revision. See the [UI handoff](SKILL.md#gen-assets).

## Options and verification

- Use a new folder name starting with a letter. Letters, digits and single hyphens between words are supported.
- Add `--ios`, `--android` or both to create.ts for standalone mobile/ dependencies and native sync. Replace the sample debug ID before distribution. For compilation and signing, set up the [native toolchain](https://capacitorjs.com/docs/getting-started/environment-setup).
- Supply `--skills /trusted/project/.agents` to prefer matching custom skills. Review their scripts, assets and licenses first. Missing entries use the bundled guides. Puzzle is included by default.
- In a generated game run `pnpm verify` for checks, tests and production build, then `pnpm preview`. Use `pnpm build:mobile` before running `pnpm exec cap sync ios` or its Android equivalent inside mobile/.
- Record device and browser checks separately. For starter development run `bun run verify` in this repository.

The starter and its original guides use the [MIT License](LICENSE). Keep the included notice when redistributing starter code. Separately installed dependencies, user assets and external services have their own terms.

Project creation lives in `src/project`, Capacitor setup in `src/mobile` and bundled skill installation in `src/skills`. Keep `src/` with `scripts/` when copying the starter.

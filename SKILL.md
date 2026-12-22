---
name: game-starter
description: Scaffold a mobile game with strict TypeScript, repair missing project skills, decide when to add Capacitor and validate the first playable level. 使用严格模式 TypeScript 创建竖屏小游戏、补装项目技能、选型和验证首关。
---

# Game Starter

[中文完整指南](SKILL.zh-CN.md) · [English](#start-a-project)

For an existing game, read AGENTS.md, DESIGN.md and the current roadmap first. Respect its engine, lockfile, save format and local changes. For a new game, turn the brief into one input, one state change, a goal, a failure and a retry. Record an example solution and its expected result in docs/design/gameplay.md.

## Start a project

Use the path to this skill as S. The default below assumes a user installation. With only this file, clone https://github.com/oddknack/game-starter.git and set S to that directory.

```sh
S="${CODEX_HOME:-$HOME/.codex}/skills/game-starter"
bun "$S/scripts/create.ts" ./Moon-Post
cd Moon-Post
pnpm dev
```

Use Bun 1.5.0+ for the starter and Node 24 with pnpm 11 for the generated game. Start in an existing parent directory with a new game name. The CLI creates the project, installs dependencies and all ten companions, runs verification and optionally adds native targets. Use --ios, --android or both for native projects. On failure inspect the partial project and resume the failed step. Restore an existing lock with `pnpm install --frozen-lockfile`.

For an existing package run `bun "$S/scripts/install-skills.ts" .` from the game root to fill missing skill folders offline. Existing folders stay intact. Review any flagged incomplete folders. For a new game, --skills /trusted/.agents prefers matching local skills, including their scripts. Check rights and contents before distributing a custom copy.

## Choose the delivery path

- Default to a portrait Web game with strict TypeScript ES modules, Vite, Canvas for the scene and DOM/CSS for controls. A pure DOM grid is fine. Test touch, mouse and keyboard.
- Keep the same rules and renderer for Capacitor. Measure cold start, interruption recovery, memory and sustained frame times on a busy scene for 15 minutes.
- For demanding physics or 3D, compare a small scene in a dedicated engine. Preserve existing native projects.

## Route work to .agents/skills

Read each relevant SKILL.md when its task starts.

| Skill | Decision |
| --- | --- |
| principle-type-system-discipline | Read first for state modeling and boundary validation |
| typescript-best-practices | Read next before editing or reviewing TypeScript |
| game-design | Core loop, onboarding and recovery |
| level-design | Route choices and pacing |
| puzzle | Solver, replay and undo invariants |
| game-ui-and-hud | HUD inventory, focus, safe areas and controls |
| create-game-assets | Reference art, asset families and provenance |
| game-feel | Motion, timing and feedback priorities |
| audio-design | Mixing and interruptions |
| ego-browser | Playtest checklist. Run `ego-browser skill` for an installed CLI, or report which available browser you used |

## Build one playable level

Replace the lights input check and its test with the requested mechanic, a result and replay. Keep src/main.ts thin and coordinate scenes in src/app/. Group files by ownership, responsibility and change patterns. File length is a review signal only. Keep strict checking for source, tests, scripts and Vite config. Model actions and events as discriminated unions, narrow unknown data at boundaries and cover variants exhaustively. Run `pnpm check` to verify types, platform-independent rules and module boundaries. Preserve existing project choices during skill repair. Feed actions to pure rules in src/game and return state plus one-shot events. Read state in src/render and src/ui. Route audio through src/audio and storage, localization and bridges through src/services. Never import the app entry from feature modules.

For turn-based games update on actions. For real time, render with requestAnimationFrame and bound fixed-step catch-up. Reset timing and held input after backgrounding. Map pointer coordinates through the displayed canvas rectangle and handle cancellation. Test repeat input and reward idempotence. Version saved data and exercise migrations without overwriting corrupted originals.

Keep styles in src/styles, translations in i18n, tests in tests and tooling in scripts. Import bundled assets with static imports or new URL relative to the module. Keep public/ free of secrets, source artwork and receipts. Use a relative Vite base for embedded builds.

## Match the visual contract

Maintain one DESIGN.md. Define camera, silhouette, lighting, materials, color roles, type, motion, shared controls and reference paths before producing variants. Reuse tokens.css for both DOM and Canvas. Include focused, pressed, disabled and busy states. Keep text in code and pair color with shape or labels. Try 48 CSS pixel targets and check body text contrast of 4.5 to 1 over the busiest background. Compare the same state at multiple sizes.

## Gen-image

This optional external CLI and credentials are supplied separately. Check its help and available models first. Keep credentials in private tool configuration. Record the prompt in docs/design/art-prompts.md and the source, rights, target size and status in assets/asset-manifest.json. Example docs/assets/images/jobs/seed.json:

```json
{"jobs":[{"kind":"image","id":"seed_token_v1","status":"todo","size":"1024x1024","transparent":true,"refs":[],"prompt":"One golden sun token, eight rounded rays, soft upper-left light, strong silhouette at 48px, transparent background, no text."}]}
```

```sh
bun --no-env-file ../generate-image/generate.ts --model gpt-image-2.6-sunburst \
  --jobs docs/assets/images/jobs/seed.json --ids seed_token_v1 --use-refs \
  --folder docs/assets/images/inbox --count 1 --max-images 1 --dry-run
```

Resolve refs such as references/seed.png from docs/assets/images. Inspect the plan, count and output. Only within an authorized paid request, replace --dry-run with --env-file ../generate-image/.env. Preserve receipts and resume ambiguous jobs without resubmitting. Check alpha, pivot and in-game appearance. Keep working with placeholders if the tool is unavailable.

## Mobile and handoff

For an existing H5 project, check the [environment](https://capacitorjs.com/docs/getting-started/environment-setup). Use the existing native configuration if present. For a new standalone mobile/ package, install matching @capacitor/core, CLI (dev) and target packages, initialize with a unique debug ID and webDir www. Build from the game root with `pnpm exec vite build --outDir mobile/www`. Run `pnpm exec cap add ios` once from mobile/ and `pnpm exec cap sync ios` after each build. Substitute android for Android. Resolve plugin imports in the Web package and declare plugins in mobile/ too. Avoid stale service workers and remote dev URLs.

Run `pnpm verify` and `pnpm preview`. Exercise win, loss, retry, reload and interruptions. Simulate touch at 375×667 and 390×844, then mouse and keyboard at 1280×900. Record evidence and gaps in docs/roadmap/CURRENT.md. Distinguish Web emulation, native sync, compilation, signing and device testing. Report the project path, run command and playable scope.

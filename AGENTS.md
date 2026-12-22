# Game Starter maintenance

## Game Kit development principles

Apply these rules to every new feature and change in this tool.

- **Agent-first.** Design the workflow for an AI agent. Document required inputs, expected outputs and how to recover from failures.
- **CLI-first.** Expose every tool operation through a command. Accept arguments, files or standard input so an agent can run it without prompts.
- **Machine-readable results.** Prefer stable JSON for structured results. Document exit codes, keep diagnostics separate from machine-readable output and identify the failed input and corrective action in errors.
- **Headless execution.** Support unattended runs in CI. Test the complete command with synthetic inputs and verify its output and exit status without manual interaction.
- **Feature-based architecture.** Group implementation and tests by capability. Keep CLI entry points thin and share only code with a clear common purpose.
- **Bun and TypeScript.** Use Bun, strict TypeScript and the committed `bun.lock` for tool development, builds and tests. Preserve the host game's runtime and package manager.
- **No manual tool UI.** Do not add dashboards, editors, control panels, interactive report sites or generated pages for manual inspection. Keep game entry points, automated rendering targets and static evidence such as screenshots and diffs when the workflow needs them.

## Generated TypeScript projects

Keep the TypeScript companions in `companions/` with their references and MIT licenses. Read [type system discipline](companions/principle-type-system-discipline.md) before [TypeScript best practices](companions/typescript-best-practices.md) when changing TypeScript. Keep strict checks enabled for generated games. Group modules by responsibility and state ownership. Verify that generated projects enforce rule isolation and reject reverse dependencies and cycles. Use no fixed file-length threshold.

## Scope for this tool

These rules govern the starter itself. Keep `assets/index.html` as the generated game's entry point. Preserve the game's Node, Vite and pnpm setup. Keep project creation, mobile setup and skill installation independently testable.

Keep the generated game's instructions in `assets/template/AGENTS.md`. Do not copy this tool guide into generated games. Follow [CONTRIBUTING.md](CONTRIBUTING.md) for bilingual documentation and template conventions. Run `bun install --frozen-lockfile` and `bun run verify` to test project creation in a temporary directory.

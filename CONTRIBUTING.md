# Contributing · 贡献指南

Use English or Chinese in issues and pull requests. Please describe the game setup, expected result, actual result and smallest reproduction. Keep credentials and private game files out of examples.

欢迎使用中英文提交问题或拉取请求。请写明环境、预期结果、实际结果和最短复现步骤。示例应移除凭据和私有游戏文件。

1. Use Bun 1.5.0+ for the starter and Node 24 with pnpm 11 for the generated game. Fork, clone and change one behavior per branch. Use a new temporary folder for sample games.
   脚手架使用 Bun 1.5.0+，生成的游戏使用 Node 24 和 pnpm 11。派生并克隆仓库，每个分支聚焦一项行为，在临时新目录验证示例。
2. Run `bun install --frozen-lockfile` followed by `bun run verify`. The integration tests fetch dependencies and remove their own temporary projects. Add a regression test for a bug fix.
   先按锁文件安装依赖，再执行上述测试。集成测试会下载依赖并清理自己创建的临时项目。修复问题时请补回归测试。
3. Update both README and SKILL languages. Keep the game template in English and companion guides bilingual and confirm the generated files work without sibling repositories.
   游戏模板统一用英文，仓库 README、SKILL 和配套指南保留双语，验证生成结果不依赖同级仓库。
4. Include commands, outcomes and untested platforms in the pull request. Only contribute material you may share under the project's MIT license.
   在拉取请求中列出命令、结果和未测平台。仅提交有权按 MIT 许可分享的内容。

Discuss the work respectfully. Avoid harassment and private information. Maintainers may remove abusive content or restrict participation.

请就事论事，尊重参与者，避免骚扰与披露私人信息。维护者可以移除不当内容或限制参与。

## Releases · 版本发布

Maintainers publish a stable version by pushing a new tag in the form `vMAJOR.MINOR.PATCH` on the reviewed commit. For example, `v1.2.3` qualifies. Branch pushes, pull requests and preview tags such as `v1.2.3-rc.1` only run checks. After the tests pass, GitHub Actions publishes the tagged source as `game-starter.zip` with a SHA-256 checksum and generated release notes. Use a new version for corrections.

维护者确定正式发布时，在已审查的提交上推送形如 `v1.2.3` 的新标签。分支推送、拉取请求和 `v1.2.3-rc.1` 等预览标签只运行检查。测试通过后，GitHub Actions 自动发布带有更新说明的 GitHub Release，附上 `game-starter.zip` 和 SHA-256 校验文件。已发布版本如需修正，请使用新版本号。

The [CI and Release workflow](.github/workflows/ci.yml) checks pull requests to main, pushes to main and tags starting with `v`. The read-only job builds the ZIP. On a stable tag, the publish job verifies its checksum and uses the tag as the release title. The starter's own version comes from the tag. The version in a generated game's package.json belongs to that game.

GitHub generates **What's Changed** from merged pull requests. Use descriptive PR titles. If the generated notes have no list, the workflow adds up to 100 commit summaries with links and available GitHub authors. The full changelog stays in the notes.

[CI and Release 工作流](.github/workflows/ci.yml) 检查以 main 为目标的 PR、推送到 main 的提交和以 `v` 开头的标签。只读任务构建 ZIP。正式标签触发发布任务，校验文件后用标签作为标题。脚手架版本以标签为准，生成的游戏 package.json 里的版本号由游戏独立管理。

GitHub 根据合并的 PR 生成 **What's Changed**，请使用能说明改动的 PR 标题。若自动说明没有列表，工作流会补充最多 100 条提交摘要、链接和可识别的 GitHub 作者，保留完整变更记录链接。

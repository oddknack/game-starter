# Contributing · 贡献指南

Use English or Chinese in issues and pull requests. Please describe the game setup, expected result, actual result and smallest reproduction. Keep credentials and private game files out of examples.

欢迎使用中英文提交问题或拉取请求。请写明环境、预期结果、实际结果和最短复现步骤。示例应移除凭据和私有游戏文件。

1. Use Node 24 and pnpm 11. Fork, clone and change one behavior per branch. Use a new temporary folder for sample games.
   使用 Node 24 和 pnpm 11。派生并克隆仓库，每个分支聚焦一项行为，在临时新目录验证示例。
2. Run `node --test tests/starter.test.mjs`. The integration tests fetch dependencies and remove their own temporary projects. Add a regression test for a bug fix.
   执行上述测试。集成测试会下载依赖并清理自己创建的临时项目。修复问题时请补回归测试。
3. Update both README and SKILL languages. Keep companion guides bilingual and confirm the generated files work without sibling repositories.
   同步维护中英文 README、SKILL 和双语配套指南，验证生成结果不依赖同级仓库。
4. Include commands, outcomes and untested platforms in the pull request. Only contribute material you may share under the project's MIT license.
   在拉取请求中列出命令、结果和未测平台。仅提交有权按 MIT 许可分享的内容。

Discuss the work respectfully. Avoid harassment and private information. Maintainers may remove abusive content or restrict participation.

请就事论事，尊重参与者，避免骚扰与披露私人信息。维护者可以移除不当内容或限制参与。

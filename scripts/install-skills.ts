import { existsSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { install } from '../src/skills/install.ts'

const args = process.argv.slice(2)
if (args.length !== 1 || args[0].startsWith('-')) {
  console.log('bun scripts/install-skills.ts /path/to/existing-game')
  process.exit(args[0] === '--help' ? 0 : 1)
}
const root = resolve(args[0])
if (!existsSync(join(root, 'package.json'))) throw Error('Missing package.json / 请选择已有游戏根目录')
install(root)

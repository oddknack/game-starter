import { resolve } from 'node:path'
import { createProject } from '../src/project/create.ts'
import { parseArgs } from 'node:util'

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    ios: { type: 'boolean' },
    android: { type: 'boolean' },
    puzzle: { type: 'boolean' },
    skills: { type: 'string' },
    help: { type: 'boolean', short: 'h' },
  },
})
const usage = 'bun scripts/create.ts ./My-Game [--ios] [--android] [--skills /path/to/.agents]'
if (values.help) {
  console.log(usage)
  process.exit(0)
}
if (positionals.length !== 1) throw Error(usage)
const root = resolve(positionals[0])
createProject(root, values)

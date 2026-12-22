import { workflows } from './kit/catalog.ts'
import { discover } from './kit/discover.ts'

// Inventory only. Never execute discovered tools or load provider environment files.
const inventory = discover(process.cwd())
process.stdout.write(JSON.stringify({ version: 1, ...inventory, workflows }, null, 2) + '\n')

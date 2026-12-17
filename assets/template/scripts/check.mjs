import { execFileSync } from 'node:child_process'
import { readFileSync, globSync } from 'node:fs'

for (const file of globSync(['src/**/*.js', 'scripts/**/*.mjs', 'tests/**/*.mjs', 'vite.config.js'])) {
  execFileSync(process.execPath, ['--check', file], { stdio: 'inherit' })
  const code = readFileSync(file, 'utf8')
  if (file.startsWith('src/game/') &&
      /\b(window|document|localStorage|AudioContext|HTMLCanvasElement)\b|(?:from\s*|import\s*\(?\s*)['"][^'"]*\.\.\/(ui|audio|services|render|styles)\//.test(code)) {
    throw Error('Unexpected platform dependency in ' + file)
  }
}

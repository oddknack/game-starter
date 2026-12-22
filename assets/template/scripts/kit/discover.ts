import { accessSync, constants, realpathSync, statSync } from 'node:fs'
import { homedir } from 'node:os'
import { basename, delimiter, dirname, join, resolve } from 'node:path'
import { entries } from './catalog.ts'

function readable(file: string, mode = constants.R_OK) {
  try {
    accessSync(file, mode)
    return statSync(file).isFile()
  } catch {
    return false
  }
}

function executable(name: string) {
  return (process.env.PATH ?? '')
    .split(delimiter)
    .filter(Boolean)
    .some((dir) => readable(join(dir, name), constants.X_OK))
}

function locate(project: string) {
  const explicit = process.env.GAME_KIT_ROOT?.trim()
  if (explicit) return resolve(project, explicit)
  // Search the workspace and its parents without crawling directories or loading code.
  for (let dir = dirname(project); ; dir = dirname(dir)) {
    const kit = join(dir, 'game-kit')
    if (Object.keys(entries).some((name) => readable(join(kit, name, 'package.json')))) return kit
    if (dir === dirname(dir)) break
  }
  try {
    const tool = dirname(realpathSync(join(homedir(), '.local/bin/gen-assets')))
    if (basename(tool) === 'gen-assets' && basename(dirname(tool)) === 'game-kit')
      return dirname(tool)
  } catch {
    // A standalone checkout does not need Game Kit.
  }
  return null
}

export function discover(project: string) {
  const root = locate(project)
  const runtime = {
    bun: executable('bun'),
    ffmpeg: executable('ffmpeg'),
    ffprobe: executable('ffprobe'),
    egoBrowser: executable('ego-browser'),
  }
  const tools = Object.entries(entries).map(([name, relative]) => {
    const dir = root && join(root, name)
    if (!dir || !readable(join(dir, 'package.json'))) return { name, status: 'missing' }
    const entry = join(dir, relative)
    const guide = ['AGENTS.md', 'README.md']
      .map((file) => join(dir, file))
      .filter((file) => readable(file))
    const missing = []
    if (!runtime.bun) missing.push('bun')
    if (name === 'game-feel-qa') {
      if (!runtime.ffmpeg) missing.push('ffmpeg')
      if (!runtime.ffprobe) missing.push('ffprobe')
    }
    if (!readable(entry)) {
      return {
        name,
        dir,
        guide,
        missing,
        status: name === 'gen-assets' ? 'missing-entry' : 'needs-build',
      }
    }
    return {
      name,
      dir,
      guide,
      missing,
      status: missing.length ? 'missing-runtime' : 'found',
      argv: ['bun', '--no-env-file', entry],
    }
  })
  return { root, runtime, tools }
}

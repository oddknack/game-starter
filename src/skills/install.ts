import { cpSync, existsSync, lstatSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export const starter = fileURLToPath(new URL('../../', import.meta.url))
export const names = [
  'game-design',
  'level-design',
  'puzzle',
  'game-ui-and-hud',
  'create-game-assets',
  'game-feel',
  'audio-design',
  'ego-browser',
]

function directory(path: string) {
  if (!existsSync(path)) mkdirSync(path)
  if (!lstatSync(path).isDirectory())
    throw Error('Expected a real directory / 需要真实目录 ' + path)
}

function valid(file: string, id: string) {
  if (!existsSync(file) || !lstatSync(file).isFile()) return false
  const header = readFileSync(file, 'utf8').split(/^---\s*$/m)[1] ?? ''
  return (
    header.split(/\r?\n/).some((line) => line.trim() === 'name: ' + id) &&
    /^description:\s*\S/m.test(header)
  )
}

export function install(root: string, custom?: string) {
  const agents = join(root, '.agents')
  const target = join(agents, 'skills')
  const source = custom && resolve(custom)
  if (source && !names.some((id) => valid(join(source, 'skills', id, 'SKILL.md'), id))) {
    throw Error('No matching skills / 指定目录中未找到配套技能 ' + source)
  }
  for (const id of names) {
    if (!valid(join(starter, 'companions', id + '.md'), id))
      throw Error('Invalid bundle / 技能包不完整 ' + id)
  }
  directory(agents)
  directory(target)
  const invalid: string[] = []
  let count = 0
  function copyOnce(id: string, copy: (destination: string) => void) {
    const dest = join(target, id)
    if (existsSync(dest)) {
      if (!lstatSync(dest).isDirectory() || !valid(join(dest, 'SKILL.md'), id)) invalid.push(id)
      console.log('keep / 保留', id)
      return
    }
    mkdirSync(dest)
    copy(dest)
    count++
    console.log('add / 添加', id)
  }
  // Keep existing projects' local skill links and user edits intact.
  const legacy = 'oddknack-game-starter'
  const starterId =
    !existsSync(join(target, 'game-starter')) && existsSync(join(target, legacy))
      ? legacy
      : 'game-starter'
  copyOnce(starterId, (dest) => {
    for (const part of [
      'SKILL.md',
      'SKILL.zh-CN.md',
      'LICENSE',
      'agents',
      'scripts',
      'src',
      'assets',
      'companions',
    ]) {
      cpSync(join(starter, part), join(dest, part), { recursive: true })
    }
  })
  for (const id of names) {
    copyOnce(id, (dest) => {
      const folder = source && join(source, 'skills', id)
      if (folder && valid(join(folder, 'SKILL.md'), id)) {
        cpSync(folder, dest, { recursive: true })
      } else {
        writeFileSync(join(dest, 'SKILL.md'), readFileSync(join(starter, 'companions', id + '.md')))
      }
    })
  }
  const licenses = join(agents, 'licenses')
  directory(licenses)
  const license = join(licenses, starterId + '-MIT.txt')
  if (!existsSync(license))
    writeFileSync(license, readFileSync(join(starter, 'LICENSE')), { flag: 'wx' })
  if (source && existsSync(join(source, 'licenses'))) {
    cpSync(join(source, 'licenses'), licenses, { recursive: true, force: false })
  }
  if (invalid.length)
    throw Error('Check preserved folders / 请检查保留的异常目录 ' + invalid.join(', '))
  console.log('Skills / 技能 9 · added / 新增 ' + count + ' · ' + target)
}

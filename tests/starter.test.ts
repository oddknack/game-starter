import { test, type TestContext } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { starter } from '../src/skills/install.ts'

const expected = ['audio-design', 'create-game-assets', 'ego-browser', 'game-design', 'game-feel',
  'game-starter', 'game-ui-and-hud', 'level-design', 'puzzle']

function setup(t: TestContext) {
  const parent = mkdtempSync(join(tmpdir(), 'game starter-'))
  t.after(() => rmSync(parent, { recursive: true, force: true }))
  const root = join(parent, 'New-Game')
  const skills = join(root, '.agents', 'skills')
  const command = (script: string, ...args: string[]) => spawnSync(process.execPath,
    [join(starter, 'scripts', script + '.ts'), root, ...args], { cwd: parent, encoding: 'utf8' })
  function existing() {
    mkdirSync(root)
    writeFileSync(join(root, 'package.json'), '{}')
  }
  return { parent, root, skills, command, existing }
}

function ok(run: import('node:child_process').SpawnSyncReturns<string>) {
  assert.equal(run.status, 0, run.stdout + run.stderr)
}

function check(skills: string) {
  assert.deepEqual(readdirSync(skills).sort(), expected)
  for (const id of expected) {
    const text = readFileSync(join(skills, id, 'SKILL.md'), 'utf8')
    assert.ok(text.startsWith('---\nname: ' + id + '\n'))
    assert.match(text, /[\u4e00-\u9fff]/)
    assert.match(text, /[a-zA-Z]{5}/)
  }
}

test('the game template stays in English independently of the agent guides', () => {
  const assets = join(starter, 'assets')
  for (const file of readdirSync(assets, { recursive: true, withFileTypes: true })) {
    if (!file.isFile() || !/\.(?:html|css|m?js|md|json)$/.test(file.name)) continue
    const path = join(file.parentPath, file.name)
    assert.doesNotMatch(readFileSync(path, 'utf8'), /\p{Script=Han}/u, path)
  }
  assert.match(readFileSync(join(assets, 'index.html'), 'utf8'), /<html lang="en">/)
})

test('create, install packages, check, test and build without any sibling repositories', t => {
  const { root, skills, command } = setup(t)
  ok(command('create'))
  check(skills)
  for (const file of ['README.md', 'AGENTS.md']) {
    assert.ok(readFileSync(join(root, file), 'utf8').includes('.agents/skills/game-starter/SKILL.md'))
  }
  const game = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
  assert.match(game.packageManager, /^pnpm@11\./)
  assert.equal(game.scripts.build, 'vite build')
  assert.match(game.scripts.test, /^node --test /)
  assert.ok(!existsSync(join(root, 'bun.lock')))
  assert.ok(existsSync(join(root, 'pnpm-lock.yaml')))
  assert.ok(existsSync(join(root, 'dist/index.html')))
  assert.ok(!existsSync(join(root, 'mobile')))
  assert.ok(!existsSync(join(skills, 'game-starter/.git')))
  assert.notEqual(command('create').status, 0)
})

test('repair a starter-only project twice and preserve customization', t => {
  const { root, skills, command, existing } = setup(t)
  existing()
  const original = join(skills, 'game-starter')
  mkdirSync(original, { recursive: true })
  const customized = readFileSync(join(starter, 'SKILL.md'), 'utf8') + '\nLocal edits\n'
  writeFileSync(join(original, 'SKILL.md'), customized)
  ok(command('install-skills'))
  check(skills)
  const second = command('install-skills')
  ok(second)
  assert.match(second.stdout, /新增 0/)
  assert.equal(readFileSync(join(original, 'SKILL.md'), 'utf8'), customized)
  assert.equal(readFileSync(join(root, 'package.json'), 'utf8'), '{}')
  assert.deepEqual(readdirSync(root).sort(), ['.agents', 'package.json'])
})

test('detect incomplete skills without overwriting or hiding other missing entries', t => {
  const { skills, command, existing } = setup(t)
  existing()
  mkdirSync(join(skills, 'puzzle'), { recursive: true })
  const result = command('install-skills')
  assert.notEqual(result.status, 0)
  assert.match(result.stderr, /puzzle/)
  assert.deepEqual(readdirSync(join(skills, 'puzzle')), [])
  assert.ok(existsSync(join(skills, 'game-feel/SKILL.md')))
})

test('reject missing project or redirected skills directory', t => {
  const { root, parent, command, existing } = setup(t)
  assert.notEqual(command('install-skills').status, 0)
  assert.ok(!existsSync(root))
  existing()
  symlinkSync(parent, join(root, '.agents'), 'dir')
  assert.notEqual(command('install-skills').status, 0)
  assert.ok(!existsSync(join(parent, 'skills')))
})

test('use trusted overrides and fill remaining skills from the bundle', t => {
  const { parent, command, skills } = setup(t)
  const custom = join(parent, 'trusted')
  const art = join(custom, 'skills/create-game-assets')
  mkdirSync(art, { recursive: true })
  cpSync(join(starter, 'companions/create-game-assets.md'), join(art, 'SKILL.md'))
  writeFileSync(join(art, 'extra.txt'), 'custom')
  ok(command('create', '--skills', custom, '--puzzle'))
  check(skills)
  assert.equal(readFileSync(join(skills, 'create-game-assets/extra.txt'), 'utf8'), 'custom')
})

test('repair a project created before the rename without duplicating its starter', t => {
  const { skills, command, existing } = setup(t)
  existing()
  const legacy = join(skills, 'oddknack-game-starter')
  mkdirSync(legacy, { recursive: true })
  const original = '---\nname: oddknack-game-starter\ndescription: Earlier starter\n---\nLocal edits\n'
  writeFileSync(join(legacy, 'SKILL.md'), original)
  ok(command('install-skills'))
  ok(command('install-skills'))
  assert.equal(readFileSync(join(legacy, 'SKILL.md'), 'utf8'), original)
  assert.equal(readdirSync(skills).length, 9)
  assert.ok(!existsSync(join(skills, 'game-starter')))
})

test('installed starter can run without the original checkout', t => {
  const { existing, command, skills, parent } = setup(t)
  existing()
  ok(command('install-skills'))
  const bundled = join(skills, 'game-starter', 'scripts')
  for (const script of ['create', 'install-skills']) {
    ok(spawnSync(process.execPath, [join(bundled, script + '.ts'), '--help'], { cwd: parent, encoding: 'utf8' }))
  }
})

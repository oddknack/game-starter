import { test, type TestContext } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { starter } from '../src/skills/install.ts'

const expected = ['audio-design', 'create-game-assets', 'ego-browser', 'game-design', 'game-feel',
  'game-starter', 'game-ui-and-hud', 'level-design', 'principle-type-system-discipline', 'puzzle', 'typescript-best-practices']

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
    if (!file.isFile() || !/\.(?:html|css|m?js|ts|md|json)$/.test(file.name)) continue
    const path = join(file.parentPath, file.name)
    assert.doesNotMatch(readFileSync(path, 'utf8'), /\p{Script=Han}/u, path)
  }
  assert.match(readFileSync(join(assets, 'index.html'), 'utf8'), /<html lang="en">/)
})

test('create, install packages, check, test and build without any sibling repositories', t => {
  const { root, skills, command } = setup(t)
  const created = command('create')
  ok(created)
  assert.match(created.stdout, /"workflows"/)
  const checkKit = spawnSync('pnpm', ['--silent', 'run', 'kit'], {
    cwd: root, encoding: 'utf8', env: { ...process.env, GAME_KIT_ROOT: join(root, 'absent') },
  })
  ok(checkKit)
  const report = JSON.parse(checkKit.stdout)
  assert.ok(report.tools.every((item: { status: string }) => item.status === 'missing'))
  for (const name of ['AGENTS.md', 'GEMINI.md', 'CLAUDE.md']) {
    assert.match(readFileSync(join(root, name), 'utf8'), /pnpm --silent run kit/)
  }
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
  const instructions = readFileSync(join(root, 'AGENTS.md'), 'utf8')
  for (const id of ['principle-type-system-discipline', 'typescript-best-practices']) {
    assert.ok(instructions.includes('.agents/skills/' + id + '/SKILL.md'))
    assert.ok(existsSync(join(skills, id, 'LICENSE')))
  }
  assert.ok(existsSync(join(skills, 'typescript-best-practices/references/patterns.md')))
  assert.ok(existsSync(join(root, 'src/main.ts')))
  assert.ok(!existsSync(join(root, 'src/app.js')))
  assert.equal(JSON.parse(readFileSync(join(root, 'tsconfig.json'), 'utf8')).compilerOptions.strict, true)
  assert.ok(game.devDependencies.typescript)
  assert.match(game.scripts.check, /typecheck/)
  assert.match(game.scripts.verify, /pnpm check/)

  const probe = join(root, 'src/game/probe.ts')
  const typecheck = () => spawnSync('pnpm', ['exec', 'tsc', '-p', 'tsconfig.game.json'], { cwd: root, encoding: 'utf8' })
  writeFileSync(probe, 'export function leak(value) { return document.title + value }')
  const failed = typecheck()
  assert.notEqual(failed.status, 0)
  assert.match(failed.stdout, /TS7006/)
  assert.match(failed.stdout, /document/)
  rmSync(probe)

  function rejected(relativePath: string, code: string, message: RegExp) {
    const path = join(root, relativePath)
    writeFileSync(path, code)
    const result = spawnSync('node', ['scripts/check.ts'], { cwd: root, encoding: 'utf8' })
    rmSync(path)
    assert.notEqual(result.status, 0)
    assert.match(result.stderr, message)
  }
  rejected('src/game/leak.ts', "export * from '../ui/controls.ts'", /Rules must stay independent/)
  rejected('src/render/leak.ts', "import('../app/start.ts')", /Reverse dependency/)
  rejected('src/game/legacy.js', 'export const a = 1', /Expected TypeScript/)
  writeFileSync(join(root, 'src/game/first.ts'), "import './second.ts'")
  rejected('src/game/second.ts', "import './first.ts'", /Circular import/)
  rmSync(join(root, 'src/game/first.ts'))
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
  ok(command('create', '--skills', custom))
  check(skills)
  assert.equal(readFileSync(join(skills, 'create-game-assets/extra.txt'), 'utf8'), 'custom')
})

test('install only the TypeScript starter and reject obsolete CLI flags', t => {
  const { root, skills, command, existing } = setup(t)
  assert.notEqual(command('create', '--puzzle').status, 0)
  assert.ok(!existsSync(root))
  existing()
  ok(command('install-skills'))
  assert.deepEqual(readdirSync(join(skills, 'game-starter/scripts')).sort(), ['create.ts', 'install-skills.ts'])
  assert.ok(existsSync(join(skills, 'game-starter/assets/template/src/main.ts')))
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

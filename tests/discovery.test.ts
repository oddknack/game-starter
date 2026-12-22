import { test, type TestContext } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  realpathSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { starter } from '../src/skills/install.ts'

function setup(t: TestContext) {
  const home = realpathSync(mkdtempSync(join(tmpdir(), 'kit discovery-')))
  t.after(() => rmSync(home, { recursive: true, force: true }))
  const game = join(home, 'workspace', 'games', 'demo')
  mkdirSync(game, { recursive: true })
  function run(root?: string) {
    const result = spawnSync('node', [join(starter, 'assets/template/scripts/game-kit.ts')], {
      cwd: game,
      encoding: 'utf8',
      env: {
        PATH: process.env.PATH,
        HOME: home,
        GAME_KIT_ROOT: root ?? '',
        ELEVENLABS_API_KEY: 'secret-test-value',
      },
    })
    assert.equal(result.status, 0, result.stderr)
    assert.ok(!result.stdout.includes('secret-test-value'))
    return JSON.parse(result.stdout)
  }
  return { home, game, run }
}

test('nested games see matching local routes, missing builds and explicit overrides without executing entries', (t) => {
  const { home, game, run } = setup(t)
  const root = join(home, 'workspace', 'game-kit')
  for (const name of ['gen-assets', 'game-ui-compiler']) {
    mkdirSync(join(root, name), { recursive: true })
    writeFileSync(join(root, name, 'package.json'), '{}')
  }
  writeFileSync(
    join(root, 'gen-assets', 'generate.ts'),
    'require("node:fs").writeFileSync("ran", "bad")',
  )
  writeFileSync(join(root, 'gen-assets', '.env'), 'ELEVENLABS_API_KEY=secret-test-value')
  const inventory = run()
  assert.equal(inventory.root, root)
  assert.deepEqual(inventory.workflows.ui.tools, ['game-ui-compiler', 'gen-assets', 'game-ui-qa'])
  assert.deepEqual(inventory.workflows.feel.tools, ['game-feel-kit', 'game-feel-qa'])
  const tools = new Map<string, string>(
    inventory.tools.map((tool: { name: string; status: string }) => [tool.name, tool.status]),
  )
  assert.equal(tools.get('gen-assets'), 'found')
  assert.equal(tools.get('game-ui-compiler'), 'needs-build')
  assert.equal(tools.get('game-feel-kit'), 'missing')
  assert.equal(existsSync(join(game, 'ran')), false)
  assert.ok(
    run(join(home, 'absent')).tools.every((tool: { status: string }) => tool.status === 'missing'),
  )
})

test('standalone games can find a locally installed kit through the launcher', (t) => {
  const { home, run } = setup(t)
  const bin = join(home, '.local/bin')
  const kit = join(home, 'elsewhere', 'game-kit')
  const dir = join(kit, 'gen-assets')
  mkdirSync(bin, { recursive: true })
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'gen-assets'), '')
  symlinkSync(join(dir, 'gen-assets'), join(bin, 'gen-assets'))
  assert.equal(run().root, kit)
})

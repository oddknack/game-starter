import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { install, starter as skill } from './skills.ts'
import { parseArgs } from 'node:util'

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    ios: { type: 'boolean' }, android: { type: 'boolean' },
    puzzle: { type: 'boolean' }, skills: { type: 'string' },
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
const name = basename(root)
if (!/^[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*$/.test(name)) {
  throw Error('Use a letter followed by letters, digits or hyphen-separated words. 目录名用英文字母开头，可含数字和连字符。显示名可以另设。')
}
if (existsSync(root)) throw Error('Destination exists. 目标已存在，保留原状。请改用新目录或直接接手现有项目。')
const slug = name.toLowerCase()
const platforms = (['ios', 'android'] as const).filter(key => values[key])
// Validate the game's runtime, independently of the Bun process running this CLI.
const node = spawnSync('node', ['-p', 'process.versions.node'], { encoding: 'utf8' })
if (node.status !== 0 || Number(node.stdout.split('.')[0]) < 24) throw Error('Requires Node 24+. 本模板需要 Node 24+')
function pnpm(cwd: string, ...args: string[]) {
  const run = spawnSync('pnpm', args, { cwd, stdio: 'inherit' })
  if (run.error) throw run.error
  if (run.status !== 0) throw Error('Command failed / 在 ' + cwd + ' 执行 pnpm ' + args.join(' ') + ' 失败，修复后从该步继续。')
}
const version = spawnSync('pnpm', ['--version'], { cwd: dirname(root), encoding: 'utf8' }).stdout?.trim()
if (!version || !/^11\.\d+\.\d+$/.test(version)) throw Error('Requires pnpm 11. 请先在工作区启用 pnpm 11')
const base = { private: true, version: '0.1.0', packageManager: 'pnpm@' + version }
function put(file: string, data: string | object) {
  writeFileSync(join(root, file), typeof data === 'string' ? data : JSON.stringify(data, null, 2) + '\n', { flag: 'wx' })
}

if (values.skills && !existsSync(resolve(values.skills, 'skills'))) throw Error('Invalid --skills directory / 技能目录无效')
mkdirSync(root)
console.log('Creating / 新项目', root)
cpSync(join(skill, 'assets/template'), root, { recursive: true, force: false })
for (const dir of ['src/ui', 'src/audio', 'src/services', 'i18n', 'docs/assets/images/jobs',
  'docs/assets/images/references', 'assets', 'public', '.agents/skills']) {
  mkdirSync(join(root, dir), { recursive: true })
}
put('.gitignore', 'node_modules/\ndist/\nmobile/www/\n.env*\n!.env.example\n*.task.json\ndocs/assets/images/inbox/\n.DS_Store\n.venv/\n')
put('.node-version', '24\n')
put('assets/asset-manifest.json', { assets: [] })
put('index.html', readFileSync(join(skill, 'assets/index.html'), 'utf8').replaceAll('__NAME__', name.replaceAll('-', ' ')))
put('LICENSE.starter.txt', readFileSync(join(skill, 'LICENSE'), 'utf8'))
put('package.json', {
  name: slug, ...base, type: 'module',
  scripts: {
    dev: 'vite', preview: 'vite preview', check: 'node scripts/check.mjs',
    test: 'node --test "tests/*.test.mjs"', build: 'vite build',
    verify: 'pnpm check && pnpm test && pnpm build',
    ...(platforms.length ? { 'build:mobile': 'vite build --outDir mobile/www' } : {}),
  },
  devDependencies: { vite: '8.4.2' },
})
install(root, values.skills)
pnpm(root, 'install')
pnpm(root, 'verify')
if (platforms.length) {
  const mobile = join(root, 'mobile')
  const cap = '9.2.0'
  mkdirSync(mobile)
  put('mobile/package.json', {
    name: slug + '-mobile', ...base,
    dependencies: Object.fromEntries(['core', ...platforms].map(p => ['@capacitor/' + p, cap])),
    devDependencies: { '@capacitor/cli': cap },
  })
  put('mobile/capacitor.config.json', {
    appId: 'com.example.' + slug.replaceAll('-', '') + '.debug',
    appName: name.replaceAll('-', ' '), webDir: 'www',
  })
  pnpm(mobile, 'install')
  pnpm(root, 'build:mobile')
  for (const platform of platforms) {
    pnpm(mobile, 'exec', 'cap', 'add', platform)
    pnpm(mobile, 'exec', 'cap', 'sync', platform)
  }
}
console.log('Verified / 验证完成，启动命令', 'pnpm --dir ' + JSON.stringify(root) + ' dev')

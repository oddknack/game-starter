import { mkdirSync } from 'node:fs'
import { join } from 'node:path'

export function setupMobile(
  root: string,
  name: string,
  base: { private: boolean; version: string; packageManager: string },
  platforms: ('ios' | 'android')[],
  put: (file: string, data: object) => void,
  pnpm: (cwd: string, ...args: string[]) => void,
) {
  const slug = name.toLowerCase()
  const mobile = join(root, 'mobile')
  const cap = '9.2.0'
  mkdirSync(mobile)
  put('mobile/package.json', {
    name: slug + '-mobile',
    ...base,
    dependencies: Object.fromEntries(['core', ...platforms].map((p) => ['@capacitor/' + p, cap])),
    devDependencies: { '@capacitor/cli': cap },
  })
  put('mobile/capacitor.config.json', {
    appId: 'com.example.' + slug.replaceAll('-', '') + '.debug',
    appName: name.replaceAll('-', ' '),
    webDir: 'www',
  })
  pnpm(mobile, 'install')
  pnpm(root, 'build:mobile')
  for (const platform of platforms) {
    pnpm(mobile, 'exec', 'cap', 'add', platform)
    pnpm(mobile, 'exec', 'cap', 'sync', platform)
  }
}

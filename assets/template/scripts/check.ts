import { globSync, readFileSync } from 'node:fs'
import { relative, sep } from 'node:path'
import ts from 'typescript'

const roots = ['src', 'i18n', 'scripts', 'tests']
const files = globSync([...roots.map(root => root + '/**/*.{ts,js,mjs,cjs,jsx,tsx}'), 'vite.config.*'])
const local = (file: string) => relative(process.cwd(), file).split(sep).join('/')
const graph = new Map<string, Set<string>>()
const options = { moduleResolution: ts.ModuleResolutionKind.Bundler }

for (const path of files) {
  const file = local(path)
  if (!file.endsWith('.ts')) throw Error('Expected TypeScript source: ' + file)
  const code = readFileSync(path, 'utf8')
  if (/^\s*(?:\/\/|\/\*)\s*@ts-(nocheck|ignore)\b/m.test(code))
    throw Error('Fix the suppressed type error in ' + file)
  if (!file.startsWith('src/') && !file.startsWith('i18n/')) continue

  const edges = new Set<string>()
  graph.set(file, edges)
  const source = ts.createSourceFile(file, code, ts.ScriptTarget.Latest)
  function inspect(node: ts.Node): void {
    const ref = ts.isImportDeclaration(node) || ts.isExportDeclaration(node)
      ? node.moduleSpecifier
      : ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword
        ? node.arguments[0] : undefined
    if (ref && ts.isStringLiteral(ref)) {
      const resolved = ts.resolveModuleName(ref.text, source.fileName, options, ts.sys).resolvedModule
      const dest = resolved && !resolved.isExternalLibraryImport ? local(resolved.resolvedFileName) : null
      if (file.startsWith('src/game/') && (!dest?.startsWith('src/game/') || !dest.endsWith('.ts')))
        throw Error('Rules must stay independent of platforms: ' + file + ' -> ' + ref.text)
      if (dest) {
        if (dest === 'src/main.ts' || (dest.startsWith('src/app/') &&
            file !== 'src/main.ts' && !file.startsWith('src/app/')))
          throw Error('Reverse dependency: ' + file + ' -> ' + dest)
        if (!(ts.isImportDeclaration(node) && node.importClause?.isTypeOnly) &&
            !(ts.isExportDeclaration(node) && node.isTypeOnly)) edges.add(dest)
      }
    }
    ts.forEachChild(node, inspect)
  }
  inspect(source)
}

const visited = new Set<string>()
function visit(file: string, stack: string[]): void {
  if (stack.includes(file)) throw Error('Circular import: ' + [...stack, file].join(' -> '))
  if (visited.has(file)) return
  visited.add(file)
  for (const dest of graph.get(file) ?? []) visit(dest, [...stack, file])
}
for (const file of graph.keys()) visit(file, [])

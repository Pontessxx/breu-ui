// Gera o pacote em dist-library/: index.js e styles.css (Vite), as declarações (tsc), tokens.css e base.css.
// No fim confere o resultado e falha com uma mensagem clara se algo estiver errado.
import { execSync } from 'node:child_process'
import { copyFileSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import * as sass from 'sass'
import { rewriteDeclaration } from './rewriteDeclarations.mjs'

const out = 'dist-library'
const types = join(out, 'types')
const run = (command) => execSync(command, { stdio: 'inherit' })

run('npx vite build --config vite.library.config.ts')
run('npx tsc -p tsconfig.library.json')

const declarations = readdirSync(types, { recursive: true }).filter((file) => file.endsWith('.d.ts'))
for (const file of declarations) {
  const path = join(types, file)
  writeFileSync(path, rewriteDeclaration(readFileSync(path, 'utf8')))
}

copyFileSync('src/styles/tokens/tokens.css', join(out, 'tokens.css'))
writeFileSync(join(out, 'base.css'), sass.compile('src/styles/base.scss', { loadPaths: ['src/styles'], style: 'compressed' }).css)

const problems = []
const unresolved = /\bfrom\s*['"][^'"\n]+\.(?:tsx?|s?css)['"]|\bimport\(\s*['"][^'"\n]+\.tsx?['"]|^import\s+['"][^'"\n]+\.s?css['"]/m
for (const file of readdirSync(types, { recursive: true })) {
  const path = String(file).replaceAll('\\', '/')
  if (/(^|\/)(pages|stories)\//.test(path) || path.includes('.stories.')) problems.push(`types/${path} is not part of the public API`)
}
for (const file of declarations) {
  if (unresolved.test(readFileSync(join(types, file), 'utf8'))) problems.push(`types/${file} still points to a .ts, .tsx or .scss file`)
}

const css = readFileSync(join(out, 'styles.css'), 'utf8')
for (const needle of ['@keyframes sheet-in', '@keyframes dropdown-in', '@keyframes dropdown-in-above', '.theme-switching']) {
  if (!css.includes(needle)) problems.push(`styles.css is missing ${needle}`)
}

const js = readFileSync(join(out, 'index.js'), 'utf8')
if (js.includes('__REACT_DEVTOOLS_GLOBAL_HOOK__')) problems.push('index.js has React inside it: it must stay external')
for (const name of ['react/jsx-runtime', 'react-router-dom', 'lucide-react']) {
  if (!new RegExp(`from\\s*['"]${name}['"]`).test(js)) problems.push(`index.js does not import ${name}`)
}

if (problems.length > 0) {
  console.error(`\nThe library build has ${problems.length} problem(s):\n- ${problems.join('\n- ')}`)
  process.exit(1)
}
console.log(`\nLibrary built in ${out}/ (${declarations.length} declaration files).`)

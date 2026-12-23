// Project rules checker. Run: npm run check
// Prints one line per problem with the file and the line number. Exit code 1 if anything fails.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join, extname } from 'node:path'
import { gzipSync } from 'node:zlib'
import { pathToFileURL } from 'node:url'

const problems = []
const fail = (file, line, msg) => problems.push(`${file}${line ? ':' + line : ''}  ${msg}`)

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name).replaceAll('\\', '/') // same paths on Windows
    if (statSync(p).isDirectory()) walk(p, out)
    else out.push(p)
  }
  return out
}

const files = walk('src')
const srcFiles = files.filter((f) => ['.js', '.jsx'].includes(extname(f)))
const lines = (f) => readFileSync(f, 'utf8').split('\n')

// 1. Language parity ------------------------------------------------------------
async function loadDict(lang) {
  const dict = {}
  for (const f of readdirSync(`src/content/${lang}`).filter((n) => n.endsWith('.js'))) {
    const mod = await import(pathToFileURL(join('src/content', lang, f)).href)
    for (const k of Object.keys(mod.default)) {
      if (k in dict) fail(`src/content/${lang}/${f}`, 0, `duplicate key "${k}"`)
      dict[k] = mod.default[k]
    }
  }
  return dict
}
const es = await loadDict('es')
const en = await loadDict('en')
for (const k of Object.keys(es)) if (!(k in en)) fail('src/content/en', 0, `missing key "${k}" (exists in es)`)
for (const k of Object.keys(en)) if (!(k in es)) fail('src/content/es', 0, `missing key "${k}" (exists in en)`)
for (const k of Object.keys(es)) {
  const ph = (s) => (String(s).match(/\{\w+\}/g) || []).sort().join(',')
  if (k in en && ph(es[k]) !== ph(en[k])) fail('src/content', 0, `placeholders differ between es and en for "${k}"`)
}

// 2. Every t('key') exists --------------------------------------------------------
const known = new Set(Object.keys(es))
for (const f of srcFiles) {
  lines(f).forEach((ln, i) => {
    if (/^\s*(\/\/|\*|\/\*)/.test(ln)) return
    for (const m of ln.matchAll(/\bt\(\s*(['"`])([^'"`]+)\1/g)) {
      const key = m[2]
      if (key.includes('${')) {
        const re = new RegExp('^' + key.replace(/[.*+?^()|[\]\\]/g, '\\$&').replace(/\$\{[^}]*\}/g, '[\\w.]+') + '$')
        if (![...known].some((k) => re.test(k))) fail(f, i + 1, `no copy key matches template "${key}"`)
      } else if (!known.has(key)) {
        fail(f, i + 1, `copy key "${key}" does not exist in src/content`)
      }
    }
  })
}

// 3. No color literals outside the theme -------------------------------------------
const COLOR = /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/
for (const f of files) {
  if (f.endsWith('src/theme/theme.js')) continue
  if (!['.js', '.jsx', '.css'].includes(extname(f))) continue
  let text = readFileSync(f, 'utf8')
  if (f.endsWith('index.css')) text = text.replace(/:root\s*\{[^}]*\}/, (b) => b.replace(/[^\n]/g, ' '))
  text.split('\n').forEach((ln, i) => {
    if (COLOR.test(ln)) fail(f, i + 1, 'color literal: use a theme token (bg-primary, text-ink, ...) instead')
  })
}

// 4. Class-name rules ---------------------------------------------------------------
const PAL = 'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose'
const UTIL = 'bg|text|border|fill|stroke|from|to|via|ring|divide|outline|decoration|accent|shadow|placeholder|caret'
const THEME = 'canvas|surface|surface-alt|surface-tint|line|line-strong|ink|muted|primary|on-primary|accent|accent-soft|accent-ink|on-accent|btn|btn-ink|focus|danger|dark-bg|dark-surface|dark-line|dark-ink|dark-muted|accent-on-dark|hero-glow'
const rules = [
  [new RegExp(`\\b(?:${UTIL})-(?:${PAL})-\\d{2,3}\\b`), 'default Tailwind palette color: not available in this project'],
  [new RegExp(`\\b(?:${UTIL})-(?:white|black)\\b`), 'white/black do not exist: use canvas, ink or dark-ink'],
  [/\b(?:text-(?:[3-9]xl)|rounded-(?:[2-3]?xl)|shadow-(?:lg|xl|2xl|inner))\b/, 'size name that does not exist here: text sizes are xs, sm, base, lg, xl, 2xl, price, lead, h3, h2, h1; radius is sm, md, lg, pill, full; shadow is sm, md'],
  [/\bdark:[a-z[!-]/, '"dark:" variant is not used: sections use the .on-dark scope'],
  [/\[#[0-9a-fA-F]+\]/, 'arbitrary hex color in a class'],
  [new RegExp(`\\b(?:${UTIL})-(?:${THEME})\\/\\d+`), 'opacity slash on a theme color does not work (colors are CSS variables)'],
  [/\b(?:bg|text|border|fill|stroke|from|to|via|ring|divide|outline|shadow|p[xytrbl]?|m[xytrbl]?|w|h|gap|grid-cols|col-span|rounded|font|leading|tracking|order|z|top|left|right|bottom|opacity|translate|scale|rotate|skew)-\$\{/, 'class name built from a variable: write complete class names (use a lookup object)'],
]
for (const f of srcFiles.concat(['index.html'])) {
  lines(f).forEach((ln, i) => {
    for (const [re, msg] of rules) if (re.test(ln)) fail(f, i + 1, msg)
  })
}

// 5. Imports -----------------------------------------------------------------------------
for (const f of srcFiles) {
  if (/\.(ts|tsx)$/.test(f)) fail(f, 0, 'TypeScript is not used in this project')
  lines(f).forEach((ln, i) => {
    const m = ln.match(/^\s*import\s+(?:[^'"]*?from\s+)?['"]([^'"]+)['"]/)
    if (!m) return
    const spec = m[1]
    if (spec.startsWith('.')) {
      if (!/\.(jsx?|css)$/.test(spec)) fail(f, i + 1, `import "${spec}" needs the file extension (.js, .jsx or .css)`)
    } else if (!['react', 'react-dom/client'].includes(spec)) {
      fail(f, i + 1, `package "${spec}" is not allowed (only react and react-dom)`)
    }
  })
}

// 6. package.json allowlist ----------------------------------------------------------------
const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
const allowedDeps = ['react', 'react-dom']
const allowedDev = ['@vitejs/plugin-react', 'autoprefixer', 'postcss', 'tailwindcss', 'vite']
for (const d of Object.keys(pkg.dependencies || {})) if (!allowedDeps.includes(d)) fail('package.json', 0, `dependency "${d}" is not allowed`)
for (const d of Object.keys(pkg.devDependencies || {})) if (!allowedDev.includes(d)) fail('package.json', 0, `devDependency "${d}" is not allowed`)

// 7. Build sizes (only if dist exists) -------------------------------------------------------
if (existsSync('dist/assets')) {
  const BUDGET = { '.js': 110 * 1024, '.css': 20 * 1024 }
  for (const f of readdirSync('dist/assets')) {
    const ext = extname(f)
    if (!BUDGET[ext]) continue
    const gz = gzipSync(readFileSync(join('dist/assets', f))).length
    console.log(`  ${f}: ${(gz / 1024).toFixed(1)} KB gzip (budget ${(BUDGET[ext] / 1024).toFixed(0)} KB)`)
    if (gz > BUDGET[ext]) fail(`dist/assets/${f}`, 0, 'over the gzip size budget')
  }
}

if (problems.length) {
  console.log(`\n${problems.length} problem(s):\n`)
  for (const p of problems) console.log(' ✗ ' + p)
  process.exit(1)
}
console.log(`OK: ${Object.keys(es).length} copy keys in both languages, ${srcFiles.length} source files checked.`)

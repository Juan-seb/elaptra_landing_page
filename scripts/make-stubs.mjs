// Creates placeholder components for the sections that are still to be built, so the app runs from the start.
// Safe to run again: it never overwrites an existing file.  Run: node scripts/make-stubs.mjs
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'

const stubs = [
  ['Value', 'value'],
  ['Services', 'services'],
  ['HowItWorks', 'how'],
  ['Security', 'security'],
  ['Team', 'team'],
  ['Faq', 'faq'],
  ['Footer', 'footer'],
  ['PrivacyPage', 'privacy'],
]

mkdirSync('src/components', { recursive: true })
for (const [name, id] of stubs) {
  const file = `src/components/${name}.jsx`
  if (existsSync(file)) {
    console.log('exists, skipped:', file)
    continue
  }
  const code = `export default function ${name}() {
  return (
    <section id="${id}" className="py-section">
      <div className="mx-auto max-w-container px-gutter">TODO ${name}</div>
    </section>
  )
}
`
  writeFileSync(file, code)
  console.log('created:', file)
}

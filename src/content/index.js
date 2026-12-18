// Merges every file of src/content/es and src/content/en into one dictionary per language.
// To add copy, create a new file in BOTH folders (same file name, same keys). Nothing to register.
function merge(modules) {
  return Object.assign({}, ...Object.values(modules).map((m) => m.default))
}

export default {
  es: merge(import.meta.glob('./es/*.js', { eager: true })),
  en: merge(import.meta.glob('./en/*.js', { eager: true })),
}

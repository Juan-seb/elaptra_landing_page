// Structure of the demo section. The texts live in src/content/*/demo.js under demo.c.<id>.
// manual / review: minutes per case, example assumptions shown to the visitor. volume: monthly slider.
// human: which examples (1, 2) end with a person.
export const CASES = [
  { id: 'support', icon: 'chat', manual: 6, review: 1, volume: { start: 300, max: 2000, step: 20 }, human: [2] },
  { id: 'leads', icon: 'tag', manual: 8, review: 1, volume: { start: 120, max: 1000, step: 10 }, human: [2] },
  { id: 'docs', icon: 'file', manual: 10, review: 2, volume: { start: 200, max: 2000, step: 20 }, human: [2] },
  { id: 'reports', icon: 'chart', manual: 45, review: 5, volume: { start: 12, max: 100, step: 1 }, human: [], bars: [18, 22, 31, 27], highlight: [[2], [0, 1, 2, 3]] },
  { id: 'docsqa', icon: 'book', manual: 12, review: 2, volume: { start: 100, max: 1000, step: 10 }, human: [2] },
  { id: 'privacy', icon: 'lock' },
]
export const EXAMPLES = [1, 2]

// Remembers which pricing plan the visitor clicked, so the contact form can send it.
let current = ''
export function setPlan(id) {
  current = id
}
export function getPlan() {
  return current
}

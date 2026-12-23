// Remembers which pricing plan the visitor clicked, so the contact form can send it.
let current = ''
export function setPlan(id) {
  current = id
}
export function getPlan() {
  return current
}

// Puts a text in the contact message, unless the visitor already wrote something of their own.
let suggested = ''
export function suggestMessage(text) {
  const box = document.getElementById('f-message')
  if (!box || (box.value && box.value !== suggested)) return
  box.value = text
  suggested = text
}

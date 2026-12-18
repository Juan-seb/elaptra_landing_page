// Joins class names, skipping empty values. Always pass COMPLETE Tailwind class names.
export function cx(...parts) {
  return parts.filter(Boolean).join(' ')
}

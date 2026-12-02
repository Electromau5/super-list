export const MAX_NAME = 80
export const MAX_ITEM = 300
export const MAX_NOTE = 2000

// Returns the trimmed string, or null when it is empty, not a string, or too long.
export function cleanText(value: unknown, max: number): string | null {
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  if (!trimmed || trimmed.length > max) return null
  return trimmed
}

export function cleanNote(value: unknown): string | null {
  if (typeof value !== 'string') return null
  return value.length > MAX_NOTE ? null : value.trim()
}

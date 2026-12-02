import { describe, expect, it } from 'vitest'
import { getListType, isListType, LIST_TYPES, pluralize } from '@/lib/listTypes'
import { cleanNote, cleanText, MAX_NAME } from '@/lib/validation'

describe('listTypes', () => {
  it('recognises every defined type and rejects others', () => {
    for (const t of LIST_TYPES) expect(isListType(t.value)).toBe(true)
    expect(isListType('nope')).toBe(false)
    expect(isListType(undefined)).toBe(false)
  })

  it('falls back to "other" for unknown types', () => {
    expect(getListType('mystery').value).toBe('other')
  })

  it('pluralizes', () => {
    expect(pluralize(1, 'item')).toBe('1 item')
    expect(pluralize(0, 'item')).toBe('0 items')
    expect(pluralize(3, 'task')).toBe('3 tasks')
  })
})

describe('validation', () => {
  it('trims and rejects empty, non-string and over-long text', () => {
    expect(cleanText('  milk ', 10)).toBe('milk')
    expect(cleanText('   ', 10)).toBeNull()
    expect(cleanText(5, 10)).toBeNull()
    expect(cleanText('x'.repeat(MAX_NAME + 1), MAX_NAME)).toBeNull()
  })

  it('allows an empty note but not a non-string', () => {
    expect(cleanNote('')).toBe('')
    expect(cleanNote(null)).toBeNull()
  })
})

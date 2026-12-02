import { describe, expect, it } from 'vitest'
import { emojiForItem } from '@/lib/emoji'

describe('emojiForItem', () => {
  it('matches common grocery items, including plurals', () => {
    expect(emojiForItem('Bananas', 'grocery')).toBe('🍌')
    expect(emojiForItem('Tomatoes', 'grocery')).toBe('🍅')
    expect(emojiForItem('Eggs', 'grocery')).toBe('🥚')
    expect(emojiForItem('Strawberries', 'grocery')).toBe('🍓')
  })

  it('prefers the last word as the head noun', () => {
    expect(emojiForItem('Oat milk', 'grocery')).toBe('🥛')
    expect(emojiForItem('Sourdough bread', 'grocery')).toBe('🍞')
  })

  it('uses phrases before single words', () => {
    expect(emojiForItem('Coffee beans', 'grocery')).toBe('☕')
    expect(emojiForItem('Ice cream', 'grocery')).toBe('🍦')
    expect(emojiForItem('Toilet paper', 'shopping')).toBe('🧻')
  })

  it('ignores case, punctuation and accents', () => {
    expect(emojiForItem('  CRÈME fraîche, 2x  ', 'grocery')).toBe('🛒')
    expect(emojiForItem('AVOCADO!!', 'grocery')).toBe('🥑')
  })

  it('handles travel items and places', () => {
    expect(emojiForItem('Passport', 'travel')).toBe('🛂')
    expect(emojiForItem('Book flights', 'travel')).toBe('✈️')
    expect(emojiForItem('Kyoto', 'travel')).toBe('⛩️')
  })

  it('falls back to an emoji for the list type', () => {
    expect(emojiForItem('Something unmatched', 'grocery')).toBe('🛒')
    expect(emojiForItem('Dune', 'reading')).toBe('📖')
    expect(emojiForItem('Inception', 'watching')).toBe('🎬')
    expect(emojiForItem('', 'other')).toBe('📝')
  })
})

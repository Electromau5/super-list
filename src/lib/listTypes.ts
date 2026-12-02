import type { ListType } from '@/types'

export interface ListTypeInfo {
  value: ListType
  label: string
  itemNoun: string
  placeholder: string
}

export const LIST_TYPES: ListTypeInfo[] = [
  { value: 'grocery', label: 'Grocery', itemNoun: 'item', placeholder: 'Add an item, e.g. Oat milk' },
  { value: 'shopping', label: 'Shopping', itemNoun: 'item', placeholder: 'Add something to buy' },
  { value: 'travel', label: 'Travel', itemNoun: 'place', placeholder: 'Add a place or task, e.g. Book flights' },
  { value: 'reading', label: 'Reading', itemNoun: 'title', placeholder: 'Add a book or article' },
  { value: 'watching', label: 'Watching', itemNoun: 'title', placeholder: 'Add a film or show' },
  { value: 'todo', label: 'To-do', itemNoun: 'task', placeholder: 'Add a task' },
  { value: 'other', label: 'Other', itemNoun: 'item', placeholder: 'Add an item' },
]

const BY_VALUE = new Map(LIST_TYPES.map((t) => [t.value, t]))

export function isListType(value: unknown): value is ListType {
  return typeof value === 'string' && BY_VALUE.has(value as ListType)
}

export function getListType(value: string): ListTypeInfo {
  return BY_VALUE.get(value as ListType) ?? BY_VALUE.get('other')!
}

export function pluralize(count: number, noun: string): string {
  return `${count} ${noun}${count === 1 ? '' : 's'}`
}

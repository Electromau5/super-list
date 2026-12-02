// Temporary in-memory data layer. Data lives in the server process and is lost on restart.
//
// This file is the only place that touches storage. To add a real database later, keep these
// exported functions and signatures and replace the bodies; the API routes and UI need no changes.
//
// Data model: lists(id, name, type, createdAt, updatedAt)
//             items(id, listId -> lists ON DELETE CASCADE, text, note, checked, position, createdAt, updatedAt)
import { randomUUID } from 'crypto'
import type { Item, List, ListType } from '@/types'

interface ListRow {
  id: string
  name: string
  type: ListType
  createdAt: string
  updatedAt: string
}

interface Store {
  lists: Map<string, ListRow>
  items: Map<string, Item>
}

// Kept on globalThis so dev-server hot reloads don't wipe the data.
const globalForStore = globalThis as unknown as { __superListStore?: Store }
const store: Store = (globalForStore.__superListStore ??= { lists: new Map(), items: new Map() })

const now = () => new Date().toISOString()

function withCounts(row: ListRow): List {
  let itemCount = 0
  let checkedCount = 0
  for (const item of store.items.values()) {
    if (item.listId !== row.id) continue
    itemCount++
    if (item.checked) checkedCount++
  }
  return { ...row, itemCount, checkedCount }
}

function touch(listId: string) {
  const row = store.lists.get(listId)
  if (row) row.updatedAt = now()
}

// ============ LISTS ============

export async function getLists(): Promise<List[]> {
  return [...store.lists.values()]
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
    .map(withCounts)
}

export async function getList(id: string): Promise<List | null> {
  const row = store.lists.get(id)
  return row ? withCounts(row) : null
}

export async function createList(name: string, type: ListType): Promise<List> {
  const stamp = now()
  const row: ListRow = { id: randomUUID(), name, type, createdAt: stamp, updatedAt: stamp }
  store.lists.set(row.id, row)
  return withCounts(row)
}

export async function updateList(id: string, name: string, type: ListType): Promise<List | null> {
  const row = store.lists.get(id)
  if (!row) return null
  row.name = name
  row.type = type
  row.updatedAt = now()
  return withCounts(row)
}

export async function deleteList(id: string): Promise<void> {
  store.lists.delete(id)
  for (const [itemId, item] of store.items) {
    if (item.listId === id) store.items.delete(itemId)
  }
}

// ============ ITEMS ============

export async function getItems(listId: string): Promise<Item[]> {
  return [...store.items.values()]
    .filter((item) => item.listId === listId)
    .sort(
      (a, b) =>
        Number(a.checked) - Number(b.checked) ||
        a.position - b.position ||
        a.createdAt.localeCompare(b.createdAt)
    )
    .map((item) => ({ ...item }))
}

export async function createItem(listId: string, text: string): Promise<Item | null> {
  if (!store.lists.has(listId)) return null
  let position = 0
  for (const item of store.items.values()) {
    if (item.listId === listId) position = Math.max(position, item.position + 1)
  }
  const stamp = now()
  const item: Item = {
    id: randomUUID(),
    listId,
    text,
    note: '',
    checked: false,
    position,
    createdAt: stamp,
    updatedAt: stamp,
  }
  store.items.set(item.id, item)
  touch(listId)
  return { ...item }
}

export interface ItemPatch {
  text?: string
  note?: string
  checked?: boolean
}

export async function updateItem(id: string, patch: ItemPatch): Promise<Item | null> {
  const item = store.items.get(id)
  if (!item) return null
  if (patch.text !== undefined) item.text = patch.text
  if (patch.note !== undefined) item.note = patch.note
  if (patch.checked !== undefined) item.checked = patch.checked
  item.updatedAt = now()
  touch(item.listId)
  return { ...item }
}

export async function deleteItem(id: string): Promise<void> {
  store.items.delete(id)
}

export async function clearChecked(listId: string): Promise<void> {
  for (const [itemId, item] of store.items) {
    if (item.listId === listId && item.checked) store.items.delete(itemId)
  }
}

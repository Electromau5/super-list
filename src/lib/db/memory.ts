// In-memory data layer, used for local development. Data lives in the server process and is lost on restart.
// Production uses ./postgres (Neon); see ./index.ts for how one is chosen.
import { randomUUID } from 'crypto'
import type { Item, List, ListType } from '@/types'
import type { Db, ItemPatch } from './types'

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

async function getLists(): Promise<List[]> {
  return [...store.lists.values()]
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
    .map(withCounts)
}

async function getList(id: string): Promise<List | null> {
  const row = store.lists.get(id)
  return row ? withCounts(row) : null
}

async function createList(name: string, type: ListType): Promise<List> {
  const stamp = now()
  const row: ListRow = { id: randomUUID(), name, type, createdAt: stamp, updatedAt: stamp }
  store.lists.set(row.id, row)
  return withCounts(row)
}

async function updateList(id: string, name: string, type: ListType): Promise<List | null> {
  const row = store.lists.get(id)
  if (!row) return null
  row.name = name
  row.type = type
  row.updatedAt = now()
  return withCounts(row)
}

async function deleteList(id: string): Promise<void> {
  store.lists.delete(id)
  for (const [itemId, item] of store.items) {
    if (item.listId === id) store.items.delete(itemId)
  }
}

// ============ ITEMS ============

async function getItems(listId: string): Promise<Item[]> {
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

async function createItem(listId: string, text: string): Promise<Item | null> {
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

async function updateItem(id: string, patch: ItemPatch): Promise<Item | null> {
  const item = store.items.get(id)
  if (!item) return null
  if (patch.text !== undefined) item.text = patch.text
  if (patch.note !== undefined) item.note = patch.note
  if (patch.checked !== undefined) item.checked = patch.checked
  item.updatedAt = now()
  touch(item.listId)
  return { ...item }
}

async function deleteItem(id: string): Promise<void> {
  store.items.delete(id)
}

async function clearChecked(listId: string): Promise<void> {
  for (const [itemId, item] of store.items) {
    if (item.listId === listId && item.checked) store.items.delete(itemId)
  }
}

export const memoryDb: Db = {
  getLists,
  getList,
  createList,
  updateList,
  deleteList,
  getItems,
  createItem,
  updateItem,
  deleteItem,
  clearChecked,
}

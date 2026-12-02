import type { Item, List, ListType } from '@/types'

export interface ItemPatch {
  text?: string
  note?: string
  checked?: boolean
}

// Every data store (in-memory, Postgres) implements this; the API routes and pages only see this shape.
export interface Db {
  getLists(): Promise<List[]>
  getList(id: string): Promise<List | null>
  createList(name: string, type: ListType): Promise<List>
  updateList(id: string, name: string, type: ListType): Promise<List | null>
  deleteList(id: string): Promise<void>
  getItems(listId: string): Promise<Item[]>
  createItem(listId: string, text: string): Promise<Item | null>
  updateItem(id: string, patch: ItemPatch): Promise<Item | null>
  deleteItem(id: string): Promise<void>
  clearChecked(listId: string): Promise<void>
}

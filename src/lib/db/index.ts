// The only data-access entry point for the app.
//   production build (Vercel, `next start`) -> Postgres (Neon), requires DATABASE_URL
//   `next dev` and tests                    -> in-memory store, no setup, data lost on restart
import { memoryDb } from './memory'
import { postgresDb } from './postgres'
import type { Db } from './types'

export type { ItemPatch } from './types'

const db: Db = process.env.NODE_ENV === 'production' ? postgresDb : memoryDb

export const { getLists, getList, createList, updateList, deleteList, getItems, createItem, updateItem, deleteItem, clearChecked } = db

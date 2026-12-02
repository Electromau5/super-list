// Postgres data layer (Neon), used in production. Reads DATABASE_URL, which the Vercel Neon integration sets.
import { neon } from '@neondatabase/serverless'
import { randomUUID } from 'crypto'
import type { Item, List, ListType } from '@/types'
import type { Db, ItemPatch } from './types'

function getSQL() {
  const databaseUrl = process.env.DATABASE_URL
  if (!databaseUrl) {
    throw new Error('DATABASE_URL environment variable is not set')
  }
  return neon(databaseUrl)
}

// Tables are created on first use, so there is no separate migration step.
//
// Several serverless instances can start at once and all try to create the tables. A bare
// CREATE TABLE IF NOT EXISTS is not safe against that: Postgres fails the losers with
// "duplicate key ... pg_type_typname_nsp_index". Running the DDL in one transaction behind an
// advisory lock makes concurrent creators queue up, and the later ones then see the tables exist.
const SCHEMA_LOCK_ID = 727274
let schemaReady: Promise<void> | null = null

function ensureSchema(): Promise<void> {
  if (!schemaReady) {
    schemaReady = (async () => {
      const sql = getSQL()
      await sql.transaction((txn) => [
        txn`SELECT pg_advisory_xact_lock(${SCHEMA_LOCK_ID})`,
        txn`
          CREATE TABLE IF NOT EXISTS lists (
            id TEXT PRIMARY KEY,
            name VARCHAR(80) NOT NULL,
            type VARCHAR(20) NOT NULL DEFAULT 'other',
            created_at TIMESTAMPTZ DEFAULT NOW(),
            updated_at TIMESTAMPTZ DEFAULT NOW()
          )
        `,
        txn`
          CREATE TABLE IF NOT EXISTS items (
            id TEXT PRIMARY KEY,
            list_id TEXT NOT NULL REFERENCES lists(id) ON DELETE CASCADE,
            text VARCHAR(300) NOT NULL,
            note TEXT NOT NULL DEFAULT '',
            checked BOOLEAN NOT NULL DEFAULT FALSE,
            position INTEGER NOT NULL DEFAULT 0,
            created_at TIMESTAMPTZ DEFAULT NOW(),
            updated_at TIMESTAMPTZ DEFAULT NOW()
          )
        `,
        txn`CREATE INDEX IF NOT EXISTS items_list_id_idx ON items(list_id)`,
      ])
    })().catch((err) => {
      schemaReady = null
      throw err
    })
  }
  return schemaReady
}

// ============ LISTS ============

async function getLists(): Promise<List[]> {
  await ensureSchema()
  const rows = await getSQL()`
    SELECT
      l.id, l.name, l.type,
      l.created_at AS "createdAt", l.updated_at AS "updatedAt",
      COUNT(i.id)::int AS "itemCount",
      COUNT(i.id) FILTER (WHERE i.checked)::int AS "checkedCount"
    FROM lists l
    LEFT JOIN items i ON i.list_id = l.id
    GROUP BY l.id
    ORDER BY l.created_at
  `
  return rows as unknown as List[]
}

async function getList(id: string): Promise<List | null> {
  await ensureSchema()
  const rows = await getSQL()`
    SELECT
      l.id, l.name, l.type,
      l.created_at AS "createdAt", l.updated_at AS "updatedAt",
      COUNT(i.id)::int AS "itemCount",
      COUNT(i.id) FILTER (WHERE i.checked)::int AS "checkedCount"
    FROM lists l
    LEFT JOIN items i ON i.list_id = l.id
    WHERE l.id = ${id}
    GROUP BY l.id
  `
  return (rows[0] as unknown as List) ?? null
}

async function createList(name: string, type: ListType): Promise<List> {
  await ensureSchema()
  const id = randomUUID()
  await getSQL()`INSERT INTO lists (id, name, type) VALUES (${id}, ${name}, ${type})`
  return (await getList(id))!
}

async function updateList(id: string, name: string, type: ListType): Promise<List | null> {
  await ensureSchema()
  await getSQL()`UPDATE lists SET name = ${name}, type = ${type}, updated_at = NOW() WHERE id = ${id}`
  return getList(id)
}

async function deleteList(id: string): Promise<void> {
  await ensureSchema()
  await getSQL()`DELETE FROM lists WHERE id = ${id}`
}

// ============ ITEMS ============

async function getItems(listId: string): Promise<Item[]> {
  await ensureSchema()
  const rows = await getSQL()`
    SELECT id, list_id AS "listId", text, note, checked, position,
      created_at AS "createdAt", updated_at AS "updatedAt"
    FROM items
    WHERE list_id = ${listId}
    ORDER BY checked, position, created_at
  `
  return rows as unknown as Item[]
}

async function createItem(listId: string, text: string): Promise<Item | null> {
  await ensureSchema()
  const sql = getSQL()
  const id = randomUUID()
  const rows = await sql`
    INSERT INTO items (id, list_id, text, position)
    SELECT ${id}, l.id, ${text},
      COALESCE((SELECT MAX(position) + 1 FROM items WHERE list_id = l.id), 0)
    FROM lists l WHERE l.id = ${listId}
    RETURNING id, list_id AS "listId", text, note, checked, position,
      created_at AS "createdAt", updated_at AS "updatedAt"
  `
  if (rows[0]) await sql`UPDATE lists SET updated_at = NOW() WHERE id = ${listId}`
  return (rows[0] as unknown as Item) ?? null
}

async function updateItem(id: string, patch: ItemPatch): Promise<Item | null> {
  await ensureSchema()
  const sql = getSQL()
  const rows = await sql`
    UPDATE items SET
      text = COALESCE(${patch.text ?? null}, text),
      note = COALESCE(${patch.note ?? null}, note),
      checked = COALESCE(${patch.checked ?? null}, checked),
      updated_at = NOW()
    WHERE id = ${id}
    RETURNING id, list_id AS "listId", text, note, checked, position,
      created_at AS "createdAt", updated_at AS "updatedAt"
  `
  const item = (rows[0] as unknown as Item) ?? null
  if (item) await sql`UPDATE lists SET updated_at = NOW() WHERE id = ${item.listId}`
  return item
}

async function deleteItem(id: string): Promise<void> {
  await ensureSchema()
  await getSQL()`DELETE FROM items WHERE id = ${id}`
}

async function clearChecked(listId: string): Promise<void> {
  await ensureSchema()
  await getSQL()`DELETE FROM items WHERE list_id = ${listId} AND checked`
}

export const postgresDb: Db = {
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

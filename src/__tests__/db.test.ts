import { beforeEach, describe, expect, it } from 'vitest'
import { memoryDb } from '@/lib/db/memory'

const { clearChecked, createItem, createList, deleteItem, deleteList, getItems, getList, getLists, updateItem, updateList } = memoryDb

beforeEach(async () => {
  for (const list of await getLists()) await deleteList(list.id)
})

describe('in-memory db', () => {
  it('creates, renames and deletes lists', async () => {
    const list = await createList('Groceries', 'grocery')
    expect(list).toMatchObject({ name: 'Groceries', type: 'grocery', itemCount: 0, checkedCount: 0 })

    const renamed = await updateList(list.id, 'Food', 'shopping')
    expect(renamed).toMatchObject({ name: 'Food', type: 'shopping' })
    expect(await updateList('missing', 'x', 'other')).toBeNull()

    await deleteList(list.id)
    expect(await getList(list.id)).toBeNull()
  })

  it('adds items with increasing positions and rejects unknown lists', async () => {
    const list = await createList('Trip', 'travel')
    const a = await createItem(list.id, 'Passport')
    const b = await createItem(list.id, 'Charger')
    expect([a!.position, b!.position]).toEqual([0, 1])
    expect(await createItem('missing', 'x')).toBeNull()
  })

  it('counts items and sorts checked items last', async () => {
    const list = await createList('Books', 'reading')
    const first = await createItem(list.id, 'Dune')
    await createItem(list.id, 'Emma')
    await updateItem(first!.id, { checked: true })

    expect((await getItems(list.id)).map((i) => i.text)).toEqual(['Emma', 'Dune'])
    expect(await getList(list.id)).toMatchObject({ itemCount: 2, checkedCount: 1 })
  })

  it('patches only the given fields', async () => {
    const list = await createList('L', 'other')
    const item = await createItem(list.id, 'Milk')
    const updated = await updateItem(item!.id, { note: '2L' })
    expect(updated).toMatchObject({ text: 'Milk', note: '2L', checked: false })
    expect(await updateItem('missing', { text: 'x' })).toBeNull()
  })

  it('deletes an item, clears checked items, and cascades on list delete', async () => {
    const list = await createList('L', 'other')
    const a = await createItem(list.id, 'a')
    const b = await createItem(list.id, 'b')
    await createItem(list.id, 'c')
    await updateItem(b!.id, { checked: true })

    await deleteItem(a!.id)
    await clearChecked(list.id)
    expect((await getItems(list.id)).map((i) => i.text)).toEqual(['c'])

    await deleteList(list.id)
    expect(await getItems(list.id)).toEqual([])
  })

  it('returns copies so callers cannot mutate stored data', async () => {
    const list = await createList('L', 'other')
    const item = await createItem(list.id, 'a')
    item!.text = 'changed'
    expect((await getItems(list.id))[0].text).toBe('a')
  })
})

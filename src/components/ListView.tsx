'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { Check, Pencil, Plus, Trash2 } from 'lucide-react'
import type { Item, List } from '@/types'
import { emojiForItem } from '@/lib/emoji'
import { getListType, pluralize } from '@/lib/listTypes'
import type { ListType } from '@/types'
import { MAX_ITEM, MAX_NOTE } from '@/lib/validation'
import { api } from '@/lib/client'
import { Button, IconButton, Modal } from './ui'
import { ListFormModal } from './ListFormModal'
import { TypeIcon } from './TypeIcon'

// Unchecked items first, then checked; the server returns the same order.
function sortItems(items: Item[]): Item[] {
  return [...items].sort((a, b) => Number(a.checked) - Number(b.checked) || a.position - b.position)
}

function ItemRow({
  item,
  listType,
  onToggle,
  onSave,
  onDelete,
}: {
  item: Item
  listType: ListType
  onToggle: (item: Item) => void
  onSave: (item: Item, text: string, note: string) => Promise<void>
  onDelete: (item: Item) => void
}) {
  const [editing, setEditing] = useState(false)
  const [text, setText] = useState(item.text)
  const [note, setNote] = useState(item.note)
  const [saving, setSaving] = useState(false)

  async function save(e: FormEvent) {
    e.preventDefault()
    if (!text.trim()) return
    setSaving(true)
    await onSave(item, text, note)
    setSaving(false)
    setEditing(false)
  }

  if (editing) {
    return (
      <li className="rounded-lg border border-mds-border bg-white p-3">
        <form onSubmit={save} className="space-y-3">
          <input
            aria-label="Item text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={MAX_ITEM}
            autoFocus
            className="min-h-11 w-full rounded-lg border border-mds-border px-3 text-base text-mds-ink focus:border-mds-navy focus:outline-none focus:ring-2 focus:ring-mds-navy/25"
          />
          <textarea
            aria-label="Note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={MAX_NOTE}
            rows={2}
            placeholder="Add a note (optional)"
            className="w-full rounded-lg border border-mds-border px-3 py-2 text-base text-mds-ink placeholder:text-mds-muted focus:border-mds-navy focus:outline-none focus:ring-2 focus:ring-mds-navy/25"
          />
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setText(item.text)
                setNote(item.note)
                setEditing(false)
              }}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={saving || !text.trim()}>
              Save
            </Button>
          </div>
        </form>
      </li>
    )
  }

  return (
    <li className="flex items-start gap-1 rounded-lg bg-white pr-1">
      <button
        type="button"
        role="checkbox"
        aria-checked={item.checked}
        aria-label={`${item.checked ? 'Uncheck' : 'Check'} ${item.text}`}
        onClick={() => onToggle(item)}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-mds-navy"
      >
        <span
          className={`flex h-6 w-6 items-center justify-center rounded-md border-2 transition-colors ${
            item.checked ? 'border-mds-navy bg-mds-navy text-white' : 'border-mds-muted bg-white'
          }`}
        >
          {item.checked && <Check aria-hidden className="h-4 w-4" strokeWidth={3} />}
        </span>
      </button>
      <span aria-hidden className={`flex h-11 w-8 shrink-0 items-center justify-center text-2xl ${item.checked ? 'opacity-50' : ''}`}>
        {emojiForItem(item.text, listType)}
      </span>
      <div className="min-w-0 flex-1 py-[10px]">
        <p className={`break-words text-base ${item.checked ? 'text-mds-muted line-through' : 'text-mds-ink'}`}>{item.text}</p>
        {item.note && <p className="mt-0.5 whitespace-pre-wrap break-words text-sm text-mds-muted">{item.note}</p>}
      </div>
      <IconButton label={`Edit ${item.text}`} onClick={() => setEditing(true)}>
        <Pencil className="h-4 w-4" />
      </IconButton>
      <IconButton label={`Delete ${item.text}`} onClick={() => onDelete(item)}>
        <Trash2 className="h-4 w-4" />
      </IconButton>
    </li>
  )
}

export function ListView({ list, initialItems }: { list: List; initialItems: Item[] }) {
  const router = useRouter()
  const info = getListType(list.type)
  const [items, setItems] = useState(initialItems)
  const [newText, setNewText] = useState('')
  const [adding, setAdding] = useState(false)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState(false)
  const [confirmingDelete, setConfirmingDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => setItems(initialItems), [initialItems])

  const checkedCount = items.filter((i) => i.checked).length

  async function run(action: () => Promise<unknown>, rollback?: () => void) {
    setError('')
    try {
      await action()
      router.refresh()
    } catch (err) {
      rollback?.()
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    }
  }

  async function addItem(e: FormEvent) {
    e.preventDefault()
    const text = newText.trim()
    if (!text || adding) return
    setAdding(true)
    await run(async () => {
      const created = await api<Item>(`/api/lists/${list.id}/items`, 'POST', { text })
      setItems((prev) => [...prev, created])
      setNewText('')
    })
    setAdding(false)
  }

  function toggle(item: Item) {
    const previous = items
    setItems((prev) => prev.map((i) => (i.id === item.id ? { ...i, checked: !i.checked } : i)))
    void run(() => api(`/api/items/${item.id}`, 'PATCH', { checked: !item.checked }), () => setItems(previous))
  }

  async function save(item: Item, text: string, note: string) {
    await run(async () => {
      const updated = await api<Item>(`/api/items/${item.id}`, 'PATCH', { text, note })
      setItems((prev) => prev.map((i) => (i.id === item.id ? updated : i)))
    })
  }

  function remove(item: Item) {
    const previous = items
    setItems((prev) => prev.filter((i) => i.id !== item.id))
    void run(() => api(`/api/items/${item.id}`, 'DELETE'), () => setItems(previous))
  }

  function clearChecked() {
    const previous = items
    setItems((prev) => prev.filter((i) => !i.checked))
    void run(() => api(`/api/lists/${list.id}/clear-checked`, 'POST'), () => setItems(previous))
  }

  async function deleteList() {
    setDeleting(true)
    try {
      await api(`/api/lists/${list.id}`, 'DELETE')
      router.push('/')
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not delete the list.')
      setDeleting(false)
      setConfirmingDelete(false)
    }
  }

  return (
    <div>
      <div className="flex items-start gap-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-mds-navy text-white">
          <TypeIcon type={list.type} className="h-6 w-6" />
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="break-words text-2xl font-semibold text-mds-ink sm:text-3xl">{list.name}</h1>
          <p className="text-sm text-mds-muted">
            {info.label} · {pluralize(items.length, info.itemNoun)}
            {items.length > 0 && ` · ${checkedCount} done`}
          </p>
        </div>
        <IconButton label="Edit list" onClick={() => setEditing(true)}>
          <Pencil className="h-5 w-5" />
        </IconButton>
        <IconButton label="Delete list" onClick={() => setConfirmingDelete(true)}>
          <Trash2 className="h-5 w-5" />
        </IconButton>
      </div>

      <form onSubmit={addItem} className="mt-6 flex gap-2">
        <input
          aria-label="New item"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          maxLength={MAX_ITEM}
          placeholder={info.placeholder}
          autoComplete="off"
          className="min-h-11 min-w-0 flex-1 rounded-lg border border-mds-border bg-white px-3 text-base text-mds-ink placeholder:text-mds-muted focus:border-mds-navy focus:outline-none focus:ring-2 focus:ring-mds-navy/25"
        />
        <Button type="submit" disabled={adding || !newText.trim()}>
          <Plus aria-hidden className="h-4 w-4" /> <span className="hidden sm:inline">Add</span>
          <span className="sr-only sm:hidden">Add</span>
        </Button>
      </form>

      {error && (
        <p role="alert" className="mt-3 text-sm text-mds-danger">
          {error}
        </p>
      )}

      {items.length === 0 ? (
        <p className="mt-10 text-center text-mds-muted">Nothing here yet. Add your first {info.itemNoun} above.</p>
      ) : (
        <>
          <ul className="mt-4 space-y-1">
            {sortItems(items).map((item) => (
              <ItemRow key={item.id} item={item} listType={list.type} onToggle={toggle} onSave={save} onDelete={remove} />
            ))}
          </ul>
          {checkedCount > 0 && (
            <div className="mt-4">
              <Button variant="ghost" onClick={clearChecked}>
                Clear {checkedCount} completed
              </Button>
            </div>
          )}
        </>
      )}

      {editing && <ListFormModal list={list} onClose={() => setEditing(false)} />}

      {confirmingDelete && (
        <Modal title="Delete this list?" onClose={() => setConfirmingDelete(false)}>
          <p className="text-mds-muted">
            “{list.name}” and its {pluralize(items.length, 'item')} will be permanently deleted.
          </p>
          <div className="mt-[25px] flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setConfirmingDelete(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={deleteList} disabled={deleting}>
              Delete list
            </Button>
          </div>
        </Modal>
      )}
    </div>
  )
}

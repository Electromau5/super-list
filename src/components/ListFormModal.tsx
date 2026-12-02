'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import type { List, ListType } from '@/types'
import { LIST_TYPES } from '@/lib/listTypes'
import { MAX_NAME } from '@/lib/validation'
import { api } from '@/lib/client'
import { Button, Modal, SelectField, TextField } from './ui'

// Creates a list when `list` is omitted, edits it otherwise.
export function ListFormModal({ list, onClose }: { list?: List; onClose: () => void }) {
  const router = useRouter()
  const [name, setName] = useState(list?.name ?? '')
  const [type, setType] = useState<ListType>(list?.type ?? 'grocery')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!name.trim()) {
      setError('Give your list a name.')
      return
    }
    setSaving(true)
    setError('')
    try {
      if (list) {
        await api(`/api/lists/${list.id}`, 'PATCH', { name, type })
        router.refresh()
      } else {
        const created = await api<List>('/api/lists', 'POST', { name, type })
        router.push(`/lists/${created.id}`)
        router.refresh()
      }
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save the list.')
      setSaving(false)
    }
  }

  return (
    <Modal title={list ? 'Edit list' : 'New list'} onClose={onClose}>
      <form onSubmit={submit} noValidate>
        <div className="space-y-4">
          <TextField
            label="List name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={MAX_NAME}
            placeholder="e.g. Weekly groceries"
            autoFocus
            autoComplete="off"
          />
          <SelectField label="List type" value={type} onChange={(e) => setType(e.target.value as ListType)}>
            {LIST_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </SelectField>
        </div>
        {error && (
          <p role="alert" className="mt-4 text-sm text-mds-danger">
            {error}
          </p>
        )}
        <div className="mt-[25px] flex justify-end gap-3">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={saving}>
            {list ? 'Save changes' : 'Create list'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

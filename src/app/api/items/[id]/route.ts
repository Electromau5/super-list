import { NextResponse } from 'next/server'
import { deleteItem, updateItem, type ItemPatch } from '@/lib/db'
import { fail, readJson, serverError } from '@/lib/api'
import { cleanNote, cleanText, MAX_ITEM } from '@/lib/validation'

export const dynamic = 'force-dynamic'

type Ctx = { params: Promise<{ id: string }> }

export async function PATCH(request: Request, { params }: Ctx) {
  const { id } = await params
  const body = await readJson(request)
  if (!body) return fail('Invalid request body')

  const patch: ItemPatch = {}
  if ('text' in body) {
    const text = cleanText(body.text, MAX_ITEM)
    if (!text) return fail(`Item text is required (max ${MAX_ITEM} characters)`)
    patch.text = text
  }
  if ('note' in body) {
    const note = cleanNote(body.note)
    if (note === null) return fail('Note is too long')
    patch.note = note
  }
  if ('checked' in body) {
    if (typeof body.checked !== 'boolean') return fail('checked must be true or false')
    patch.checked = body.checked
  }
  if (Object.keys(patch).length === 0) return fail('Nothing to update')

  try {
    const item = await updateItem(id, patch)
    return item ? NextResponse.json(item) : fail('Item not found', 404)
  } catch (error) {
    return serverError('Error updating item:', error)
  }
}

export async function DELETE(_request: Request, { params }: Ctx) {
  const { id } = await params
  try {
    await deleteItem(id)
    return NextResponse.json({ success: true })
  } catch (error) {
    return serverError('Error deleting item:', error)
  }
}

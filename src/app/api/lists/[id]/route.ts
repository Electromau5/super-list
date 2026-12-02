import { NextResponse } from 'next/server'
import { deleteList, getList, updateList } from '@/lib/db'
import { fail, readJson, serverError } from '@/lib/api'
import { isListType } from '@/lib/listTypes'
import { cleanText, MAX_NAME } from '@/lib/validation'

export const dynamic = 'force-dynamic'

type Ctx = { params: Promise<{ id: string }> }

export async function PATCH(request: Request, { params }: Ctx) {
  const { id } = await params
  const body = await readJson(request)
  const name = cleanText(body?.name, MAX_NAME)
  if (!name) return fail(`Name is required (max ${MAX_NAME} characters)`)
  if (!isListType(body?.type)) return fail('Invalid list type')

  try {
    const list = await updateList(id, name, body.type)
    return list ? NextResponse.json(list) : fail('List not found', 404)
  } catch (error) {
    return serverError('Error updating list:', error)
  }
}

export async function DELETE(_request: Request, { params }: Ctx) {
  const { id } = await params
  try {
    if (!(await getList(id))) return fail('List not found', 404)
    await deleteList(id)
    return NextResponse.json({ success: true })
  } catch (error) {
    return serverError('Error deleting list:', error)
  }
}

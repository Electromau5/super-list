import { NextResponse } from 'next/server'
import { createItem } from '@/lib/db'
import { fail, readJson, serverError } from '@/lib/api'
import { cleanText, MAX_ITEM } from '@/lib/validation'

export const dynamic = 'force-dynamic'

type Ctx = { params: Promise<{ id: string }> }

export async function POST(request: Request, { params }: Ctx) {
  const { id } = await params
  const body = await readJson(request)
  const text = cleanText(body?.text, MAX_ITEM)
  if (!text) return fail(`Item text is required (max ${MAX_ITEM} characters)`)

  try {
    const item = await createItem(id, text)
    return item ? NextResponse.json(item, { status: 201 }) : fail('List not found', 404)
  } catch (error) {
    return serverError('Error creating item:', error)
  }
}

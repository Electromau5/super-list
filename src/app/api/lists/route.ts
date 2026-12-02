import { NextResponse } from 'next/server'
import { createList, getLists } from '@/lib/db'
import { fail, readJson, serverError } from '@/lib/api'
import { isListType } from '@/lib/listTypes'
import { cleanText, MAX_NAME } from '@/lib/validation'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    return NextResponse.json(await getLists())
  } catch (error) {
    return serverError('Error fetching lists:', error)
  }
}

export async function POST(request: Request) {
  const body = await readJson(request)
  const name = cleanText(body?.name, MAX_NAME)
  if (!name) return fail(`Name is required (max ${MAX_NAME} characters)`)
  if (!isListType(body?.type)) return fail('Invalid list type')

  try {
    return NextResponse.json(await createList(name, body.type), { status: 201 })
  } catch (error) {
    return serverError('Error creating list:', error)
  }
}

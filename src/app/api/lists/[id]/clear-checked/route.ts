import { NextResponse } from 'next/server'
import { clearChecked } from '@/lib/db'
import { serverError } from '@/lib/api'

export const dynamic = 'force-dynamic'

type Ctx = { params: Promise<{ id: string }> }

export async function POST(_request: Request, { params }: Ctx) {
  const { id } = await params
  try {
    await clearChecked(id)
    return NextResponse.json({ success: true })
  } catch (error) {
    return serverError('Error clearing checked items:', error)
  }
}

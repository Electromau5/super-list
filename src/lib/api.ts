import { NextResponse } from 'next/server'

export function fail(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status })
}

export function serverError(label: string, error: unknown) {
  console.error(label, error)
  return fail('Something went wrong. Please try again.', 500)
}

export async function readJson(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await request.json()
    return body && typeof body === 'object' ? (body as Record<string, unknown>) : null
  } catch {
    return null
  }
}

import { notFound } from 'next/navigation'
import { getItems, getList } from '@/lib/db'
import { ListView } from '@/components/ListView'

export const dynamic = 'force-dynamic'

export default async function ListPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const list = await getList(id)
  if (!list) notFound()
  const items = await getItems(id)

  return <ListView list={list} initialItems={items} />
}

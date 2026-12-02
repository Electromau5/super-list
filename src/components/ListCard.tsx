import Link from 'next/link'
import type { List } from '@/types'
import { getListType, pluralize } from '@/lib/listTypes'
import { TypeIcon } from './TypeIcon'

// Interactive card (navigates), so it keeps a visible border per MDS card rules.
export function ListCard({ list }: { list: List }) {
  const info = getListType(list.type)
  const pct = list.itemCount === 0 ? 0 : Math.round((list.checkedCount / list.itemCount) * 100)
  return (
    <Link
      href={`/lists/${list.id}`}
      className="group flex flex-col gap-4 rounded-card border border-mds-border bg-white p-5 transition-shadow hover:shadow-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mds-navy"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-mds-navy text-white">
          <TypeIcon type={list.type} className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <h2 className="truncate text-base font-semibold text-mds-ink">{list.name}</h2>
          <p className="text-sm text-mds-muted">{info.label}</p>
        </div>
      </div>
      <div>
        <div className="mb-2 flex justify-between text-sm text-mds-muted">
          <span>{pluralize(list.itemCount, info.itemNoun)}</span>
          {list.itemCount > 0 && <span>{list.checkedCount} done</span>}
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-mds-bg" role="presentation">
          <div className="h-full rounded-full bg-mds-navy" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </Link>
  )
}

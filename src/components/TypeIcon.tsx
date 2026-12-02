import { BookOpen, Film, ListChecks, List as ListIcon, Plane, ShoppingBag, ShoppingCart, type LucideProps } from 'lucide-react'
import type { ComponentType } from 'react'
import type { ListType } from '@/types'

const ICONS: Record<ListType, ComponentType<LucideProps>> = {
  grocery: ShoppingCart,
  shopping: ShoppingBag,
  travel: Plane,
  reading: BookOpen,
  watching: Film,
  todo: ListChecks,
  other: ListIcon,
}

export function TypeIcon({ type, ...props }: { type: ListType } & LucideProps) {
  const Icon = ICONS[type] ?? ListIcon
  return <Icon aria-hidden {...props} />
}

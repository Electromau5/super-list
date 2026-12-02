'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState, type ReactNode } from 'react'
import { LayoutGrid, ListTodo, Menu, Plus, X } from 'lucide-react'
import type { List } from '@/types'
import { TypeIcon } from './TypeIcon'
import { ListFormModal } from './ListFormModal'

// MDS sidebar: dark navy, logo inside the sidebar, flat nav (no nesting), 4px item spacing,
// leading icon on every item. Below `lg` it becomes an off-canvas drawer.
function NavItem({ href, active, children }: { href: string; active: boolean; children: ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={`flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
        active ? 'bg-white/15 text-white' : 'text-mds-side-text hover:bg-white/10 hover:text-white'
      }`}
    >
      {children}
    </Link>
  )
}

export function AppShell({ lists, children }: { lists: List[]; children: ReactNode }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [creating, setCreating] = useState(false)

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className="min-h-screen lg:flex">
      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex h-14 items-center gap-2 bg-mds-navy px-2 text-white lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          <Menu className="h-6 w-6" />
        </button>
        <Link href="/" className="flex items-center gap-2 text-base font-semibold">
          <ListTodo aria-hidden className="h-5 w-5" /> Super List
        </Link>
      </header>

      {open && <div className="fixed inset-0 z-40 bg-mds-ink/50 lg:hidden" onClick={() => setOpen(false)} aria-hidden />}

      <aside
        aria-label="Lists"
        className={`fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col bg-mds-navy transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:max-w-none lg:translate-x-0 lg:shrink-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between px-5 text-white">
          <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
            <ListTodo aria-hidden className="h-6 w-6" /> Super List
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 pb-3">
          <ul className="flex flex-col gap-1">
            <li>
              <NavItem href="/" active={pathname === '/'}>
                <LayoutGrid aria-hidden className="h-5 w-5 shrink-0" /> All lists
              </NavItem>
            </li>
            {lists.map((list) => (
              <li key={list.id}>
                <NavItem href={`/lists/${list.id}`} active={pathname === `/lists/${list.id}`}>
                  <TypeIcon type={list.type} className="h-5 w-5 shrink-0" />
                  <span className="truncate">{list.name}</span>
                </NavItem>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-white/15 p-3">
          <button
            type="button"
            onClick={() => setCreating(true)}
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-mds-navy hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Plus aria-hidden className="h-4 w-4" /> New list
          </button>
        </div>
      </aside>

      <main className="min-w-0 flex-1">
        <div className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-8 sm:py-10">{children}</div>
      </main>

      {creating && <ListFormModal onClose={() => setCreating(false)} />}
    </div>
  )
}

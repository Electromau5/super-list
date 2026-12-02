'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from './ui'
import { ListFormModal } from './ListFormModal'

export function NewListButton() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)} className="shrink-0">
        <Plus aria-hidden className="h-4 w-4" /> New list
      </Button>
      {open && <ListFormModal onClose={() => setOpen(false)} />}
    </>
  )
}

'use client'

import { useEffect, useId, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from 'react'
import { ChevronDown, X } from 'lucide-react'

// ---- Buttons (MDS: primary is dark navy) ----

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost'

const BUTTON_STYLES: Record<ButtonVariant, string> = {
  primary: 'bg-mds-navy text-white hover:bg-mds-navy-hover border border-mds-navy',
  secondary: 'bg-white text-mds-ink border border-mds-border hover:bg-mds-bg',
  danger: 'bg-mds-danger text-white border border-mds-danger hover:opacity-90',
  ghost: 'bg-transparent text-mds-muted border border-transparent hover:bg-mds-bg hover:text-mds-ink',
}

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return (
    <button
      {...props}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mds-navy disabled:cursor-not-allowed disabled:opacity-50 ${BUTTON_STYLES[variant]} ${className}`}
    />
  )
}

export function IconButton({
  label,
  className = '',
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button
      {...props}
      aria-label={label}
      title={label}
      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-mds-muted transition-colors hover:bg-mds-bg hover:text-mds-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mds-navy disabled:opacity-50 ${className}`}
    >
      {children}
    </button>
  )
}

// ---- Text field (MDS: Outlined, no icons, no helper text) ----

export function TextField({
  label,
  className = '',
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-mds-ink">
        {label}
      </label>
      <input
        id={id}
        {...props}
        className="min-h-11 w-full rounded-lg border border-mds-border bg-white px-3 text-base text-mds-ink placeholder:text-mds-muted focus:border-mds-navy focus:outline-none focus:ring-2 focus:ring-mds-navy/25"
      />
    </div>
  )
}

// ---- Dropdown (MDS: Outlined, Small) ----

export function SelectField({
  label,
  className = '',
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { label: string }) {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-mds-ink">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          {...props}
          className="min-h-11 w-full appearance-none rounded-lg border border-mds-border bg-white py-0 pl-3 pr-10 text-base text-mds-ink focus:border-mds-navy focus:outline-none focus:ring-2 focus:ring-mds-navy/25"
        >
          {children}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mds-muted" />
      </div>
    </div>
  )
}

// ---- Modal (MDS form card: 16px radius, standard shadow, 25px form→actions gap) ----

export function Modal({
  title,
  onClose,
  children,
}: {
  title: string
  onClose: () => void
  children: ReactNode
}) {
  const titleId = useId()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
      <div className="absolute inset-0 bg-mds-ink/50" onClick={onClose} aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-card bg-white px-5 py-[30px] shadow-card sm:max-h-[670px] sm:max-w-md sm:rounded-card sm:px-[50px]"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-xl font-semibold text-mds-ink">
            {title}
          </h2>
          <IconButton label="Close" onClick={onClose} className="-mr-2 -mt-2">
            <X className="h-5 w-5" />
          </IconButton>
        </div>
        {children}
      </div>
    </div>
  )
}

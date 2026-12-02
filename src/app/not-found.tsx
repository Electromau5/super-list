import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="mt-16 text-center">
      <h1 className="text-2xl font-semibold">List not found</h1>
      <p className="mt-2 text-mds-muted">It may have been deleted.</p>
      <Link href="/" className="mt-4 inline-block font-semibold text-mds-navy underline">
        Back to all lists
      </Link>
    </div>
  )
}

import { getLists } from '@/lib/db'
import { ListCard } from '@/components/ListCard'
import { NewListButton } from '@/components/NewListButton'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const lists = await getLists()

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold sm:text-3xl">All lists</h1>
          <p className="text-mds-muted">Everything in one place.</p>
        </div>
        <NewListButton />
      </div>

      {lists.length === 0 ? (
        <p className="mt-16 text-center text-mds-muted">No lists yet. Create your first one to get started.</p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {lists.map((list) => (
            <ListCard key={list.id} list={list} />
          ))}
        </div>
      )}
    </div>
  )
}

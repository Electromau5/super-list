import type { Metadata, Viewport } from 'next'
import './globals.css'
import { AppShell } from '@/components/AppShell'
import { getLists } from '@/lib/db'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Super List',
  description: 'One home for all your lists: grocery, shopping, travel, reading and more.',
  icons: { icon: '/favicon.svg' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1B2D4F',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lists = await getLists()

  return (
    <html lang="en">
      <body className="min-h-screen bg-mds-bg text-mds-ink">
        <AppShell lists={lists}>{children}</AppShell>
      </body>
    </html>
  )
}

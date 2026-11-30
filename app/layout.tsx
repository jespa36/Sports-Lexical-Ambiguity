import './globals.css'
import type { Metadata, Viewport } from 'next'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { ViewModeProvider } from '@/lib/view-mode'

export const metadata: Metadata = {
  title: 'Sports Discourse Sentiment Analysis',
  description:
    'See how a basic sentiment tool misreads fan talk across Soccer, NBA, and NFL Twitter, and what fans actually mean.',
}

export const viewport: Viewport = {
  themeColor: '#0e1e5b',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-white text-slate-900 antialiased">
        <ViewModeProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </ViewModeProvider>
      </body>
    </html>
  )
}

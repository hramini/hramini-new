import type { Metadata } from 'next'
import './globals.css'
import { Header, Footer } from '@/components'

export const metadata: Metadata = {
  title: {
    default: 'Hamidreza Amini - Software Developer',
    template: '%s | Hamidreza Amini',
  },
  description: 'Personal website and portfolio of Hamidreza Amini - Software Developer',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-white text-black antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}

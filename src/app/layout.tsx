import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Lerdi Salihi | Lerdi Salihi | DevOps Engineer · AWS',
  description: 'Computer Science Graduate · DevOps Engineer · Builder',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}


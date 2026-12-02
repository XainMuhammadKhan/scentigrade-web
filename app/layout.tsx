import type { Metadata } from 'next'
import './globals.css'
import './campaign.css'
import './palette.css'

export const metadata: Metadata = {
  title: 'Scentigrade° — Modern Arabian Perfumery',
  description: 'Rare materials, modern composition. Discover distinctive extrait de parfum, oud and gifts by Scentigrade°.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

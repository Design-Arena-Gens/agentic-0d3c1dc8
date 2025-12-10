import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '3D Mechanical Watch Mechanism',
  description: 'Interactive 3D visualization of a mechanical watch movement',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

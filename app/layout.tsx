import './globals.css'

import { Geist, Geist_Mono } from 'next/font/google'

import { PageTransition } from '@/components/layout/page-transition'
import { NavbarMain } from '@/layout/navbar-main'

export { metadata } from './shared-metadata'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <NavbarMain />
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  )
}

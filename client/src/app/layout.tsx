import { Header } from '@/components/header'
import { InitAuth } from '@/components/init-auth'
import type { Metadata } from 'next'
import { Roboto } from 'next/font/google'
import './globals.css'

const roboto = Roboto({
  variable: '--font-roboto',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Magazines',
  description: 'Explore out maganize and get subscription',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={` ${roboto.className} antialiased`}>
        <Header />
        <main className="mx-auto p-6 container">{children}</main>

        <InitAuth />
      </body>
    </html>
  )
}

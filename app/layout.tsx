import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'ShreeMobiles',
  description: 'Discover our curated collection of premium products across multiple categories.',
  icons: {
    icon: [
      {
        // url: '/icon-light-32x32.png',
        url: '/SMlogo.jpeg',
        media: '(prefers-color-scheme: light)',
      },
      {
        // url: '/icon-dark-32x32.png',
        url: '/SMlogo.jpeg',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/SMlogo.svg',
        type: 'image/svg+xml',
      },
    ],

  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

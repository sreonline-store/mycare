import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ApCare | Apple Device Care & Service in Hyderabad',
  description: 'Find Apple device support, repairs, accessories and ApCare branches across Hyderabad. Contact your nearest location and plan a visit.',
  applicationName: 'ApCare',
  icons: { icon: '/apcare-logo.png', apple: '/apcare-logo.png' },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#111318',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

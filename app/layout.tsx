import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })
import { ThemeProvider } from '@/components/theme-provider'


export const metadata = {
  title: 'PingMonk',
  description: 'Calm uptime monitoring for builders'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>{children}</ThemeProvider></body>
    </html>
  )
}
import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from 'next-themes'
import Sidebar from '@/app/components/Sidebar'
export const metadata: Metadata = {
  title: 'Scrabble',
  description: 'A fun word game',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen" >
        
        <ThemeProvider defaultTheme='dark' enableSystem={false}>
          <Sidebar>{children}</Sidebar>
        </ThemeProvider>
      </body>
    </html>
  )
}

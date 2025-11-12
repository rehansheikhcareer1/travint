'use client'

import { usePathname } from 'next/navigation'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MusicPlayer from '@/components/MusicPlayer'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  
  // auth pages pe navbar/footer nahi dikhana
  const isAuthPage = pathname?.startsWith('/auth')

  return (
    <html lang="en">
      <body>
        {!isAuthPage && <Navbar />}
        <main className="min-h-screen">
          {children}
        </main>
        {!isAuthPage && <Footer />}
        {!isAuthPage && <MusicPlayer />}
      </body>
    </html>
  )
}

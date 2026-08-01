import './globals.css'
import React from 'react'

export const metadata = {
  title: 'Ghaneli — غنيلي',
  description: 'Send cinematic cartoon messages with music'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <main className="min-h-screen flex items-center justify-center p-4">
          <div className="w-full max-w-5xl">
            {children}
          </div>
        </main>
      </body>
    </html>
  )
}

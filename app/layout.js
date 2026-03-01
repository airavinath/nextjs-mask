import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Minimal Login App',
  description: 'A minimal login and home page application',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <main className="min-h-screen flex flex-col items-center justify-center p-8">
          {children}
        </main>
      </body>
    </html>
  )
}

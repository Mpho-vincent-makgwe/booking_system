import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Vintek Booking | Premium Stays',
  description: 'Premium booking system for rooms, apartments, and lodges.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Vintek Booking',
  },
  formatDetection: {
    telephone: false,
  },
}

export const viewport = {
  themeColor: '#1a1a1a',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body 
        className={`${inter.className} min-h-screen bg-bg text-primary selection:bg-accent/30 antialiased`}
        suppressHydrationWarning
      >
        <Navbar />
        <div className="flex flex-col min-h-screen">
          <div className="flex-grow">
            {children}
          </div>
          <Footer />
        </div>
      </body>
    </html>
  )
}

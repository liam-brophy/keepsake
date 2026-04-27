import './globals.css'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import { CartProvider } from '@/components/CartProvider/CartProvider'
import Header from '@/components/Header/Header'
import Footer from '@/components/Footer/Footer'

// Thin editorial serif — headings and display text
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

// Clean geometric sans — nav, body, UI
const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata = {
  title: 'Keepsake — Risograph Printing Studio',
  description: 'Zines, publications, and bespoke riso printing.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}

import './globals.css'
import { Orbitron, Poppins } from 'next/font/google'

const orbitron = Orbitron({ subsets: ['latin'], variable: '--font-orbitron' })
const poppins = Poppins({ subsets: ['latin'], variable: '--font-poppins' })

export const metadata = {
  title: 'FlexMode Training Systems',
  description: 'Premium Fitness E-Books & Programs',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${orbitron.variable} ${poppins.variable}`}>
      <body>{children}</body>
    </html>
  )
}
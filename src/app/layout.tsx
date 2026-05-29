import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Ayush Kumar Gupta — Senior Software Engineer',
  description:
    'Senior Software Engineer with 6+ years of experience in Full-Stack Development, Agentic AI, and Healthcare Interoperability. Based in Seattle, WA.',
  keywords: [
    'Software Engineer', 'Full Stack', 'Agentic AI', 'React', 'Python',
    'FastAPI', 'Healthcare', 'FHIR', 'Seattle', 'AWS', 'Azure',
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased bg-[#0B0F19] text-white`}>
        {children}
      </body>
    </html>
  )
}
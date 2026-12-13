import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { AnimatedBackground } from '@/components/site/animated-background'
import { CustomCursor } from '@/components/site/custom-cursor'
import { MotionProvider } from '@/components/site/motion-provider'
import { Navbar } from '@/components/site/navbar'
import { Footer } from '@/components/site/footer'
import { getResumeHref } from '@/lib/assets'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' })

export const metadata: Metadata = {
  title: {
    default: 'Yashvi Patel — UI/UX Designer',
    template: '%s — Yashvi Patel',
  },
  description:
    'Portfolio of Yashvi Patel, a UI/UX Designer and aspiring Frontend Developer crafting thoughtful, user-centered digital experiences.',
  keywords: ['Yashvi Patel', 'UI/UX Designer', 'Product Design', 'Portfolio', 'Figma', 'Frontend'],
  authors: [{ name: 'Yashvi Patel' }],
  openGraph: {
    title: 'Yashvi Patel — UI/UX Designer',
    description: 'Designing digital experiences that feel effortless.',
    type: 'website',
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#101014',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const resumeHref = getResumeHref()

  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} bg-background`}>
      <body className="antialiased">
        <MotionProvider>
          <AnimatedBackground />
          <Navbar resumeHref={resumeHref} />
          {children}
          <Footer />
          <CustomCursor />
        </MotionProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

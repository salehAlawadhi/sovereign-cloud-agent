import type { Metadata } from 'next'
import { Inter, Tajawal } from 'next/font/google'
import '../globals.css'
import { getDictionary } from '@/lib/get-dictionary'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Seo from '@/components/Seo'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const tajawal = Tajawal({
  subsets: ['arabic'],
  weight: ['400', '500', '700'],
  variable: '--font-tajawal'
})

export const metadata: Metadata = {
  title: 'Enjaz General Contracting | إنجاز للمقاولات العامة',
  description: 'Leading General Contracting in Dammam. Umbrellas, Screens, Hangars, and Renovations.',
}

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'ar' }]
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const isRTL = lang === 'ar'
  const dict = await getDictionary(lang as 'en' | 'ar')

  return (
    <html lang={lang} dir={isRTL ? 'rtl' : 'ltr'}>
      <head>
      </head>
      <body className={`${isRTL ? tajawal.className : inter.className} bg-gray-50 text-gray-900`}>
        <Seo lang={lang} />
        <Header dict={dict} lang={lang} />
        <main className="min-h-screen">
            {children}
        </main>
        <Footer dict={dict} lang={lang} />
      </body>
    </html>
  )
}

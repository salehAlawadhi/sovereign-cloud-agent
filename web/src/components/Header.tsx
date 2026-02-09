import Link from 'next/link'
import { Menu, Phone } from 'lucide-react'
import settings from '@/data/settings.json'

export default function Header({ dict, lang }: { dict: any, lang: string }) {
  const isRTL = lang === 'ar'
  const siteName = settings.siteName as { en: string; ar: string }

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href={`/${lang}`} className="text-2xl font-bold text-blue-900">
            {lang === 'ar' ? siteName.ar : siteName.en}
        </Link>

        {/* Navigation - Desktop */}
        <nav className="hidden md:flex gap-6 items-center font-medium">
          <Link href={`/${lang}`} className="hover:text-blue-600 transition">{dict.nav.home}</Link>
          <Link href={`/${lang}#services`} className="hover:text-blue-600 transition">{dict.nav.services}</Link>
          <Link href={`/${lang}#gallery`} className="hover:text-blue-600 transition">{dict.nav.projects}</Link>
          <Link href={`/${lang}#contact`} className="hover:text-blue-600 transition">{dict.nav.contact}</Link>

          {/* Language Switcher */}
          <Link href={lang === 'ar' ? '/en' : '/ar'} className="px-3 py-1 border rounded hover:bg-gray-100 text-sm">
            {lang === 'ar' ? 'English' : 'العربية'}
          </Link>

          <a href={`tel:${settings.contact.phone}`} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            <Phone size={18} />
            <span>{dict.contact.callUs}</span>
          </a>
        </nav>

        {/* Mobile Menu Button - simplified */}
        <div className="md:hidden flex items-center gap-4">
             <Link href={lang === 'ar' ? '/en' : '/ar'} className="text-sm font-semibold">
                {lang === 'ar' ? 'EN' : 'عربي'}
             </Link>
             <button className="text-gray-700">
                <Menu />
             </button>
        </div>
      </div>
    </header>
  )
}

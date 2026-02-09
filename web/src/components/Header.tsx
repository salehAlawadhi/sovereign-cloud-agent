import Link from 'next/link';
import { Menu, Phone } from 'lucide-react';
import settings from '@/data/settings.json';
import Logo from '@/components/Logo';

export default function Header({ dict, lang }: { dict: any, lang: string }) {

  return (
    <header className="fixed w-full top-0 z-50 transition-all duration-300 glass border-b border-slate-200/50">
      <div className="container mx-auto px-4 h-20 flex justify-between items-center">
        {/* Logo */}
        <Link href={`/${lang}`} className="flex items-center gap-2 group">
            <Logo />
        </Link>

        {/* Navigation - Desktop */}
        <nav className="hidden md:flex gap-8 items-center font-medium text-slate-600">
          <Link href={`/${lang}`} className="hover:text-amber-500 transition-colors duration-200">{dict.nav.home}</Link>
          <Link href={`/${lang}#services`} className="hover:text-amber-500 transition-colors duration-200">{dict.nav.services}</Link>
          <Link href={`/${lang}#gallery`} className="hover:text-amber-500 transition-colors duration-200">{dict.nav.projects}</Link>
          <Link href={`/${lang}#about`} className="hover:text-amber-500 transition-colors duration-200">{dict.nav.about}</Link>
          <Link href={`/${lang}#contact`} className="hover:text-amber-500 transition-colors duration-200">{dict.nav.contact}</Link>

          <div className="h-6 w-px bg-slate-200 mx-2"></div>

          {/* Language Switcher */}
          <Link
            href={lang === 'ar' ? '/en' : '/ar'}
            className="text-sm font-semibold hover:text-amber-500 transition-colors"
          >
            {lang === 'ar' ? 'English' : 'العربية'}
          </Link>

          <a
            href={`tel:${settings.contact.phone}`}
            className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-full hover:bg-amber-500 hover:text-slate-900 transition-all duration-300 shadow-lg shadow-slate-900/20"
          >
            <Phone size={18} />
            <span className="font-semibold">{dict.contact.callUs}</span>
          </a>
        </nav>

        {/* Mobile Menu Button - simplified */}
        <div className="md:hidden flex items-center gap-4">
             <Link href={lang === 'ar' ? '/en' : '/ar'} className="text-sm font-bold text-slate-900">
                {lang === 'ar' ? 'EN' : 'عربي'}
             </Link>
             <button className="text-slate-900 p-2">
                <Menu size={28} />
             </button>
        </div>
      </div>
    </header>
  )
}

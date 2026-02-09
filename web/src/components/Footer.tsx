import Link from 'next/link'
import settings from '@/data/settings.json'

export default function Footer({ dict, lang }: { dict: any, lang: string }) {
  const isRTL = lang === 'ar'
  const location = settings.contact.location as { en: string; ar: string }

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">{dict.contact.title}</h3>
          <p className="mb-2" dir="ltr">{settings.contact.phone}</p>
          <p className="mb-2">{lang === 'ar' ? location.ar : location.en}</p>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-4">{dict.nav.services}</h3>
          <ul className="space-y-2">
            <li>{dict.services.umbrellas.title}</li>
            <li>{dict.services.screens.title}</li>
            <li>{dict.services.hangars.title}</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-4">{dict.nav.about}</h3>
          <p className="text-gray-400">
            {dict.hero.subtitle}
          </p>
        </div>
      </div>
      <div className="text-center mt-8 pt-8 border-t border-gray-800 text-gray-500">
        &copy; {new Date().getFullYear()} {dict.footer.rights}
      </div>
    </footer>
  )
}

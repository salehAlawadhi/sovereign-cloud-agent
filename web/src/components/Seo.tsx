import Head from 'next/head'
import settings from '@/data/settings.json'

export default function Seo({ lang }: { lang: string }) {
  const isRTL = lang === 'ar'
  const siteName = settings.siteName as { en: string; ar: string }
  const location = settings.contact.location as { en: string; ar: string }

  const schema = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "name": isRTL ? siteName.ar : siteName.en,
    "image": "https://gcdammam.com/wp-content/uploads/2025/07/760-1.webp",
    "telephone": settings.contact.phone,
    "url": "https://gcdammam.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": isRTL ? location.ar : location.en,
      "addressCountry": "SA"
    },
    "priceRange": "$$"
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

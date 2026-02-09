import settings from '@/data/settings.json'

export default function Seo({ lang }: { lang: string }) {
  const isRTL = lang === 'ar'

  const schema = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "name": isRTL ? settings.siteNameAr : settings.siteName,
    "image": "https://gcdammam.com/wp-content/uploads/2025/07/760-1.webp",
    "telephone": settings.contact.phone,
    "url": "https://gcdammam.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": isRTL ? "الدمام" : "Dammam",
      "addressRegion": isRTL ? "المنطقة الشرقية" : "Eastern Province",
      "addressCountry": "SA"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    }
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

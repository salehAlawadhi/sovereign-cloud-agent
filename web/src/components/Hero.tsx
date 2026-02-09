import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function Hero({ dict, lang }: { dict: any, lang: string }) {
  const isRTL = lang === 'ar'

  return (
    <section className="relative bg-blue-900 text-white py-24 md:py-32 overflow-hidden">
        {/* Background Overlay - Abstract or Image */}
        <div className="absolute inset-0 bg-black/40 z-0"></div>

      <div className="container mx-auto px-4 relative z-10 text-center md:text-start">
        <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            {dict.hero.title}
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed">
            {dict.hero.subtitle}
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start">
            <Link href="#contact" className="bg-yellow-500 text-blue-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-400 transition flex items-center justify-center gap-2">
                {dict.hero.cta}
                <ArrowRight size={20} className={isRTL ? 'rotate-180' : ''} />
            </Link>
            <Link href="#services" className="bg-white/10 backdrop-blur-sm border border-white/20 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/20 transition">
                {dict.hero.secondaryCta}
            </Link>
            </div>
        </div>
      </div>
    </section>
  )
}

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import settings from '@/data/settings.json';

interface HeroProps {
  lang: 'en' | 'ar';
}

export default function Hero({ lang }: HeroProps) {
  const content = settings.hero;
  const isRtl = lang === 'ar';

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={content.backgroundImage}
          alt={content.title[lang]}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-900/40 mix-blend-multiply"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center md:text-start">
        <div className="max-w-4xl mx-auto md:mx-0">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white drop-shadow-lg">
            {content.title[lang]}
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 mb-10 leading-relaxed max-w-2xl drop-shadow-md">
            {content.subtitle[lang]}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link
              href="#contact"
              className="group bg-yellow-500 text-blue-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 transition-all shadow-lg hover:shadow-yellow-500/50 flex items-center justify-center gap-2"
            >
              <span>{content.cta[lang]}</span>
              <ArrowRight size={20} className={`transition-transform duration-300 ${isRtl ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
            </Link>
            <Link
              href="#services"
              className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/20 transition-all shadow-lg flex items-center justify-center"
            >
              {lang === 'ar' ? 'خدماتنا' : 'Our Services'}
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-gray-50 dark:from-gray-900 to-transparent z-10"></div>
    </section>
  );
}

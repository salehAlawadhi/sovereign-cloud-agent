import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ChevronRight } from 'lucide-react';
import settings from '@/data/settings.json';
import FadeIn from '@/components/ui/FadeIn';

interface HeroProps {
  lang: 'en' | 'ar';
}

export default function Hero({ lang }: HeroProps) {
  const content = settings.hero;
  const isRtl = lang === 'ar';

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={content.backgroundImage}
          alt={content.title[lang]}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Gradient Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/30"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto md:mx-0 pt-10">
          <FadeIn delay={0.2} direction="up">
             <span className="inline-block py-1 px-3 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-sm font-semibold mb-6 backdrop-blur-sm">
                {lang === 'ar' ? 'الجودة . الثقة . الاحترافية' : 'Quality . Trust . Professionalism'}
             </span>
          </FadeIn>

          <FadeIn delay={0.3} direction="up">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white drop-shadow-lg">
              {content.title[lang]}
            </h1>
          </FadeIn>

          <FadeIn delay={0.4} direction="up">
            <p className="text-lg md:text-xl text-slate-200 mb-10 leading-relaxed max-w-2xl drop-shadow-md border-l-4 border-amber-500 pl-4 rtl:border-l-0 rtl:border-r-4 rtl:pl-0 rtl:pr-4">
              {content.subtitle[lang]}
            </p>
          </FadeIn>

          <FadeIn delay={0.5} direction="up" className="flex flex-col sm:flex-row gap-4">
            <Link
              href="#contact"
              className="group bg-amber-500 text-slate-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-amber-400 transition-all shadow-lg hover:shadow-amber-500/30 flex items-center justify-center gap-2"
            >
              <span>{content.cta[lang]}</span>
              <ArrowRight size={20} className={`transition-transform duration-300 ${isRtl ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
            </Link>
            <Link
              href="#services"
              className="group bg-white/5 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              <span>{lang === 'ar' ? 'خدماتنا' : 'Our Services'}</span>
               <ChevronRight size={20} className={`transition-transform duration-300 text-amber-500 ${isRtl ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
            </Link>
          </FadeIn>
        </div>
      </div>

      {/* Decorative Elements - Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white dark:from-slate-950 to-transparent z-10"></div>
    </section>
  );
}

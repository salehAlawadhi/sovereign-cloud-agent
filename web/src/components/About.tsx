import React from 'react';
import Image from 'next/image';
import { CheckCircle } from 'lucide-react';
import { getDictionary } from '@/lib/get-dictionary';
import settings from '@/data/settings.json';
import FadeIn from '@/components/ui/FadeIn';

interface AboutProps {
  lang: 'en' | 'ar';
  dict: Awaited<ReturnType<typeof getDictionary>>;
}

export default function About({ lang, dict }: AboutProps) {
  const content = settings.about;
  const isRtl = lang === 'ar';

  const benefits = isRtl ? [
    "فريق عمل محترف ومعتمد",
    "مواد عالية الجودة",
    "التزام بالمواعيد"
  ] : [
    "Certified Professional Team",
    "High Quality Materials",
    "Commitment to Deadlines"
  ];

  return (
    <section className="py-24 bg-white overflow-hidden" id="about">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">

          {/* Image Content - Animated */}
          <div className="w-full lg:w-1/2 relative order-2 lg:order-1">
            <FadeIn direction={isRtl ? 'left' : 'right'}>
              <div className="relative h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-700">
                 <Image
                    src={content.image}
                    alt={content.title[lang]}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
              </div>

              {/* Floating Badge */}
              <div className={`absolute -bottom-6 ${isRtl ? '-left-6' : '-right-6'} bg-amber-500 text-slate-900 p-8 rounded-xl shadow-xl hidden md:block z-10 transform hover:-translate-y-2 transition-transform duration-300`}>
                <div className="text-center">
                  <span className="block text-5xl font-bold mb-1">+10</span>
                  <span className="block text-sm font-bold uppercase tracking-wider">
                    {lang === 'ar' ? 'سنوات خبرة' : 'Years Experience'}
                  </span>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Text Content */}
          <div className="w-full lg:w-1/2 space-y-8 order-1 lg:order-2">
            <FadeIn delay={0.2} direction="up">
              <span className="text-amber-500 font-bold tracking-widest uppercase text-sm mb-2 block">
                 {lang === 'ar' ? 'من نحن' : 'About Us'}
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                {content.title[lang]}
              </h2>
              <div className="w-24 h-1.5 bg-amber-500 rounded-full mb-8"></div>

              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                {content.description[lang]}
              </p>

              <div className="space-y-4">
                {benefits.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 group p-3 rounded-lg hover:bg-slate-50 transition-colors">
                    <div className="p-2 bg-amber-100 rounded-full text-amber-600 group-hover:bg-amber-500 group-hover:text-white transition-all duration-300">
                      <CheckCircle className="w-5 h-5" />
                    </div>
                    <span className="text-slate-800 font-medium text-lg group-hover:text-slate-900 transition-colors">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}

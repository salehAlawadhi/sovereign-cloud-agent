import React from 'react';
import Image from 'next/image';
import { Umbrella, Shield, Home, Warehouse, Hammer, Thermometer, PaintBucket, Waves, Grid, LucideIcon } from 'lucide-react';
import settings from '@/data/settings.json';
import FadeIn from '@/components/ui/FadeIn';

interface ServiceItem {
  id: string;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  icon: string;
  image: string;
}

interface ServicesProps {
  lang: 'en' | 'ar';
}

const iconMap: Record<string, LucideIcon> = {
  'umbrella': Umbrella,
  'shield': Shield,
  'home': Home,
  'warehouse': Warehouse,
  'hammer': Hammer,
  'thermometer': Thermometer,
  'paint-bucket': PaintBucket,
  'waves': Waves,
  'grid': Grid,
};

export default function Services({ lang }: ServicesProps) {
  const content = settings.services as ServiceItem[];
  const isRtl = lang === 'ar';

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden" id="services">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.05] pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <FadeIn>
            <span className="text-amber-500 font-semibold tracking-wider uppercase text-sm">
              {lang === 'ar' ? 'ماذا نقدم' : 'What We Offer'}
            </span>
            <h2 className="text-4xl font-bold text-slate-900 mt-3 mb-6">
              {lang === 'ar' ? 'خدماتنا المتميزة' : 'Our Premium Services'}
            </h2>
            <div className="w-20 h-1 bg-amber-500 mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-slate-600 leading-relaxed">
              {lang === 'ar'
                ? 'نقدم مجموعة شاملة من حلول المقاولات والبناء بأعلى معايير الجودة والاحترافية لتلبية احتياجاتكم.'
                : 'We provide a comprehensive range of contracting and construction solutions with the highest standards of quality and professionalism to meet your needs.'}
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.map((service, index) => {
            const Icon = iconMap[service.icon] || Home;
            return (
              <FadeIn key={service.id} delay={index * 0.1} className="h-full">
                <div className="group h-full bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden border border-slate-100 hover:border-amber-200 flex flex-col">
                  {/* Image Area */}
                  <div className="relative h-64 w-full overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title[lang]}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>

                    {/* Icon floating */}
                    <div className={`absolute top-4 ${isRtl ? 'left-4' : 'right-4'} bg-white/90 backdrop-blur-sm p-3 rounded-xl shadow-lg transform group-hover:-translate-y-1 transition-transform duration-300`}>
                      <Icon className="w-6 h-6 text-amber-500" />
                    </div>

                    {/* Title Overlay on Image for modern look */}
                    <div className="absolute bottom-4 left-6 right-6">
                        <h3 className="text-2xl font-bold text-white group-hover:text-amber-400 transition-colors drop-shadow-md">
                        {service.title[lang]}
                        </h3>
                    </div>
                  </div>

                  {/* Content Area */}
                  <div className="p-8 flex-grow flex flex-col relative bg-white">
                    {/* Decorative line */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>

                    <p className="text-slate-600 leading-relaxed mb-6 flex-grow text-base">
                      {service.description[lang]}
                    </p>

                    <div className="mt-auto pt-4 border-t border-slate-100">
                      <span className="inline-flex items-center text-sm font-bold text-amber-600 group-hover:text-amber-700 transition-colors cursor-pointer uppercase tracking-wider">
                        {lang === 'ar' ? 'اقرأ المزيد' : 'Read More'}
                        <svg className={`w-4 h-4 mx-2 transition-transform duration-300 ${isRtl ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

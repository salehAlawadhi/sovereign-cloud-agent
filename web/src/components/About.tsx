import React from 'react';
import Image from 'next/image';
import { getDictionary } from '@/lib/get-dictionary';
import settings from '@/data/settings.json';

interface AboutProps {
  lang: 'en' | 'ar';
  dict: Awaited<ReturnType<typeof getDictionary>>;
}

export default function About({ lang, dict }: AboutProps) {
  const content = settings.about;
  const isRtl = lang === 'ar';

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900" id="about">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Text Content */}
          <div className="w-full md:w-1/2 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              {content.title[lang]}
            </h2>
            <div className="w-20 h-1.5 bg-blue-600 rounded-full"></div>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              {content.description[lang]}
            </p>
          </div>

          {/* Image Content */}
          <div className="w-full md:w-1/2 relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
             <Image
                src={content.image}
                alt={content.title[lang]}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
          </div>
        </div>
      </div>
    </section>
  );
}

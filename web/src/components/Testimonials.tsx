import React from 'react';
import Image from 'next/image';
import { getDictionary } from '@/lib/get-dictionary';
import settings from '@/data/settings.json';

interface TestimonialsProps {
  lang: 'en' | 'ar';
  dict: Awaited<ReturnType<typeof getDictionary>>;
}

export default function Testimonials({ lang, dict }: TestimonialsProps) {
  const content = settings.testimonials;

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900" id="testimonials">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            {content.title[lang]}
          </h2>
          <div className="mt-4 w-24 h-1.5 bg-blue-600 rounded-full mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.items.map((item, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-blue-100">
                  <Image
                    src={item.image}
                    alt={item.name[lang]}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                    {item.name[lang]}
                  </h3>
                  <p className="text-sm text-blue-600 dark:text-blue-400">
                    {item.location[lang]}
                  </p>
                </div>
              </div>

              <div className="relative">
                <span className="absolute -top-4 -left-2 text-6xl text-blue-100 dark:text-gray-700 font-serif leading-none opacity-50">&quot;</span>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed italic relative z-10 pt-4">
                  {item.text[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

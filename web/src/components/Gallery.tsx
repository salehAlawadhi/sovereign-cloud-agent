import React from 'react';
import Image from 'next/image';
import { getDictionary } from '@/lib/get-dictionary';
import settings from '@/data/settings.json';

interface GalleryProps {
  lang: 'en' | 'ar';
  dict: Awaited<ReturnType<typeof getDictionary>>;
}

export default function Gallery({ lang, dict }: GalleryProps) {
  const content = settings.gallery;

  return (
    <section className="py-20 bg-white dark:bg-gray-800" id="gallery">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            {content.title[lang]}
          </h2>
          <div className="mt-4 w-24 h-1.5 bg-blue-600 rounded-full mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.images.map((image, index) => (
            <div key={index} className="relative group overflow-hidden rounded-xl shadow-lg aspect-square">
              <Image
                src={image}
                alt={`Project ${index + 1}`}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-bold text-lg border-2 border-white px-4 py-2 rounded-full">
                  {lang === 'ar' ? 'عرض' : 'View'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import Image from 'next/image';
import { Umbrella, Shield, Home, Warehouse, Hammer, Thermometer, PaintBucket, Waves, Grid } from 'lucide-react';
import settings from '@/data/settings.json';

interface ServicesProps {
  lang: 'en' | 'ar';
}

const icons = {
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
  const content = settings.services;

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900" id="services">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            {lang === 'ar' ? 'خدماتنا' : 'Our Services'}
          </h2>
          <div className="mt-4 w-24 h-1.5 bg-blue-600 rounded-full mx-auto"></div>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-300">
            {lang === 'ar' ? 'حلول بناء شاملة' : 'Comprehensive Construction Solutions'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.map((service, index) => {
            const Icon = icons[service.icon as keyof typeof icons] || Home;
            return (
              <div key={index} className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700">
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title[lang]}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 text-white flex items-center gap-3">
                    <div className="p-2 bg-blue-600 rounded-lg shadow-lg">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">
                    {service.title[lang]}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
                    {service.description[lang]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

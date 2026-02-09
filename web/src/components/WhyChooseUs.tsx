import React from 'react';
import { getDictionary } from '@/lib/get-dictionary';
import { ShieldCheck, Users, Clock, Tag } from 'lucide-react';
import settings from '@/data/settings.json';

interface WhyChooseUsProps {
  lang: 'en' | 'ar';
  dict: Awaited<ReturnType<typeof getDictionary>>;
}

const icons = {
  'shield-check': ShieldCheck,
  'users': Users,
  'clock': Clock,
  'tag': Tag,
};

export default function WhyChooseUs({ lang, dict }: WhyChooseUsProps) {
  const content = settings.whyChooseUs;

  return (
    <section className="py-20 bg-blue-600 dark:bg-blue-800 text-white" id="why-choose-us">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold sm:text-4xl text-white">
            {content.title[lang]}
          </h2>
          <div className="mt-4 w-24 h-1.5 bg-white rounded-full mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {content.features.map((feature, index) => {
            const Icon = icons[feature.icon as keyof typeof icons] || ShieldCheck;
            return (
              <div key={index} className="text-center p-6 bg-white/10 rounded-2xl backdrop-blur-sm hover:bg-white/20 transition-colors duration-300">
                <div className="flex justify-center mb-6">
                  <div className="p-4 bg-white text-blue-600 rounded-full shadow-lg">
                    <Icon className="w-8 h-8" />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-4 text-white">
                  {feature.title[lang]}
                </h3>
                <p className="text-blue-100 leading-relaxed">
                  {feature.description[lang]}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

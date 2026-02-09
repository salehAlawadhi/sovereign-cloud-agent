import Link from 'next/link';
import { Phone, Mail, MapPin, Instagram, Twitter, Facebook, ChevronRight } from 'lucide-react';
import settings from '@/data/settings.json';
import Logo from '@/components/Logo';

export default function Footer({ dict, lang }: { dict: any, lang: string }) {
  const isRTL = lang === 'ar';
  const location = settings.contact.location as { en: string; ar: string };

  const footerLinks = [
    { href: `/${lang}`, label: dict.nav.home },
    { href: `/${lang}#about`, label: dict.nav.about },
    { href: `/${lang}#services`, label: dict.nav.services },
    { href: `/${lang}#gallery`, label: dict.nav.projects },
    { href: `/${lang}#contact`, label: dict.nav.contact },
  ];

  const serviceLinks = [
    { label: dict.services.umbrellas.title, href: `/${lang}#services` },
    { label: dict.services.screens.title, href: `/${lang}#services` },
    { label: dict.services.hangars.title, href: `/${lang}#services` },
    { label: dict.services.renovation.title, href: `/${lang}#services` },
    { label: dict.services.paints.title, href: `/${lang}#services` },
  ];

  return (
    <footer className="bg-slate-950 text-slate-300 pt-20 pb-10 border-t border-slate-900 relative overflow-hidden">
      {/* Decorative gradient blob */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-900/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-900/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand Column */}
          <div className="space-y-6">
            <Link href={`/${lang}`}>
               <Logo isDark={true} />
            </Link>
            <p className="text-slate-400 leading-relaxed text-sm max-w-xs">
              {lang === 'ar'
                ? 'شريكك الموثوق في عالم البناء والمقاولات. نقدم حلولاً مبتكرة وجودة لا تضاهى في المنطقة الشرقية.'
                : 'Your trusted partner in construction and contracting. We provide innovative solutions and unmatched quality in the Eastern Province.'}
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="p-2.5 bg-slate-900 rounded-full hover:bg-amber-500 hover:text-white transition-all duration-300 border border-slate-800 hover:border-amber-500">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-8 relative inline-block">
              {lang === 'ar' ? 'روابط سريعة' : 'Quick Links'}
              <span className="absolute -bottom-2 right-0 w-12 h-1 bg-amber-500 rounded-full rtl:right-0 rtl:left-auto ltr:left-0"></span>
            </h3>
            <ul className="space-y-3">
              {footerLinks.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="hover:text-amber-500 transition-colors flex items-center gap-2 group">
                    <ChevronRight size={14} className={`text-slate-600 group-hover:text-amber-500 transition-colors ${isRTL ? 'rotate-180' : ''}`} />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-8 relative inline-block">
              {dict.nav.services}
              <span className="absolute -bottom-2 right-0 w-12 h-1 bg-amber-500 rounded-full rtl:right-0 rtl:left-auto ltr:left-0"></span>
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="hover:text-amber-500 transition-colors flex items-center gap-2 group">
                    <ChevronRight size={14} className={`text-slate-600 group-hover:text-amber-500 transition-colors ${isRTL ? 'rotate-180' : ''}`} />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-8 relative inline-block">
              {dict.contact.title}
              <span className="absolute -bottom-2 right-0 w-12 h-1 bg-amber-500 rounded-full rtl:right-0 rtl:left-auto ltr:left-0"></span>
            </h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="p-2 bg-slate-900 rounded-lg text-amber-500 shrink-0 mt-1">
                   <MapPin size={18} />
                </div>
                <span className="text-sm leading-relaxed">{lang === 'ar' ? location.ar : location.en}</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="p-2 bg-slate-900 rounded-lg text-amber-500 shrink-0">
                   <Phone size={18} />
                </div>
                <a href={`tel:${settings.contact.phone}`} dir="ltr" className="hover:text-amber-500 transition-colors font-semibold">
                  {settings.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-4">
                <div className="p-2 bg-slate-900 rounded-lg text-amber-500 shrink-0">
                   <Mail size={18} />
                </div>
                <a href="mailto:info@gcdammam.com" className="hover:text-amber-500 transition-colors text-sm">
                  info@gcdammam.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} {dict.footer.rights} | GCD</p>
          <div className="flex gap-6">
             <Link href="#" className="hover:text-slate-300 transition-colors">{lang === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}</Link>
             <Link href="#" className="hover:text-slate-300 transition-colors">{lang === 'ar' ? 'شروط الخدمة' : 'Terms of Service'}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

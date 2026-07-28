'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Twitter, Instagram, Youtube, Phone, Mail, MapPin, ExternalLink, Megaphone, ChevronLeft, ShieldCheck } from 'lucide-react';

const footerLinks = {
  platform: [
    { label: 'عن السوق العربي', href: '/about' },
    { label: 'دليل الاستخدام', href: '/help/guide' },
    { label: 'تواصل معنا', href: '/contact' },
    { label: 'إعلانات المنصة', href: '/advertise/spaces' },
  ],
  legal: [
    { label: 'سياسة الخصوصية', href: '/legal/privacy-policy' },
    { label: 'شروط الاستخدام', href: '/legal/terms-of-service' },
    { label: 'سياسة الإرجاع', href: '/legal/return-policy' },
    { label: 'الأسئلة الشائعة', href: '/help/faq' },
  ],
  services: [
    { label: 'المنتجات', href: '/products' },
    { label: 'الخدمات', href: '/services' },
    { label: 'المساحات الإعلانية', href: '/advertise/spaces' },
    { label: 'إعلاناتي', href: '/advertise/my-ads' },
  ],
};

const socialLinks = [
  { icon: Facebook, href: '#', label: 'فيسبوك', color: 'hover:bg-blue-600' },
  { icon: Twitter, href: '#', label: 'تويتر', color: 'hover:bg-sky-500' },
  { icon: Instagram, href: '#', label: 'إنستغرام', color: 'hover:bg-pink-600' },
  { icon: Youtube, href: '#', label: 'يوتيوب', color: 'hover:bg-red-600' },
];

export function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300 mt-12 pb-20 md:pb-0" dir="rtl">

      {/* شريط الإعلانات العلوي */}
      <div className="bg-gradient-to-r from-orange-600 via-primary to-purple-700 py-5">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-white">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                <Megaphone className="h-5 w-5" />
              </div>
              <div>
                <p className="font-bold text-sm sm:text-base">أعلن على السوق العربي وصل لآلاف العملاء!</p>
                <p className="text-xs text-white/75">مساحات إعلانية متنوعة بأسعار تنافسية</p>
              </div>
            </div>
            <Link
              href="/advertise/spaces"
              className="shrink-0 bg-white text-primary px-5 py-2 rounded-xl text-sm font-bold hover:bg-white/90 transition-all flex items-center gap-2"
            >
              استعرض المساحات
              <ChevronLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* القسم الرئيسي */}
      <div className="container mx-auto px-4 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">

          {/* الشعار والوصف */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5 group w-fit">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center overflow-hidden">
                <Image
                  src="/icon.svg"
                  alt="السوق العربي"
                  width={32}
                  height={32}
                  className="object-contain"
                  onError={(e) => { (e.target as any).style.display = 'none'; }}
                />
              </div>
              <span className="text-white text-xl font-bold group-hover:text-primary transition-colors">السوق العربي</span>
            </Link>

            <p className="text-sm text-gray-400 leading-relaxed mb-6 max-w-xs">
              منصة تجارة إلكترونية عربية شاملة تجمع التجار ومزودي الخدمات والمتسوقين في مكان واحد بتجربة سلسة وآمنة.
            </p>

            {/* معلومات التواصل */}
            <ul className="space-y-2.5 mb-6">
              <li>
                <a href="tel:+967774279104" className="flex items-center gap-2.5 text-sm text-gray-400 hover:text-white transition-colors group">
                  <div className="w-7 h-7 rounded-lg bg-green-500/10 group-hover:bg-green-500/20 flex items-center justify-center flex-shrink-0 transition-colors">
                    <Phone className="h-3.5 w-3.5 text-green-500" />
                  </div>
                  <span dir="ltr">+967 774 279 104</span>
                </a>
              </li>
              <li>
                <a href="mailto:support@arabmarket.com" className="flex items-center gap-2.5 text-sm text-gray-400 hover:text-white transition-colors group">
                  <div className="w-7 h-7 rounded-lg bg-blue-500/10 group-hover:bg-blue-500/20 flex items-center justify-center flex-shrink-0 transition-colors">
                    <Mail className="h-3.5 w-3.5 text-blue-400" />
                  </div>
                  support@arabmarket.com
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2.5 text-sm text-gray-400">
                  <div className="w-7 h-7 rounded-lg bg-red-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin className="h-3.5 w-3.5 text-red-400" />
                  </div>
                  الجمهورية اليمنية، صنعاء
                </div>
              </li>
              <li>
                <Link
                  href="/admin/login"
                  className="inline-flex items-center gap-2.5 rounded-lg border border-primary/30 bg-primary/10 px-3 py-2 text-sm font-semibold text-primary hover:bg-primary/20 hover:text-white transition-colors"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>المدير</span>
                </Link>
              </li>
            </ul>

            {/* وسائل التواصل */}
            <div className="flex gap-2">
              {socialLinks.map(({ icon: Icon, href, label, color }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className={`w-9 h-9 rounded-xl bg-white/8 hover:text-white transition-all duration-200 flex items-center justify-center ${color}`}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* المنصة */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-primary rounded-full"></span>
              المنصة
            </h3>
            <ul className="space-y-3">
              {footerLinks.platform.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <ChevronLeft className="h-3.5 w-3.5 text-primary/50 group-hover:text-primary transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* الخدمات */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-primary rounded-full"></span>
              الخدمات
            </h3>
            <ul className="space-y-3">
              {footerLinks.services.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <ChevronLeft className="h-3.5 w-3.5 text-primary/50 group-hover:text-primary transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* القانوني */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-primary rounded-full"></span>
              القانوني والمساعدة
            </h3>
            <ul className="space-y-3">
              {footerLinks.legal.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <ChevronLeft className="h-3.5 w-3.5 text-primary/50 group-hover:text-primary transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* الفاصل */}
      <div className="border-t border-white/8">
        <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} <span className="text-gray-400">السوق العربي</span>. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/legal/privacy-policy" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">الخصوصية</Link>
            <span className="w-px h-3 bg-gray-700"></span>
            <Link href="/legal/terms-of-service" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">الشروط</Link>
            <span className="w-px h-3 bg-gray-700"></span>
            <Link href="/admin/login" className="text-xs text-gray-500 hover:text-gray-300 transition-colors flex items-center gap-1">
              <ExternalLink className="h-3 w-3" />
              دخول المدير
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

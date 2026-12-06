import { MessageCircle, Phone } from 'lucide-react';
import {
  buildWhatsAppUrl,
  BUSINESS_NAME,
  CONTACT_PHONE_DISPLAY,
} from '../data/tilingData';

export function Footer() {
  return (
    <>
      <footer className="bg-[#0A1324] text-slate-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2">
            <div className="font-display text-lg font-extrabold text-white">
              {BUSINESS_NAME}
            </div>
            <p className="text-xs sm:text-sm text-slate-400">
              الجبيل الصناعية · الجبيل البلد · تنفيذ دقيق بميزان الليزر
            </p>
          </div>

          <nav
            aria-label="روابط التذييل"
            className="flex flex-wrap items-center gap-6 text-sm font-medium"
          >
            <a href="#services" className="hover:text-[#C9A66B] transition-colors">
              الخدمات
            </a>
            <a href="#works" className="hover:text-[#C9A66B] transition-colors">
              الأعمال
            </a>
            <a href="#features" className="hover:text-[#C9A66B] transition-colors">
              مميزات العمل
            </a>
            <a href="#about" className="hover:text-[#C9A66B] transition-colors">
              من نحن
            </a>
            <a href="#faq" className="hover:text-[#C9A66B] transition-colors">
              الأسئلة الشائعة
            </a>
            <a href="/sitemap.xml" className="hover:text-[#C9A66B] transition-colors">
              خريطة الموقع
            </a>
            <a
              href={`tel:${CONTACT_PHONE_DISPLAY}`}
              dir="ltr"
              className="tabular-nums font-bold text-[#C9A66B] hover:text-white transition-colors"
            >
              {CONTACT_PHONE_DISPLAY}
            </a>
          </nav>
        </div>
      </footer>

      {/* Stacked Floating Side Contact Icons (Call + WhatsApp) */}
      <div
        aria-label="أزرار التواصل السريع"
        className="fixed left-4 bottom-5 z-50 flex flex-col gap-2"
      >
        <a
          href={`tel:${CONTACT_PHONE_DISPLAY}`}
          aria-label={`اتصال مباشر ${CONTACT_PHONE_DISPLAY}`}
          title={`اتصال مباشر: ${CONTACT_PHONE_DISPLAY}`}
          className="w-11 h-11 sm:w-12 sm:h-12 inline-flex items-center justify-center rounded-xl bg-[#101D35] hover:bg-[#182A4A] text-[#C9A66B] border border-[#C9A66B]/40 shadow-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D35]"
        >
          <Phone className="w-5 h-5" aria-hidden="true" />
        </a>

        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="تواصل عبر واتساب"
          title="تواصل عبر واتساب"
          className="w-11 h-11 sm:w-12 sm:h-12 inline-flex items-center justify-center rounded-xl bg-[#2457A6] hover:bg-[#1B4485] text-white border border-white/15 shadow-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457A6]"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
        </a>
      </div>
    </>
  );
}

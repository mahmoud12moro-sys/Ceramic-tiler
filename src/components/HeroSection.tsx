import { MessageCircle, Phone } from 'lucide-react';
import {
  buildWhatsAppUrl,
  BUSINESS_NAME,
  CONTACT_PHONE_DISPLAY,
} from '../data/tilingData';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative bg-black text-white border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-24">
        <div className="max-w-3xl mx-auto flex flex-col items-center justify-center text-center">
          <h1
            className="font-display font-extrabold text-white leading-[1.2] tracking-tight mb-4"
            style={{
              fontSize: 'clamp(2.1rem, 3.8vw, 3.4rem)',
              textWrap: 'balance',
            }}
          >
            {BUSINESS_NAME}
          </h1>

          <p
            className="font-display text-lg sm:text-2xl font-bold text-[#C9A66B] mb-5"
            style={{ textWrap: 'balance' }}
          >
            دقة ميزان الليزر في كل بلاطة، وتشطيب نظيف يدوم لسنوات
          </p>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mx-auto mb-9">
            تدور على مبلط سيراميك وبورسلان في الجبيل؟ نوفر لك أعمال تركيب
            السيراميك والبورسلان قص ليزر، وتركيب الرخام والدرج، وتبليط الأحواش
            والمداخل، وترميم البلاط وترويبة الإيبوكسي في الجبيل الصناعية
            والجبيل البلد باهتمام بالتفاصيل ودقة في التنفيذ.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-bold text-white bg-[#2457A6] hover:bg-[#1B4485] rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[50px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A66B]"
            >
              <MessageCircle className="w-5 h-5 shrink-0 text-[#C9A66B]" aria-hidden="true" />
              <span>تواصل عبر واتساب</span>
            </a>

            <a
              href={`tel:${CONTACT_PHONE_DISPLAY}`}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-bold text-[#101D35] bg-white hover:bg-[#F4F6F9] rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[50px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Phone className="w-4 h-4 text-[#2457A6] shrink-0" aria-hidden="true" />
              <span dir="ltr" className="tabular-nums tracking-wider">
                {CONTACT_PHONE_DISPLAY}
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

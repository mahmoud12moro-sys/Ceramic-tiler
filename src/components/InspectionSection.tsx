import { useState } from 'react';
import { Check, Copy, MessageCircle, Phone } from 'lucide-react';
import {
  buildWhatsAppUrl,
  BUSINESS_NAME,
  CONTACT_PHONE_DISPLAY,
} from '../data/tilingData';

export function InspectionSection() {
  const [copiedPhone, setCopiedPhone] = useState<boolean>(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_PHONE_DISPLAY);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      setCopiedPhone(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#101D35] text-white py-16 sm:py-20 border-t-[3px] border-t-[#C9A66B] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs sm:text-sm font-bold text-[#C9A66B] mb-2">
              {BUSINESS_NAME}
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              تواصل معنا مباشرة عبر الاتصال أو الواتساب
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              تواصل معنا ووضح لنا نوع الشغل وموقعه في الجبيل الصناعية أو الجبيل
              البلد عشان نناقش تفاصيل التنفيذ بميزان الليزر.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 bg-[#162744] border border-white/15 rounded-2xl space-y-5">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-bold text-white">
                  قنوات التواصل المباشر
                </span>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-200 bg-[#101D35] hover:bg-[#1E3358] border border-white/15 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#C9A66B]" aria-hidden="true" />
                      <span>تم نسخ الرقم</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#C9A66B]" aria-hidden="true" />
                      <span>نسخ الرقم</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <a
                  href={`tel:${CONTACT_PHONE_DISPLAY}`}
                  className="flex items-center gap-3.5 p-4 bg-white hover:bg-[#F4F6F9] text-[#101D35] rounded-xl transition-colors min-h-[68px]"
                >
                  <span className="w-11 h-11 rounded-lg bg-[#F4F6F9] border border-slate-200 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#2457A6]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-medium text-slate-500 mb-0.5">
                      اتصال هاتفي
                    </span>
                    <span
                      dir="ltr"
                      className="block text-base sm:text-lg font-extrabold text-[#101D35] tabular-nums tracking-wide"
                    >
                      {CONTACT_PHONE_DISPLAY}
                    </span>
                  </span>
                </a>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-4 bg-[#2457A6] hover:bg-[#1B4485] text-white border border-[#2457A6] rounded-xl transition-colors min-h-[68px]"
                >
                  <span className="w-11 h-11 rounded-lg bg-[#101D35]/40 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5 text-[#C9A66B]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-slate-200 mb-0.5">
                      محادثة فورية
                    </span>
                    <span className="block text-base font-extrabold text-white whitespace-nowrap">
                      تواصل عبر واتساب
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

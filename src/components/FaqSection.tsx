import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, FAQ_ITEMS } from '../data/tilingData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? '' : id));
  };

  return (
    <section
      id="faq"
      className="py-16 sm:py-20 lg:py-24 bg-[#F4F6F9] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Right 4 Columns: Sticky Editorial Prompt */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <p className="text-xs sm:text-sm font-bold text-[#2457A6] mb-2">
              الأسئلة الشائعة
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-extrabold text-[#101D35] tracking-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              استفسارات شائعة حول تركيب البلاط في الجبيل
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
              إجابات واضحة ومباشرة عن خدمات تركيب السيراميك والبورسلان والرخام
              والترميم في الجبيل الصناعية والجبيل البلد.
            </p>

            <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-3">
              <p className="text-sm font-bold text-[#101D35]">
                عندك استفسار عن شغلك أو مقاس البلاط؟
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-[#2457A6] hover:bg-[#101D35] rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C9A66B]" aria-hidden="true" />
                <span>اسألنا عبر واتساب</span>
              </a>
            </div>
          </div>

          {/* Left 8 Columns: Accessible Accordion */}
          <div className="lg:col-span-8 space-y-3">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `${item.id}-panel`;
              return (
                <div
                  key={item.id}
                  className={`bg-white border rounded-xl overflow-hidden transition-colors duration-150 ${
                    isOpen ? 'border-[#2457A6]' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 text-right flex items-center justify-between gap-4 hover:bg-[#F4F6F9]/60 transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2457A6]"
                    >
                      <span className="font-display text-base sm:text-lg font-bold text-[#101D35]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                          isOpen
                            ? 'rotate-180 text-[#2457A6]'
                            : 'text-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      className="px-5 sm:px-6 pb-5 pt-2 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

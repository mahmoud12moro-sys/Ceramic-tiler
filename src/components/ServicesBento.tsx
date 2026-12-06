import { useState } from 'react';
import { ArrowUpLeft, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  ServiceCategory,
  TILING_SERVICES,
  TilingService,
} from '../data/tilingData';

const FILTER_OPTIONS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'جميع الخدمات' },
  { id: 'interior', label: 'أعمال داخلية' },
  { id: 'exterior', label: 'خارجي وعزل وترميم' },
];

export function ServicesBento() {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all');

  const filteredServices: TilingService[] =
    activeFilter === 'all'
      ? TILING_SERVICES
      : TILING_SERVICES.filter((item) => item.category === activeFilter);

  return (
    <section
      id="services"
      className="py-16 sm:py-20 lg:py-24 bg-[#F4F6F9] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-bold text-[#2457A6] mb-2">
              خدماتنا · الجبيل الصناعية والجبيل البلد
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#101D35] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              خدمات معلم سيراميك وبورسلان الجبيل
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="تصفية الخدمات"
            className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] ${
                    isActive
                      ? 'bg-[#101D35] text-white'
                      : 'text-slate-600 hover:text-[#101D35] hover:bg-[#F4F6F9]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Architectural Horizontal Service Rows (Aside Removed) */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y divide-slate-200">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="p-6 sm:p-7 lg:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-colors duration-150 hover:bg-[#F4F6F9]/50"
            >
              <div className="max-w-3xl">
                <div className="text-xs font-medium text-slate-500 mb-2 flex flex-wrap items-center gap-2">
                  <span className="tabular-nums font-extrabold text-[#C9A66B] text-sm">
                    {service.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#2457A6] font-semibold">
                    {service.categoryLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{service.specs}</span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#101D35] mb-2">
                  {service.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="shrink-0 flex items-center">
                <a
                  href={buildWhatsAppUrl(
                    `السلام عليكم ابو ركان، أرغب في الاستفسار عن خدمة: ${service.title}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#2457A6] hover:bg-[#101D35] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4 text-[#C9A66B]" aria-hidden="true" />
                  <span>تواصل عبر واتساب</span>
                  <ArrowUpLeft className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

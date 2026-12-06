import { CheckCircle2, Compass, Layers, ShieldCheck } from 'lucide-react';
import {
  BUSINESS_NAME,
  COMPLETED_WORKS,
  EXECUTION_STEPS,
  SERVICE_FEATURES,
} from '../data/tilingData';

const FEATURE_ICONS = [Compass, Layers, ShieldCheck, CheckCircle2];

export function ExecutionAndGallery() {
  return (
    <div>
      {/* Part 1: الأعمال (Works Architectural Ledger on Pure White) */}
      <section
        id="works"
        className="bg-white py-16 sm:py-20 lg:py-24 border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-bold text-[#2457A6] mb-2">
                الأعمال والتنفيذ · مبلط الجبيل
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#101D35] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                نماذج أعمالنا في الجبيل الصناعية والجبيل البلد
              </h2>
            </div>
            <p className="text-sm text-slate-500">
              تنفيذ دقيق لمختلف مساحات الفلل والبيوت والمشاريع السكنية
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {COMPLETED_WORKS.map((work) => (
              <article
                key={work.id}
                className="bg-[#F4F6F9] border border-slate-200 border-t-[3px] border-t-[#2457A6] rounded-b-xl p-6 sm:p-8 flex flex-col justify-between transition-colors duration-150 hover:border-slate-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="font-display text-2xl font-extrabold text-[#C9A66B] tabular-nums">
                      {work.number}
                    </span>
                    <div className="text-xs font-medium text-slate-500 flex flex-wrap items-center gap-2">
                      <span>{work.area}</span>
                      <span aria-hidden="true">·</span>
                      <span>{work.scope}</span>
                    </div>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#101D35] mb-3">
                    {work.title}
                  </h3>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                    {work.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200 text-xs font-semibold text-[#2457A6]">
                  {work.spec}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Part 2: مميزات العمل (Full-Width 4-Column Architectural Matrix on #F4F6F9) */}
      <section
        id="features"
        className="bg-[#F4F6F9] py-16 sm:py-20 lg:py-24 border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs sm:text-sm font-bold text-[#2457A6] mb-2">
              مميزات العمل
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#101D35] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              ليه تعتمد على معلم بلاط متخصص بميزان الليزر؟
            </h2>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 overflow-hidden">
            {SERVICE_FEATURES.map((feature, index) => {
              const Icon = FEATURE_ICONS[index % FEATURE_ICONS.length];
              return (
                <div
                  key={feature.number}
                  className={`p-6 sm:p-7 flex flex-col justify-between border-slate-200 ${
                    index < 3 ? 'lg:border-l' : ''
                  } ${index % 2 === 0 ? 'sm:border-l lg:border-l' : ''} ${
                    index < 2 ? 'sm:border-b lg:border-b-0' : ''
                  } ${index < 3 ? 'border-b sm:border-b-0' : ''}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="w-10 h-10 rounded-xl bg-[#F4F6F9] border border-slate-200 flex items-center justify-center text-[#2457A6]">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-sm font-bold text-[#C9A66B] tabular-nums">
                        {feature.number}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#101D35] mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Part 3: من نحن + خطوات الشغل (Editorial Split + Connected Horizontal Stepper on White) */}
      <section
        id="about"
        className="bg-white py-16 sm:py-20 lg:py-24 border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-14 pb-12 border-b border-slate-200 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs sm:text-sm font-bold text-[#2457A6] mb-2">
                من نحن
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#101D35] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                {BUSINESS_NAME}
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-4 text-base text-slate-600 leading-relaxed">
              <p>
                نعمل في مجال تركيب البلاط والتشطيبات الأرضية والجدارية في
                الجبيل الصناعية والجبيل البلد، ونوفر أعمال تركيب البورسلان قص
                ليزر، والسيراميك، والرخام، والدرج، والأحواش، وترميم البلاط
                وترويبة الإيبوكسي.
              </p>
              <p>
                نحرص على استواء البلاط وتناسق الفواصل ونظافة التشطيب باستخدام
                ميزان الليزر وكلبسات التسوية والغراء الملائم لنوع البلاط، مع
                متابعة مباشرة للشغل في الموقع من التأسيس وحتى التسليم.
              </p>
            </div>
          </div>

          <div className="mb-8">
            <p className="text-xs sm:text-sm font-bold text-[#2457A6] mb-1.5">
              آلية التنفيذ الميداني
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#101D35]">
              مراحل العمل من البداية وحتى التسليم
            </h3>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {EXECUTION_STEPS.map((step) => (
              <div key={step.number} className="relative flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-10 rounded-full bg-[#101D35] text-[#C9A66B] font-display text-sm font-extrabold flex items-center justify-center tabular-nums shrink-0 border-2 border-[#C9A66B]/40">
                    {step.number}
                  </span>
                  <div className="hidden lg:block h-px flex-1 bg-slate-200" />
                </div>
                <h4 className="font-display text-lg font-bold text-[#101D35] mb-2">
                  {step.title}
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

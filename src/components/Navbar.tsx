import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, BUSINESS_NAME } from '../data/tilingData';

const NAV_LINKS = [
  { href: '#services', label: 'الخدمات' },
  { href: '#works', label: 'الأعمال' },
  { href: '#about', label: 'من نحن' },
  { href: '#faq', label: 'الأسئلة الشائعة' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="md:sticky md:top-0 z-40 bg-white/95 backdrop-blur-md border-t-[3px] border-t-[#C9A66B] border-b border-slate-200/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[70px] flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Exact Official Trade Name */}
        <a
          href="#top"
          className="font-display text-sm sm:text-base lg:text-lg font-extrabold tracking-tight text-[#101D35] truncate max-w-[64vw] sm:max-w-none shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2457A6]"
        >
          {BUSINESS_NAME}
        </a>

        {/* Zone 2: Clean Single-Line Navigation */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 hover:text-[#2457A6] hover:underline underline-offset-8 decoration-2 decoration-[#C9A66B] transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#2457A6] hover:bg-[#101D35] rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[42px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457A6]"
          >
            <MessageCircle className="w-4 h-4 shrink-0 text-[#C9A66B]" aria-hidden="true" />
            <span>تواصل عبر واتساب</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#101D35] hover:bg-[#F4F6F9] border border-slate-200 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="القائمة الرئيسية للجوال"
          className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1.5"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-3.5 text-sm font-semibold text-[#101D35] hover:text-[#2457A6] hover:bg-[#F4F6F9] rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2.5 border-t border-slate-100 sm:hidden">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#2457A6] hover:bg-[#101D35] rounded-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0 text-[#C9A66B]" aria-hidden="true" />
              <span>تواصل عبر واتساب</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

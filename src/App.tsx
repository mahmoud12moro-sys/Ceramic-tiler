import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesBento } from './components/ServicesBento';
import { ExecutionAndGallery } from './components/ExecutionAndGallery';
import { FaqSection } from './components/FaqSection';
import { InspectionSection } from './components/InspectionSection';
import { Footer } from './components/Footer';

export default function App() {
  useEffect(() => {
    const currentUrl = window.location.origin + window.location.pathname;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', currentUrl);
    }
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute('content', currentUrl);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F9] text-[#101D35]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ServicesBento />
        <ExecutionAndGallery />
        <FaqSection />
        <InspectionSection />
      </main>
      <Footer />
    </div>
  );
}

import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustStats from './components/TrustStats';
import WhyChooseUs from './components/WhyChooseUs';
import Packages from './components/Packages';
import Services from './components/Services';
import Memories from './components/Memories';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import LegalPage from './components/LegalPage';

export default function App() {
  const [selectedDestinationForBooking, setSelectedDestinationForBooking] = useState('');
  const [legalPage, setLegalPage] = useState(() => {
    if (window.location.hash === '#privacy-policy') return 'privacy';
    if (window.location.hash === '#terms-and-conditions') return 'terms';
    return null;
  });

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#privacy-policy') {
        setLegalPage('privacy');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (window.location.hash === '#terms-and-conditions') {
        setLegalPage('terms');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleOpenLegalPage = (page) => {
    setLegalPage(page);
    window.location.hash = page === 'privacy' ? '#privacy-policy' : '#terms-and-conditions';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = () => {
    if (legalPage) {
      setLegalPage(null);
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  const handleSelectPackage = (destinationName) => {
    setSelectedDestinationForBooking(destinationName);
  };

  return (
    <div className="min-h-screen bg-white text-[#172B45] font-sans antialiased relative selection:bg-[#087FCB] selection:text-white">
      {/* ── SECTION 01: HEADER / NAVIGATION ── */}
      <Header onNavigateHome={handleNavigateHome} />

      <main>
        {legalPage ? (
          <LegalPage page={legalPage} onBack={handleNavigateHome} />
        ) : (
          <>
            {/* ── SECTION 02: HERO SECTION ── */}
            <Hero />

            {/* ── SECTION 03: TRUST STATISTICS ── */}
            <TrustStats />

            {/* ── SECTION 04: WHY STAY WITH US ── */}
            <WhyChooseUs />

            {/* ── SECTION 05: HOMESTAY PACKAGE (with Details Modal) ── */}
            <Packages onSelectPackageForBooking={handleSelectPackage} />

            {/* ── SECTION 06: OUR SERVICES ── */}
            <Services />

            {/* ── SECTION 07: OUR MEMORIES (with Lightbox) ── */}
            <Memories />

            {/* ── SECTION 08: CUSTOMER TESTIMONIALS ── */}
            <Testimonials />

            {/* ── SECTION 09: CONTACT / ENQUIRY FORM ── */}
            <Contact prefilledDestination={selectedDestinationForBooking} />
          </>
        )}
      </main>

      {/* ── SECTION 10: FOOTER ── */}
      <Footer onOpenLegalPage={handleOpenLegalPage} onNavigateHome={handleNavigateHome} />

      {/* ── FLOATING CALL & WHATSAPP BUTTONS ── */}
      <WhatsAppButton />
    </div>
  );
}

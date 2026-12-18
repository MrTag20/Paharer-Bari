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
import NotFoundPage from './components/NotFoundPage';

const VALID_SECTION_HASHES = new Set([
  '',
  '#home',
  '#why-us',
  '#packages',
  '#services',
  '#memories',
  '#contact',
]);

function resolveRoute() {
  const { pathname, hash } = window.location;
  if (pathname !== '/' && pathname !== '/index.html') {
    return '404';
  }
  if (hash === '#privacy-policy') return 'privacy';
  if (hash === '#terms-and-conditions') return 'terms';
  if (hash && !VALID_SECTION_HASHES.has(hash)) return '404';
  return 'home';
}

export default function App() {
  const [selectedDestinationForBooking, setSelectedDestinationForBooking] = useState('');
  const [route, setRoute] = useState(resolveRoute);

  useEffect(() => {
    const syncRoute = () => {
      const next = resolveRoute();
      setRoute(next);
      if (next !== 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  useEffect(() => {
    if (route === 'privacy') {
      document.title = 'Privacy Policy — Paharer Bari | Darjeeling Homestay';
    } else if (route === 'terms') {
      document.title = 'Terms & Conditions — Paharer Bari | Darjeeling Homestay';
    } else if (route === '404') {
      document.title = '404 Page Not Found — Paharer Bari';
    } else {
      document.title = 'Paharer Bari — Darjeeling Homestay | Find Your Peace, In Your Paharer Bari.';
    }
  }, [route]);

  const handleOpenLegalPage = (page) => {
    setRoute(page);
    window.location.hash = page === 'privacy' ? '#privacy-policy' : '#terms-and-conditions';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = () => {
    setRoute('home');
    window.history.replaceState(null, '', '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-[#172B45] font-sans antialiased relative selection:bg-[#087FCB] selection:text-white overflow-x-hidden">
      <Header onNavigateHome={handleNavigateHome} />

      <main>
        {route === 'privacy' || route === 'terms' ? (
          <LegalPage page={route} onBack={handleNavigateHome} />
        ) : route === '404' ? (
          <NotFoundPage onBack={handleNavigateHome} />
        ) : (
          <>
            <Hero />
            <TrustStats />
            <WhyChooseUs />
            <Packages onSelectPackageForBooking={setSelectedDestinationForBooking} />
            <Services />
            <Memories />
            <Testimonials />
            <Contact prefilledDestination={selectedDestinationForBooking} />
          </>
        )}
      </main>

      <Footer onOpenLegalPage={handleOpenLegalPage} onNavigateHome={handleNavigateHome} />
      <WhatsAppButton />
    </div>
  );
}

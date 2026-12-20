import { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, Phone, MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function Hero() {
  const { hero, contact } = siteConfig;

  // Background images for automated crossfade slider
  const slides = hero.backgroundImages || [hero.backgroundImage];
  const [activeSlide, setActiveSlide] = useState(0);

  // Automatic slide progression every 5.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const scrollToPackages = (e) => {
    e.preventDefault();
    const target = document.querySelector('#packages');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.whatsappDefaultMessage
  )}`;

  return (
    <section id="home" className="relative min-h-[75vh] sm:min-h-[90vh] flex items-center overflow-hidden pt-24 pb-12 sm:pt-32 sm:pb-20">
      {/* ── Automated Background Image Slider ── */}
      <div className="absolute inset-0 z-0">
        {slides.map((imgUrl, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              activeSlide === index ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <img
              src={imgUrl}
              alt={`Darjeeling mountain view ${index + 1}`}
              className="w-full h-full object-cover object-center scale-100 transition-transform duration-[6000ms] ease-out"
              loading={index === 0 ? 'eager' : 'lazy'}
            />
          </div>
        ))}

        {/* Soft gradient focused on left text area */}
        <div className="absolute inset-0 bg-black/15" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/20 to-transparent" />
      </div>

      {/* ── Hero Foreground Content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 text-white text-center sm:text-left">
            {/* Small Heading / Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/35 backdrop-blur-md border border-white/20 text-[#EAF6FF] text-xs sm:text-sm font-semibold tracking-widest uppercase mb-5 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#1599ED]" />
              <span>{hero.smallHeading}</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-sans text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12] mb-3 sm:mb-5 drop-shadow-md">
              {hero.headline}
            </h1>

            {/* Description (2 lines on mobile only, full text on tablet & desktop) */}
            <p className="text-sm sm:text-lg text-white/95 font-normal leading-relaxed max-w-xl mx-auto sm:mx-0 mb-16 sm:mb-8 drop-shadow-sm line-clamp-2 sm:line-clamp-none">
              {hero.description}
            </p>

            {/* Responsive Action Buttons: Compact on mobile, full-size on tablet & desktop */}
            <div className="flex flex-row flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3 mb-4 sm:mb-0">
              <a
                href="#packages"
                onClick={scrollToPackages}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-2 sm:px-7 sm:py-3.5 rounded-full bg-[#087FCB] hover:bg-[#1599ED] text-white text-xs sm:text-base font-semibold shadow-xl shadow-black/20 hover:shadow-black/35 hover:-translate-y-0.5 transition-all duration-200 active:scale-95"
              >
                <span>{hero.primaryCta.text}</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-2 sm:px-6 sm:py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs sm:text-base font-semibold shadow-xl shadow-black/20 hover:-translate-y-0.5 transition-all duration-200 active:scale-95"
              >
                <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={`tel:${contact.phoneClean}`}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-2 sm:px-6 sm:py-3.5 rounded-full bg-white/20 hover:bg-white/30 text-white text-xs sm:text-base font-semibold backdrop-blur-md border border-white/35 hover:border-white/60 hover:-translate-y-0.5 transition-all duration-200 active:scale-95 shadow-md"
              >
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#EAF6FF]" />
                <span>Call Now</span>
              </a>
            </div>

            {/* Slide Pagination Dots & Controls (at bottom of hero on mobile, inline on tablet/desktop) */}
            <div className="hidden sm:flex mt-8 items-center justify-start gap-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-1.5 transition-all duration-300 rounded-full ${
                    activeSlide === idx
                      ? 'w-8 bg-[#1599ED] shadow-sm'
                      : 'w-2 bg-white/40 hover:bg-white/70'
                  }`}
                  aria-label={`Go to background slide ${idx + 1}`}
                />
              ))}
              <span className="text-[11px] text-white/70 ml-2 font-mono">
                0{activeSlide + 1} / 0{slides.length}
              </span>
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-5" />
        </div>
      </div>

      {/* Mobile-only Slide Pagination at the very end of the hero section */}
      <div className="sm:hidden absolute bottom-9 left-0 right-0 z-10 flex items-center justify-center gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveSlide(idx)}
            className={`h-1.5 transition-all duration-300 rounded-full ${
              activeSlide === idx
                ? 'w-8 bg-[#1599ED] shadow-sm'
                : 'w-2 bg-white/40 hover:bg-white/70'
            }`}
            aria-label={`Go to background slide ${idx + 1}`}
          />
        ))}
        <span className="text-[11px] text-white/80 ml-2 font-mono">
          0{activeSlide + 1} / 0{slides.length}
        </span>
      </div>
    </section>
  );
}

import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function Footer({ onOpenLegalPage, onNavigateHome }) {
  const { business, footer, contact } = siteConfig;

  const handleLinkClick = (e, href) => {
    if (href.startsWith('#') && onNavigateHome) {
      e.preventDefault();
      onNavigateHome();
      setTimeout(() => {
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
    }
  };

  return (
    <footer className="bg-[#062B50] text-white pt-14 pb-10 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-8 mb-12">
          {/* Column 1: Brand & Bio (2 cols on LG) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl overflow-hidden bg-white shadow-md shrink-0">
                <img
                  src={business.logo}
                  alt={business.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="font-sans text-xl font-bold tracking-tight text-white block leading-tight">
                  {business.name}
                </span>
                <span className="text-[10px] tracking-widest uppercase text-slate-300 block font-medium">
                  {business.tagline}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed max-w-sm">
              {footer.description}
            </p>

            {/* Social Media Channels */}
            <div className="flex items-center gap-2.5 pt-1">
              {footer.social.map((item) => (
                <a
                  key={item.platform}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 hover:bg-[#087FCB] text-white text-xs font-medium transition-all duration-200"
                  aria-label={item.platform}
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  <span>Follow on {item.platform}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-sans font-bold text-sm text-white uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
              {footer.quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="hover:text-[#1599ED] transition-colors flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="w-3 h-3 text-slate-500 group-hover:text-[#1599ED] group-hover:translate-x-0.5 transition-all" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h4 className="font-sans font-bold text-sm text-white uppercase tracking-wider mb-4">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
              {footer.servicesLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="hover:text-[#1599ED] transition-colors flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="w-3 h-3 text-slate-500 group-hover:text-[#1599ED] group-hover:translate-x-0.5 transition-all" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Locations */}
          <div>
            <h4 className="font-sans font-bold text-sm text-white uppercase tracking-wider mb-4">
              Contact Desk
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-slate-300">
              {contact.homestayLocation && (
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#1599ED] shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-300 leading-snug">
                    <strong className="text-white font-medium">Homestay:</strong>{' '}
                    {contact.homestayMapUrl ? (
                      <a
                        href={contact.homestayMapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#1599ED] underline underline-offset-2 transition-colors"
                      >
                        {contact.homestayLocation}
                      </a>
                    ) : (
                      contact.homestayLocation
                    )}
                  </span>
                </div>
              )}
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#1599ED] shrink-0 mt-0.5" />
                <span className="text-xs text-slate-300 leading-snug">
                  <strong className="text-white font-medium">Office:</strong> {contact.address}
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#1599ED] shrink-0 mt-0.5" />
                <div className="flex flex-col gap-0.5">
                  <a href={`tel:${contact.phoneClean}`} className="hover:text-[#1599ED] transition-colors">
                    {contact.phone}
                  </a>
                  {contact.secondaryPhone && (
                    <a href={`tel:${contact.secondaryPhoneClean}`} className="hover:text-[#1599ED] transition-colors">
                      {contact.secondaryPhone}
                    </a>
                  )}
                  {contact.homestayPhone && (
                    <a href={`tel:${contact.homestayPhoneClean}`} className="hover:text-[#1599ED] transition-colors">
                      {contact.homestayPhone} <span className="text-[11px] text-slate-400">(Homestay)</span>
                    </a>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#1599ED] shrink-0" />
                <a href={`mailto:${contact.email}`} className="hover:text-[#1599ED] transition-colors">
                  {contact.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {business.name}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            {footer.legal.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => onOpenLegalPage && onOpenLegalPage(item.page)}
                className="hover:text-[#1599ED] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

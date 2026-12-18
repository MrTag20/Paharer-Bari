import { ArrowLeft, Compass, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function NotFoundPage({ onBack }) {
  const { business, contact } = siteConfig;

  return (
    <section className="pt-28 pb-16 sm:pt-36 sm:pb-24 bg-[#F5F8FC] min-h-[75vh] flex items-center">
      <div className="max-w-xl mx-auto px-4 sm:px-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#EAF6FF] text-[#087FCB] flex items-center justify-center mx-auto mb-5 shadow-xs">
          <Compass className="w-8 h-8" />
        </div>

        <span className="inline-block px-3 py-1 rounded-full bg-[#087FCB]/10 text-[#087FCB] text-xs font-bold tracking-widest uppercase mb-3">
          404 • Page Not Found
        </span>

        <h1 className="font-sans text-3xl sm:text-4xl font-extrabold text-[#062B50] mb-3">
          Looks like you wandered off the mountain trail.
        </h1>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8">
          The page you&apos;re looking for doesn&apos;t exist or may have moved. Head back to{' '}
          <strong>{business.name}</strong> to explore our Darjeeling homestay.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#087FCB] hover:bg-[#1599ED] text-white text-sm font-semibold shadow-md transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>

          <a
            href={`tel:${contact.phoneClean}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white border border-slate-200 hover:border-[#087FCB] text-[#062B50] text-sm font-semibold transition-all"
          >
            <Phone className="w-4 h-4 text-[#087FCB]" />
            <span>Call Us</span>
          </a>
        </div>
      </div>
    </section>
  );
}

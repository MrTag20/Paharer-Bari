import { ArrowLeft, ShieldCheck, FileText } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function LegalPage({ page, onBack }) {
  const { business, contact } = siteConfig;
  const isPrivacy = page === 'privacy';

  return (
    <section className="pt-28 pb-16 sm:pt-32 sm:pb-20 bg-[#F5F8FC] min-h-[75vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-sm font-semibold text-[#062B50] hover:text-[#087FCB] hover:border-[#087FCB]/40 shadow-xs transition-all mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-100 shadow-lg p-6 sm:p-10 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
            <div className="w-11 h-11 rounded-xl bg-[#EAF6FF] text-[#087FCB] flex items-center justify-center shrink-0">
              {isPrivacy ? <ShieldCheck className="w-6 h-6" /> : <FileText className="w-6 h-6" />}
            </div>
            <div>
              <h1 className="font-sans text-2xl sm:text-3xl font-extrabold text-[#062B50]">
                {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                {business.name} • {contact.homestayLocation}
              </p>
            </div>
          </div>

          {isPrivacy ? (
            <div className="space-y-5 text-sm text-slate-600 leading-relaxed">
              <p>
                At <strong>{business.name}</strong> (located at {contact.homestayLocation}, with our office at{' '}
                {contact.address}), we value your privacy and are committed to protecting your personal
                information.
              </p>

              <div>
                <h2 className="font-bold text-base text-[#062B50] mb-1.5">1. Information We Collect</h2>
                <p>
                  When you submit an enquiry, call us, or message us on WhatsApp, we may collect your name,
                  phone number, email address, preferred travel dates, number of guests, and pickup preferences
                  (such as NJP, Siliguri, or Bagdogra).
                </p>
              </div>

              <div>
                <h2 className="font-bold text-base text-[#062B50] mb-1.5">2. How We Use Your Information</h2>
                <ul className="list-disc pl-5 space-y-1">
                  <li>To respond to your homestay booking enquiries and confirm reservations.</li>
                  <li>To coordinate pickup, drop, and sightseeing arrangements from NJP, Siliguri, or Bagdogra.</li>
                  <li>To provide guest support before and during your stay in Darjeeling.</li>
                </ul>
              </div>

              <div>
                <h2 className="font-bold text-base text-[#062B50] mb-1.5">3. Data Sharing & Security</h2>
                <p>
                  We do not sell, rent, or trade your personal information to third parties. Your details are used
                  strictly for managing your stay and requested travel services, and shared only with trusted local
                  transport partners when necessary for your booked transfers.
                </p>
              </div>

              <div>
                <h2 className="font-bold text-base text-[#062B50] mb-1.5">4. Guest ID Verification</h2>
                <p>
                  As per government regulations in India, valid government-issued photo ID is required from all guests
                  at the time of check-in at our Bhutia Basti, Darjeeling homestay.
                </p>
              </div>

              <div>
                <h2 className="font-bold text-base text-[#062B50] mb-1.5">5. Contact Us</h2>
                <p>
                  For any privacy-related questions, please email us at{' '}
                  <a href={`mailto:${contact.email}`} className="text-[#087FCB] font-semibold hover:underline">
                    {contact.email}
                  </a>{' '}
                  or call {contact.phone} / {contact.secondaryPhone}.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-5 text-sm text-slate-600 leading-relaxed">
              <p>
                Welcome to <strong>{business.name}</strong>. By booking a stay or enquiring through our website,
                phone, or WhatsApp, you agree to the following Terms &amp; Conditions.
              </p>

              <div>
                <h2 className="font-bold text-base text-[#062B50] mb-1.5">1. Bookings & Tariff</h2>
                <p>
                  Standard homestay tariff starts at <strong>₹1,099 per day per head</strong> (subject to seasonal
                  availability and group size). Bookings are confirmed upon advance confirmation with our booking
                  desk.
                </p>
              </div>

              <div>
                <h2 className="font-bold text-base text-[#062B50] mb-1.5">2. Check-in, Check-out & ID Proof</h2>
                <p>
                  Guests are required to present a valid government-issued photo ID at check-in at our homestay in{' '}
                  {contact.homestayLocation}. Early check-in or late check-out is subject to room availability.
                </p>
              </div>

              <div>
                <h2 className="font-bold text-base text-[#062B50] mb-1.5">3. Transfers & Sightseeing</h2>
                <p>
                  Pickup, drop, and sightseeing tours from NJP Railway Station, Siliguri, and Bagdogra Airport are
                  arranged on request and depend on road, traffic, and Himalayan weather conditions.
                </p>
              </div>

              <div>
                <h2 className="font-bold text-base text-[#062B50] mb-1.5">4. Cancellation & Changes</h2>
                <p>
                  Any date changes or cancellations should be communicated as early as possible by calling{' '}
                  {contact.phone} / {contact.secondaryPhone} or emailing{' '}
                  <a href={`mailto:${contact.email}`} className="text-[#087FCB] font-semibold hover:underline">
                    {contact.email}
                  </a>
                  .
                </p>
              </div>

              <div>
                <h2 className="font-bold text-base text-[#062B50] mb-1.5">5. House Rules</h2>
                <p>
                  Guests are requested to maintain a peaceful environment in keeping with our residential
                  neighbourhood in Bhutia Basti, Darjeeling, and take care of homestay property during their stay.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

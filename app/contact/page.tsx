import {
  MapPin,
  Phone,
  MessageCircle,
  Mail,
  Clock,
  HelpCircle,
  Navigation,
  CheckCircle2,
} from 'lucide-react';
import { RESTAURANT_INFO, FAQS } from '@/lib/data';
import { getWhatsappLink, getPhoneCallLink } from '@/lib/utils';
import ContactForm from '@/components/ContactForm';
import GoogleMapEmbed from '@/components/GoogleMapEmbed';

export default function ContactPage() {
  return (
    <div className="flex flex-col gap-12 sm:gap-16 pb-16 pt-4">
      {/* Contact Header */}
      <section className="text-center pt-8 pb-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
            GET IN TOUCH
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-stone-900 tracking-tight">
            Contact Us
          </h1>
          <p className="text-stone-600 text-xs sm:text-sm max-w-xl leading-relaxed">
            Have a question, feedback, or need to place an order? Reach out to us directly or visit us in Tamale.
          </p>
        </div>
      </section>

      {/* Main Grid matching Screenshot #2: Contact Info Card on Left & Form on Right */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Column: ZaaBoma Restaurant Info Card matching Screenshot #2 */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-stone-200/90 shadow-sm flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h2 className="font-serif text-2xl font-bold text-stone-900">
                ZaaBoma Restaurant
              </h2>
              <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                Authentic Northern Ghanaian cuisine, firewood Jollof, and grilled guinea fowl served fresh daily near Kaladan Park in Tamale.
              </p>
            </div>

            <div className="flex flex-col gap-5 pt-2">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-orange-100 text-[#EA580C] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">Address</span>
                  <span className="font-bold text-stone-900 text-sm">{RESTAURANT_INFO.address}</span>
                  <span className="text-xs text-stone-500">Plus Code: 95W0+2H Tamale</span>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-orange-100 text-[#EA580C] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">Phone</span>
                  <a href={getPhoneCallLink()} className="font-bold text-stone-900 text-sm hover:text-[#EA580C] transition-colors">
                    {RESTAURANT_INFO.phone}
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5 fill-emerald-600 stroke-white" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">WhatsApp</span>
                  <a
                    href={getWhatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-emerald-600 text-sm hover:underline"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-orange-100 text-[#EA580C] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">Opening Hours</span>
                  <span className="font-bold text-stone-900 text-sm">Open Daily</span>
                  <span className="text-xs text-stone-500">8:00 AM – 12:00 Midnight</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <ContactForm />
        </div>
      </section>

      {/* Google Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col items-center text-center max-w-xl mx-auto mb-8 gap-1">
          <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
            FIND US
          </span>
          <h2 className="font-serif text-3xl font-bold text-stone-900">
            Visit Our Restaurant in Tamale
          </h2>
        </div>
        <GoogleMapEmbed />
      </section>

      {/* Frequently Asked Questions */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
            FAQS
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-6 rounded-2xl bg-white border border-stone-200/90 shadow-sm flex flex-col gap-2"
            >
              <h3 className="font-serif font-bold text-stone-900 text-base flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#EA580C] shrink-0" />
                {faq.question}
              </h3>
              <p className="text-stone-600 text-xs sm:text-sm leading-relaxed pl-6">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

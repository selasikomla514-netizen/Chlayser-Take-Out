'use client';

import { useState } from 'react';
import { Send, CheckCircle, AlertCircle, MessageCircle, RefreshCw } from 'lucide-react';
import { RESTAURANT_INFO } from '@/lib/data';
import { getWhatsappLink } from '@/lib/utils';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    subject: 'General Enquiry',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full name is required.';
    if (!formData.phone.trim()) {
      errs.phone = 'Phone number is required.';
    } else if (formData.phone.trim().length < 8) {
      errs.phone = 'Please enter a valid phone number.';
    }
    if (!formData.message.trim()) errs.message = 'Please enter your message.';
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const valErrors = validate();
    if (Object.keys(valErrors).length > 0) {
      setErrors(valErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Simulate submission handler
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  const directWhatsappText = `Hello ${RESTAURANT_INFO.name}, my name is ${
    formData.fullName || 'a customer'
  }. ${formData.subject}: ${formData.message}`;

  const customWhatsappUrl = `https://wa.me/${
    RESTAURANT_INFO.whatsapp
  }?text=${encodeURIComponent(directWhatsappText)}`;

  return (
    <div className="p-6 sm:p-8 rounded-2xl bg-white border border-stone-200/90 shadow-sm relative">
      {submitted ? (
        <div className="flex flex-col items-center text-center py-8 gap-4 animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-stone-900">
            Thank You, {formData.fullName}!
          </h3>
          <p className="text-stone-600 text-xs sm:text-sm max-w-md leading-relaxed">
            Your message has been received. Our team in Tamale will get back to you shortly via phone or WhatsApp.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mt-4 w-full max-w-md">
            <a
              href={customWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#EA580C] hover:bg-[#C93B00] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-sm"
            >
              <MessageCircle className="w-4 h-4 fill-white stroke-[#EA580C]" />
              <span>Send via WhatsApp Now</span>
            </a>

            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  fullName: '',
                  phone: '',
                  email: '',
                  subject: 'General Enquiry',
                  message: '',
                });
              }}
              className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold text-xs border border-stone-200"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Send Another</span>
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
              Send Us a Message
            </h3>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-stone-700">Name</label>
            <input
              type="text"
              placeholder="Your name"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className={`w-full px-4 py-2.5 rounded-xl bg-white border text-stone-900 placeholder:text-stone-400 text-sm focus:outline-none focus:ring-2 ${
                errors.fullName
                  ? 'border-red-500 focus:ring-red-500/30'
                  : 'border-stone-300 focus:border-[#EA580C] focus:ring-[#EA580C]/20'
              }`}
            />
            {errors.fullName && (
              <span className="text-[11px] text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.fullName}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-stone-700">Phone Number</label>
            <input
              type="tel"
              placeholder="Your phone number"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className={`w-full px-4 py-2.5 rounded-xl bg-white border text-stone-900 placeholder:text-stone-400 text-sm focus:outline-none focus:ring-2 ${
                errors.phone
                  ? 'border-red-500 focus:ring-red-500/30'
                  : 'border-stone-300 focus:border-[#EA580C] focus:ring-[#EA580C]/20'
              }`}
            />
            {errors.phone && (
              <span className="text-[11px] text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.phone}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-stone-700">Message</label>
            <textarea
              rows={3}
              placeholder="How can we help you?"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className={`w-full px-4 py-2.5 rounded-xl bg-white border text-stone-900 placeholder:text-stone-400 text-sm focus:outline-none focus:ring-2 ${
                errors.message
                  ? 'border-red-500 focus:ring-red-500/30'
                  : 'border-stone-300 focus:border-[#EA580C] focus:ring-[#EA580C]/20'
              }`}
            />
            {errors.message && (
              <span className="text-[11px] text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.message}
              </span>
            )}
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#EA580C] hover:bg-[#C93B00] text-white font-bold text-sm transition-all shadow-md active:scale-98 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <MessageCircle className="w-4 h-4 fill-white stroke-[#EA580C]" />
                  <span>Send via WhatsApp</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

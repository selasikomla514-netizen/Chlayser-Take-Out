import { MapPin, Phone, Clock, CheckCircle2 } from 'lucide-react';
import { RESTAURANT_INFO } from '@/lib/data';
import { getPhoneCallLink } from '@/lib/utils';

export default function GoogleMapEmbed() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      {/* Left Column: Map Embed */}
      <div className="w-full h-[420px] rounded-2xl bg-white border border-stone-200/90 overflow-hidden shadow-sm relative">
        <iframe
          title="ZaaBoma Restaurant Location Map Tamale"
          src={RESTAURANT_INFO.embedMapUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full min-h-[380px]"
        />
      </div>

      {/* Right Column: Stacked White Cards matching Screenshot #3 */}
      <div className="flex flex-col gap-3">
        {/* Address Card */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-stone-200/90 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#EA580C] flex items-center justify-center shrink-0">
            <MapPin className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">Address</span>
            <span className="font-bold text-stone-900 text-sm">{RESTAURANT_INFO.address}</span>
            <span className="text-xs text-stone-500">Plus Code: 95W0+2H Tamale</span>
          </div>
        </div>

        {/* Phone Card */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-stone-200/90 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#EA580C] flex items-center justify-center shrink-0">
            <Phone className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">Phone</span>
            <a href={getPhoneCallLink()} className="font-bold text-stone-900 text-sm hover:text-[#EA580C] transition-colors">
              {RESTAURANT_INFO.phone}
            </a>
          </div>
        </div>

        {/* Opening Hours Card */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-stone-200/90 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#EA580C] flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">Opening Hours</span>
            <span className="font-bold text-stone-900 text-sm">Open Daily</span>
            <span className="text-xs text-stone-500">8:00 AM – 12:00 Midnight</span>
          </div>
        </div>

        {/* Price Range Card */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-stone-200/90 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#EA580C] flex items-center justify-center shrink-0 font-bold text-lg">
            GH₵
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">Price Range</span>
            <span className="font-bold text-stone-900 text-sm">GHC1 – 50 per person</span>
          </div>
        </div>

        {/* Services Available Pill Box matching Screenshot #3 */}
        <div className="p-4 rounded-2xl bg-stone-100 border border-stone-200 flex flex-col gap-2 mt-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
            Services Available
          </span>
          <div className="flex flex-wrap gap-2 text-xs font-semibold text-stone-700">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-stone-200 shadow-2xs">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Dine-in
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-stone-200 shadow-2xs">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Kerbside Pickup
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-stone-200 shadow-2xs">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              No-Contact Delivery
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

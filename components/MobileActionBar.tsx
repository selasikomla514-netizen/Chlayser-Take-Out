import { MessageCircle, Phone, MapPin } from 'lucide-react';
import { RESTAURANT_INFO } from '@/lib/data';
import { getWhatsappLink, getPhoneCallLink } from '@/lib/utils';

export default function MobileActionBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-amber-950/95 backdrop-blur-md border-t border-amber-900/60 p-2.5 shadow-2xl animate-fade-in">
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        {/* WhatsApp Button */}
        <a
          href={getWhatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-emerald-600 active:bg-emerald-700 text-white shadow-md text-center transition-transform active:scale-95"
        >
          <MessageCircle className="w-5 h-5 fill-white stroke-emerald-600 mb-0.5" />
          <span className="text-[11px] font-bold tracking-tight leading-none">WhatsApp</span>
        </a>

        {/* Call Now Button */}
        <a
          href={getPhoneCallLink()}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-amber-600 active:bg-amber-700 text-white shadow-md text-center transition-transform active:scale-95"
        >
          <Phone className="w-4 h-4 mb-1 stroke-[2.5]" />
          <span className="text-[11px] font-bold tracking-tight leading-none">Call Now</span>
        </a>

        {/* Directions Button */}
        <a
          href={RESTAURANT_INFO.mapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-amber-900/80 active:bg-amber-900 text-amber-200 border border-amber-700/50 text-center transition-transform active:scale-95"
        >
          <MapPin className="w-4 h-4 mb-1 text-amber-400 stroke-[2.5]" />
          <span className="text-[11px] font-bold tracking-tight leading-none">Directions</span>
        </a>
      </div>
    </div>
  );
}

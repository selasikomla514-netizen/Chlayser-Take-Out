import Link from 'next/link';
import {
  MapPin,
  Phone,
  MessageCircle,
  Mail,
  Clock,
  UtensilsCrossed,
  Instagram,
  Facebook,
  ExternalLink,
} from 'lucide-react';
import { RESTAURANT_INFO } from '@/lib/data';
import { getWhatsappLink, getPhoneCallLink } from '@/lib/utils';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#18181B] text-stone-300 border-t border-stone-800 pt-16 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-stone-800">
          {/* Brand Info */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-full bg-[#EA580C] flex items-center justify-center text-white shadow-md">
                <UtensilsCrossed className="w-5 h-5 stroke-[2.5]" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                ZaaBoma Restaurant
              </span>
            </Link>
            <p className="text-stone-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Serving Tamale with authentic Northern Ghanaian flavors, charcoal-grilled specialities, and exceptional hospitality.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={RESTAURANT_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full bg-stone-800 hover:bg-[#EA580C] text-stone-300 hover:text-white flex items-center justify-center transition-colors text-xs font-bold"
              >
                FB
              </a>
              <a
                href={RESTAURANT_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full bg-stone-800 hover:bg-[#EA580C] text-stone-300 hover:text-white flex items-center justify-center transition-colors text-xs font-bold"
              >
                IG
              </a>
              <a
                href={getWhatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-8 h-8 rounded-full bg-stone-800 hover:bg-emerald-600 text-stone-300 hover:text-white flex items-center justify-center transition-colors text-xs font-bold"
              >
                WA
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-3 md:pl-8">
            <h3 className="font-serif text-white font-bold text-sm tracking-wider uppercase">
              Quick Links
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs text-stone-400">
              <Link href="/" className="hover:text-[#EA580C] transition-colors py-1">
                Home
              </Link>
              <Link href="/about" className="hover:text-[#EA580C] transition-colors py-1">
                About
              </Link>
              <Link href="/menu" className="hover:text-[#EA580C] transition-colors py-1">
                Menu
              </Link>
              <Link href="/gallery" className="hover:text-[#EA580C] transition-colors py-1">
                Gallery
              </Link>
              <Link href="/contact" className="hover:text-[#EA580C] transition-colors py-1">
                Location
              </Link>
              <Link href="/contact" className="hover:text-[#EA580C] transition-colors py-1">
                Contact
              </Link>
            </div>
          </div>

          {/* Contact & Hours */}
          <div className="flex flex-col gap-3">
            <h3 className="font-serif text-white font-bold text-sm tracking-wider uppercase">
              Contact
            </h3>
            <ul className="flex flex-col gap-2 text-xs text-stone-400">
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#EA580C] shrink-0" />
                <span>Salaga Rd, Tamale, Ghana</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#EA580C] shrink-0" />
                <a href={getPhoneCallLink()} className="hover:text-white transition-colors">
                  {RESTAURANT_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#EA580C] shrink-0" />
                <span>Open Daily: 8:00 AM – 12:00 Midnight</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 text-center text-[11px] text-stone-500">
          <p>© {currentYear} ZaaBoma Restaurant. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

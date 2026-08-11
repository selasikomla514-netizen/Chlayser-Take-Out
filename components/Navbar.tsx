'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, MessageCircle, Menu, X, UtensilsCrossed, ChevronRight } from 'lucide-react';
import { RESTAURANT_INFO } from '@/lib/data';
import { getWhatsappLink, getPhoneCallLink } from '@/lib/utils';

const NAV_LINKS = [
  { href: '/', label: 'HOME' },
  { href: '/about', label: 'ABOUT US' },
  { href: '/menu', label: 'MENU' },
  { href: '/gallery', label: 'GALLERY' },
  { href: '/contact', label: 'CONTACT' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu on scroll or resize if needed
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAF5EF]/95 backdrop-blur-md shadow-sm py-3 border-b border-orange-200/60'
            : 'bg-[#FAF5EF]/80 backdrop-blur-sm py-4 border-b border-orange-100/50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-3 group focus:outline-none"
              aria-label="ZaaBoma Restaurant Home"
            >
              <div className="w-10 h-10 rounded-full bg-[#EA580C] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                <UtensilsCrossed className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-stone-900 group-hover:text-[#EA580C] transition-colors">
                  ZaaBoma
                </span>
                <span className="text-[10px] tracking-widest text-stone-500 uppercase font-semibold -mt-1">
                  Restaurant & Grill • Tamale
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1 lg:gap-2">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-3.5 py-2 text-xs lg:text-sm font-bold tracking-wider transition-colors uppercase ${
                      isActive
                        ? 'text-[#EA580C]'
                        : 'text-stone-700 hover:text-[#EA580C]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-[#EA580C] rounded-full animate-fade-in" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* CTA Buttons - Desktop */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={getPhoneCallLink()}
                className="flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-stone-700 hover:text-[#EA580C] transition-colors"
                title="Call Restaurant"
              >
                <Phone className="w-3.5 h-3.5 text-[#EA580C]" />
                <span>{RESTAURANT_INFO.phone}</span>
              </a>

              <a
                href={getWhatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EA580C] hover:bg-[#C93B00] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-orange-500/20 active:scale-95"
              >
                <MessageCircle className="w-4 h-4 fill-white stroke-[#EA580C]" />
                <span>ORDER NOW</span>
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex md:hidden items-center gap-2">
              <a
                href={getWhatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-[#EA580C] text-white font-medium text-xs flex items-center justify-center shadow"
                aria-label="Order on WhatsApp"
              >
                <MessageCircle className="w-4 h-4 fill-white stroke-[#EA580C]" />
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-stone-800 hover:bg-orange-100 focus:outline-none"
                aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6 text-[#EA580C]" />
                ) : (
                  <Menu className="w-6 h-6 text-stone-800" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden flex flex-col bg-[#FAF5EF]/98 backdrop-blur-xl animate-fade-in pt-20 pb-8 px-6 overflow-y-auto">
          <div className="flex flex-col gap-2 my-auto">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between py-4 border-b border-stone-200 text-lg font-serif tracking-wide transition-all ${
                    isActive
                      ? 'text-[#EA580C] font-bold pl-2 border-[#EA580C]'
                      : 'text-stone-800 hover:text-[#EA580C]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight
                    className={`w-5 h-5 ${
                      isActive ? 'text-[#EA580C]' : 'text-stone-400'
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          <div className="mt-8 pt-6 border-t border-stone-200 flex flex-col gap-3">
            <p className="text-xs text-stone-500 uppercase tracking-widest text-center font-semibold">
              Tamale Order & Enquiries
            </p>
            <a
              href={getWhatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#EA580C] hover:bg-[#C93B00] text-white font-bold text-sm transition-all shadow-lg text-center"
            >
              <MessageCircle className="w-5 h-5 fill-white stroke-[#EA580C]" />
              <span>Order on WhatsApp</span>
            </a>

            <a
              href={getPhoneCallLink()}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-white border border-stone-300 text-stone-800 font-bold text-sm transition-all text-center shadow-sm"
            >
              <Phone className="w-4 h-4 text-[#EA580C]" />
              <span>Call {RESTAURANT_INFO.phone}</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}

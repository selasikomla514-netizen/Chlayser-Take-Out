import Image from 'next/image';
import Link from 'next/link';
import {
  MessageCircle,
  Utensils,
  MapPin,
  Clock,
  Phone,
  Flame,
  Award,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Navigation,
} from 'lucide-react';
import { RESTAURANT_INFO, MENU_ITEMS, GALLERY_ITEMS } from '@/lib/data';
import { getWhatsappLink, getPhoneCallLink } from '@/lib/utils';
import MenuItemCard from '@/components/MenuItemCard';
import Testimonials from '@/components/Testimonials';
import GoogleMapEmbed from '@/components/GoogleMapEmbed';
import { AnimatedSection, AnimatedItem } from '@/components/AnimatedSection';

export default function HomePage() {
  const featuredDishes = MENU_ITEMS.filter((item) => item.category !== 'drinks');

  return (
    <div className="flex flex-col gap-16 sm:gap-24 pb-16">
      {/* 1. HERO SECTION */}
      <AnimatedSection className="relative min-h-[75vh] flex items-center justify-center overflow-hidden pt-8 pb-16">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1920&q=80"
            alt="Authentic Northern Ghanaian Cuisine Tamale"
            fill
            priority
            className="object-cover object-center brightness-[0.4] scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAF5EF] via-stone-950/50 to-stone-950/70" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center gap-6 my-auto pt-10">
          <AnimatedItem>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs sm:text-sm font-semibold shadow-lg">
              <MapPin className="w-4 h-4 text-orange-400 shrink-0" />
              <span>Tamale, Northern Region, Ghana</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 ml-1 animate-pulse" />
              <span className="text-emerald-300 font-bold text-xs">Open Today</span>
            </div>
          </AnimatedItem>

          <AnimatedItem>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] max-w-4xl">
              Looking for a good meal in Tamale? <br />
              <span className="text-orange-400">
                Come hungry. We&apos;ll take care of the rest.
              </span>
            </h1>
          </AnimatedItem>

          <AnimatedItem>
            <p className="text-stone-200 text-base sm:text-xl max-w-2xl leading-relaxed font-sans">
              Freshly prepared Tuo Zaafi with Ayoyo soup, charcoal-grilled guinea fowl, firewood Ghanaian Jollof, and cold house Sobolo served daily in Tamale.
            </p>
          </AnimatedItem>

          <AnimatedItem>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 w-full max-w-md">
              <a
                href={getWhatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#EA580C] hover:bg-[#C93B00] text-white font-bold text-sm uppercase tracking-wider transition-all shadow-xl active:scale-95"
              >
                <MessageCircle className="w-5 h-5 fill-white stroke-[#EA580C]" />
                <span>Order on WhatsApp</span>
              </a>

              <Link
                href="/menu"
                className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-stone-100 text-stone-900 font-bold text-sm uppercase tracking-wider transition-all shadow-xl active:scale-95"
              >
                <Utensils className="w-4 h-4 text-[#EA580C]" />
                <span>Explore Our Menu</span>
              </Link>
            </div>
          </AnimatedItem>
        </div>
      </AnimatedSection>

      {/* 2. POPULAR DISHES SECTION */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col items-center text-center max-w-xl mx-auto mb-10 gap-2">
          <AnimatedItem>
            <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
              THE MENU
            </span>
          </AnimatedItem>
          <AnimatedItem>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight">
              Our Popular Dishes
            </h2>
          </AnimatedItem>
          <AnimatedItem>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              Authentic Ghanaian flavors prepared fresh daily with quality ingredients
            </p>
          </AnimatedItem>
        </div>

        {/* 4-column Grid */}
        <AnimatedItem>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDishes.map((dish) => (
              <MenuItemCard key={dish.id} item={dish} />
            ))}
          </div>
        </AnimatedItem>
      </AnimatedSection>

      {/* 3. TESTIMONIALS SECTION */}
      <Testimonials />

      {/* 4. MID-PAGE CTA BANNER */}
      <AnimatedSection className="w-full bg-gradient-to-r from-[#B45309] via-[#9A3412] to-[#7C2D12] py-16 px-4 sm:px-6 lg:px-8 text-center text-white my-4 shadow-inner">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-5">
          <AnimatedItem>
            <h2 className="font-serif text-3xl sm:text-5xl font-extrabold tracking-tight">
              Hungry? Order Your Favorite Meal Today!
            </h2>
          </AnimatedItem>

          <AnimatedItem>
            <p className="text-white/90 text-sm sm:text-base max-w-xl leading-relaxed">
              Don&apos;t wait — enjoy authentic Ghanaian flavors delivered to your door or ready for pickup.
            </p>
          </AnimatedItem>

          <AnimatedItem>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
              <a
                href={getWhatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-[#9A3412] hover:bg-stone-100 font-bold text-sm tracking-wide transition-all shadow-lg active:scale-95"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
                <span>Order on WhatsApp</span>
              </a>

              <a
                href={getPhoneCallLink()}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-white text-white hover:bg-white/10 font-bold text-sm tracking-wide transition-all active:scale-95"
              >
                <Phone className="w-4 h-4 fill-white text-[#9A3412]" />
                <span>Call Now</span>
              </a>
            </div>
          </AnimatedItem>
        </div>
      </AnimatedSection>

      {/* 5. VISIT US SECTION */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col items-center text-center max-w-xl mx-auto mb-10 gap-1">
          <AnimatedItem>
            <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
              FIND US
            </span>
          </AnimatedItem>
          <AnimatedItem>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight">
              Visit Us
            </h2>
          </AnimatedItem>
        </div>

        <AnimatedItem>
          <GoogleMapEmbed />
        </AnimatedItem>
      </AnimatedSection>
    </div>
  );
}


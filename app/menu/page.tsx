'use client';

import { useState, useMemo } from 'react';
import { Search, MessageCircle, Phone, Utensils, Sparkles, Filter, CheckCircle2 } from 'lucide-react';
import { MENU_ITEMS, MenuItem } from '@/lib/data';
import MenuItemCard from '@/components/MenuItemCard';
import { getWhatsappLink, getPhoneCallLink } from '@/lib/utils';

const CATEGORIES = [
  { id: 'all', label: 'All Items' },
  { id: 'mains', label: 'Rice Dishes' },
  { id: 'northern', label: 'Traditional Swallows' },
  { id: 'drinks', label: 'Drinks' },
];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="flex flex-col gap-12 sm:gap-16 pb-16 pt-6">
      {/* Menu Header */}
      <section className="relative py-12 sm:py-16 bg-amber-950/60 border-b border-amber-900/40 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-amber-400 bg-amber-900/40 px-3.5 py-1 rounded-full border border-amber-800/40">
            Freshly Prepared Daily
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-amber-100 tracking-tight">
            Our Menu & Pricing
          </h1>
          <p className="text-amber-200/80 text-base max-w-xl">
            Take a look at some of the delicious meals waiting for you in Tamale. All prices listed clearly in GHS.
          </p>

          {/* Direct WhatsApp Ordering Bar */}
          <div className="mt-4 p-3 rounded-2xl bg-emerald-950/60 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-emerald-200 w-full max-w-xl">
            <span className="font-medium">
              💡 Tap any dish&apos;s &quot;Order Dish&quot; button to send a pre-filled WhatsApp message.
            </span>
            <a
              href={getWhatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold shrink-0 shadow-sm"
            >
              Custom Order
            </a>
          </div>
        </div>
      </section>

      {/* Filter Controls & Search */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col gap-6">
          {/* Search Bar */}
          <div className="relative max-w-md mx-auto w-full">
            <Search className="w-4 h-4 text-amber-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search dishes (e.g. Tuo Zaafi, Guinea Fowl, Jollof)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-amber-950/80 border border-amber-800/60 text-amber-100 placeholder:text-amber-400/50 text-sm focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 shadow-inner"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start md:justify-center">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'bg-amber-500 text-amber-950 shadow-md font-bold'
                      : 'bg-amber-950/60 text-amber-200/80 hover:bg-amber-900/60 hover:text-amber-100 border border-amber-900/50'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dishes Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full min-h-[400px]">
        {filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center gap-4 bg-amber-950/30 rounded-2xl border border-amber-900/30">
            <Utensils className="w-12 h-12 text-amber-500/40" />
            <h3 className="font-serif text-xl font-bold text-amber-200">
              No matching dishes found
            </h3>
            <p className="text-amber-300/70 text-xs sm:text-sm max-w-sm">
              Try adjusting your search query or selecting another category above.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-xl bg-amber-800 text-amber-100 font-semibold text-xs border border-amber-600/50"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 animate-fade-in">
            {filteredItems.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>

      {/* Catering & Event Services Notice */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="rounded-3xl bg-gradient-to-r from-amber-950 via-amber-900 to-amber-950 border border-amber-800/60 p-8 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
              Special Event & Group Ordering
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-amber-100">
              Need Catering or Bulk Meals in Tamale?
            </h2>
            <p className="text-amber-200/80 text-xs sm:text-sm leading-relaxed">
              We cater weddings, corporate workshops, family reunions, and large gatherings across Tamale. Custom menus and bulk discounts available.
            </p>
          </div>

          <a
            href={getWhatsappLink('Catering & Event Package')}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shrink-0 flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4 fill-white stroke-emerald-600" />
            <span>Request Catering Info</span>
          </a>
        </div>
      </section>
    </div>
  );
}

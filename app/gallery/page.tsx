'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { GALLERY_ITEMS, GalleryItem } from '@/lib/data';
import Lightbox from '@/components/Lightbox';
import { Eye, MessageCircle } from 'lucide-react';
import { getWhatsappLink } from '@/lib/utils';

const CATEGORIES = [
  { id: 'all', label: 'All Photos' },
  { id: 'food', label: 'Signature Dishes' },
  { id: 'grills', label: 'Charcoal Grills' },
  { id: 'ambiance', label: 'Dining Ambiance' },
  { id: 'drinks', label: 'House Beverages' },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleNavigate = (newIndex: number) => {
    if (newIndex >= 0 && newIndex < filteredItems.length) {
      setSelectedItem(filteredItems[newIndex]);
    }
  };

  return (
    <div className="flex flex-col gap-12 sm:gap-16 pb-16 pt-4">
      {/* Gallery Header */}
      <section className="text-center pt-8 pb-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
            VISUAL GALLERY
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-stone-900 tracking-tight">
            Food & Atmosphere
          </h1>
          <p className="text-stone-600 text-xs sm:text-sm max-w-xl leading-relaxed">
            Explore authentic photos of our signature meals, open charcoal grill pit, and warm dining atmosphere in Tamale.
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start md:justify-center">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? 'bg-[#EA580C] text-white shadow-sm font-bold'
                    : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group relative h-72 sm:h-80 rounded-2xl overflow-hidden border border-stone-200/90 bg-white cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              <div className="absolute top-3 left-3 z-10">
                <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-stone-900 text-[10px] font-bold shadow-2xs">
                  {item.categoryLabel}
                </span>
              </div>

              <div className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/80 text-stone-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Eye className="w-4 h-4 text-[#EA580C]" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-5 flex flex-col gap-1 z-10">
                <h3 className="font-serif text-lg font-bold text-white group-hover:text-orange-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-stone-200 text-xs line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Component */}
      <Lightbox
        item={selectedItem}
        items={filteredItems}
        onClose={() => setSelectedItem(null)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}

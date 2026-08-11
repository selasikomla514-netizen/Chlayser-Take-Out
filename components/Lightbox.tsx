'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { GalleryItem } from '@/lib/data';
import { getWhatsappLink } from '@/lib/utils';

interface LightboxProps {
  item: GalleryItem | null;
  items: GalleryItem[];
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({ item, items, onClose, onNavigate }: LightboxProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!item) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        const currentIndex = items.findIndex((i) => i.id === item.id);
        const prevIndex = (currentIndex - 1 + items.length) % items.length;
        onNavigate(prevIndex);
      }
      if (e.key === 'ArrowRight') {
        const currentIndex = items.findIndex((i) => i.id === item.id);
        const nextIndex = (currentIndex + 1) % items.length;
        onNavigate(nextIndex);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, items, onClose, onNavigate]);

  if (!item) return null;

  const currentIndex = items.findIndex((i) => i.id === item.id);
  const prevIndex = (currentIndex - 1 + items.length) % items.length;
  const nextIndex = (currentIndex + 1) % items.length;

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
      {/* Close button */}
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 z-50 p-3 rounded-full bg-amber-950/80 hover:bg-amber-800 text-amber-200 transition-colors border border-amber-700/50"
        aria-label="Close Lightbox"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Prev button */}
      <button
        type="button"
        onClick={() => onNavigate(prevIndex)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-amber-950/80 hover:bg-amber-800 text-amber-200 transition-colors border border-amber-700/50 hidden sm:flex items-center justify-center"
        aria-label="Previous Image"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Next button */}
      <button
        type="button"
        onClick={() => onNavigate(nextIndex)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-amber-950/80 hover:bg-amber-800 text-amber-200 transition-colors border border-amber-700/50 hidden sm:flex items-center justify-center"
        aria-label="Next Image"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Main Container */}
      <div className="max-w-4xl w-full max-h-[90vh] flex flex-col rounded-2xl bg-amber-950 border border-amber-800/60 overflow-hidden shadow-2xl">
        <div className="relative w-full h-[50vh] sm:h-[65vh] bg-black">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-contain"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="p-5 bg-amber-950/95 border-t border-amber-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-amber-400">
              {item.categoryLabel}
            </span>
            <h3 className="font-serif text-xl font-bold text-amber-100">
              {item.title}
            </h3>
            <p className="text-amber-200/80 text-xs sm:text-sm">
              {item.description}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={getWhatsappLink(item.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md"
            >
              <MessageCircle className="w-4 h-4 fill-white stroke-emerald-600" />
              <span>Enquire / Order</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

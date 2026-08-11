import Image from 'next/image';
import { MessageCircle, Flame } from 'lucide-react';
import { MenuItem } from '@/lib/data';
import { formatGHS, getWhatsappLink } from '@/lib/utils';

interface MenuItemCardProps {
  item: MenuItem;
  featured?: boolean;
}

export default function MenuItemCard({ item, featured = false }: MenuItemCardProps) {
  const whatsappUrl = getWhatsappLink(item.name);

  return (
    <div
      className={`group relative rounded-2xl bg-white border border-stone-200/90 hover:border-orange-300 transition-all duration-300 flex flex-col overflow-hidden shadow-sm hover:shadow-xl ${
        featured ? 'ring-2 ring-[#EA580C]/40' : ''
      }`}
    >
      {/* Dish Image */}
      <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-stone-100">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />

        {/* Top-Right Price tag pill matching Screenshot #1 */}
        <div className="absolute top-3 right-3 bg-[#D9480F] text-white font-sans font-bold text-xs sm:text-sm px-3 py-1 rounded-full shadow-md">
          {formatGHS(item.price)}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-[#EA580C] tracking-widest uppercase">
              {item.categoryLabel}
            </span>
            {item.spicyLevel && item.spicyLevel > 0 ? (
              <div className="flex items-center gap-0.5 text-[#EA580C]" title={`Spiciness: ${item.spicyLevel}`}>
                {Array.from({ length: item.spicyLevel }).map((_, i) => (
                  <Flame key={i} className="w-3.5 h-3.5 fill-[#EA580C] text-[#EA580C]" />
                ))}
              </div>
            ) : null}
          </div>

          <h3 className="font-serif text-lg font-bold text-stone-900 group-hover:text-[#EA580C] transition-colors leading-snug">
            {item.name}
          </h3>

          <p className="text-stone-600 text-xs sm:text-sm leading-relaxed line-clamp-3">
            {item.description}
          </p>
        </div>

        {/* Footer CTA */}
        <div className="pt-3 border-t border-stone-100 flex items-center justify-end gap-3 mt-auto">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#EA580C] hover:bg-[#C93B00] text-white font-bold text-xs tracking-wider transition-all shadow-sm active:scale-95"
            aria-label={`Order ${item.name} on WhatsApp`}
          >
            <MessageCircle className="w-3.5 h-3.5 fill-white stroke-[#EA580C]" />
            <span>Order Dish</span>
          </a>
        </div>
      </div>
    </div>
  );
}

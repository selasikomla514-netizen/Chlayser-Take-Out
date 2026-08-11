import { Star, Quote, CheckCircle2 } from 'lucide-react';
import { REVIEWS } from '@/lib/data';
import { AnimatedSection, AnimatedItem } from '@/components/AnimatedSection';

export default function Testimonials() {
  return (
    <AnimatedSection className="py-16 sm:py-24 bg-[#FAF5EF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header matching Screenshot #3 */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12">
          <AnimatedItem>
            <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C] mb-2 block">
              TESTIMONIALS
            </span>
          </AnimatedItem>
          <AnimatedItem>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight">
              Why Customers Love Us
            </h2>
          </AnimatedItem>
        </div>

        {/* Reviews Grid */}
        <AnimatedItem>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {REVIEWS.map((review) => (
              <div
                key={review.id}
                className="p-6 rounded-2xl bg-white border border-stone-200/80 shadow-sm flex flex-col justify-between gap-6 relative"
              >
                <div className="flex flex-col gap-3 relative">
                  {/* Quote outline matching Screenshot #3 */}
                  <Quote className="w-8 h-8 text-orange-200 stroke-[1.5]" />

                  <p className="text-stone-700 text-xs sm:text-sm leading-relaxed font-medium">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
                  <div className="flex flex-col">
                    <span className="font-bold text-stone-900 text-sm">{review.author}</span>
                    <span className="text-[11px] text-stone-400 font-medium">Google Review</span>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </AnimatedItem>
      </div>
    </AnimatedSection>
  );
}


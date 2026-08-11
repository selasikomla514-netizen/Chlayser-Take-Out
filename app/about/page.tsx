import Image from 'next/image';
import Link from 'next/link';
import {
  Heart,
  ShieldCheck,
  Users,
  Flame,
  Award,
  MessageCircle,
  MapPin,
  Utensils,
  CheckCircle2,
} from 'lucide-react';
import { RESTAURANT_INFO } from '@/lib/data';
import { getWhatsappLink, getPhoneCallLink } from '@/lib/utils';
import { AnimatedSection, AnimatedItem } from '@/components/AnimatedSection';

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-16 sm:gap-20 pb-16 pt-4">
      {/* Page Header */}
      <AnimatedSection className="text-center pt-8 pb-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center gap-2">
          <AnimatedItem>
            <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
              OUR HERITAGE & PASSION
            </span>
          </AnimatedItem>
          <AnimatedItem>
            <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-stone-900 tracking-tight">
              About ZaaBoma Restaurant
            </h1>
          </AnimatedItem>
          <AnimatedItem>
            <p className="text-stone-600 text-xs sm:text-sm max-w-xl leading-relaxed">
              Born out of a deep love for Northern Ghanaian food, warm hospitality, and bringing people together around rich, honest meals.
            </p>
          </AnimatedItem>
        </div>
      </AnimatedSection>

      {/* OUR STORY */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-5">
            <AnimatedItem>
              <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
                OUR STORY
              </span>
            </AnimatedItem>

            <AnimatedItem>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight leading-tight">
                Rooted in Tamale, Serving Memories
              </h2>
            </AnimatedItem>

            <AnimatedItem>
              <p className="text-stone-700 text-sm leading-relaxed">
                ZaaBoma was established in Tamale with a simple mission: to preserve and elevate the rich culinary traditions of Northern Ghana while offering a welcoming, comfortable dining environment for everyone.
              </p>
            </AnimatedItem>

            <AnimatedItem>
              <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                In Dagbani, &quot;Zaa Boma&quot; symbolizes a good gathering choice—a place where family, friends, travellers, and business colleagues come together to share hearty meals cooked with genuine care. From our early morning prep of Tuo Zaafi to our evening charcoal guinea fowl grills, every recipe honors local flavors.
              </p>
            </AnimatedItem>

            <AnimatedItem>
              <div className="p-5 rounded-2xl bg-white border border-stone-200/90 shadow-sm flex flex-col gap-2">
                <span className="font-serif text-stone-900 font-bold text-sm sm:text-base italic">
                  &ldquo;When people sit at our table in Tamale, we want them to feel at home.&rdquo;
                </span>
                <span className="text-xs font-bold text-[#EA580C]">
                  — Head Chef & Founder, ZaaBoma Restaurant
                </span>
              </div>
            </AnimatedItem>
          </div>

          <AnimatedItem>
            <div className="relative h-80 lg:h-[420px] rounded-2xl overflow-hidden shadow-sm border border-stone-200/90 bg-white">
              <Image
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80"
                alt="ZaaBoma Kitchen & Dining Room"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-white/95 backdrop-blur-md border border-stone-200 text-xs font-bold text-stone-800">
                📍 Hospital Road, Near Kaladan Park, Tamale
              </div>
            </div>
          </AnimatedItem>
        </div>
      </AnimatedSection>

      {/* OUR FOOD PHILOSOPHY */}
      <AnimatedSection className="bg-white border-y border-stone-200/80 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedItem className="order-2 lg:order-1 relative h-80 sm:h-96 rounded-2xl overflow-hidden shadow-sm border border-stone-200">
              <Image
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80"
                alt="Fresh Ghanaian Food Preparation"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </AnimatedItem>

            <div className="order-1 lg:order-2 flex flex-col gap-5">
              <AnimatedItem>
                <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
                  OUR FOOD PHILOSOPHY
                </span>
              </AnimatedItem>

              <AnimatedItem>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight">
                  No Shortcuts. Only Fresh, Honest Ingredients.
                </h2>
              </AnimatedItem>

              <AnimatedItem>
                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                  We believe that great food starts long before the pan hits the flame. Our philosophy centers on freshness, authentic local spices, and traditional cooking techniques.
                </p>
              </AnimatedItem>

              <AnimatedItem>
                <div className="flex flex-col gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-orange-100 text-[#EA580C] flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-stone-900 text-sm">Market Fresh Daily</h4>
                      <p className="text-xs text-stone-600">
                        Vegetables, herbs, and grains are sourced every morning from Tamale Central Market.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-orange-100 text-[#EA580C] flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-stone-900 text-sm">Real Charcoal & Firewood Smoking</h4>
                      <p className="text-xs text-stone-600">
                        Our guinea fowl and Jollof get their signature taste from authentic charcoal and wood smoke.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-orange-100 text-[#EA580C] flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-stone-900 text-sm">100% Halal Meats</h4>
                      <p className="text-xs text-stone-600">
                        All poultry, beef, and goat meats are Halal certified and prepared under strict hygiene standards.
                      </p>
                    </div>
                  </div>
                </div>
              </AnimatedItem>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* OUR VALUES */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <AnimatedItem>
            <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
              CORE PRINCIPLES
            </span>
          </AnimatedItem>
          <AnimatedItem>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight mt-1">
              What We Stand For
            </h2>
          </AnimatedItem>
        </div>

        <AnimatedItem>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-stone-200/90 shadow-sm flex flex-col gap-3">
              <Award className="w-7 h-7 text-[#EA580C]" />
              <h3 className="font-serif text-base font-bold text-stone-900">Quality First</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                We never compromise on the quality or portion size of our dishes.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-stone-200/90 shadow-sm flex flex-col gap-3">
              <Heart className="w-7 h-7 text-[#EA580C]" />
              <h3 className="font-serif text-base font-bold text-stone-900">Warm Hospitality</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Every guest is greeted with warm smiles and attentive, respectful service.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-stone-200/90 shadow-sm flex flex-col gap-3">
              <Users className="w-7 h-7 text-[#EA580C]" />
              <h3 className="font-serif text-base font-bold text-stone-900">Community Spirit</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                We support local farmers and contribute to community gatherings in Tamale.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-stone-200/90 shadow-sm flex flex-col gap-3">
              <Flame className="w-7 h-7 text-[#EA580C]" />
              <h3 className="font-serif text-base font-bold text-stone-900">Consistency</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Your favourite meal will taste just as rich and flavorful on every visit.
              </p>
            </div>
          </div>
        </AnimatedItem>
      </AnimatedSection>
    </div>
  );
}


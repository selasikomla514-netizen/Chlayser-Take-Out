import { RESTAURANT_INFO, MENU_ITEMS } from '@/lib/data';

export default function StructuredData() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: RESTAURANT_INFO.name,
    image: [
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80'
    ],
    '@id': 'https://zaabomarestaurant.com',
    url: 'https://zaabomarestaurant.com',
    telephone: RESTAURANT_INFO.phone,
    priceRange: 'GH₵20 - GH₵100',
    servesCuisine: ['Ghanaian', 'African', 'Northern Ghanaian', 'Grill'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Hospital Road, Near Kaladan Park',
      addressLocality: 'Tamale',
      addressRegion: 'Northern Region',
      postalCode: '00233',
      addressCountry: 'GH'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 9.4074,
      longitude: -0.8402
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday'
        ],
        opens: '08:00',
        closes: '22:00'
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Sunday',
        opens: '11:00',
        closes: '21:00'
      }
    ],
    sameAs: [
      RESTAURANT_INFO.social.instagram,
      RESTAURANT_INFO.social.facebook,
      RESTAURANT_INFO.social.tiktok
    ],
    hasMenu: {
      '@type': 'Menu',
      name: 'Main Dining & Grill Menu',
      hasMenuItem: MENU_ITEMS.map((item) => ({
        '@type': 'MenuItem',
        name: item.name,
        description: item.description,
        offers: {
          '@type': 'Offer',
          price: item.price,
          priceCurrency: 'GHS'
        }
      }))
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

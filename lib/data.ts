export interface MenuItem {
  id: string;
  name: string;
  category: 'northern' | 'mains' | 'grills' | 'soups' | 'sides' | 'drinks';
  categoryLabel: string;
  price: number; // in GHS
  description: string;
  image: string;
  popular?: boolean;
  spicyLevel?: number; // 0-3
  dietary?: string[]; // e.g. ['Halal', 'Chef Special', 'Traditional', 'Gluten-Free']
  prepTime?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'food' | 'grills' | 'ambiance' | 'drinks';
  categoryLabel: string;
  image: string;
  description: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  comment: string;
  favoriteDish?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const RESTAURANT_INFO = {
  name: 'ZaaBoma Restaurant & Grill',
  shortName: 'ZaaBoma',
  tagline: 'Authentic Northern & Ghanaian Cuisine in Tamale',
  description:
    'Serving delicious local Northern dishes, charcoal grills, and authentic Ghanaian favorites prepared fresh daily with ingredients straight from Tamale Central Market.',
  phone: '+233 24 555 8920',
  formattedPhone: '+233 (0)24 555 8920',
  whatsapp: '233245558920',
  displayWhatsapp: '+233 24 555 8920',
  email: 'info@zaabomarestaurant.com',
  address: 'Hospital Road, Near Kaladan Park, Tamale, Northern Region, Ghana',
  city: 'Tamale',
  region: 'Northern Region',
  country: 'Ghana',
  mapsLink: 'https://maps.google.com/?q=Tamale+Northern+Region+Ghana',
  embedMapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3923.639198642226!2d-0.8402124240838186!3d9.407421881515286!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x11d2110c7ef0b181%3A0x6a0a73b4d2ed8835!2sTamale%2C%20Ghana!5e0!3m2!1sen!2sgh!4v1700000000000!5m2!1sen!2sgh',
  social: {
    instagram: 'https://instagram.com/zaabomarestaurant',
    facebook: 'https://facebook.com/zaabomarestauranttamale',
    tiktok: 'https://tiktok.com/@zaaboma_tamale',
  },
  openingHours: [
    { days: 'Monday – Saturday', hours: '8:00 AM – 10:00 PM' },
    { days: 'Sunday', hours: '11:00 AM – 9:00 PM' },
  ],
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'jollof-rice',
    name: 'Jollof rice',
    category: 'mains',
    categoryLabel: 'Rice Dishes',
    price: 35,
    description: 'Smokey firewood Ghanaian Jollof rice served with spiced grilled chicken leg, fried plantain, and fresh shito.',
    image: '/images/regenerated_image_1786244772629.jpg',
    popular: true,
    spicyLevel: 1,
    dietary: ['Halal', 'Customer Favorite'],
    prepTime: '15 mins',
  },
  {
    id: 'plain-rice',
    name: 'Plain rice',
    category: 'mains',
    categoryLabel: 'Rice Dishes',
    price: 30,
    description: 'Steamed white jasmine rice served with rich tomato stew, tender beef, boiled egg, and fried plantain.',
    image: '/images/regenerated_image_1786244771510.jpg',
    popular: false,
    spicyLevel: 1,
    dietary: ['Halal'],
    prepTime: '10 mins',
  },
  {
    id: 'fried-rice',
    name: 'Fried Rice',
    category: 'mains',
    categoryLabel: 'Rice Dishes',
    price: 35,
    description: 'Wok-seasoned rice mixed with sweet peppers, vegetables, served with crispy fried chicken and chili sauce.',
    image: '/images/regenerated_image_1786244774195.jpg',
    popular: false,
    spicyLevel: 0,
    dietary: ['Halal'],
    prepTime: '15 mins',
  },
  {
    id: 'banku',
    name: 'Banku',
    category: 'northern',
    categoryLabel: 'Traditional Swallows',
    price: 40,
    description: 'Soft fermented corn and cassava dough served with charcoal grilled tilapia or okro stew and fresh hot green pepper.',
    image: '/images/regenerated_image_1786244770351.jpg',
    popular: true,
    spicyLevel: 2,
    dietary: ['Traditional', 'Halal'],
    prepTime: '20 mins',
  },
  {
    id: 'tz',
    name: 'TZ',
    category: 'northern',
    categoryLabel: 'Northern Specialities',
    price: 35,
    description: 'Smooth millet Tuo Zaafi served with steaming fresh Ayoyo leaf soup, Abonu stew, and tender beef.',
    image: '/images/regenerated_image_1786244768603.jpg',
    popular: true,
    spicyLevel: 1,
    dietary: ['Northern Specialty', 'Halal', 'Gluten-Free'],
    prepTime: '15 mins',
  },
  {
    id: 'fufu',
    name: 'Fufu',
    category: 'northern',
    categoryLabel: 'Traditional Swallows',
    price: 40,
    description: 'Freshly pounded cassava and plantain fufu served in rich goat meat light soup or groundnut soup.',
    image: '/images/regenerated_image_1786244766832.jpg',
    popular: true,
    spicyLevel: 2,
    dietary: ['Traditional', 'Halal Option'],
    prepTime: '20 mins',
  },
  {
    id: 'waakye',
    name: 'Waakye',
    category: 'mains',
    categoryLabel: 'Rice Dishes',
    price: 35,
    description: 'Authentic rice and beans cooked with sorghum leaves, served with black shito pepper, stewed beef, boiled egg, and plantain.',
    image: '/images/regenerated_image_1786244765077.jpg',
    popular: true,
    spicyLevel: 2,
    dietary: ['House Special', 'Halal'],
    prepTime: '15 mins',
  },
  {
    id: 'fresh-sobolo',
    name: 'House Sobolo Drink',
    category: 'drinks',
    categoryLabel: 'Refreshing Drinks',
    price: 15,
    description: 'Natural dried hibiscus flowers brewed with fresh ginger, pineapple chunks, and mint leaves. Served ice-cold.',
    image: '/images/regenerated_image_1786244763527.jpg',
    popular: true,
    spicyLevel: 0,
    dietary: ['100% Organic', 'Refreshing'],
    prepTime: 'Instant',
  },
  {
    id: 'lamugin-ginger',
    name: 'Tamale Lamugin',
    category: 'drinks',
    categoryLabel: 'Refreshing Drinks',
    price: 15,
    description: 'Refreshing local rice and ginger drink infused with tamarind, cloves, and natural sweetness.',
    image: '/images/regenerated_image_1786244775507.jpg',
    popular: true,
    spicyLevel: 0,
    dietary: ['Northern Specialty'],
    prepTime: 'Instant',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Tamale Charcoal Guinea Fowl Grill',
    category: 'grills',
    categoryLabel: 'Charcoal Grills',
    image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=1200&q=80',
    description: 'Slow-grilled local guinea fowl seasoned with authentic Yaji spice over glowing charcoal.',
  },
  {
    id: 'gal-2',
    title: 'Fresh Tuo Zaafi & Ayoyo Soup',
    category: 'food',
    categoryLabel: 'Signature Food',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80',
    description: 'Steaming hot millet Tuo Zaafi served with rich Ayoyo leaf soup and tender beef.',
  },
  {
    id: 'gal-3',
    title: 'Main Dining Room Ambiance',
    category: 'ambiance',
    categoryLabel: 'Restaurant Atmosphere',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    description: 'Warm, air-conditioned indoor seating featuring handcrafted wooden furnishings and soft lighting.',
  },
  {
    id: 'gal-4',
    title: 'Volta Tilapia on Open Charcoal',
    category: 'grills',
    categoryLabel: 'Charcoal Grills',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1200&q=80',
    description: 'Whole tilapia grilled fresh to order with house spice rub and fresh hot pepper.',
  },
  {
    id: 'gal-5',
    title: 'Firewood Ghanaian Jollof Plate',
    category: 'food',
    categoryLabel: 'Signature Food',
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=1200&q=80',
    description: 'Rich, smokey Jollof rice served with grilled chicken, kelewele, and fresh salad.',
  },
  {
    id: 'gal-6',
    title: 'Chilled Artisanal Sobolo & Lamugin',
    category: 'drinks',
    categoryLabel: 'Local Beverages',
    image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=1200&q=80',
    description: 'House-made hibiscus and ginger beverages crafted daily from organic local spices.',
  },
  {
    id: 'gal-7',
    title: 'Outdoor Garden Terrace',
    category: 'ambiance',
    categoryLabel: 'Restaurant Atmosphere',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    description: 'Spacious outdoor seating for cool evening dining with friends, family, and group gatherings.',
  },
  {
    id: 'gal-8',
    title: 'Authentic Waakye Spread',
    category: 'food',
    categoryLabel: 'Signature Food',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80',
    description: 'Hearty rice and beans accompanied by rich shito, stewed beef, boiled egg, and plantains.',
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Alhassan Salifu',
    location: 'Tamale Central',
    rating: 5,
    date: '2 weeks ago',
    comment: 'The best Tuo Zaafi in Tamale! The Ayoyo soup is rich and piping hot, and the beef cuts are very tender. Service is quick and the WhatsApp ordering makes pickup super effortless.',
    favoriteDish: 'Tuo Zaafi Special',
  },
  {
    id: 'rev-2',
    author: 'Dr. Evelyn Boateng',
    location: 'Kaladan, Tamale',
    rating: 5,
    date: '1 month ago',
    comment: 'Whenever I host visitors in Tamale, ZaaBoma is where I take them for authentic Northern grilled Guinea fowl. The Yaji pepper flavor is unbeatable. Beautiful ambiance too!',
    favoriteDish: 'Charcoal Grilled Guinea Fowl',
  },
  {
    id: 'rev-3',
    author: 'Mohammed Yakubu',
    location: 'Nyankpala Road, Tamale',
    rating: 5,
    date: '3 weeks ago',
    comment: 'Generous portions, clean environment, and friendly staff. Their Jollof has that real firewood taste, and the chilled Sobolo is so refreshing after a warm afternoon.',
    favoriteDish: 'Smokey Ghanaian Jollof',
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'How do I place a food order for delivery or pickup?',
    answer: 'You can easily order directly through WhatsApp by clicking any "Order on WhatsApp" button on our menu, or by calling us directly at +233 24 555 8920. We deliver anywhere across Tamale.',
  },
  {
    question: 'What are your popular Northern Ghanaian dishes?',
    answer: 'Our top signature dish is our Tuo Zaafi (TZ) with Ayoyo & Abonu soup, alongside our authentic Charcoal Grilled Guinea Fowl, Banku with Tilapia, and refreshing house Lamugin.',
  },
  {
    question: 'Do you offer catering for events and private gatherings in Tamale?',
    answer: 'Yes! We cater weddings, corporate lunches, family celebrations, and community events across Tamale and surrounding areas. Reach out via WhatsApp or our Contact page for custom event menus.',
  },
  {
    question: 'Is all meat served at ZaaBoma Halal?',
    answer: 'Yes, all our meats—beef, chicken, goat, and guinea fowl—are 100% Halal certified and prepared according to strict clean standards.',
  },
  {
    question: 'Where are you located in Tamale and is parking available?',
    answer: 'We are conveniently located on Hospital Road, near Kaladan Park in Tamale. We have secure, spacious parking available right at the restaurant.',
  },
];

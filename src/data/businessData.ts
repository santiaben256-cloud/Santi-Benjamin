import { BusinessProfile, Product, CookingCourse, Review, GalleryPhoto } from '../types';

export const businessInfo: BusinessProfile = {
  name: 'CHEF GODWIN FOODS AND KITCHEN UGANDA',
  rating: 3.8,
  reviewCount: 17,
  category: 'Food products supplier & Culinary Kitchen',
  status: 'Open',
  closingTime: '4:00 PM',
  address: 'Godwin Cooking School, Kampala, Uganda',
  travelTimeEstimate: '37 mins',
  phone: '0754 845995',
  phoneRaw: '+256754845995',
  whatsappNumber: '256754845995',
  email: 'chefgodwinfoods@gmail.com',
  instagramHandle: '@chefgodwin_foods_kitchen',
  operatingHours: [
    { day: 'Monday', hours: '8:00 AM – 4:00 PM', isOpen: true },
    { day: 'Tuesday', hours: '8:00 AM – 4:00 PM', isOpen: true },
    { day: 'Wednesday', hours: '8:00 AM – 4:00 PM', isOpen: true },
    { day: 'Thursday', hours: '8:00 AM – 4:00 PM', isOpen: true },
    { day: 'Friday', hours: '8:00 AM – 4:00 PM', isOpen: true },
    { day: 'Saturday', hours: '9:00 AM – 3:00 PM', isOpen: true },
    { day: 'Sunday', hours: 'Closed (Special Catering on request)', isOpen: false },
  ],
  facilities: [
    'Wholesale & Retail Food Supply',
    'Godwin Culinary & Cooking Academy',
    'Commercial Kitchen Rental',
    'Event Catering & Private Chef Services',
    'Kampala-wide Doorstep Delivery',
    'Bulk Restaurant Spice Blends',
    'Free Culinary Consultation'
  ]
};

export const productsList: Product[] = [
  {
    id: 'prod-1',
    name: 'Chef Godwin Signature Pilau & Biryani Spice Blend',
    category: 'spices',
    priceUGX: 18000,
    unit: '250g Tin',
    description: 'Masterfully blended aromatic whole and ground spices including cardamom, cinnamon bark, cloves, cumin, and star anise for authentic East African pilau.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    isPopular: true,
    origin: 'Kampala, Uganda',
    bulkDiscountAvailable: true,
    packagingSize: '250g, 500g, 1kg, 5kg catering pack'
  },
  {
    id: 'prod-2',
    name: 'Pure Ugandan Groundnut (G-Nut) Simsim Paste',
    category: 'sauces',
    priceUGX: 25000,
    unit: '1kg Bucket',
    description: 'Stone-ground roasted red groundnuts and sesame seeds. Rich, creamy, and completely free from preservatives. Ideal for traditional luwombo, smoked fish, and matooke stew.',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    isPopular: true,
    origin: 'Northern & Central Uganda',
    bulkDiscountAvailable: true,
    packagingSize: '1kg, 5kg, 10kg'
  },
  {
    id: 'prod-3',
    name: 'Organic Matooke Flour (Chef Grade)',
    category: 'flours',
    priceUGX: 22000,
    unit: '2kg Bag',
    description: 'Naturally dehydrated and finely milled green plantain/matooke flour. Gluten-free, prebiotic-rich, great for baking healthy pastries, porridge, or savory batters.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    isPopular: false,
    origin: 'Mbarara, Western Uganda',
    bulkDiscountAvailable: true,
    packagingSize: '2kg, 10kg, 25kg'
  },
  {
    id: 'prod-4',
    name: 'Chef Godwin Spicy BBQ & Meat Marinade Glaze',
    category: 'sauces',
    priceUGX: 16000,
    unit: '500ml Bottle',
    description: 'Infused with Ugandan bird eye chilies, roasted garlic, smoked paprika, tamarind, and local raw honey. The ultimate glaze for goat muchomo, chicken, and pork ribs.',
    image: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    isPopular: true,
    origin: 'Godwin Kitchen Kampala',
    bulkDiscountAvailable: true,
    packagingSize: '500ml, 1 Litre, 5 Litres'
  },
  {
    id: 'prod-5',
    name: 'Traditional Ankole Clarified Ghee (Eshabwe Grade)',
    category: 'oils',
    priceUGX: 32000,
    unit: '1kg Tub',
    description: 'Traditional slow-simmered golden cow ghee with deep nutty aroma. Perfect for preparing traditional Eshabwe, frying rolex chapati dough, and basting meats.',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    isPopular: true,
    origin: 'Kiruhura, Western Uganda',
    bulkDiscountAvailable: true,
    packagingSize: '1kg, 2.5kg, 5kg'
  },
  {
    id: 'prod-6',
    name: 'Aromatic Ugandan Curry Powder & All-Purpose Seasoning',
    category: 'spices',
    priceUGX: 14000,
    unit: '300g Jar',
    description: 'Balanced turmeric, coriander, fenugreek, ginger, garlic, and cracked black pepper blend. Essential for beef curry, chicken stews, and vegetable soups.',
    image: 'https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    isPopular: false,
    origin: 'Kampala, Uganda',
    bulkDiscountAvailable: true,
    packagingSize: '300g, 1kg'
  },
  {
    id: 'prod-7',
    name: 'Selected Super Basmati & Pearl Rice (Grade A)',
    category: 'grains',
    priceUGX: 45000,
    unit: '5kg Sack',
    description: 'Extra long grain aged fragrant rice selected by Chef Godwin for catering, pilau, and high-end restaurant service. Fluffy, non-sticky texture.',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    isPopular: false,
    origin: 'East Africa / Import',
    bulkDiscountAvailable: true,
    packagingSize: '5kg, 25kg, 50kg wholesale'
  },
  {
    id: 'prod-8',
    name: 'Chef Godwin Heavy-Duty Stainless Chef Knife (8-inch)',
    category: 'supplies',
    priceUGX: 65000,
    unit: 'Piece in Box',
    description: 'High-carbon German steel kitchen knife used and endorsed at Godwin Cooking School. Razor sharp edge with ergonomic non-slip handle.',
    image: 'https://images.unsplash.com/photo-1593618998160-e34014e67546?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    isPopular: false,
    origin: 'Professional Culinary Supply',
    bulkDiscountAvailable: false,
    packagingSize: 'Single boxed knife + protective sheath'
  }
];

export const cookingCourses: CookingCourse[] = [
  {
    id: 'course-1',
    title: 'Certificate in Professional Culinary Arts & Kitchen Management',
    category: 'professional',
    duration: '3 Months (Full-Time / Part-Time)',
    schedule: 'Mon – Thu: 9:00 AM – 2:00 PM',
    priceUGX: 1200000,
    level: 'Professional',
    description: 'Comprehensive commercial kitchen training covering knife skills, food safety (HACCP), Continental & Pan-African menus, sauce crafting, inventory control, and culinary leadership.',
    modules: [
      'Kitchen Health, Hygiene & Safety Standards',
      'Advanced Knife Mastery & Food Prep Techniques',
      'Continental, Mediterranean & East African Main Courses',
      'Stock, Sauces, Dressings & Marinade Chemistry',
      'Restaurant Costing, Plating Aesthetics & Service Etiquette'
    ],
    certificateProvided: true,
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80',
    nextIntake: 'First Monday of Next Month',
    enrolledCount: 14,
    maxCapacity: 20
  },
  {
    id: 'course-2',
    title: 'Authentic Ugandan & Luwombo Culinary Masterclass',
    category: 'traditional',
    duration: '4 Weeks (Saturdays)',
    schedule: 'Every Saturday: 9:30 AM – 3:30 PM',
    priceUGX: 450000,
    level: 'All Levels',
    description: 'Master the heritage dishes of Uganda: Slow-smoked beef & chicken Luwombo in smoked banana leaves, Eshabwe preparation, Katogo variations, Matooke peeling & steaming craft, and Matooke flour delicacies.',
    modules: [
      'Selecting and Pre-treating Smoked Banana Leaves for Luwombo',
      'Traditional G-Nut and Smoked Fish Luwombo Stews',
      'Eshabwe & Ankole Ghee Clarification Art',
      'Kampala Street Food Gourmet Elevation (Rolex, Kikomando, Muchomo)',
      'Modern Plating for Heritage Ugandan Foods'
    ],
    certificateProvided: true,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    nextIntake: 'Upcoming Saturday Cohort',
    enrolledCount: 18,
    maxCapacity: 22
  },
  {
    id: 'course-3',
    title: 'Commercial Pastry, Artisan Baking & Cake Decoration',
    category: 'pastry',
    duration: '6 Weeks (Intensive)',
    schedule: 'Tue & Thu: 10:00 AM – 2:30 PM',
    priceUGX: 680000,
    level: 'Intermediate',
    description: 'Hands-on practical baking workshop: artisanal bread, croissants, meat pies, samosas, wedding cakes, buttercream, fondant icing sculpting, and dessert presentation.',
    modules: [
      'Yeast Dough Chemistry & Artisanal Loaves',
      'Flaky Pastry, Meat Pies & Ugandan Party Samosas',
      'Sponge, Velvet & Tiered Celebration Cakes',
      'Whipped Cream, Fondant & Mirror Glaze Finishing',
      'Commercial Home-Baking Packaging & Pricing'
    ],
    certificateProvided: true,
    image: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=800&q=80',
    nextIntake: 'Mid-Month Enrollment',
    enrolledCount: 11,
    maxCapacity: 15
  },
  {
    id: 'course-4',
    title: 'Fast-Track Weekend Home Chef & Muchomo Grilling Crash Course',
    category: 'weekend',
    duration: '2 Weekends (4 Days)',
    schedule: 'Saturday & Sunday: 10:00 AM – 2:00 PM',
    priceUGX: 280000,
    level: 'Beginner',
    description: 'Perfect for working professionals and home food enthusiasts. Learn quick 30-minute gourmet family meals, charcoal grill marinades, steaks, muchomo BBQ skewers, and salad dressings.',
    modules: [
      'Essential Knife Safety & Quick Prep Hacks',
      'Marinating Secrets for Goat, Beef & Whole Tilapia',
      'Charcoal Temperature Control & Smoking Techniques',
      'Quick Gourmet Pasta, Stir-fries & Fresh Sauces'
    ],
    certificateProvided: true,
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    nextIntake: 'Next Weekend Cohort',
    enrolledCount: 9,
    maxCapacity: 16
  }
];

export const reviewsList: Review[] = [
  {
    id: 'rev-1',
    author: 'Kato Derrick M.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    rating: 5,
    date: '2026-06-20',
    relativeTime: '2 months ago',
    content: 'Chef Godwin is a genuine culinary master in Kampala! We ordered bulk pilau spices and G-nut paste for our restaurant in Bugolobi. The aroma and consistency are consistently top-notch. Our customers noticed the difference immediately.',
    serviceType: 'Food Products Supply',
    helpfulCount: 8,
    verifiedCustomer: true,
    photos: [
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=400&q=80'
    ],
    ownerResponse: {
      date: '2026-06-21',
      text: 'Thank you Kato! We appreciate your trust in Chef Godwin Food Supplies. Always proud to supply fresh, unadulterated spices to your restaurant.'
    }
  },
  {
    id: 'rev-2',
    author: 'Brenda Namubiru',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80',
    rating: 5,
    date: '2026-07-05',
    relativeTime: '1 month ago',
    content: 'I enrolled in the 4-week Luwombo and Traditional cooking masterclass at Godwin Cooking School. Best decision ever! The chef takes time with every student, explains the science behind smoking banana leaves, and gives individual attention. Highly recommended.',
    serviceType: 'Cooking School',
    helpfulCount: 12,
    verifiedCustomer: true
  },
  {
    id: 'rev-3',
    author: 'Patrick Ochieng',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    rating: 4,
    date: '2026-07-18',
    relativeTime: '3 weeks ago',
    content: 'Great food supplies and high quality BBQ sauces. The 0754 845995 line is responsive on WhatsApp. Delivery around Ntinda took about 45 minutes during afternoon traffic, but the items arrived fresh and properly packed in thermal boxes.',
    serviceType: 'Food Products Supply',
    helpfulCount: 5,
    verifiedCustomer: true
  },
  {
    id: 'rev-4',
    author: 'Sarah Akello',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80',
    rating: 3,
    date: '2026-05-12',
    relativeTime: '3 months ago',
    content: 'Good practical kitchen environment at the school. However, they close at 4:00 PM sharp, so if you are working late you need to coordinate weekend classes. Spices are authentic though.',
    serviceType: 'Cooking School',
    helpfulCount: 7,
    verifiedCustomer: true,
    ownerResponse: {
      date: '2026-05-13',
      text: 'Hello Sarah, thank you for the feedback! We have now expanded our weekend fast-track cohorts specifically to support students with weekday commitments.'
    }
  },
  {
    id: 'rev-5',
    author: 'Mugisha Emmanuel',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
    rating: 4,
    date: '2026-06-11',
    relativeTime: '2 months ago',
    content: 'Chef Godwin catered for our corporate end-of-quarter luncheon in Kololo. The goat muchomo and smoked fish luwombo were the highlights of the day. Clean presentation and polite service crew.',
    serviceType: 'Catering',
    helpfulCount: 9,
    verifiedCustomer: true
  },
  {
    id: 'rev-6',
    author: 'Nabirye Christine',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=120&q=80',
    rating: 3,
    date: '2026-04-28',
    relativeTime: '4 months ago',
    content: 'The Ankole ghee and curry powders are very fresh. I wish they had a bigger parking space in front of the school during morning class drop-offs, but the quality of food supplies is undeniable.',
    serviceType: 'Food Products Supply',
    helpfulCount: 4,
    verifiedCustomer: true
  },
  {
    id: 'rev-7',
    author: 'Ronald Ssemwogerere',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&q=80',
    rating: 5,
    date: '2026-07-29',
    relativeTime: '2 weeks ago',
    content: 'Completed my Certificate in Culinary Arts here and immediately landed a commis chef position at a hotel in Entebbe. Chef Godwin teaches with passion and real industry standards!',
    serviceType: 'Cooking School',
    helpfulCount: 15,
    verifiedCustomer: true
  },
  {
    id: 'rev-8',
    author: 'Harriet Kyomugisha',
    avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=120&q=80',
    rating: 4,
    date: '2026-03-14',
    relativeTime: '5 months ago',
    content: 'Their matooke flour is genuine. My family uses it for pancakes and gluten-free porridge every morning. Very neat packaging.',
    serviceType: 'Food Products Supply',
    helpfulCount: 3,
    verifiedCustomer: true
  },
  {
    id: 'rev-9',
    author: 'Joseph Kasule',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=120&q=80',
    rating: 3,
    date: '2026-02-19',
    relativeTime: '6 months ago',
    content: 'Standard cooking school with good basic equipment. Food tasting was delicious. Remember to call ahead at 0754 845995 before visiting as practical sessions take place during opening hours.',
    serviceType: 'Cooking School',
    helpfulCount: 6,
    verifiedCustomer: true
  },
  {
    id: 'rev-10',
    author: 'Diana Tumuhimbise',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=120&q=80',
    rating: 5,
    date: '2026-08-02',
    relativeTime: '1 week ago',
    content: 'Ordered a supply of Chef Godwin BBQ glaze for our family reunion BBQ. Everyone asked for the recipe! It has that authentic smoky chili flavor that you cannot find in ordinary supermarkets.',
    serviceType: 'Food Products Supply',
    helpfulCount: 8,
    verifiedCustomer: true
  }
];

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Chef Godwin Plating Gourmet Ugandan Matooke & Luwombo',
    category: 'dishes',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
    likes: 142,
    description: 'Heritage Ugandan slow-smoked beef tenderloin in hand-selected banana leaf packaging.'
  },
  {
    id: 'gal-2',
    title: 'Instagram Reel: 0:12 Live Masterclass Knife Technique',
    category: 'instagram',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=80',
    likes: 389,
    description: 'Instagram Lite video clip: Chef Godwin demonstrating rapid julienne cuts at the Kampala cooking studio (Duration: 0:12).',
    isVideo: true,
    duration: '0:12'
  },
  {
    id: 'gal-3',
    title: 'Godwin Cooking School Practical Kitchen Station',
    category: 'school',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=80',
    likes: 215,
    description: 'Modern stainless steel preparation stations for students in Kampala.'
  },
  {
    id: 'gal-4',
    title: 'Freshly Ground Spices & Heritage Curry Blends',
    category: 'products',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1000&q=80',
    likes: 98,
    description: 'Small-batch stone-ground spices sealed for maximum aroma and wholesale restaurant supply.'
  },
  {
    id: 'gal-5',
    title: 'Flame Grilling Muchomo Skewers with Godwin Glaze',
    category: 'dishes',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
    likes: 184,
    description: 'Charcoal-grilled Kampala style beef muchomo with roasted plantains and fresh salsa.'
  },
  {
    id: 'gal-6',
    title: 'Pastry & Baking Student Showcase at Godwin Kitchen',
    category: 'school',
    image: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=1000&q=80',
    likes: 167,
    description: 'Student cohort completing wedding cake buttercream decoration module.'
  },
  {
    id: 'gal-7',
    title: 'Instagram Post: Fresh G-Nut Paste Extraction Process',
    category: 'instagram',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1000&q=80',
    likes: 276,
    description: 'From local farm harvests to pure 100% natural Ugandan paste without additives.'
  },
  {
    id: 'gal-8',
    title: 'Chef Godwin Professional Cutlery & Tool Collection',
    category: 'kitchen',
    image: 'https://images.unsplash.com/photo-1593618998160-e34014e67546?auto=format&fit=crop&w=1000&q=80',
    likes: 112,
    description: 'Chef knife sharpening and precision tools provided for culinary students.'
  }
];

export const chefProfile = {
  name: 'Chef Godwin',
  title: 'Executive Chef, Culinary Educator & Food Supply Specialist',
  experienceYears: 15,
  bio: 'Chef Godwin is a celebrated Ugandan culinary artisan and founder of CHEF GODWIN FOODS AND KITCHEN UGANDA and the prestigious Godwin Cooking School in Kampala. With over 15 years of professional kitchen management and catering excellence, Chef Godwin has dedicated his career to celebrating indigenous East African ingredients while training the next generation of professional chefs and home cooks.',
  specialties: [
    'Traditional Ugandan Luwombo & Heritage Cuisine',
    'Custom Spice Milling & Wholesale Food Supply',
    'Commercial Catering & Banquet Operations',
    'Vocational Culinary Training & Career Placement'
  ],
  awards: [
    'Top Culinary Training Pioneer - Kampala Vocational Awards',
    'Certified Food Safety & HACCP Hygiene Specialist',
    'Featured Culinary Instructor on National Food & Lifestyle Media'
  ]
};

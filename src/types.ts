export interface Product {
  id: string;
  name: string;
  category: 'spices' | 'grains' | 'sauces' | 'oils' | 'supplies' | 'flours';
  priceUGX: number;
  unit: string;
  description: string;
  image: string;
  inStock: boolean;
  isPopular?: boolean;
  origin?: string;
  bulkDiscountAvailable?: boolean;
  packagingSize?: string;
}

export interface CookingCourse {
  id: string;
  title: string;
  category: 'professional' | 'pastry' | 'traditional' | 'weekend' | 'kids';
  duration: string;
  schedule: string;
  priceUGX: number;
  level: 'Beginner' | 'Intermediate' | 'Professional' | 'All Levels';
  description: string;
  modules: string[];
  certificateProvided: boolean;
  image: string;
  nextIntake: string;
  enrolledCount: number;
  maxCapacity: number;
}

export interface Review {
  id: string;
  author: string;
  avatar?: string;
  rating: number;
  date: string;
  relativeTime: string;
  content: string;
  serviceType: 'Food Products Supply' | 'Cooking School' | 'Catering' | 'Kitchen Equipment' | 'Dining Experience';
  helpfulCount: number;
  verifiedCustomer?: boolean;
  photos?: string[];
  ownerResponse?: {
    date: string;
    text: string;
  };
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'school' | 'dishes' | 'products' | 'kitchen' | 'instagram';
  image: string;
  likes: number;
  description?: string;
  isVideo?: boolean;
  duration?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface BusinessProfile {
  name: string;
  rating: number;
  reviewCount: number;
  category: string;
  status: string;
  closingTime: string;
  address: string;
  travelTimeEstimate: string;
  phone: string;
  phoneRaw: string;
  whatsappNumber: string;
  email: string;
  instagramHandle: string;
  operatingHours: {
    day: string;
    hours: string;
    isOpen: boolean;
  }[];
  facilities: string[];
}

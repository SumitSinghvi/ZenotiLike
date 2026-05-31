export type Service = {
  id: string;
  name: string;
  price: number;
  durationMinutes: number;
  category: string;
  description?: string;
};

export type Barber = {
  id: string;
  name: string;
  avatarUrl: string;
  rating: number;
};

export type Shop = {
  id: string;
  name: string;
  imageUrl: string;
  rating: number;
  reviews: number;
  distance: string;
  address: string;
  categories: string[];
  services: Service[];
  barbers: Barber[];
};

export const MOCK_SHOPS: Shop[] = [
  {
    id: "shop-1",
    name: "The Gentleman's Lounge",
    imageUrl: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&q=80",
    rating: 4.8,
    reviews: 342,
    distance: "1.2 km",
    address: "123 Main St, Downtown",
    categories: ["Barber", "Grooming"],
    services: [
      { id: "s1-1", name: "Classic Haircut", price: 30, durationMinutes: 30, category: "Hair", description: "Standard modern or classic cut." },
      { id: "s1-2", name: "Skin Fade", price: 35, durationMinutes: 45, category: "Hair", description: "Zero fade on the sides." },
      { id: "s1-3", name: "Beard Trim & Line up", price: 20, durationMinutes: 20, category: "Beard" },
      { id: "s1-4", name: "Hot Towel Shave", price: 40, durationMinutes: 40, category: "Beard" },
    ],
    barbers: [
      { id: "b1-1", name: "Alex T.", avatarUrl: "https://i.pravatar.cc/150?u=alex", rating: 4.9 },
      { id: "b1-2", name: "Marcus J.", avatarUrl: "https://i.pravatar.cc/150?u=marcus", rating: 4.7 },
      { id: "b1-3", name: "David S.", avatarUrl: "https://i.pravatar.cc/150?u=david", rating: 4.8 },
    ]
  },
  {
    id: "shop-2",
    name: "Urban Cuts",
    imageUrl: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&q=80",
    rating: 4.6,
    reviews: 189,
    distance: "2.5 km",
    address: "456 West Ave, Uptown",
    categories: ["Barber", "Coloring"],
    services: [
      { id: "s2-1", name: "Haircut", price: 25, durationMinutes: 30, category: "Hair" },
      { id: "s2-2", name: "Hair Coloring", price: 60, durationMinutes: 90, category: "Color" },
    ],
    barbers: [
      { id: "b2-1", name: "Sam C.", avatarUrl: "https://i.pravatar.cc/150?u=sam", rating: 4.6 },
      { id: "b2-2", name: "Jordan W.", avatarUrl: "https://i.pravatar.cc/150?u=jordan", rating: 4.5 },
    ]
  },
  {
    id: "shop-3",
    name: "Luxury Spa & Salon",
    imageUrl: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80",
    rating: 4.9,
    reviews: 512,
    distance: "3.0 km",
    address: "789 Elite Blvd, Northside",
    categories: ["Salon", "Spa", "Massage"],
    services: [
      { id: "s3-1", name: "Women's Styling", price: 80, durationMinutes: 60, category: "Hair" },
      { id: "s3-2", name: "Deep Tissue Massage", price: 120, durationMinutes: 60, category: "Massage" },
      { id: "s3-3", name: "Facial Treatment", price: 90, durationMinutes: 45, category: "Spa" },
    ],
    barbers: [
      { id: "b3-1", name: "Elena R.", avatarUrl: "https://i.pravatar.cc/150?u=elena", rating: 5.0 },
      { id: "b3-2", name: "Sophia M.", avatarUrl: "https://i.pravatar.cc/150?u=sophia", rating: 4.9 },
      { id: "b3-3", name: "Mia L.", avatarUrl: "https://i.pravatar.cc/150?u=mia", rating: 4.8 },
    ]
  }
];

export const CATEGORIES = [
  { name: "Haircuts", icon: "✂️" },
  { name: "Beard", icon: "🧔" },
  { name: "Massage", icon: "💆" },
  { name: "Spa", icon: "✨" },
  { name: "Coloring", icon: "🎨" },
];

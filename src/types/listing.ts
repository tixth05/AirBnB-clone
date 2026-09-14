export interface TourPhoto {
  id: string;
  url: string;
  alt: string;
  span?: 'full' | 'half';
  caption?: string;
  roomTitle?: string;
}

export interface TourRoom {
  id: string;
  title: string;
  subtitle: string;
  thumbnailUrl: string;
  photos: TourPhoto[];
}

export interface ListingPhoto {
  id: string;
  url: string;
  alt: string;
  caption?: string;
  category: 'all' | 'living' | 'bedroom' | 'bathroom' | 'kitchen' | 'outdoor';
  categoryLabel: string;
  tourPhotoId?: string;
  tourRoomId?: string;
}

export interface Amenity {
  id: string;
  name: string;
  icon: string;
  isAvailable: boolean;
}

export interface ReviewRatingBreakdown {
  cleanliness: number;
  accuracy: number;
  checkIn: number;
  communication: number;
  location: number;
  value: number;
}

export interface ReviewItem {
  id: string;
  author: string;
  authorAvatar: string;
  authorTenure: string;
  date: string;
  rating: number;
  comment: string;
}

export interface HostInfo {
  name: string;
  avatar: string;
  isSuperhost: boolean;
  yearsHosting: number;
  reviewCount: number;
  rating: number;
  responseRate: string;
  responseTime: string;
  bioBullets: string[];
  coHosts: string[];
}

export interface NearbyStay {
  id: string;
  title: string;
  image: string;
  price: number;
  rating: number;
  isSuperhost?: boolean;
}

export interface ListingDetails {
  id: string;
  marketingTitle: string;
  propertyName: string;
  propertyType: string;
  location: {
    city: string;
    state: string;
    country: string;
    neighborhood: string;
  };
  capacity: {
    guests: number;
    bedrooms: number;
    beds: number;
    bathrooms: number;
  };
  pricing: {
    totalFor5Nights: number;
    nights: number;
    currencySymbol: string;
  };
  ratings: {
    overallRating: number;
    reviewCount: number;
    breakdown: ReviewRatingBreakdown;
    topicTags: { label: string; count: number }[];
  };
  highlights: {
    title: string;
    description: string;
    icon: string;
  }[];
  description: string;
  sleepingArrangements: {
    roomName: string;
    bedType: string;
    icon: string;
    tourRoomId?: string;
    tourPhotoId?: string;
  }[];
  amenities: Amenity[];
  calendar: {
    header: string;
    dateRangeText: string;
    startDate: string;
    endDate: string;
  };
  houseRules: {
    checkInTime: string;
    checkOutTime: string;
    maxGuests: number;
  };
  safetyRules: string[];
  cancellationPolicy: {
    summary: string;
    details: string;
  };
  photos: ListingPhoto[];
  tourRooms?: TourRoom[];
  reviews: ReviewItem[];
  host: HostInfo;
  nearbyStays: NearbyStay[];
}

export type ModalViewMode = 'none' | 'tour' | 'lightbox';

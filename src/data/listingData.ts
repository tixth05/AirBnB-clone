import { ListingDetails, TourRoom } from '@/types/listing';

export const mockListingData: ListingDetails = {
  id: 'romantic-jacuzzi-1bhk-candolim-mirashya-ug10',
  marketingTitle: 'Romantic Jacuzzi 1BHK Candolim | Mirashya UG10',
  propertyName: 'Amor De Goa',
  propertyType: 'Entire serviced apartment in Candolim, India',
  location: {
    city: 'Candolim',
    state: 'Goa',
    country: 'India',
    neighborhood: 'Near Candolim Beach Road'
  },
  capacity: {
    guests: 3,
    bedrooms: 1,
    beds: 1,
    bathrooms: 1
  },
  pricing: {
    totalFor5Nights: 28499,
    nights: 5,
    currencySymbol: '₹'
  },
  ratings: {
    overallRating: 4.95,
    reviewCount: 19,
    breakdown: {
      cleanliness: 5.0,
      accuracy: 5.0,
      checkIn: 5.0,
      communication: 5.0,
      location: 4.8,
      value: 4.8
    },
    topicTags: [
      { label: 'Comfort', count: 6 },
      { label: 'Accuracy', count: 5 },
      { label: 'Hot tub', count: 5 },
      { label: 'Condition', count: 4 },
      { label: 'Hospitality', count: 8 },
      { label: 'Cleanliness', count: 4 },
      { label: 'Amenities', count: 2 }
    ]
  },
  highlights: [
    {
      title: 'Outdoor entertainment',
      description: 'The pool and alfresco dining are great for summer trips.',
      icon: 'Waves'
    },
    {
      title: 'Designed for staying cool',
      description: 'Beat the heat with the A/C and ceiling fan.',
      icon: 'Wind'
    },
    {
      title: 'Self check-in',
      description: 'You can check in with the building staff.',
      icon: 'KeyRound'
    }
  ],
  description: `🌴 Plan Your Relaxing Holiday at Amor De Goa by Mirashya Homes! ✨ Stay in this cozy 1BHK in the heart of Candolim, featuring a private jacuzzi 🛁 for the perfect unwind. Enjoy high-speed WiFi 💻, Smart TV 📺, pet-friendly comfort 🐾, and stylish interiors. Just minutes from Candolim Beach 🏖️, popular cafés, restaurants, and nightlife 🍹, it’s ideal for couples seeking romance, relaxation, and a touch of luxury in North Goa. ❤️🌴`,
  sleepingArrangements: [
    { roomName: 'Bedroom', bedType: '1 double bed', icon: 'BedDouble', tourRoomId: 'bedroom', tourPhotoId: 'br-1' },
    { roomName: 'Living room', bedType: '1 sofa', icon: 'Armchair', tourRoomId: 'living_room_1', tourPhotoId: 'lr1-1' }
  ],
  amenities: [
    { id: '1', name: 'Kitchen', icon: 'Utensils', isAvailable: true },
    { id: '2', name: 'Wifi', icon: 'Wifi', isAvailable: true },
    { id: '3', name: 'Dedicated workspace', icon: 'Laptop', isAvailable: true },
    { id: '4', name: 'Free parking on premises', icon: 'Car', isAvailable: true },
    { id: '5', name: 'Pool', icon: 'Waves', isAvailable: true },
    { id: '6', name: 'Hot tub', icon: 'Sparkles', isAvailable: true },
    { id: '7', name: 'Pets allowed', icon: 'PawPrint', isAvailable: true },
    { id: '8', name: 'Exterior security cameras on property', icon: 'ShieldCheck', isAvailable: true },
    { id: '9', name: 'Carbon monoxide alarm', icon: 'AlertCircle', isAvailable: false },
    { id: '10', name: 'Smoke alarm', icon: 'BellOff', isAvailable: false }
  ],
  calendar: {
    header: '5 nights in Candolim',
    dateRangeText: '18 Oct 2026 - 23 Oct 2026',
    startDate: '2026-10-18',
    endDate: '2026-10-23'
  },
  houseRules: {
    checkInTime: 'after 2:00 pm',
    checkOutTime: 'before 11:00 am',
    maxGuests: 3
  },
  safetyRules: [
    'Carbon monoxide alarm not reported',
    'Smoke alarm not reported',
    'Exterior security cameras on property.'
  ],
  cancellationPolicy: {
    summary: 'Free cancellation before 17 October. Cancel before check-in on 18 October for a partial refund.',
    details: "Review this host's full policy for details."
  },
  photos: [
    {
      id: 'photo-1',
      url: '/images/hero_living.png',
      alt: 'Spacious living room with sofa and mood lighting at Amor De Goa',
      caption: 'Living room featuring the signature private indoor jacuzzi hot tub',
      category: 'living',
      categoryLabel: 'Living room',
      tourPhotoId: 'lr1-1',
      tourRoomId: 'living_room_1'
    },
    {
      id: 'photo-2',
      url: '/images/hero_dining.png',
      alt: 'Cozy seating and dining area with ambient lamps',
      caption: 'Cozy dining and lounge area',
      category: 'living',
      categoryLabel: 'Living room',
      tourPhotoId: 'lr1-3',
      tourRoomId: 'living_room_1'
    },
    {
      id: 'photo-3',
      url: '/images/hero_jacuzzi.png',
      alt: 'Private indoor heated Jacuzzi tub with wooden paneling',
      caption: 'Private heated jacuzzi hot tub with hydro-massage jets',
      category: 'bathroom',
      categoryLabel: 'Bathroom',
      tourPhotoId: 'lr2-2',
      tourRoomId: 'living_room_2'
    },
    {
      id: 'photo-4',
      url: '/images/hero_bedroom.png',
      alt: 'Serene master bedroom with double bed and wardrobe',
      caption: 'Bedroom with 1 double bed and air conditioning',
      category: 'bedroom',
      categoryLabel: 'Bedroom',
      tourPhotoId: 'br-1',
      tourRoomId: 'bedroom'
    },
    {
      id: 'photo-5',
      url: '/images/tour/exterior_1.png',
      alt: 'Mirashya apartment building exterior architecture in Candolim',
      caption: 'Building exterior in Candolim with parking',
      category: 'outdoor',
      categoryLabel: 'Outdoor & Pool',
      tourPhotoId: 'ext-1',
      tourRoomId: 'exterior'
    },
    {
      id: 'photo-6',
      url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      alt: 'Private balcony overlooking lush green palm trees',
      caption: 'Balcony area with pleasant outdoor breeze',
      category: 'outdoor',
      categoryLabel: 'Outdoor & Pool'
    },
    {
      id: 'photo-7',
      url: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=80',
      alt: 'Clean modern bathroom with glass walk-in shower and vanity',
      caption: 'En-suite bathroom with 24/7 hot water supply',
      category: 'bathroom',
      categoryLabel: 'Bathroom'
    },
    {
      id: 'photo-8',
      url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
      alt: 'Living area with plush sofa and Smart TV setup',
      caption: 'Living room with 1 sofa and fast fiber WiFi',
      category: 'living',
      categoryLabel: 'Living room'
    },
    {
      id: 'photo-9',
      url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      alt: 'Mirashya apartment exterior architecture in Candolim',
      caption: 'Mirashya building complex in Candolim with dedicated parking',
      category: 'outdoor',
      categoryLabel: 'Outdoor & Pool'
    },
    {
      id: 'photo-10',
      url: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80',
      alt: 'Candolim golden sand beach nearby at sunset',
      caption: 'Candolim beach located 5 minutes walking distance',
      category: 'outdoor',
      categoryLabel: 'Outdoor & Pool'
    }
  ],
  reviews: [
    {
      id: 'rev-1',
      author: 'Amit',
      authorAvatar: '',
      authorTenure: '2 months on Airbnb',
      date: '1 week ago',
      rating: 5,
      comment: 'Very helpful and responsive team. Safe and peaceful stay. loved everything about the property.'
    },
    {
      id: 'rev-2',
      author: 'Aheesh',
      authorAvatar: '/images/avatar_aheesh.png',
      authorTenure: '3 years on Airbnb',
      date: '2 weeks ago',
      rating: 5,
      comment: 'We had a wonderful stay. The apartment was clean, comfortable, and exactly as shown in the photos. The host was very responsive and helpful throughout our stay. We would definitely recommend this place and would love to stay here again.'
    },
    {
      id: 'rev-3',
      author: 'Samiksha',
      authorAvatar: '/images/avatar_samiksha.png',
      authorTenure: '8 months on Airbnb',
      date: 'May 2026',
      rating: 5,
      comment: 'the host nitish was really great help'
    },
    {
      id: 'rev-4',
      author: 'Vedant',
      authorAvatar: '',
      authorTenure: '4 years on Airbnb',
      date: 'May 2026',
      rating: 5,
      comment: 'We had an amazing stay at this property in Goa! The entire home was spotless and exceptionally well-maintained, making us feel comfortable from the moment we arrived. The cleanliness standards were truly impressive, with every corner of the house looking fresh and pristine....'
    },
    {
      id: 'rev-5',
      author: 'Vaibhav S',
      authorAvatar: '/images/avatar_vaibhav.png',
      authorTenure: '3 years on Airbnb',
      date: 'May 2026',
      rating: 5,
      comment: "Great great experience living out there , can't expect more , will always look for it in the future and will recommend my friends too."
    },
    {
      id: 'rev-6',
      author: 'Mohd',
      authorAvatar: '/images/avatar_mohd.png',
      authorTenure: '5 years on Airbnb',
      date: 'May 2026',
      rating: 5,
      comment: 'Great place. Exactly as described in the listing.'
    }
  ],
  host: {
    name: 'Mirashya Homes',
    avatar: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=160&q=80',
    isSuperhost: true,
    yearsHosting: 2,
    reviewCount: 1463,
    rating: 4.68,
    responseRate: '100%',
    responseTime: 'within an hour',
    bioBullets: [
      'Born in the 80s',
      'Where I went to school: NICMAR GOA.'
    ],
    coHosts: [
      'Sharath',
      'Aman Dev Pahwa',
      'Maria Karen Priyanka',
      'Simran',
      'Pallavi',
      'Sanyukta',
      'Shruti',
      'Amisha'
    ]
  },
  nearbyStays: [
    {
      id: 'stay-1',
      title: 'Beautiful Studio with a view to die for',
      image: '/images/stay_1.png',
      price: 23600,
      rating: 4.91
    },
    {
      id: 'stay-2',
      title: 'NAQAB - 1bhk with private pool',
      image: '/images/stay_2.png',
      price: 42218,
      rating: 4.95
    },
    {
      id: 'stay-3',
      title: 'Greentique Luxury Flat with plunge pool, Calangute',
      image: '/images/stay_3.png',
      price: 44506,
      rating: 4.94
    },
    {
      id: 'stay-4',
      title: 'The Tropical Studio | 5 mins to Beach',
      image: '/images/stay_4.png',
      price: 22824,
      rating: 4.96
    },
    {
      id: 'stay-5',
      title: 'Luxury Casa Bella 1BHK with plunge pool, Calangute',
      image: '/images/stay_5.png',
      price: 39942,
      rating: 4.95
    },
    {
      id: 'stay-6',
      title: 'The Tropical Studio | 5 mins to Beach',
      image: '/images/stay_4.png',
      price: 22824,
      rating: 4.96
    },
    {
      id: 'stay-7',
      title: 'Luxury Casa Bella 1BHK with plunge pool, Calangute',
      image: '/images/stay_5.png',
      price: 39942,
      rating: 4.95
    },
    {
      id: 'stay-8',
      title: 'Kanso by Earthen Window | Jacuzzi | Terrace | Pool',
      image: '/images/stay_kanso.png',
      price: 45648,
      rating: 5.0
    },
    {
      id: 'stay-9',
      title: 'Luxury Apt | Private Pool | 6 Mins from Beach',
      image: '/images/stay_2.png',
      price: 48786,
      rating: 4.93
    },
    {
      id: 'stay-10',
      title: 'Serendipity Cottage - Calm Stay in Calangute-Baga.',
      image: '/images/stay_serendipity.png',
      price: 22824,
      rating: 4.92
    }
  ],
  tourRooms: []
};

export const mockTourRooms: TourRoom[] = [
  {
    id: 'living_room_1',
    title: 'Living room 1',
    subtitle: 'Sofa · Air conditioning · Ceiling fan · TV',
    thumbnailUrl: '/images/tour/thumb_living_room_1.png',
    photos: [
      {
        id: 'lr1-1',
        url: '/images/tour/living_1_hero.png',
        alt: 'Living room 1 seating area with plush sofa and wooden coffee table',
        span: 'full',
        roomTitle: 'Living room 1'
      },
      {
        id: 'lr1-2',
        url: '/images/tour/living_1_tv.png',
        alt: 'Living room 1 TV console and storage cabinet',
        span: 'half',
        roomTitle: 'Living room 1'
      },
      {
        id: 'lr1-3',
        url: '/images/tour/living_1_dining.png',
        alt: 'Living room 1 dining space and ambient floor lamps',
        span: 'half',
        roomTitle: 'Living room 1'
      },
      {
        id: 'lr1-4',
        url: '/images/tour/living_1_hero.png',
        alt: 'Living room 1 alternate perspective and comfortable seating',
        span: 'half',
        roomTitle: 'Living room 1'
      },
      {
        id: 'lr1-5',
        url: '/images/tour/living_1_tv.png',
        alt: 'Living room 1 media credenza and decor',
        span: 'half',
        roomTitle: 'Living room 1'
      }
    ]
  },
  {
    id: 'living_room_2',
    title: 'Living room 2',
    subtitle: 'Ceiling fan · Hot tub',
    thumbnailUrl: '/images/tour/thumb_living_room_2.png',
    photos: [
      {
        id: 'lr2-1',
        url: '/images/tour/living_2_hero.png',
        alt: 'Living room 2 private patio lounge and heated jacuzzi area',
        span: 'full',
        roomTitle: 'Living room 2'
      },
      {
        id: 'lr2-2',
        url: '/images/tour/living_2_tub.png',
        alt: 'Wooden framed private jacuzzi hot tub with hydro jets',
        span: 'half',
        roomTitle: 'Living room 2'
      },
      {
        id: 'lr2-3',
        url: '/images/tour/living_2_court.png',
        alt: 'Courtyard seating area with modern patio furniture',
        span: 'half',
        roomTitle: 'Living room 2'
      },
      {
        id: 'lr2-4',
        url: '/images/tour/living_2_wide.png',
        alt: 'Double height atrium courtyard with natural greenery',
        span: 'full',
        roomTitle: 'Living room 2'
      },
      {
        id: 'lr2-5',
        url: '/images/tour/living_2_tub.png',
        alt: 'Private heated jacuzzi relaxation bench and wooden deck',
        span: 'half',
        roomTitle: 'Living room 2'
      },
      {
        id: 'lr2-6',
        url: '/images/tour/living_2_court.png',
        alt: 'Courtyard potted palms and ambient architectural lighting',
        span: 'half',
        roomTitle: 'Living room 2'
      }
    ]
  },
  {
    id: 'kitchen',
    title: 'Full kitchen',
    subtitle: 'Freezer · Fridge · Blender · Cooker · Cooking basics · Kettle · Microwave · Toaster · Wine glasses · Coffee · Crockery and cutlery',
    thumbnailUrl: '/images/tour/thumb_kitchen.png',
    photos: [
      {
        id: 'k-1',
        url: '/images/tour/kitchen_1.png',
        alt: 'Full kitchen cabinetry, refrigerator, and microwave',
        span: 'half',
        roomTitle: 'Full kitchen'
      },
      {
        id: 'k-2',
        url: '/images/tour/kitchen_2.png',
        alt: 'Kitchen countertop with dining table setup',
        span: 'half',
        roomTitle: 'Full kitchen'
      },
      {
        id: 'k-3',
        url: '/images/tour/kitchen_1.png',
        alt: 'Kitchen food prep area, kettle, and cookware',
        span: 'half',
        roomTitle: 'Full kitchen'
      },
      {
        id: 'k-4',
        url: '/images/tour/kitchen_2.png',
        alt: 'Dining setting and tableware',
        span: 'half',
        roomTitle: 'Full kitchen'
      }
    ]
  },
  {
    id: 'bedroom',
    title: 'Bedroom',
    subtitle: 'Double bed · Air conditioning · Bed linen · Ceiling fan · Clothes storage · Cot · Hangers · Iron · Room-darkening blinds · Cleaning available during stay · Cleaning products · Long-term stays allowed · Private entrance · Wifi',
    thumbnailUrl: '/images/tour/thumb_bedroom.png',
    photos: [
      {
        id: 'br-1',
        url: '/images/tour/bedroom_hero.png',
        alt: 'Bedroom with plush double bed, wooden floors and lighting',
        span: 'full',
        roomTitle: 'Bedroom'
      },
      {
        id: 'br-2',
        url: '/images/tour/bedroom_mirror.png',
        alt: 'Bedroom full length mirror and doorway',
        span: 'half',
        roomTitle: 'Bedroom'
      },
      {
        id: 'br-3',
        url: '/images/tour/bedroom_bed.png',
        alt: 'Comfortable double bed with crisp linen and air conditioner',
        span: 'half',
        roomTitle: 'Bedroom'
      },
      {
        id: 'br-4',
        url: '/images/tour/bedroom_mirror.png',
        alt: 'Bedroom wardrobe closet with ample storage',
        span: 'half',
        roomTitle: 'Bedroom'
      },
      {
        id: 'br-5',
        url: '/images/tour/bedroom_bed.png',
        alt: 'Bedside table with ambient reading lighting',
        span: 'half',
        roomTitle: 'Bedroom'
      }
    ]
  },
  {
    id: 'bathroom',
    title: 'Full bathroom',
    subtitle: 'Hairdryer · Hot water · Shampoo · Shower gel',
    thumbnailUrl: '/images/tour/thumb_bathroom.png',
    photos: [
      {
        id: 'ba-1',
        url: '/images/tour/bathroom_hero.png',
        alt: 'Modern bathroom with glass walk-in shower and vanity mirror',
        span: 'half',
        roomTitle: 'Full bathroom'
      },
      {
        id: 'ba-2',
        url: '/images/tour/bathroom_hero.png',
        alt: 'Bathroom vanity with hot water faucet and amenities',
        span: 'half',
        roomTitle: 'Full bathroom'
      }
    ]
  },
  {
    id: 'gym',
    title: 'Gym',
    subtitle: 'Air conditioning · Gym · Exercise equipment · Ceiling fan',
    thumbnailUrl: '/images/tour/thumb_gym.png',
    photos: [
      {
        id: 'gym-1',
        url: '/images/tour/gym_hero.png',
        alt: 'Well-equipped gym with treadmill, stationary bike and dumbbells',
        span: 'full',
        roomTitle: 'Gym'
      },
      {
        id: 'gym-2',
        url: '/images/tour/gym_machine.png',
        alt: 'Multi-function strength training machine',
        span: 'half',
        roomTitle: 'Gym'
      },
      {
        id: 'gym-3',
        url: '/images/tour/gym_panoramic.png',
        alt: 'Spacious fitness workout area with wooden flooring',
        span: 'half',
        roomTitle: 'Gym'
      },
      {
        id: 'gym-4',
        url: '/images/tour/gym_mirrors.png',
        alt: 'Gym training equipment and exercise mats',
        span: 'half',
        roomTitle: 'Gym'
      },
      {
        id: 'gym-5',
        url: '/images/tour/gym_benches.png',
        alt: 'Workout benches and dumbbell sets',
        span: 'half',
        roomTitle: 'Gym'
      }
    ]
  },
  {
    id: 'exterior',
    title: 'Exterior',
    subtitle: '',
    thumbnailUrl: '/images/tour/thumb_exterior.png',
    photos: [
      {
        id: 'ext-1',
        url: '/images/tour/exterior_hero.png',
        alt: 'Aerial perspective of Amor De Goa building surrounded by greenery',
        span: 'full',
        roomTitle: 'Exterior'
      },
      {
        id: 'ext-2',
        url: '/images/tour/exterior_1.png',
        alt: 'Scenic aerial view overlooking Candolim landscape',
        span: 'half',
        roomTitle: 'Exterior'
      },
      {
        id: 'ext-3',
        url: '/images/tour/exterior_2.png',
        alt: 'Architecture and exterior facade of Amor De Goa',
        span: 'half',
        roomTitle: 'Exterior'
      },
      {
        id: 'ext-4',
        url: '/images/tour/exterior_1.png',
        alt: 'Apartment complex exterior elevation and surroundings',
        span: 'half',
        roomTitle: 'Exterior'
      },
      {
        id: 'ext-5',
        url: '/images/tour/exterior_2.png',
        alt: 'Amor De Goa building balconies and entrance approach',
        span: 'half',
        roomTitle: 'Exterior'
      }
    ]
  },
  {
    id: 'pool',
    title: 'Pool',
    subtitle: 'Pool',
    thumbnailUrl: '/images/tour/thumb_pool.png',
    photos: [
      {
        id: 'pool-1',
        url: '/images/tour/pool_hero.png',
        alt: 'Central swimming pool atrium viewed from above',
        span: 'full',
        roomTitle: 'Pool'
      },
      {
        id: 'pool-2',
        url: '/images/tour/pool_close.png',
        alt: 'Swimming pool waters and surrounding deck loungers',
        span: 'half',
        roomTitle: 'Pool'
      },
      {
        id: 'pool-3',
        url: '/images/tour/pool_wide.png',
        alt: 'Open air swimming pool and wooden sun deck',
        span: 'half',
        roomTitle: 'Pool'
      },
      {
        id: 'pool-4',
        url: '/images/tour/pool_hero.png',
        alt: 'Sun loungers and poolside relaxation space',
        span: 'full',
        roomTitle: 'Pool'
      }
    ]
  },
  {
    id: 'additional',
    title: 'Additional photos',
    subtitle: '',
    thumbnailUrl: '/images/tour/thumb_additional.png',
    photos: [
      {
        id: 'add-1',
        url: '/images/tour/additional_hero.png',
        alt: 'Private jacuzzi lounge with wooden stepped platform',
        span: 'full',
        roomTitle: 'Additional photos'
      },
      {
        id: 'add-2',
        url: '/images/tour/additional_patio.png',
        alt: 'Courtyard outdoor wash area with washing machine and dining',
        span: 'full',
        roomTitle: 'Additional photos'
      },
      {
        id: 'add-3',
        url: '/images/tour/additional_dining.png',
        alt: 'Patio wicker chairs and comfortable coffee seating',
        span: 'half',
        roomTitle: 'Additional photos'
      },
      {
        id: 'add-4',
        url: '/images/tour/additional_court.png',
        alt: 'Dining setup inside central courtyard atrium',
        span: 'half',
        roomTitle: 'Additional photos'
      },
      {
        id: 'add-5',
        url: '/images/tour/additional_monalisa.png',
        alt: 'Kitchenette sink countertop with Mona Lisa wall art',
        span: 'full',
        roomTitle: 'Additional photos'
      },
      {
        id: 'add-6',
        url: '/images/tour/additional_living_tv.png',
        alt: 'Living area with Smart TV, handcrafted credenza and plants',
        span: 'half',
        roomTitle: 'Additional photos'
      },
      {
        id: 'add-7',
        url: '/images/tour/additional_living_tv.png',
        alt: 'Apartment corridor and contemporary decor accents',
        span: 'half',
        roomTitle: 'Additional photos'
      }
    ]
  }
];

mockListingData.tourRooms = mockTourRooms;

export const allTourPhotos = mockTourRooms.flatMap((room) =>
  room.photos.map((photo) => ({
    ...photo,
    roomTitle: room.title
  }))
);



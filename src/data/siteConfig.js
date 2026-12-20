/**
 * ══════════════════════════════════════════════════════════════════════════════
 * CENTRAL TEMPLATE CONFIGURATION FILE — PAHARER BARI
 * ══════════════════════════════════════════════════════════════════════════════
 */

export const siteConfig = {
  // ──────────────────────────────────────────────────────────────────────────
  // 1. BUSINESS PROFILE & BRANDING
  // ──────────────────────────────────────────────────────────────────────────
  business: {
    name: "Paharer Bari",
    shortName: "Paharer Bari",
    tagline: "Find Your Peace, In Your Paharer Bari.",
    logo: "/logo.jpg",
    establishedYear: 2024,
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 2. CONTACT & LOCATION
  // ──────────────────────────────────────────────────────────────────────────
  contact: {
    phone: "+91 75950 85091",
    secondaryPhone: "+91 75950 85092",
    homestayPhone: "+91 75950 85093",
    phoneClean: "917595085091",
    secondaryPhoneClean: "917595085092",
    homestayPhoneClean: "917595085093",
    whatsappNumber: "917595085091",
    whatsappDefaultMessage:
      "Hello Paharer Bari! I would like to enquire about booking a stay at your Darjeeling homestay.",
    email: "query@paharerbari.in",
    supportEmail: "query@paharerbari.in",
    address: "Ashokenagar, Kalyangarh",
    homestayLocation: "Darjeeling, Bhutia Basti",
    homestayMapUrl:
      "https://www.google.com/maps/place/27%C2%B003'06.7%22N+88%C2%B015'57.0%22E/@27.0518659,88.2632628,17z/data=!3m1!4b1!4m4!3m3!8m2!3d27.0518659!4d88.2658377?hl=en&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
    officeHours: "Mon - Sun: 8:00 AM - 9:00 PM",
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 3. NAVIGATION MENU
  // ──────────────────────────────────────────────────────────────────────────
  navigation: [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#why-us" },
    { label: "Packages", href: "#packages" },
    { label: "Services", href: "#services" },
    { label: "Our Memories", href: "#memories" },
    { label: "Contact", href: "#contact" },
  ],

  // ──────────────────────────────────────────────────────────────────────────
  // 4. HERO SECTION
  // ──────────────────────────────────────────────────────────────────────────
  hero: {
    smallHeading: "DARJEELING • BHUTIA BASTI • HOMESTAY",
    headline: "Find Your Peace, In Your Paharer Bari.",
    description:
      "Experience warm Himalayan hospitality, misty mountain mornings, and home-cooked meals at our cozy homestay in Bhutia Basti, Darjeeling — starting at ₹1,099 per day per head.",
    primaryCta: {
      text: "Explore Package",
      href: "#packages",
    },
    backgroundImages: [
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=2000&q=85",
      "/images/hero-2.webp",
      "/images/hero-3.webp",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=2000&q=85",
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 5. TRUST STATISTICS (3 INDICATORS)
  // ──────────────────────────────────────────────────────────────────────────
  statistics: [
    {
      id: "stat-1",
      number: "100+",
      label: "Customers",
      description: "Happy guests hosted in Darjeeling",
    },
    {
      id: "stat-2",
      number: "4.5 ★",
      label: "Rating",
      description: "Loved for peaceful stays & hospitality",
    },
    {
      id: "stat-3",
      number: "24/7",
      label: "Support",
      description: "Direct booking & help on Call & WhatsApp",
    },
  ],

  // ──────────────────────────────────────────────────────────────────────────
  // 6. WHY STAY WITH US
  // ──────────────────────────────────────────────────────────────────────────
  whyChooseUs: {
    heading: "More Than a Stay, Your Own Home in the Hills.",
    supportingText:
      "At Paharer Bari in Bhutia Basti, Darjeeling, every morning begins with fresh mountain air, authentic local hospitality, and peaceful views.",
    centerImage: "/images/hero-2.webp",
    ctaText: "Book Your Stay",
    features: [
      {
        id: "feat-1",
        title: "Serene Bhutia Basti Location",
        description:
          "Tucked away in a quiet, scenic corner of Darjeeling while staying well-connected to local sights.",
      },
      {
        id: "feat-2",
        title: "Home-Cooked Meals & Hospitality",
        description:
          "Enjoy comforting, freshly prepared meals and warm host care that truly feels like home.",
      },
      {
        id: "feat-3",
        title: "NJP, Siliguri & Bagdogra Transfers",
        description:
          "Hassle-free pickup, drop, and guided local sightseeing arranged right from your arrival point.",
      },
      {
        id: "feat-4",
        title: "Transparent ₹1,099/Day Pricing",
        description:
          "Simple, honest per-day per-head pricing with direct WhatsApp and phone booking.",
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 7. HOMESTAY PACKAGE (1 PACKAGE FOR NOW)
  // ──────────────────────────────────────────────────────────────────────────
  packagesSection: {
    heading: "Our Darjeeling Homestay Package",
    supportingText:
      "Start with our signature Paharer Bari homestay experience in Bhutia Basti, Darjeeling—complete with comfortable rooms and sightseeing support from NJP, Siliguri, and Bagdogra.",
    viewAllButtonText: "Enquire for Custom Dates",
    packages: [
      {
        id: "pkg-darjeeling-homestay",
        name: "Paharer Bari Darjeeling Homestay",
        destination: "Darjeeling, Bhutia Basti",
        mapUrl:
          "https://www.google.com/maps/place/27%C2%B003'06.7%22N+88%C2%B015'57.0%22E/@27.0518659,88.2632628,17z/data=!3m1!4b1!4m4!3m3!8m2!3d27.0518659!4d88.2658377?hl=en&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
        duration: "Per Day / Per Head",
        price: "₹1,099",
        priceUnit: "per day per head",
        priceNumber: 1099,
        currency: "₹",
        rating: "4.9",
        reviewsCount: 84,
        image: "/images/package-1.webp",
        shortDescription:
          "Cozy homestay in Bhutia Basti, Darjeeling at ₹1,099 per day per head, with sightseeing & pickup assistance from NJP, Siliguri, and Bagdogra.",
        inclusions: [
          "Comfortable Homestay Room in Bhutia Basti, Darjeeling",
          "Warm Home-Style Hospitality & Morning Tea",
          "Sightseeing & Transfer Support (NJP / Siliguri / Bagdogra)",
          "Local Darjeeling Tour Guidance (Tiger Hill, Batasia Loop, Mall Road)",
          "Direct Host Support via Phone & WhatsApp",
        ],
        itinerary: [
          "Arrival & Pickup: Assistance from NJP Railway Station, Siliguri, or Bagdogra Airport to Paharer Bari, Bhutia Basti.",
          "Darjeeling Sightseeing: Tiger Hill sunrise, Batasia Loop, Ghoom Monastery, Tea Gardens & Himalayan Mountaineering Institute.",
          "Leisure & Local Walks: Explore Mall Road (Chowrasta), local cafes, and enjoy peaceful hill evenings at the homestay.",
        ],
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 8. OUR SERVICES
  // ──────────────────────────────────────────────────────────────────────────
  servicesSection: {
    heading: "Complete Comfort & Hill Travel Support.",
    supportingText:
      "From your arrival at NJP, Siliguri, or Bagdogra to cosy evenings in Bhutia Basti, we take care of every detail.",
    services: [
      {
        id: "srv-stay",
        title: "Homestay Rooms",
        description:
          "Clean, peaceful rooms in Bhutia Basti, Darjeeling designed for families, couples, and solo travellers.",
        icon: "Building",
      },
      {
        id: "srv-sightseeing",
        title: "Darjeeling Sightseeing",
        description:
          "Curated local tours covering Tiger Hill, Batasia Loop, Tea Gardens, and iconic viewpoints.",
        icon: "Compass",
      },
      {
        id: "srv-transfers",
        title: "NJP / Siliguri / Bagdogra",
        description:
          "Reliable cab pickup and drop arrangements from NJP station, Siliguri, and Bagdogra airport.",
        icon: "Plane",
      },
      {
        id: "srv-meals",
        title: "Homely Dining",
        description:
          "Freshly prepared home-cooked meals and authentic Darjeeling tea served with warmth.",
        icon: "Palmtree",
      },
      {
        id: "srv-custom",
        title: "Custom Group Stays",
        description:
          "Flexible per-day per-head stays tailored for weekend getaways, families, and friend groups.",
        icon: "FileCheck",
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 9. OUR MEMORIES / GALLERY
  // ──────────────────────────────────────────────────────────────────────────
  memoriesSection: {
    heading: "Moments at Paharer Bari",
    supportingText:
      "A glimpse of misty Darjeeling mornings, scenic trails, and peaceful moments waiting for you.",
    photos: [
      {
        id: "mem-1",
        title: "Misty Himalayan Mornings",
        location: "Darjeeling Hills",
        caption: "Wake up to drifting mountain clouds and crisp Himalayan air.",
        image:
          "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1000&q=85",
      },
      {
        id: "mem-2",
        title: "Golden Peak Sunrise",
        location: "Tiger Hill Viewpoint",
        caption: "Early morning golden light kissing the eastern Himalayan peaks.",
        image:
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "mem-3",
        title: "Emerald Tea Gardens",
        location: "Darjeeling Tea Estates",
        caption: "Rolling green tea slopes stretching across serene hill valleys.",
        image:
          "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "mem-4",
        title: "Pine Forest Trails",
        location: "Bhutia Basti Surroundings",
        caption: "Quiet morning walks surrounded by tall pines and mountain mist.",
        image:
          "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "mem-5",
        title: "Valley Sunset Glow",
        location: "Darjeeling Ridge",
        caption: "Warm evening hues settling over the quiet mountain ridges.",
        image:
          "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "mem-6",
        title: "Cozy Hilltop Evenings",
        location: "Paharer Bari, Darjeeling",
        caption: "Peaceful nights with hot tea and comforting mountain silence.",
        image:
          "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "mem-7",
        title: "Winding Mountain Roads",
        location: "NJP to Darjeeling Route",
        caption: "Scenic drives climbing through clouds from Siliguri & Bagdogra.",
        image:
          "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "mem-8",
        title: "Himalayan Horizons",
        location: "Eastern Himalayas",
        caption: "Unforgettable panoramic views that make every trip timeless.",
        image:
          "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80",
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 10. CUSTOMER TESTIMONIALS
  // ──────────────────────────────────────────────────────────────────────────
  testimonialsSection: {
    heading: "What Our Guests Say",
    supportingText:
      "Warm words from travellers who found peace and homely comfort at Paharer Bari, Darjeeling.",
    testimonials: [
      {
        id: "test-1",
        name: "Anirban & Moumita Sen",
        role: "Couple Getaway",
        location: "Kolkata, West Bengal",
        destination: "Bhutia Basti, Darjeeling",
        rating: 5,
        photo: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=400&q=80",
        review:
          "Paharer Bari truly lives up to its name. Quiet location in Bhutia Basti, spotless rooms, and the hosts arranged our pickup from NJP smoothly.",
      },
      {
        id: "test-2",
        name: "সৌম্যজিৎ ও পরিবার",
        role: "Family Stay",
        location: "হাওড়া, পশ্চিমবঙ্গ",
        destination: "দার্জিলিং হোমস্টে",
        rating: 5,
        photo: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=400&q=80",
        review:
          "ভুটিয়া বস্তির শান্ত পরিবেশে পাহাড়ের বাড়ি আমাদের দারুণ লেগেছে। মাত্র ১,০৯৯ টাকায় ঘরোয়া খাবার, পরিষ্কার ঘর আর এনজেপি থেকে পিকআপ—সবকিছুই ছিল একদম নিখুঁত!",
      },
      {
        id: "test-3",
        name: "Rituparna Das",
        role: "Solo Traveller",
        location: "Siliguri, West Bengal",
        destination: "Darjeeling Retreat",
        rating: 5,
        photo: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=400&q=80",
        review:
          "Safe, welcoming, and peaceful. The hosts helped me plan local sightseeing and my return drop to Bagdogra without any hassle.",
      },
      {
        id: "test-4",
        name: "Arindam & Friends",
        role: "Group Trip (5 Pax)",
        location: "Barasat, West Bengal",
        destination: "Darjeeling & Sightseeing",
        rating: 5,
        photo: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=400&q=80",
        review:
          "Booked directly on WhatsApp. From Siliguri pickup to Tiger Hill sunrise, everything was well coordinated. Best budget-friendly homestay in Darjeeling!",
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 11. CONTACT / ENQUIRY SECTION
  // ──────────────────────────────────────────────────────────────────────────
  contactSection: {
    heading: "Plan Your Stay at Paharer Bari.",
    supportingText:
      "Reach out by call, WhatsApp, or enquiry form to book your Darjeeling homestay at ₹1,099 per day per head.",
    image: "/images/contact-bg.webp",
    destinationsList: [
      "Paharer Bari Darjeeling Homestay",
      "Custom",
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 12. FOOTER
  // ──────────────────────────────────────────────────────────────────────────
  footer: {
    description:
      "Paharer Bari is a peaceful Darjeeling homestay in Bhutia Basti offering comfortable stays at ₹1,099 per day per head with sightseeing & transfer support from NJP, Siliguri, and Bagdogra.",
    quickLinks: [
      { label: "Home", href: "#home" },
      { label: "Homestay Package", href: "#packages" },
      { label: "Our Services", href: "#services" },
      { label: "Moments", href: "#memories" },
      { label: "Why Choose Us", href: "#why-us" },
      { label: "Contact Us", href: "#contact" },
    ],
    servicesLinks: [
      { label: "Darjeeling Homestay Stay", href: "#packages" },
      { label: "NJP Station Transfers", href: "#services" },
      { label: "Siliguri & Bagdogra Pickup", href: "#services" },
      { label: "Local Darjeeling Sightseeing", href: "#services" },
      { label: "Family & Group Bookings", href: "#contact" },
    ],
    social: [
      {
        platform: "Facebook",
        href: "https://www.facebook.com/share/1MP78bBUa2/",
        icon: "Facebook",
      },
    ],
    legal: [
      { label: "Privacy Policy", href: "#privacy-policy", page: "privacy" },
      { label: "Terms & Conditions", href: "#terms-and-conditions", page: "terms" },
    ],
  },
};

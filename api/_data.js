// packages/data/src/classes.ts
var img = (id, w = 1e3) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
var slot = (id, day, time, studio, spotsLeft) => ({
  id,
  day,
  time,
  studio,
  spotsLeft
});
var classes = [
  {
    id: "cl-ironforge",
    title: "Iron Forge",
    category: "Strength",
    description: "Heavy compound lifting under expert eyes. Squat, bench, deadlift, press \u2014 built into a periodised program that adds plates week over week.",
    trainerId: "tr-marcus",
    durationMin: 60,
    intensity: "Elite",
    caloriesBurn: 540,
    capacity: 12,
    image: img("photo-1534438327276-14e5300c3a48"),
    schedule: [
      slot("s1", "Mon", "06:00", "The Vault", 3),
      slot("s2", "Wed", "18:30", "The Vault", 5),
      slot("s3", "Fri", "06:00", "The Vault", 1)
    ],
    equipment: ["Barbell", "Power Rack", "Calibrated Plates"],
    tags: ["Strength", "Coached", "Progressive"]
  },
  {
    id: "cl-inferno",
    title: "Inferno HIIT",
    category: "Conditioning",
    description: "Forty-five minutes of controlled chaos. Intervals engineered to torch fat and build a relentless engine. You will meet your edge.",
    trainerId: "tr-elena",
    durationMin: 45,
    intensity: "High",
    caloriesBurn: 620,
    capacity: 20,
    image: img("photo-1517836357463-d25dfeac3438"),
    schedule: [
      slot("s4", "Tue", "07:00", "Engine Room", 8),
      slot("s5", "Thu", "19:00", "Engine Room", 4),
      slot("s6", "Sat", "09:00", "Engine Room", 11)
    ],
    equipment: ["Assault Bike", "Kettlebells", "Sled"],
    tags: ["Fat Loss", "Cardio", "Group"]
  },
  {
    id: "cl-flowstate",
    title: "Flow State Yoga",
    category: "Mind & Body",
    description: "A dynamic vinyasa journey linking breath to movement. Build mobility, balance, and the calm focus that powers everything else.",
    trainerId: "tr-sofia",
    durationMin: 75,
    intensity: "Moderate",
    caloriesBurn: 280,
    capacity: 24,
    image: img("photo-1506126613408-eca07ce68773"),
    schedule: [
      slot("s7", "Mon", "19:30", "Sanctuary", 12),
      slot("s8", "Wed", "07:00", "Sanctuary", 9),
      slot("s9", "Sun", "10:00", "Sanctuary", 15)
    ],
    equipment: ["Mat", "Blocks", "Strap"],
    tags: ["Mobility", "Recovery", "Calm"]
  },
  {
    id: "cl-sweetscience",
    title: "The Sweet Science",
    category: "Combat",
    description: "Authentic boxing technique meets brutal conditioning. Learn footwork and combinations on the bag and pads, then earn your sweat on the engine.",
    trainerId: "tr-dre",
    durationMin: 60,
    intensity: "High",
    caloriesBurn: 580,
    capacity: 16,
    image: img("photo-1549719386-74dfcbf7dbed"),
    schedule: [
      slot("s10", "Tue", "18:00", "Ring", 6),
      slot("s11", "Thu", "06:30", "Ring", 7),
      slot("s12", "Sat", "11:00", "Ring", 3)
    ],
    equipment: ["Gloves", "Heavy Bag", "Pads"],
    tags: ["Boxing", "Skill", "Conditioning"]
  },
  {
    id: "cl-apex",
    title: "Apex Conditioning",
    category: "Conditioning",
    description: "Our HYROX-style functional race simulator. Run, row, ski, carry, push. The most complete test of fitness in the building.",
    trainerId: "tr-elena",
    durationMin: 60,
    intensity: "Elite",
    caloriesBurn: 700,
    capacity: 18,
    image: img("photo-1571019613454-1cb2f99b2d8b"),
    schedule: [
      slot("s13", "Wed", "06:00", "Engine Room", 5),
      slot("s14", "Fri", "18:30", "Engine Room", 2)
    ],
    equipment: ["SkiErg", "Rower", "Wall Ball", "Sled"],
    tags: ["HYROX", "Functional", "Elite"]
  },
  {
    id: "cl-mobility",
    title: "Movement Lab",
    category: "Mind & Body",
    description: "Rebuild your body from the joints out. Controlled mobility, calisthenics fundamentals, and movement intelligence with Kai.",
    trainerId: "tr-kai",
    durationMin: 50,
    intensity: "Moderate",
    caloriesBurn: 320,
    capacity: 14,
    image: img("photo-1581009146145-b5ef050c2e1e"),
    schedule: [
      slot("s15", "Mon", "12:00", "Studio 2", 8),
      slot("s16", "Thu", "12:00", "Studio 2", 10)
    ],
    equipment: ["Rings", "Parallettes", "Bands"],
    tags: ["Mobility", "Skill", "Calisthenics"]
  },
  {
    id: "cl-engine",
    title: "Endurance Engine",
    category: "Conditioning",
    description: "Zone-2 aerobic base building done right. The quiet work that makes you unstoppable. Bring patience; leave with a bigger gas tank.",
    trainerId: "tr-nadia",
    durationMin: 60,
    intensity: "Moderate",
    caloriesBurn: 480,
    capacity: 16,
    image: img("photo-1486218119243-13883505764c"),
    schedule: [
      slot("s17", "Tue", "06:00", "Engine Room", 9),
      slot("s18", "Sat", "08:00", "Engine Room", 12)
    ],
    equipment: ["Bike Erg", "Treadmill", "Rower"],
    tags: ["Endurance", "Aerobic", "Base"]
  },
  {
    id: "cl-recovery",
    title: "Restore & Recover",
    category: "Mind & Body",
    description: "Breathwork, mobility, and guided recovery. Activate your parasympathetic system, sleep deeper, and come back stronger.",
    trainerId: "tr-sofia",
    durationMin: 45,
    intensity: "Recovery",
    caloriesBurn: 160,
    capacity: 20,
    image: img("photo-1518611012118-696072aa579a"),
    schedule: [
      slot("s19", "Sun", "18:00", "Sanctuary", 14),
      slot("s20", "Wed", "20:30", "Sanctuary", 16)
    ],
    equipment: ["Mat", "Foam Roller"],
    tags: ["Recovery", "Breathwork", "Calm"]
  }
];

// packages/data/src/trainers.ts
var img2 = (id, w = 800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
var trainers = [
  {
    id: "tr-marcus",
    name: "Marcus Vale",
    title: "Head of Strength",
    bio: "Former national powerlifting champion. Marcus has coached Olympians and CEOs alike, building raw, functional strength through precision programming. His philosophy: discipline is a privilege, not a punishment.",
    avatar: img2("photo-1567013127542-490d757e51fc", 400),
    cover: img2("photo-1534438327276-14e5300c3a48"),
    specialties: ["Powerlifting", "Hypertrophy", "Olympic Lifts"],
    rating: 4.9,
    sessions: 12400,
    yearsExperience: 14,
    certifications: ["NSCA-CSCS", "USAW L2", "Precision Nutrition L1"],
    instagram: "@marcusvale",
    featured: true
  },
  {
    id: "tr-elena",
    name: "Elena Frost",
    title: "Performance Director",
    bio: "Sports scientist turned elite coach. Elena blends data, recovery science, and brutal conditioning to forge athletes who don't break. She has prepared fighters for title bouts and runners for the majors.",
    avatar: img2("photo-1594381898411-846e7d193883", 400),
    cover: img2("photo-1518611012118-696072aa579a"),
    specialties: ["Conditioning", "HYROX", "Recovery Science"],
    rating: 5,
    sessions: 9800,
    yearsExperience: 11,
    certifications: ["MSc Sport Science", "NASM-PES", "FMS L2"],
    instagram: "@elenafrost",
    featured: true
  },
  {
    id: "tr-kai",
    name: "Kai Nakamura",
    title: "Master of Movement",
    bio: "A movement artist trained in calisthenics, mobility, and martial arts. Kai rebuilds bodies from the joints out \u2014 restoring range, control, and effortless power. Calm, precise, relentless.",
    avatar: img2("photo-1583454110551-21f2fa2afe61", 400),
    cover: img2("photo-1571019613454-1cb2f99b2d8b"),
    specialties: ["Calisthenics", "Mobility", "Martial Arts"],
    rating: 4.8,
    sessions: 7600,
    yearsExperience: 9,
    certifications: ["GMB Apprenticeship", "FRC Mobility Specialist"],
    instagram: "@kaimoves",
    featured: true
  },
  {
    id: "tr-sofia",
    name: "Sofia Reyes",
    title: "Mind & Body Lead",
    bio: "Yoga master and breathwork practitioner. Sofia guides members through the inner game of fitness \u2014 focus, recovery, and resilience. Where strength meets stillness.",
    avatar: img2("photo-1544005313-94ddf0286df2", 400),
    cover: img2("photo-1506126613408-eca07ce68773"),
    specialties: ["Vinyasa Yoga", "Breathwork", "Mobility"],
    rating: 4.9,
    sessions: 8200,
    yearsExperience: 12,
    certifications: ["RYT-500", "Wim Hof Instructor"],
    instagram: "@sofiabreathes",
    featured: false
  },
  {
    id: "tr-dre",
    name: "Andre 'Dre' Okafor",
    title: "Combat Coach",
    bio: "Pro boxing background with a decade in the corner. Dre teaches the sweet science \u2014 footwork, timing, and heavy hands \u2014 while sculpting an engine that never quits.",
    avatar: img2("photo-1577992041835-f0b6a4d99e62", 400),
    cover: img2("photo-1549719386-74dfcbf7dbed"),
    specialties: ["Boxing", "Muay Thai", "HIIT"],
    rating: 4.9,
    sessions: 6900,
    yearsExperience: 13,
    certifications: ["England Boxing L2", "MMA Conditioning Cert"],
    instagram: "@drethrows",
    featured: false
  },
  {
    id: "tr-nadia",
    name: "Nadia Volkov",
    title: "Endurance Specialist",
    bio: "Ultra-marathoner and cycling coach. Nadia builds aerobic engines that go all day. Her zone-2 disciples become quietly unstoppable.",
    avatar: img2("photo-1518310383802-640c2de311b2", 400),
    cover: img2("photo-1486218119243-13883505764c"),
    specialties: ["Endurance", "Cycling", "Zone-2"],
    rating: 4.8,
    sessions: 5400,
    yearsExperience: 10,
    certifications: ["UESCA Run Coach", "TrainingPeaks L2"],
    instagram: "@nadiaruns",
    featured: false
  }
];

// packages/data/src/plans.ts
var plans = [
  {
    id: "plan-essential",
    name: "Essential",
    tagline: "Everything you need to begin.",
    priceMonthly: 79,
    priceYearly: 790,
    accent: "#7C8B9A",
    perks: [
      "Unlimited gym floor access",
      "8 group classes / month",
      "Smart workout tracking app",
      "Locker & towel service",
      "1 InBody scan / month"
    ],
    highlight: false
  },
  {
    id: "plan-performance",
    name: "Performance",
    tagline: "For the committed.",
    priceMonthly: 149,
    priceYearly: 1490,
    accent: "#C9A24B",
    badge: "Most Popular",
    perks: [
      "Everything in Essential",
      "Unlimited group classes",
      "2 personal training sessions / month",
      "Recovery suite: sauna, ice bath, theragun",
      "Personalised nutrition plan",
      "Priority class booking",
      "Bring-a-guest passes (2/month)"
    ],
    highlight: true
  },
  {
    id: "plan-blacklabel",
    name: "Black Label",
    tagline: "The pinnacle. Invitation grade.",
    priceMonthly: 399,
    priceYearly: 3990,
    accent: "#E7E2D6",
    badge: "Elite",
    perks: [
      "Everything in Performance",
      "Dedicated head coach & quarterly programming",
      "Unlimited personal training",
      "Private training suite access",
      "Full recovery & cryotherapy concierge",
      "Bloodwork & biomarker reviews",
      "24/7 access + reserved parking",
      "Black Label member lounge & events"
    ],
    highlight: false
  }
];

// packages/data/src/products.ts
var img3 = (id, w = 700) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
var products = [
  {
    id: "pr-whey",
    name: "Signature Whey Isolate",
    category: "Supplements",
    description: "Ultra-filtered 90% protein isolate. 27g protein, 1g sugar. Madagascan vanilla.",
    price: 64,
    compareAt: 79,
    image: img3("photo-1593095948071-474c5cc2989d"),
    rating: 4.9,
    reviews: 1284,
    inStock: true,
    tags: ["Protein", "Isolate"],
    bestseller: true
  },
  {
    id: "pr-creatine",
    name: "Creatine Monohydrate",
    category: "Supplements",
    description: "Pure micronised creatine. 5g per serving. The most researched performance aid in sport.",
    price: 38,
    image: img3("photo-1622818425825-1a86e0d8a2d2"),
    rating: 4.8,
    reviews: 942,
    inStock: true,
    tags: ["Performance", "Strength"],
    bestseller: true
  },
  {
    id: "pr-hoodie",
    name: "Heavyweight Iron Hoodie",
    category: "Apparel",
    description: "480gsm brushed cotton. Boxy luxury fit. Embroidered ash mark. Built to outlast trends.",
    price: 98,
    image: img3("photo-1556821840-3a63f95609a7"),
    rating: 4.9,
    reviews: 612,
    inStock: true,
    tags: ["Apparel", "Lifestyle"]
  },
  {
    id: "pr-shaker",
    name: "Vault Steel Shaker",
    category: "Gear",
    description: "Insulated 18/8 stainless shaker. Keeps cold 24h. Machined lid. The last shaker you'll buy.",
    price: 42,
    image: img3("photo-1602143407151-7111542de6e8"),
    rating: 4.7,
    reviews: 388,
    inStock: true,
    tags: ["Gear", "Hydration"]
  },
  {
    id: "pr-straps",
    name: "Forged Lifting Straps",
    category: "Gear",
    description: "Heavy-duty cotton straps with neoprene padding. Grip the bar when your hands give out.",
    price: 28,
    image: img3("photo-1517344884509-a0c97ec11bcc"),
    rating: 4.8,
    reviews: 274,
    inStock: true,
    tags: ["Gear", "Strength"]
  },
  {
    id: "pr-preworkout",
    name: "Ignite Pre-Workout",
    category: "Supplements",
    description: "Clinically dosed pump and focus formula. 200mg caffeine, citrulline, beta-alanine. Blood orange.",
    price: 49,
    compareAt: 59,
    image: img3("photo-1579722820308-d74e571900a9"),
    rating: 4.7,
    reviews: 706,
    inStock: true,
    tags: ["Energy", "Focus"],
    bestseller: true
  },
  {
    id: "pr-leggings",
    name: "Apex Compression Tights",
    category: "Apparel",
    description: "Sculpting four-way stretch with sweat-wicking mesh panels. Squat-proof, guaranteed.",
    price: 72,
    image: img3("photo-1506629082955-511b1aa562c8"),
    rating: 4.9,
    reviews: 521,
    inStock: true,
    tags: ["Apparel", "Performance"]
  },
  {
    id: "pr-roller",
    name: "Deep Tissue Roller",
    category: "Recovery",
    description: "High-density textured foam roller. Release tension, speed recovery, move better.",
    price: 34,
    image: img3("photo-1620188467120-5042ed1eb5da"),
    rating: 4.6,
    reviews: 198,
    inStock: true,
    tags: ["Recovery", "Mobility"]
  },
  {
    id: "pr-massage",
    name: "Percussion Massage Gun",
    category: "Recovery",
    description: "Pro-grade percussive therapy. 5 speeds, 6 heads, whisper-quiet motor. Recover like a pro.",
    price: 159,
    compareAt: 199,
    image: img3("photo-1591940765075-2f7d6e3c1f7e"),
    rating: 4.8,
    reviews: 432,
    inStock: false,
    tags: ["Recovery", "Tech"]
  }
];

// packages/data/src/extras.ts
var img4 = (id, w = 800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
var testimonials = [
  {
    id: "ts-1",
    name: "James Whitfield",
    role: "Member since 2021",
    avatar: img4("photo-1500648767791-00dcc994a43e", 200),
    quote: "I've trained in gyms across three continents. Nothing comes close. The coaching is surgical and the recovery suite alone is worth the membership.",
    result: "+14kg lean mass",
    rating: 5
  },
  {
    id: "ts-2",
    name: "Amara Singh",
    role: "Black Label member",
    avatar: img4("photo-1438761681033-6461ffad8d80", 200),
    quote: "The Black Label experience is unmatched. My coach knows my bloodwork, my sleep, my goals. I've never felt this strong or this focused.",
    result: "Sub-3hr marathon",
    rating: 5
  },
  {
    id: "ts-3",
    name: "Diego Moreno",
    role: "Member since 2022",
    avatar: img4("photo-1506794778202-cad84cf45f1d", 200),
    quote: "Walked in deconditioned and anxious. Two years later I deadlift twice my bodyweight and sleep like a stone. This place changed my life.",
    result: "-22kg fat loss",
    rating: 5
  }
];
var facilities = [
  {
    id: "fa-vault",
    name: "The Vault",
    description: "Competition-grade strength floor with calibrated plates, twelve power racks, and platforms.",
    image: img4("photo-1534438327276-14e5300c3a48"),
    icon: "barbell"
  },
  {
    id: "fa-engine",
    name: "The Engine Room",
    description: "An arena of assault bikes, skiergs, rowers and sleds built for conditioning that hurts so good.",
    image: img4("photo-1571019613454-1cb2f99b2d8b"),
    icon: "flame"
  },
  {
    id: "fa-recovery",
    name: "Recovery Suite",
    description: "Finnish sauna, ice baths, cryotherapy, and percussion therapy. Where the work becomes results.",
    image: img4("photo-1583416750470-965b2707b355"),
    icon: "snow"
  },
  {
    id: "fa-sanctuary",
    name: "The Sanctuary",
    description: "A serene studio for yoga, breathwork and mobility. Stillness as a form of strength.",
    image: img4("photo-1506126613408-eca07ce68773"),
    icon: "leaf"
  }
];
var stats = [
  { label: "Active members", value: "4,200+" },
  { label: "Elite coaches", value: "32" },
  { label: "Classes / week", value: "180" },
  { label: "Member rating", value: "4.9\u2605" }
];

// packages/data/src/index.ts
var catalog = {
  classes,
  trainers,
  plans,
  products,
  testimonials,
  facilities,
  stats
};
function getTrainer(id) {
  return trainers.find((t) => t.id === id);
}
function getClass(id) {
  return classes.find((c) => c.id === id);
}
function getProduct(id) {
  return products.find((p) => p.id === id);
}
export {
  catalog,
  classes,
  facilities,
  getClass,
  getProduct,
  getTrainer,
  plans,
  products,
  stats,
  testimonials,
  trainers
};

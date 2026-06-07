import type { GymClass, ClassSlot } from "./types";

const img = (id: string, w = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const slot = (id: string, day: string, time: string, studio: string, spotsLeft: number): ClassSlot => ({
  id,
  day,
  time,
  studio,
  spotsLeft,
});

export const classes: GymClass[] = [
  {
    id: "cl-ironforge",
    title: "Iron Forge",
    category: "Strength",
    description:
      "Heavy compound lifting under expert eyes. Squat, bench, deadlift, press — built into a periodised program that adds plates week over week.",
    trainerId: "tr-marcus",
    durationMin: 60,
    intensity: "Elite",
    caloriesBurn: 540,
    capacity: 12,
    image: img("photo-1534438327276-14e5300c3a48"),
    schedule: [
      slot("s1", "Mon", "06:00", "The Vault", 3),
      slot("s2", "Wed", "18:30", "The Vault", 5),
      slot("s3", "Fri", "06:00", "The Vault", 1),
    ],
    equipment: ["Barbell", "Power Rack", "Calibrated Plates"],
    tags: ["Strength", "Coached", "Progressive"],
  },
  {
    id: "cl-inferno",
    title: "Inferno HIIT",
    category: "Conditioning",
    description:
      "Forty-five minutes of controlled chaos. Intervals engineered to torch fat and build a relentless engine. You will meet your edge.",
    trainerId: "tr-elena",
    durationMin: 45,
    intensity: "High",
    caloriesBurn: 620,
    capacity: 20,
    image: img("photo-1517836357463-d25dfeac3438"),
    schedule: [
      slot("s4", "Tue", "07:00", "Engine Room", 8),
      slot("s5", "Thu", "19:00", "Engine Room", 4),
      slot("s6", "Sat", "09:00", "Engine Room", 11),
    ],
    equipment: ["Assault Bike", "Kettlebells", "Sled"],
    tags: ["Fat Loss", "Cardio", "Group"],
  },
  {
    id: "cl-flowstate",
    title: "Flow State Yoga",
    category: "Mind & Body",
    description:
      "A dynamic vinyasa journey linking breath to movement. Build mobility, balance, and the calm focus that powers everything else.",
    trainerId: "tr-sofia",
    durationMin: 75,
    intensity: "Moderate",
    caloriesBurn: 280,
    capacity: 24,
    image: img("photo-1506126613408-eca07ce68773"),
    schedule: [
      slot("s7", "Mon", "19:30", "Sanctuary", 12),
      slot("s8", "Wed", "07:00", "Sanctuary", 9),
      slot("s9", "Sun", "10:00", "Sanctuary", 15),
    ],
    equipment: ["Mat", "Blocks", "Strap"],
    tags: ["Mobility", "Recovery", "Calm"],
  },
  {
    id: "cl-sweetscience",
    title: "The Sweet Science",
    category: "Combat",
    description:
      "Authentic boxing technique meets brutal conditioning. Learn footwork and combinations on the bag and pads, then earn your sweat on the engine.",
    trainerId: "tr-dre",
    durationMin: 60,
    intensity: "High",
    caloriesBurn: 580,
    capacity: 16,
    image: img("photo-1549719386-74dfcbf7dbed"),
    schedule: [
      slot("s10", "Tue", "18:00", "Ring", 6),
      slot("s11", "Thu", "06:30", "Ring", 7),
      slot("s12", "Sat", "11:00", "Ring", 3),
    ],
    equipment: ["Gloves", "Heavy Bag", "Pads"],
    tags: ["Boxing", "Skill", "Conditioning"],
  },
  {
    id: "cl-apex",
    title: "Apex Conditioning",
    category: "Conditioning",
    description:
      "Our HYROX-style functional race simulator. Run, row, ski, carry, push. The most complete test of fitness in the building.",
    trainerId: "tr-elena",
    durationMin: 60,
    intensity: "Elite",
    caloriesBurn: 700,
    capacity: 18,
    image: img("photo-1571019613454-1cb2f99b2d8b"),
    schedule: [
      slot("s13", "Wed", "06:00", "Engine Room", 5),
      slot("s14", "Fri", "18:30", "Engine Room", 2),
    ],
    equipment: ["SkiErg", "Rower", "Wall Ball", "Sled"],
    tags: ["HYROX", "Functional", "Elite"],
  },
  {
    id: "cl-mobility",
    title: "Movement Lab",
    category: "Mind & Body",
    description:
      "Rebuild your body from the joints out. Controlled mobility, calisthenics fundamentals, and movement intelligence with Kai.",
    trainerId: "tr-kai",
    durationMin: 50,
    intensity: "Moderate",
    caloriesBurn: 320,
    capacity: 14,
    image: img("photo-1581009146145-b5ef050c2e1e"),
    schedule: [
      slot("s15", "Mon", "12:00", "Studio 2", 8),
      slot("s16", "Thu", "12:00", "Studio 2", 10),
    ],
    equipment: ["Rings", "Parallettes", "Bands"],
    tags: ["Mobility", "Skill", "Calisthenics"],
  },
  {
    id: "cl-engine",
    title: "Endurance Engine",
    category: "Conditioning",
    description:
      "Zone-2 aerobic base building done right. The quiet work that makes you unstoppable. Bring patience; leave with a bigger gas tank.",
    trainerId: "tr-nadia",
    durationMin: 60,
    intensity: "Moderate",
    caloriesBurn: 480,
    capacity: 16,
    image: img("photo-1486218119243-13883505764c"),
    schedule: [
      slot("s17", "Tue", "06:00", "Engine Room", 9),
      slot("s18", "Sat", "08:00", "Engine Room", 12),
    ],
    equipment: ["Bike Erg", "Treadmill", "Rower"],
    tags: ["Endurance", "Aerobic", "Base"],
  },
  {
    id: "cl-recovery",
    title: "Restore & Recover",
    category: "Mind & Body",
    description:
      "Breathwork, mobility, and guided recovery. Activate your parasympathetic system, sleep deeper, and come back stronger.",
    trainerId: "tr-sofia",
    durationMin: 45,
    intensity: "Recovery",
    caloriesBurn: 160,
    capacity: 20,
    image: img("photo-1518611012118-696072aa579a"),
    schedule: [
      slot("s19", "Sun", "18:00", "Sanctuary", 14),
      slot("s20", "Wed", "20:30", "Sanctuary", 16),
    ],
    equipment: ["Mat", "Foam Roller"],
    tags: ["Recovery", "Breathwork", "Calm"],
  },
];

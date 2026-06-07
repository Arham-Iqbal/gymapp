import type { Testimonial, Facility, Stat } from "./types";

const img = (id: string, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const testimonials: Testimonial[] = [
  {
    id: "ts-1",
    name: "James Whitfield",
    role: "Member since 2021",
    avatar: img("photo-1500648767791-00dcc994a43e", 200),
    quote:
      "I've trained in gyms across three continents. Nothing comes close. The coaching is surgical and the recovery suite alone is worth the membership.",
    result: "+14kg lean mass",
    rating: 5,
  },
  {
    id: "ts-2",
    name: "Amara Singh",
    role: "Black Label member",
    avatar: img("photo-1438761681033-6461ffad8d80", 200),
    quote:
      "The Black Label experience is unmatched. My coach knows my bloodwork, my sleep, my goals. I've never felt this strong or this focused.",
    result: "Sub-3hr marathon",
    rating: 5,
  },
  {
    id: "ts-3",
    name: "Diego Moreno",
    role: "Member since 2022",
    avatar: img("photo-1506794778202-cad84cf45f1d", 200),
    quote:
      "Walked in deconditioned and anxious. Two years later I deadlift twice my bodyweight and sleep like a stone. This place changed my life.",
    result: "-22kg fat loss",
    rating: 5,
  },
];

export const facilities: Facility[] = [
  {
    id: "fa-vault",
    name: "The Vault",
    description: "Competition-grade strength floor with calibrated plates, twelve power racks, and platforms.",
    image: img("photo-1534438327276-14e5300c3a48"),
    icon: "barbell",
  },
  {
    id: "fa-engine",
    name: "The Engine Room",
    description: "An arena of assault bikes, skiergs, rowers and sleds built for conditioning that hurts so good.",
    image: img("photo-1571019613454-1cb2f99b2d8b"),
    icon: "flame",
  },
  {
    id: "fa-recovery",
    name: "Recovery Suite",
    description: "Finnish sauna, ice baths, cryotherapy, and percussion therapy. Where the work becomes results.",
    image: img("photo-1583416750470-965b2707b355"),
    icon: "snow",
  },
  {
    id: "fa-sanctuary",
    name: "The Sanctuary",
    description: "A serene studio for yoga, breathwork and mobility. Stillness as a form of strength.",
    image: img("photo-1506126613408-eca07ce68773"),
    icon: "leaf",
  },
];

export const stats: Stat[] = [
  { label: "Active members", value: "4,200+" },
  { label: "Elite coaches", value: "32" },
  { label: "Classes / week", value: "180" },
  { label: "Member rating", value: "4.9★" },
];

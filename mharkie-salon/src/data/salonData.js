// LUMIÈRE SALON — Central Data Store
// All content, services, team, testimonials, gallery data
import precisioncut from "../assets/images/precisioncut.jpeg";
import braids from "../assets/images/braids.jpeg";
import t from "../assets/images/t.jpeg";
import wig from "../assets/images/wig2.jpeg";
import nail3 from "../assets/images/nail3.jpeg";

// for gallery

import curly from "../assets/images/wig3.jpeg";
import nail from "../assets/images/nail.jpeg";
import braids2 from "../assets/images/braid2.jpeg";
import curlys from "../assets/images/curly.jpeg";
import braid4 from "../assets/images/braid4.jpeg";
import makeup from "../assets/images/makeup.jpeg";
import care from "../assets/images/care.jpeg";  
import braid5 from "../assets/images/braids5.jpeg";
import wig4 from "../assets/images/wig4.jpeg";

// for about

import blacky from "../assets/images/blacky.png";
import lindia from "../assets/images/Lindia williams.jpeg";
import fidelia from "../assets/images/Fidelia white.jpeg";
import naomi from "../assets/images/naomi jackson.jpeg";
import chioma from "../assets/images/chioma okeke.jpeg";

export const SALON_NAME = "Mharkie";
export const SALON_TAGLINE = "Where Beauty Meets Artistry";
export const SALON_PHONE = "+234 803 000 0000";
export const SALON_EMAIL = "hello@mharkiesalon.ng";
export const SALON_ADDRESS = "12 Marina Boulevard, GRA Phase 2, Delta State, Nigeria";
export const SALON_WHATSAPP = "https://wa.me/2348030000000";

// SERVICES
export const services = [
  {
    id: "Precisioncut",
    category: "precisioncut",
    title: "Precisioncut",
    subtitle: "Signature Cuts & Blowouts",
    description:
      "From precision cuts to luxurious blowouts, our master stylists sculpt hair with surgical finesse. Each appointment begins with a thorough consultation to honour your unique texture and vision.",
    image: precisioncut,
    price: "From ₦8,000",
    duration: "45–90 min",
    features: ["Consultation included", "Premium products", "Finish serum"],
  },
  {
    id: "braiding",
    category: "Hair",
    title: "Braiding",
    subtitle: "Intricate African Braids",
    description:
      "Our braid artists are storytellers — weaving culture and elegance into every pattern. Box braids, knotless, cornrows, and tribal styles executed with care for scalp health.",
    image: braids,
    price: "From ₦15,000",
    duration: "2–6 hrs",
    features: ["Scalp treatment", "Quality extensions", "Care guide"],
  },
  {
    id: "hair-treatment",
    category: "Treatment",
    title: "Hair Treatment",
    subtitle: "Restorative Hair Therapy",
    description:
      "Bespoke protein treatments, deep conditioning rituals, and keratin therapies that restore vitality to stressed or damaged hair. Your hair will leave stronger than it arrived.",
    image: t,
    price: "From ₦12,000",
    duration: "1–2 hrs",
    features: ["Deep analysis", "Medical-grade products", "Home care kit"],
  },
  {
    id: "wig-installation",
    category: "Hair",
    title: "Wig Installation",
    subtitle: "Flawless Lace & Unit Fitting",
    description:
      "Achieve the most natural-looking install in the city. We work with lace frontals, full lace, and 360 units with expert gluing, melting, and customisation for every face shape.",
    image: wig,
    price: "From ₦20,000",
    duration: "2–3 hrs",
    features: ["Hairline customisation", "Bleached knots", "Style included"],
  },
  {
    id: "makeup",
    category: "Beauty",
    title: "Makeup",
    subtitle: "Artistry for Every Occasion",
    description:
      "Flawless, long-lasting makeup for bridal days, photoshoots, gala evenings, or simply feeling extraordinary. We use professional-grade products built for the Nigerian climate.",
     image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80",
    price: "From ₦18,000",
    duration: "1–2 hrs",
    features: ["Skin prep", "Long-wear products", "Touch-up kit"],
  },
  {
    id: "nail-care",
    category: "Beauty",
    title: "Nail Care",
    subtitle: "Sculpted Nails & Spa Pedicures",
    description:
      "From minimalist nail art to extravagant acrylic sets, our nail technicians are artists in their own right. Luxury manicures and pedicures with paraffin wax treatments.",
    image: nail3,
    price: "From ₦6,000",
    duration: "45–90 min",
    features: ["Gel or acrylic options", "Nail art", "Paraffin soak"],
  },
];

// TEAM

export const team = [
  {
    name: "Adaeze Okafor",
    role: "Creative Director & Master Stylist",
    bio: "15 years of sculpting beauty across Lagos, London, and Paris. Adaeze holds three international styling certifications.",
    image: blacky,
    speciality: "Hair Architecture",
  },
  {
    name: "Bright Morgan",
    role: "Lead Braid Artist",
    bio: "A cultural guardian of African braiding traditions, Chiamaka's intricate work has graced magazine covers and music videos.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&q=80",
    speciality: "Braiding & Extensions",
  },
  {
    name: "Blessing Felix",
    role: "Senior Makeup Artist",
    bio: "Trained in Paris at the École de Maquillage, Blessing brings a European precision to West African beauty sensibilities.",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500&q=80",
    speciality: "Bridal & Editorial",
  },
  {
    name: "Precious Star",
    role: "Nail & Beauty Technician",
    bio: "A perfectionist with a steady hand, Kemi creates nail art that turns fingers into galleries. Six years of mastery.",
    image: "https://images.unsplash.com/photo-1499887142886-791eca5918cd?w=500&q=80",
    speciality: "Nail Art & Sculpting",
  },
   {
    name: "Lindia Williams",
    role: "Blonding Specialist",
    bio: "Lindia transforms hair with customized color techniques that enhance natural beauty. She believes every shade should tell a story.",
    image: lindia,
    speciality: "Blonding Specialist",
  },
  {
    name: "Fidelia White",
    role: "Customer care manager",
    bio: "She is often the first smile clients see when they walk through the door. She ensures every appointment runs smoothly and every guest feels valued.",
    image: fidelia,
    speciality: "Customer care manager",
  },
  {
    name: "Chioma Okeke",
    role: "skincare specialist",
    bio: "Dedicated to helping clients achieve radiant skin, Isabella provides personalized treatments that promote confidence and self-care.",
    image: chioma,
    speciality: "Skincare Specialist",
  },
  {
    name: "Naomi jackson",
    role: "Content Creator",
    bio: "Sophia brings the salon's artistry to life online through engaging content, photography, and digital storytelling that showcases the team's talent.",
    image: naomi,
    speciality: "Content Creator",
  },

];



// TESTIMONIALS

export const testimonials = [
  {
    name: "Ngozi Alabi",
    role: "Bride",
    text: "Mharkie made my wedding day perfect. She understood my vision better than I did. I cried when I saw the final look — happy tears, of course.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80",
    service: "Bridal Makeup & Hair",
  },
  {
    name: "Tolu Bankole",
    role: "Entrepreneur",
    text: "I've been to salons in three countries. Mharkie beats them all. The atmosphere alone is worth the price — but the skill is extraordinary.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=200&q=80",
    service: "Hair Styling",
  },
  {
    name: "Amara Obi",
    role: "Fashion Influencer",
    text: "Chiamaka's braids are literally art. My last set got me 20k new followers. The attention to scalp health is unlike anything I've experienced.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=200&q=80",
    service: "Knotless Braids",
  },
  {
    name: "Chidinma Eze",
    role: "Medical Doctor",
    text: "As someone who travels constantly, I need a salon that respects my time and delivers every visit. Mharkie is that salon — consistent, luxurious, reliable.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    service: "Wig Installation",
  },
  {
    name: "Ifeoma Nwosu",
    role: "Artist",
    text: "The nail art Kemi created for my exhibition opening was the most complimented accessory I wore. Tiny canvases of pure brilliance.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=200&q=80",
    service: "Luxury Nail Art",
  },
  {
    name: "Sade Williams",
    role: "TV Presenter",
    text: "My hair is on camera every day. Mharkie's treatments have transformed its health completely. I get more compliments on my hair than my presenting now!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1499887142886-791eca5918cd?w=500&q=80",
    service: "Hair Treatment",
  },
];

// GALLERY

export const galleryImages = [
  {
    id: 1,
    category: "Hair",
    src: curly,
  },
  {
    id: 2,
    category: "nail",
    src: nail,
  },
  {
    id: 3,
    category: "Braids",
    src: braids2,
  },
  {
    id: 4,
    category: "Nails",
    src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80",
  },
  {
    id: 5,
    category: "Curly braids",
    src: curlys,
  },

   {
    id: 6,
    category: "Short curly braids",
    src: braid4,
  },
  {
    id: 7,
    category: "Makeup",
    src: makeup,
  },
  {
    id: 8 ,
    category: "Treatment",
    src: care,
  },
  {
    id: 9 ,
    category: "Braid",
    src: braid5,
  },
  {
    id: 10 ,
    category: "Wig Installation",
    src: wig4,
  },

];

// PRICING

export const pricingPlans = [
  {
    name: "Éclat",
    tagline: "The Essential",
    price: "₦45,000",
    period: "per visit",
    color: "from-gray-800 to-charcoal",
    highlight: false,
    services: [
      "Classic blowout + style",
      "Signature manicure",
      "Basic makeup touch-up",
      "Complimentary consultation",
      "Refreshment service",
    ],
  },
  {
    name: "Mharkie",
    tagline: "The Signature",
    price: "₦95,000",
    period: "per visit",
    color: "from-gold-dark to-gold",
    highlight: true,
    badge: "Most Popular",
    services: [
      "Full styling + treatment",
      "Luxury gel manicure & pedicure",
      "Professional makeup",
      "Wig install or braiding (1 style)",
      "Deep conditioning therapy",
      "Priority booking",
      "Take-home care products",
    ],
  },
  {
    name: "Prestige",
    tagline: "The Ultimate",
    price: "₦180,000",
    period: "per visit",
    color: "from-burgundy to-purple-900",
    highlight: false,
    services: [
      "All Mharkie services",
      "Bridal or event makeup",
      "Custom wig creation",
      "Full body treatment",
      "Private salon booking",
      "Personal stylist for the day",
      "Photography session",
      "Champagne & dining",
    ],
  },
];


// STATS

export const stats = [
  { value: "8K+", label: "Happy Clients" },
  { value: "12", label: "Expert Stylists" },
  { value: "6", label: "Years of Excellence" },
  { value: "99%", label: "Satisfaction Rate" },
];

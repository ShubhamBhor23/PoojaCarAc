// Pooja Car A/C - Business constants
export const BUSINESS = {
  name: "Pooja Car AC",
  fullName: "POOJA CAR AC & MULTI CAR SERVICE STATION",
  shortName: "Pooja Car AC",
  subName: "& Multi Car Service Station",
  tagline: "Complete Car Care Under One Roof",
  subTagline: "Trusted Repairs. Expert Service. Guaranteed Satisfaction.",
  phone: "+91 98224 34730",
  phoneRaw: "+919822434730",
  phoneShort: "9822434730",
  phone2: "+91 77760 28903",
  phone2Raw: "+917776028903",
  phone2Short: "7776028903",
  whatsapp: "+91 94229 61417",
  whatsappRaw: "919422961417",
  email: "poojacarac@gmail.com",
  address:
    "Cottage Corner, Savedi, Ahilyanagar, Maharashtra 414003, India",
  shortAddress: "Cottage Corner, Savedi, Ahilyanagar",
  mapsLink: "https://maps.app.goo.gl/y2FqX2ZCaT9p6Qmv5",
  mapsEmbed:
    "https://www.google.com/maps?q=Pooja+Car+A%2FC+Cottage+Corner+Savedi+Ahilyanagar&output=embed",
  rating: 4.2,
  reviewsCount: 380,
  yearsExperience: 24,
  established: 2002,
  hours: {
    weekdays: "9:30 AM – 7:00 PM",
    sunday: "Closed",
  },
  hoursShort: "Mon–Sat · 9:30 AM – 7:00 PM",
  socials: {
    instagram: "https://instagram.com/pooja_car_ac",
    facebook: "https://www.facebook.com/search/top?q=pooja%20car%20a%2Fc",
    whatsapp: "https://wa.me/919422961417",
    youtube: "https://youtube.com/@poojacarac?si=K641Y3U9b94Aglzb",
  },
};

export const WHATSAPP_LINK = (msg = "Hi, I'd like to book a service for my car.") =>
  `https://wa.me/${BUSINESS.whatsappRaw}?text=${encodeURIComponent(msg)}`;

export const CALL_LINK = `tel:${BUSINESS.phoneRaw}`;

export const SERVICES = [
  {
    id: "ac",
    title: "Car A/C Service & Repairs",
    icon: "Snowflake",
    desc: "Gas refill, compressor service, cooling diagnostics & complete A/C overhaul.",
  },
  {
    id: "suspension",
    title: "Suspension Work",
    icon: "GitCompare",
    desc: "Shocker replacement, bushings, ball joints — for a noise-free, smooth ride.",
  },
  {
    id: "engine",
    title: "Engine Work",
    icon: "Cog",
    desc: "Overhauling, tuning, timing belt & full engine restoration by experts.",
  },
  {
    id: "brake",
    title: "Brake & Clutch Repairs",
    icon: "Disc3",
    desc: "Pads, discs, clutch plates & hydraulic system — uncompromised safety.",
  },
  {
    id: "electrical",
    title: "Electrical Work",
    icon: "Zap",
    desc: "Wiring, battery, starter, alternator & full electrical fault-finding.",
  },
  {
    id: "scan",
    title: "Vehicle Scanning & Diagnostics",
    icon: "ScanLine",
    desc: "Advanced OBD-II scanning. Live data, fault codes & precise reports.",
  },
  {
    id: "accidental",
    title: "Accidental Repair Jobs",
    icon: "Wrench",
    desc: "Denting, painting, panel replacement & complete crash restoration.",
  },
  {
    id: "insurance",
    title: "Insurance Claim Assistance",
    icon: "ShieldCheck",
    desc: "Cashless claims, surveyor coordination & end-to-end paperwork support.",
  },
  {
    id: "general",
    title: "General Car Servicing",
    icon: "Car",
    desc: "Oil, filters, coolant, periodic inspection — your car, always road-ready.",
  },
  {
    id: "interior",
    title: "Interior & Teflon Coating",
    icon: "Sparkles",
    desc: "Deep interior detailing, fabric protection & Teflon body coating for showroom shine.",
  },
];

export const WHY_US = [
  "Experienced Technicians",
  "Latest Diagnostic Equipment",
  "Genuine Spare Parts",
  "Transparent Pricing",
  "Quick Turnaround",
  "Insurance Claim Support",
  "Complete Vehicle Solutions",
  "Customer Satisfaction Focus",
];

export const COUNTERS = [
  { label: "Vehicles Serviced", value: 24000, suffix: "+" },
  { label: "Happy Customers", value: 12000, suffix: "+" },
  { label: "Years of Experience", value: 24, suffix: "" },
  { label: "Insurance Claims Processed", value: 3200, suffix: "+" },
];

export const INSURANCE_STEPS = [
  {
    title: "Accident Vehicle Reception",
    desc: "Vehicle inspection and damage assessment upon arrival at our workshop.",
  },
  {
    title: "Document Collection & Claim Registration",
    desc: "Collection of RC, Insurance Policy, Driving Licence, Aadhaar Card, PAN Card, and claim form submission to initiate the insurance claim.",
  },
  {
    title: "Surveyor Inspection & Approval",
    desc: "Insurance company appoints a surveyor who inspects the vehicle, verifies damages, and authorizes the repair process.",
  },
  {
    title: "Parts Procurement & Repair Work",
    desc: "Required spare parts are ordered. Denting, body repair, painting, and mechanical work are carried out as per approved estimates.",
  },
  {
    title: "Final Re-Inspection",
    desc: "Completed vehicle is inspected again by the surveyor. Repair quality, replaced parts, and photographic documentation are verified.",
  },
  {
    title: "Claim Settlement & Liability Approval",
    desc: "Insurance company finalizes the claim amount and approves the settlement process.",
  },
  {
    title: "Quality Check & Vehicle Delivery",
    desc: "Final quality inspection, cleaning, and hassle-free vehicle handover to the customer.",
  },
];

export const REVIEWS = [
  {
    name: "Rohan Deshmukh",
    rating: 5,
    text:
      "Best A/C service in Ahilyanagar. Cooling came back like brand new and pricing was very fair. The team explained every step.",
    role: "Honda City Owner",
    initial: "RD",
  },
  {
    name: "Priya Kulkarni",
    rating: 5,
    text:
      "Got my accidental claim done end-to-end. Zero running around — they coordinated with the insurance and delivered a flawless paint job.",
    role: "Maruti Brezza Owner",
    initial: "PK",
  },
  {
    name: "Sandeep Patil",
    rating: 4,
    text:
      "Honest workshop. Diagnostics caught an issue two other garages missed. Engine runs smoother than ever now.",
    role: "Hyundai Creta Owner",
    initial: "SP",
  },
  {
    name: "Aniket Joshi",
    rating: 5,
    text:
      "Suspension job was perfect. They use genuine parts and don't push unnecessary work. Highly recommended.",
    role: "Mahindra XUV Owner",
    initial: "AJ",
  },
  {
    name: "Sneha More",
    rating: 5,
    text:
      "Quick turnaround on a complex electrical issue. Professional, transparent and trustworthy. My go-to garage from now on.",
    role: "Toyota Innova Owner",
    initial: "SM",
  },
  {
    name: "Vikas Shinde",
    rating: 4,
    text:
      "Great experience. WhatsApp updates with photos during the service. Felt like I was right there. Will visit again.",
    role: "Tata Nexon Owner",
    initial: "VS",
  },
];

export const GALLERY = Array.from({ length: 19 }, (_, i) => `/assets/workshop-${i + 1}.jpeg`);

// Curated 6-photo showcase: responsive, compressed derivatives keep the gallery light on mobile
export const SHOWCASE = [
  {
    src: "/assets/gallery/gallery-3-1280.webp",
    srcSet: "/assets/gallery/gallery-3-640.webp 640w, /assets/gallery/gallery-3-960.webp 960w, /assets/gallery/gallery-3-1280.webp 1280w",
    fallbackSrc: "/assets/feature-3.webp",
    title: "The Workshop",
    caption: "Pooja Car AC — Multi Car Service Station, Savedi",
    span: "lg:col-span-7 lg:row-span-2",
  },
  {
    src: "/assets/gallery/gallery-2-1280.webp",
    srcSet: "/assets/gallery/gallery-2-640.webp 640w, /assets/gallery/gallery-2-960.webp 960w, /assets/gallery/gallery-2-1280.webp 1280w",
    fallbackSrc: "/assets/feature-2.webp",
    title: "Service Bays",
    caption: "Twin-post lifts & dedicated A/C recovery station",
    span: "lg:col-span-5",
  },
  {
    src: "/assets/gallery/gallery-5-1280.webp",
    srcSet: "/assets/gallery/gallery-5-640.webp 640w, /assets/gallery/gallery-5-960.webp 960w, /assets/gallery/gallery-5-1280.webp 1280w",
    fallbackSrc: "/assets/feature-5.webp",
    title: "Live Diagnostics",
    caption: "Certified technicians at work",
    span: "lg:col-span-5",
  },
  {
    src: "/assets/gallery/gallery-1-1280.webp",
    srcSet: "/assets/gallery/gallery-1-640.webp 640w, /assets/gallery/gallery-1-960.webp 960w, /assets/gallery/gallery-1-1280.webp 1280w",
    fallbackSrc: "/assets/feature-1.webp",
    title: "Genuine Spares",
    caption: "In-house parts counter — original components only",
    span: "lg:col-span-4",
  },
  {
    src: "/assets/gallery/gallery-4-1280.webp",
    srcSet: "/assets/gallery/gallery-4-640.webp 640w, /assets/gallery/gallery-4-960.webp 960w, /assets/gallery/gallery-4-1280.webp 1280w",
    fallbackSrc: "/assets/feature-4.webp",
    title: "Precision Repairs",
    caption: "Suspension, brakes & mechanical overhaul",
    span: "lg:col-span-4",
  },
  {
    src: "/assets/gallery/gallery-6-1280.webp",
    srcSet: "/assets/gallery/gallery-6-640.webp 640w, /assets/gallery/gallery-6-960.webp 960w, /assets/gallery/gallery-6-1280.webp 1280w",
    fallbackSrc: "/assets/workshop-9.jpeg",
    title: "Fitment & Finishing",
    caption: "Quality-checked before every delivery",
    span: "lg:col-span-4",
  },
];

export const BRANDS = [
  { name: "Maruti Suzuki", file: "suzuki.png" },
  { name: "Hyundai", file: "hyundai.png" },
  { name: "Tata", file: "tata.png" },
  { name: "Mahindra", file: "mahindra.png" },
  { name: "Honda", file: "honda.png" },
  { name: "Toyota", file: "toyota.png" },
  { name: "Kia", file: "kia.png" },
  { name: "Skoda", file: "skoda.png" },
  { name: "Volkswagen", file: "volkswagen.png" },
  { name: "Ford", file: "ford.png" },
  { name: "BMW", file: "bmw.png" },
  { name: "Mercedes-Benz", file: "mercedes-benz.png" },
  { name: "Audi", file: "audi.png" },
  { name: "Nissan", file: "nissan.png" },
  { name: "MG", file: "mg.png" },
  { name: "Renault", file: "renault.png" },
  { name: "Chevrolet", file: "chevrolet.png" },
  { name: "Jeep", file: "jeep.png" },
  { name: "Volvo", file: "volvo.png" },
  { name: "Mitsubishi", file: "mitsubishi.png" },
];

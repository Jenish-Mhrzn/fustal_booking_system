export const features = [
  {
    icon: (
      <>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M8 2v4M16 2v4M3 10h18M9 16l2 2 4-4" />
      </>
    ),
    title: "Live availability",
    text: "See real-time court schedules and open slots so you never waste a trip to the ground.",
  },
  {
    icon: (
      <>
        <path d="M13 2L4.5 13.5H11L10 22l8.5-11.5H12L13 2z" />
      </>
    ),
    title: "Instant booking",
    text: "Reserve your court in under 30 seconds with instant confirmation on your phone.",
  },
  {
    icon: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    title: "Trusted venue",
    text: "Our court is verified for quality, lighting, and safety — so you can focus on the game.",
  },
  {
    icon: (
      <>
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20" />
      </>
    ),
    title: "Payments",
    text: "Pay at the venue. Transparent pricing with no hidden booking fees.",
  },
];

export const steps = [
  {
    number: "01",
    title: "Explore our court",
    text: "Check our court details, pricing, and available facilities before booking your match.",
  },
  {
    number: "02",
    title: "Pick your slot",
    text: "Choose a date and time that works for the squad, then confirm your booking.",
  },
  {
    number: "03",
    title: "Show up & play",
    text: "Get your confirmation, invite your friends, and hit the pitch. That's it.",
  },
];

export const timeSlotsDemo = [
  { time: "5:00 PM", status: "Booked", free: false },
  { time: "6:00 PM", status: "Blocked", free: false },
  { time: "7:00 PM", status: "Available", free: true },
  { time: "8:00 PM", status: "Available", free: true },
];

//footer datas
export const exploreLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Pricing", to: "/pricing" },
];

export const supportLinks = [
  { label: "Contact", to: "/contact" },
  { label: "Login", to: "/login" },
  { label: "FAQs", to: "/contact" },
  { label: "Terms & Privacy", to: "/contact" },
];

export const socials = [
  {
    label: "Facebook",
    href: "#",
    path: "M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v6h3v-6h3l1-3h-4V10c0-.6.4-1 1-1z",
  },
  {
    label: "Instagram",
    href: "#",
    path: "M12 8.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM17.5 6.5h.01M7 3.5h10A3.5 3.5 0 0120.5 7v10a3.5 3.5 0 01-3.5 3.5H7A3.5 3.5 0 013.5 17V7A3.5 3.5 0 017 3.5z",
  },
  {
    label: "X",
    href: "#",
    path: "M4 4l7.2 9.3L4.4 20h2.2l5.6-5.6L16.8 20H20l-7.5-9.7L18.9 4h-2.2l-5 5.1L7.2 4H4z",
  },
];

//About page data
export const milestones = [
  { title: "1", text: "Futsal venue" },
  { title: "100+", text: "Registered players" },
  { title: "100+", text: "Matches booked" },
  { title: "4.9/5", text: "Player rating" },
];

export const values = [
  {
    title: "Players first",
    text: "Every feature we build starts with one question: does it make playing futsal easier?",
    logo: "⚽",
  },
  {
    title: "Total transparency",
    text: "Real prices, real availability, real reviews. No surprises at the venue.",
    logo: "🔍",
  },
  {
    title: "Stronger communities",
    text: "We help local courts thrive and bring more people into the beautiful game.",
    logo: "🤝",
  },
];

//contact data
export const contactCards = [
  {
    title: "Call us",
    info: "+977 98 1234 5678",
    desc: "Mon – Sat, 8:00 AM – 9:00 PM",
  },
  {
    title: "Email us",
    info: "hello@futsalhub.com",
    desc: "We reply within 24 hours",
  },
  {
    title: "Visit us",
    info: "12 Green Pitch Road",
    desc: "Kathmandu 44600, Nepal",
  },
];

//pricing data
export const extras = [
  {
    title: "Floodlight included",
    text: "Every quoted price includes court lighting — no evening surcharge.",
  },
  {
    title: "No booking fees",
    text: "What you see is what you pay. Zero hidden charges at checkout.",
  },
  {
    title: "Cancel with ease",
    text: "Free cancellation afetr booking",
  },
];

export const periods = [
  {
    name: "Morning",
    time: "6:00 AM - 12:00 PM",
    description: "Perfect for early morning games",
  },
  {
    name: "Afternoon",
    time: "12:00 PM - 5:00 PM",
    description: "Best value for regular players",
  },
  {
    name: "Evening",
    time: "5:00 PM - 10:00 PM",
    description: "Perfect for after-work matches",
  },
];

export const pricingContent = [
  "Book any standard court",
  "60 minutes per booking",
  "Secure online booking",
  "Pay at the venue",
];

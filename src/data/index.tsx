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
    description:
      "Check our court details, pricing, and available facilities before booking your match.",
  },
  {
    number: "02",
    title: "Pick your slot",
    description:
      "Choose a date and time that works for the squad, then confirm your booking.",
  },
  {
    number: "03",
    title: "Show up & play",
    description:
      "Get your confirmation, invite your friends, and hit the pitch. That's it.",
  },
];

export const timeSlotsDemo = [
  { time: "5:00 PM", status: "Booked", free: false },
  { time: "6:00 PM", status: "Blocked", free: false },
  { time: "7:00 PM", status: "Available", free: true },
  { time: "8:00 PM", status: "Available", free: true },
];

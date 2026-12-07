export const site = {
  name: "Innovance",
  edition: "5.0",
  org: "IoT Lab · KIIT",
  kicker: "An IoT Lab Event",
  brochure: "Event Brochure",
  tagline: "Where students build what comes next.",
  description:
    "Innovance 5.0 is the flagship event of IoT Lab, KIIT — two days of hackathon rounds, a DJ night, a Game Dev event or guest speaker, and comedy at KIIT University, Bhubaneswar.",
  dates: "9 & 10 January 2027",
  dateShort: "9—10 JAN 2027",
  dateLong: "Saturday 9 — Sunday 10 January 2027",
  startsAt: "2027-01-09T09:00:00+05:30",
  venue: "KIIT University, Bhubaneswar",
  venueShort: "KIIT University",
  city: "Bhubaneswar, Odisha",
  email: "iot.lab@kiit.ac.in",
  website: "https://www.iotkiit.in",
  websiteLabel: "IoTkiit.in",
  instagram: "https://www.instagram.com/iotlabkiit",
  address:
    "IoT Lab, School of Computer Engineering, KIIT University, Bhubaneswar, Odisha",
} as const;

export const navLinks = [
  { href: "/#innovance", label: "Innovance", index: "01" },
  { href: "/#legacy", label: "Legacy", index: "02" },
  { href: "/#programme", label: "Programme", index: "03" },
  { href: "/#why", label: "Why Partner", index: "04" },
  { href: "/#packages", label: "Packages", index: "05" },
  { href: "/#contact", label: "Contact", index: "06" },
  { href: "/kiit", label: "KIIT", index: "07" },
] as const;

export const ticker = [
  "EVENT BROCHURE",
  "INNOVANCE 5.0",
  "9 & 10 JANUARY 2027",
  "HACKATHON · DJ NIGHT · GAME DEV / SPEAKER · COMEDY",
  "KIIT UNIVERSITY, BHUBANESWAR",
  "IOT LAB · KIIT",
  "40,000+ STUDENTS",
  "80,000 INDIGENOUS LEARNERS",
  "750+ GREYHAT REGISTRATIONS",
] as const;

export type Stat = {
  label: string;
  count?: number;
  suffix?: string;
  value?: string;
};

export const credibility: Stat[] = [
  { count: 40000, suffix: "+", label: "KIIT students" },
  { count: 80000, suffix: "", label: "KISS learners" },
  { count: 140, suffix: "+", label: "IoT Lab members" },
  { count: 750, suffix: "+", label: "GreyHat registrations" },
];

export const kiit = {
  name: "KIIT",
  fullName: "Kalinga Institute of Industrial Technology",
  intro:
    "Founded in 1992–93 by Prof. Achyuta Samanta with just 12 students and two teachers, KIIT is today one of India's most esteemed universities. A Deemed to be University since 2004, it holds NAAC A++ accreditation, is India's first QS 5-star rated university and ranks No. 1 among private institutions in the ARIIA innovation rankings.",
  credentials: [
    "Deemed University · 2004",
    "NAAC A++",
    "India's first QS 5-Star university",
    "No. 1 private institution · ARIIA",
  ],
  stats: [
    { count: 40000, suffix: "+", label: "Students" },
    { count: 65, suffix: "+", label: "Countries" },
    { value: "A++", label: "NAAC Grade" },
    { count: 23, label: "Olympians" },
  ] as Stat[],
};

export const kiss = {
  name: "KISS",
  fullName: "Kalinga Institute of Social Sciences",
  intro:
    "Founded alongside KIIT, the Kalinga Institute of Social Sciences empowers tribal communities through free, residential education. In 2017 it became the world's first exclusively tribal Deemed University. It holds Special Consultative Status with UN ECOSOC and won the UNESCO International Literacy Prize in 2022.",
  credentials: [
    "Deemed University · 2017",
    "UN ECOSOC Special Consultative Status",
    "UNESCO International Literacy Prize · 2022",
    "World's first exclusively tribal university",
  ],
  stats: [
    { count: 80000, suffix: "", label: "Indigenous students" },
    { count: 62, suffix: "", label: "Tribal groups" },
    { count: 5000, suffix: "+", label: "Sports persons" },
    { count: 2, suffix: "", label: "Guinness Records" },
  ] as Stat[],
};

export const founder = {
  name: "Dr. Achyuta Samanta",
  role: "Founder · KIIT, KISS & KIMS",
  bio: [
    "Dr. Samanta began teaching at twenty-two and, with an initial sum of ₹5,000, established KIIT in 1992. Alongside it he founded KISS, a fully free residential institution for indigenous children, and later the Kalinga Institute of Medical Sciences with a 2,600-bed teaching hospital.",
    "A former Member of Parliament, he remains known for a modest life devoted to education, healthcare and social development.",
  ],
  awards: [
    {
      year: "2024",
      title: "Iconic Healthcare Leader & Lifetime Achievement Award",
    },
    {
      year: "2025",
      title: "Gurudev Kalicharan Brahma Award Honour",
    },
    {
      year: "—",
      title: "Presidential Medal, City University of New York",
    },
  ],
  facts: [
    { value: "₹5,000", label: "The sum he founded KIIT with" },
    { value: "3", label: "Institutions: KIIT, KISS & KIMS" },
    { value: "67", label: "Honorary doctorates & awards" },
    { value: "2019–24", label: "MP, Kandhamal" },
  ],
};

export const lab = {
  intro:
    "IoT Lab at KIIT School of Computer Engineering is a community of 140+ creators, designers and engineers who ship real apps, wire real hardware and run campus-wide events like Encode, Innovance and GreyHat.",
  stats: [
    { count: 140, suffix: "+", label: "Members" },
    { count: 29, suffix: "", label: "Leadership roles" },
    { count: 20, suffix: "+", label: "Events hosted" },
    { count: 750, suffix: "+", label: "GreyHat registrations" },
  ] as Stat[],
  techDomains: [
    { number: "01", name: "Internet of Things", detail: "Sensors, embedded systems and connected hardware." },
    { number: "02", name: "Machine Learning", detail: "Models, data and intelligent systems." },
    { number: "03", name: "App Development", detail: "Products people actually open every day." },
    { number: "04", name: "Web Development", detail: "Fast, accessible interfaces and platforms." },
    { number: "05", name: "Cyber Security", detail: "Offensive and defensive security research." },
    { number: "06", name: "Competitive Programming", detail: "Algorithms under pressure." },
  ],
  nonTechDomains: [
    { number: "01", name: "Administration", detail: "Operations, logistics and the backbone of every event." },
    { number: "02", name: "Marketing", detail: "Outreach, sponsorships and campaigns." },
    { number: "03", name: "Graphic Design", detail: "Identity, posters and visual systems." },
    { number: "04", name: "Content Writing", detail: "Storytelling, copy and event communications." },
    { number: "05", name: "Video & Photography", detail: "Documenting the work and the people behind it." },
  ],
};

export type Edition = {
  id: string;
  edition: string;
  title: string;
  description: string;
  stats: { value: string; label: string }[];
  accent: string;
};

export const editions: Edition[] = [
  {
    id: "1.0",
    edition: "1.0",
    title: "A Multi-Domain Beginning",
    description:
      "Two days of technical and non-technical activities across nine domains, including App Development, Web Development, Cybersecurity and IoT.",
    stats: [
      { value: "450+", label: "Attendees" },
      { value: "9", label: "Domains" },
      { value: "2", label: "Days" },
    ],
    accent: "#E10600",
  },
  {
    id: "2.0",
    edition: "2.0",
    title: "Tech Events & a Headline Speaker",
    description:
      "A two-day programme of tech events and speaker sessions, headlined by Striver on coding practices, career guidance and the latest in tech.",
    stats: [
      { value: "500+", label: "Participants" },
      { value: "1", label: "Headline speaker" },
      { value: "2", label: "Days" },
    ],
    accent: "#1E5BFF",
  },
  {
    id: "4.0",
    edition: "4.0",
    title: "Technology Meets Entrepreneurship",
    description:
      "A full technical conference connecting emerging ideas with hands-on problem-solving, featuring speakers Zeeshan S and Naman Vid.",
    stats: [
      { value: "400+", label: "Participants" },
      { value: "2", label: "Speakers" },
      { value: "2", label: "Days" },
    ],
    accent: "#FFD400",
  },
];

export const legacyCallout = {
  label: "Innovance 4.0",
  quote:
    "From a 450+ attendee fest to a full conference of workshops, hackathons and industry speakers.",
};

export type Pillar = {
  title: string;
  description: string;
  icon: "timer" | "music" | "gamepad" | "laugh";
  accent: string;
};

export const pillars: Pillar[] = [
  {
    title: "Hackathon",
    description: "Two on-ground rounds and an online final. Build, break, build again.",
    icon: "timer",
    accent: "#E10600",
  },
  {
    title: "DJ Night",
    description: "Day one closes with a DJ set on campus.",
    icon: "music",
    accent: "#1E5BFF",
  },
  {
    title: "Game Dev / Guest Speaker",
    description: "Day two opens with a Game Dev event or a guest speaker.",
    icon: "gamepad",
    accent: "#FFD400",
  },
  {
    title: "Comedy Night",
    description: "The two-day programme closes with a stand-up comedian.",
    icon: "laugh",
    accent: "#F3F5FA",
  },
];

export const eventFacts = [
  { label: "Event dates", value: "9 & 10 January 2027" },
  { label: "Venue", value: "KIIT University, Bhubaneswar" },
  { label: "Organised by", value: "IoT Lab, School of Computer Engineering" },
  { label: "Format", value: "Hackathon · DJ night · Game Dev / Speaker · Comedy" },
];

export const innovanceFacts = [
  { label: "Edition", value: "05" },
  { label: "Dates", value: "9–10 Jan 2027" },
  { label: "Venue", value: "KIIT University" },
  { label: "Format", value: "2 days · 4 acts" },
];

export type ProgrammeBlock = {
  time: string;
  title: string;
  description: string;
  tag?: string;
};

export type ProgrammeDay = {
  day: string;
  weekday: string;
  date: string;
  accent: string;
  summary: string;
  blocks: ProgrammeBlock[];
  footer?: string;
};

export const programmeDays: ProgrammeDay[] = [
  {
    day: "Day 01",
    weekday: "Saturday",
    date: "9 January 2027",
    accent: "#E10600",
    summary: "Hackathon first. DJ night to close.",
    blocks: [
      {
        time: "11:00–12:00",
        title: "Opening performances",
        description:
          "Dance and campus performances warm up the crowd before the build begins.",
        tag: "Provisional",
      },
      {
        time: "12:00–18:30",
        title: "Hackathon",
        description:
          "Two on-ground rounds with a 30-minute break at 14:00. The third round moves online.",
        tag: "Day 1 · Part 1",
      },
      {
        time: "Evening",
        title: "DJ night",
        description: "Day one closes with a DJ set on campus.",
        tag: "Day 1 · Part 2",
      },
    ],
  },
  {
    day: "Day 02",
    weekday: "Sunday",
    date: "10 January 2027",
    accent: "#1E5BFF",
    summary: "Game Dev or a guest speaker, then comedy.",
    blocks: [
      {
        time: "First half",
        title: "Game Dev event / Guest speaker",
        description:
          "The first half of day two is built around a Game Dev event or a guest speaker session.",
        tag: "Timings TBA",
      },
      {
        time: "Second half",
        title: "Comedian",
        description: "The two-day programme closes with a stand-up comedy set.",
        tag: "Closing act",
      },
    ],
    footer: "Day-two timings will be confirmed closer to the event.",
  },
];

export const hackathonRounds = [
  {
    round: "Round 01",
    mode: "On-ground",
    time: "12:00–14:00",
    note: "First build sprint",
  },
  {
    round: "Break",
    mode: "30 minutes",
    time: "14:00–14:30",
    note: "Reset and recharge",
  },
  {
    round: "Round 02",
    mode: "On-ground",
    time: "15:00–18:30",
    note: "Second build sprint",
  },
  {
    round: "Round 03",
    mode: "Online",
    time: "Date TBA",
    note: "Final round",
  },
] as const;

export const programmeNote =
  "The run of show is provisional. Final timings will be shared with registered teams and partners. Event dates are confirmed for 9 & 10 January 2027.";

export type RecentEvent = {
  name: string;
  metric: string;
  description: string;
  accent: string;
  icon: "code" | "shield" | "lightbulb" | "globe" | "git";
  featured?: boolean;
};

export const recentEvents: RecentEvent[] = [
  {
    name: "Encode 5.0 × Zenith Cup",
    metric: "350+ registrations",
    description:
      "Competitive programming at Campus 25: coding challenges, debugging and DSA under pressure.",
    accent: "#E10600",
    icon: "code",
  },
  {
    name: "GreyHat",
    metric: "750+ registrations",
    description:
      "Live app reverse-engineering, LLM hacking, a JPMorgan security talk and a multi-track Capture the Flag.",
    accent: "#1E5BFF",
    icon: "shield",
    featured: true,
  },
  {
    name: "Ideathon",
    metric: "₹50,000 prize pool",
    description:
      "From problem discovery to final pitches before WhySchool judges, with O-Hub incubation on offer.",
    accent: "#FFD400",
    icon: "lightbulb",
  },
  {
    name: "E-MUN",
    metric: "₹50,000 prize pool",
    description:
      "Model United Nations reimagined for tech and entrepreneurship: teams debate ideas and develop startup concepts, with incubation at O-Hub (Startup Odisha).",
    accent: "#F3F5FA",
    icon: "globe",
  },
  {
    name: "Hacktoberfest '25",
    metric: "350+ registrations",
    description:
      "An online open-source drive focused on code fixes, overlooked issues and project maintenance, sharpening real-world debugging skills.",
    accent: "#E10600",
    icon: "git",
  },
];

export const labNumbers = [
  { value: "750+", label: "GreyHat" },
  { value: "350+", label: "Encode 5.0" },
  { value: "350+", label: "Hacktoberfest '25" },
  { value: "400", label: "Innovance 4.0" },
];

export type SponsorReason = {
  number: string;
  title: string;
  description: string;
};

export const sponsorReasons: SponsorReason[] = [
  {
    number: "01",
    title: "Extensive Student Reach",
    description:
      "Connect with 6,000+ students on campus at KIIT, the top-ranked self-financing institution in India.",
  },
  {
    number: "02",
    title: "Amplified Social Presence",
    description:
      "Exposure to nearly 1,00,000 daily viewers with every post across our social media.",
  },
  {
    number: "03",
    title: "A Proven Track Record",
    description:
      "IoT Lab's long association with KIIT has delivered 20+ successful events and campus-wide recognition.",
  },
  {
    number: "04",
    title: "Prestigious Brand Alignment",
    description:
      "Align with KIIT, a two-time recipient of the Institution of Eminence (IoE) ranking by ARIIA.",
  },
  {
    number: "05",
    title: "Prominent Recognition",
    description:
      "Recognition and advertising across every event and programme leading up to the main event.",
  },
];

export const sponsorProof = [
  { value: "6,000+", label: "Students reached" },
  { value: "1,00,000", label: "Daily viewers" },
  { value: "20+", label: "Events delivered" },
  { value: "×2", label: "IoE ranking" },
];

export type Tier = {
  id: string;
  name: string;
  price: string;
  role: string;
  description: string;
  example: string;
  accent: string;
  featured?: boolean;
};

export const primaryTiers: Tier[] = [
  {
    id: "platinum",
    name: "Platinum",
    price: "₹2,00,000",
    role: "Title Partner",
    description: "Your brand name comes first in the event title.",
    example: "“XYZ presents Innovance 5.0”",
    accent: "#E7EBF2",
    featured: true,
  },
  {
    id: "diamond",
    name: "Diamond",
    price: "₹1,00,000",
    role: "Co-Presenter",
    description: "Your brand is named co-presenter, right after the title.",
    example: "“XYZ presents Innovance 5.0, co-presented by ABC, PQR…”",
    accent: "#1E5BFF",
  },
  {
    id: "gold",
    name: "Gold",
    price: "₹50,000",
    role: "Associate Sponsor",
    description: "Your brand is named the official Associate Sponsor.",
    example: "“…co-presented by ABC, in association with DEF”",
    accent: "#FFD400",
  },
];

export const primaryBenefits = [
  "A dedicated social media post for your brand",
  "An announcement post plus a post promoting your products",
  "On-ground announcements throughout the event",
  "Your logo on digital hoardings across the campus",
];

export type SecondaryTier = {
  name: string;
  price: string;
  accent: string;
};

export const secondaryTiers: SecondaryTier[] = [
  { name: "Class A", price: "₹25,000", accent: "#E10600" },
  { name: "Class B", price: "₹20,000", accent: "#1E5BFF" },
  { name: "Class C", price: "₹15,000", accent: "#FFD400" },
  { name: "Class D", price: "₹10,000", accent: "#F3F5FA" },
];

export const secondaryBenefits = [
  "Event partner designation based on contribution and goodies provided",
  "A social media post dedicated to each type of sponsor",
  "An announcement post promoting your products or initiatives",
  "Stories tagging your brand, with possible additional posts",
];

export const otherOptions = [
  { name: "Web & Media Sponsor", icon: "globe" },
  { name: "Hospitality Sponsor", icon: "hotel" },
  { name: "Printing Sponsor", icon: "printer" },
  { name: "Merchandise Sponsor", icon: "shirt" },
] as const;

export const contacts = [
  {
    role: "President",
    name: "Priyanshu",
    phone: "+91 70037 64065",
    href: "tel:+917003764065",
  },
  {
    role: "Lab Coordinator",
    name: "Sumedha",
    phone: "+91 93474 99653",
    href: "tel:+919347499653",
  },
  {
    role: "Admin Coordinator",
    name: "Chun",
    phone: "+91 73260 49341",
    href: "tel:+917326049341",
  },
  {
    role: "Tech Coordinator",
    name: "Jagadish",
    phone: "+91 91243 47346",
    href: "tel:+919124347346",
  },
  {
    role: "Non Tech Coordinator",
    name: "Om",
    phone: "+91 93159 72261",
    href: "tel:+919315972261",
  },
  {
    role: "Tech Coordinator",
    name: "Sai Suman",
    phone: "+91 78949 68267",
    href: "tel:+917894968267",
  },
  {
    role: "Events & Ideation Coordinator",
    name: "Aadyaaa",
    phone: "+91 87576 61266",
    href: "tel:+918757661266",
  },
] as const;

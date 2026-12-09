export const site = {
  name: "Innovance",
  edition: "5.0",
  org: "IoT Lab · KIIT",
  kicker: "An IoT Lab Event",
  brochure: "Event Brochure",
  tagline: "Make something real.",
  description:
    "Innovance 5.0 is the flagship event of IoT Lab, KIIT — two days of building, shipping and showing up at KIIT University, Bhubaneswar on 9–10 January 2027.",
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
  { href: "/#experience", label: "Prizes", index: "04" },
  { href: "/#packages", label: "Partners", index: "05" },
  { href: "/#contact", label: "Contact", index: "06" },
  { href: "/kiit", label: "KIIT", index: "07" },
] as const;

export const ticker = [
  "INNOVANCE 5.0",
  "9—10 JANUARY 2027",
  "HACKATHON · GAME DEV · EDM NIGHT · SOCIAL NIGHT",
  "PASSES ₹259",
  "900+ PARTICIPANTS",
  "KIIT UNIVERSITY, BHUBANESWAR",
] as const;

export type Stat = {
  label: string;
  count?: number;
  suffix?: string;
  value?: string;
};

export const credibility: Stat[] = [
  { count: 900, suffix: "+", label: "Expected participants" },
  { value: "₹30,000", label: "Winner's prize" },
  { count: 140, suffix: "+", label: "IoT Lab members" },
  { count: 20, suffix: "+", label: "Events hosted" },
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
  established: "05 December 2016",
  intro:
    "IoT Lab began on 5 December 2016 as a research room in KIIT's School of Computer Engineering. Today it is a 140+ member community shipping apps, hardware, security research and campus-wide events.",
  founders: [
    { name: "Prof. Ashutosh Behura", role: "Founding faculty" },
    { name: "Prof. Sankalp Nayak", role: "Founding faculty" },
  ],
  affiliation: "Centre of Excellence · School of Computer Engineering, KIIT",
  stats: [
    { count: 140, suffix: "+", label: "Members" },
    { count: 11, suffix: "", label: "Domains" },
    { count: 20, suffix: "+", label: "Events hosted" },
    { count: 750, suffix: "+", label: "GreyHat registrations" },
  ] as Stat[],
  techDomains: [
    { number: "01", name: "Internet of Things", detail: "Sensors, boards and connected hardware." },
    { number: "02", name: "Machine Learning", detail: "Models, data and intelligent systems." },
    { number: "03", name: "App Development", detail: "Products people open every day." },
    { number: "04", name: "Web Development", detail: "Fast, accessible interfaces and platforms." },
    { number: "05", name: "Cyber Security", detail: "Offence, defence and security research." },
    { number: "06", name: "Competitive Programming", detail: "Algorithms under pressure." },
  ],
  nonTechDomains: [
    { number: "01", name: "Administration", detail: "Operations and event logistics." },
    { number: "02", name: "Marketing", detail: "Outreach, partnerships and campaigns." },
    { number: "03", name: "Graphic Design", detail: "Identity, posters and visual systems." },
    { number: "04", name: "Content Writing", detail: "Storytelling and event communications." },
    { number: "05", name: "Video & Photography", detail: "Documenting the work and the people." },
  ],
};

export const story = {
  kicker: "The story",
  headline: "A degree shows what you studied. Innovance shows what you can build.",
  intro:
    "Born in a KIIT computer-engineering lab in 2016, Innovance has grown into the campus stage where students turn what they know into something they can point to.",
  chapters: [
    {
      number: "01",
      title: "The gap",
      body: "Students leave with transcripts, not proof — and a gap between what they can build and what hiring teams can see. Innovance closes it with real builds, real deadlines and real feedback.",
    },
    {
      number: "02",
      title: "The lab",
      body: "IoT Lab opened its doors in 2016. What began as a research room in the School of Computer Engineering is now 140+ builders across 11 domains.",
    },
    {
      number: "03",
      title: "The stage",
      body: "Once a year the lab throws the doors open: two days of hackathons, game dev, music and the people doing the hiring.",
    },
  ],
};

export const objectives = [
  {
    title: "A resume that gets read",
    detail: "Turn projects and skills into a story recruiters stop for.",
  },
  {
    title: "Interview practice",
    detail: "Face real questions from mentors, alumni and hiring teams.",
  },
  {
    title: "Open-source proof",
    detail: "Make a contribution that lives beyond the weekend.",
  },
  {
    title: "AI, hands-on",
    detail: "Build something useful with the tools reshaping every industry.",
  },
  {
    title: "An AI career session",
    detail: "Where AI is taking hiring — and how to get there.",
  },
];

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
    title: "A multi-domain beginning",
    description:
      "Two days of technical and non-technical activity across nine domains — app dev, web, security and IoT.",
    stats: [
      { value: "450+", label: "Attendees" },
      { value: "9", label: "Domains" },
      { value: "2", label: "Days" },
    ],
    accent: "#f43a2f",
  },
  {
    id: "2.0",
    edition: "2.0",
    title: "Tech events & a headline speaker",
    description:
      "A two-day programme of tech events and speaker sessions, headlined by Striver on coding and careers.",
    stats: [
      { value: "500+", label: "Participants" },
      { value: "1", label: "Headline speaker" },
      { value: "2", label: "Days" },
    ],
    accent: "#ffc93c",
  },
  {
    id: "4.0",
    edition: "4.0",
    title: "Technology meets entrepreneurship",
    description:
      "A full technical conference connecting emerging ideas with hands-on problem-solving and industry speakers.",
    stats: [
      { value: "400+", label: "Participants" },
      { value: "2", label: "Speakers" },
      { value: "2", label: "Days" },
    ],
    accent: "#2f63ff",
  },
];

export const legacyCallout = {
  label: "Innovance 4.0",
  quote:
    "From a 450-person campus fest to a two-day stage for builders, speakers and performers.",
};

export type Pillar = {
  title: string;
  description: string;
  icon: "timer" | "music" | "gamepad" | "laugh";
  accent: string;
  venue: string;
};

export const pillars: Pillar[] = [
  {
    title: "Hackathon",
    description: "Two rounds, one weekend, a working build.",
    icon: "timer",
    accent: "#f43a2f",
    venue: "Campus 17 · 9 classrooms",
  },
  {
    title: "Game Dev + Speaker",
    description: "A game jam and a conversation with people who ship.",
    icon: "gamepad",
    accent: "#ffc93c",
    venue: "Lecture halls C-011–013",
  },
  {
    title: "EDM Night",
    description: "Day one ends loud at the indoor stadium.",
    icon: "music",
    accent: "#2f63ff",
    venue: "Campus 13 · Indoor Stadium",
  },
  {
    title: "Social Night",
    description: "Day two closes with Inder Sahani and one last night.",
    icon: "laugh",
    accent: "#f6f1e6",
    venue: "Campus 6 · Auditorium",
  },
];

export const eventFacts = [
  { label: "Passes", value: "₹259" },
  { label: "Winner's prize", value: "₹30,000" },
  { label: "Expected crowd", value: "900+" },
  { label: "Judged by", value: "IoT Lab + tech sponsors" },
];

export type ProgrammeBlock = {
  time: string;
  title: string;
  description: string;
  tag?: string;
  venue?: string;
};

export type ProgrammeDay = {
  day: string;
  weekday: string;
  date: string;
  accent: string;
  venue: string;
  summary: string;
  blocks: ProgrammeBlock[];
  footer?: string;
};

export const programmeDays: ProgrammeDay[] = [
  {
    day: "Day 01",
    weekday: "Saturday",
    date: "9 January 2027",
    accent: "#f43a2f",
    venue: "Campus 17 Auditorium · 9 classrooms",
    summary: "Build first. EDM after.",
    blocks: [
      {
        time: "09:00",
        title: "Arrival & check-in",
        description: "Doors open at Campus 17.",
        tag: "Campus 17",
      },
      {
        time: "10:00",
        title: "Opening & performances",
        description: "The fifth edition opens with campus performances.",
        tag: "Performances 10:15",
        venue: "Auditorium",
      },
      {
        time: "11:00",
        title: "Hackathon · Round 01",
        description: "Teams get the problem statement and start building.",
        tag: "2 hours",
        venue: "9 classrooms",
      },
      {
        time: "13:00",
        title: "Lunch",
        description: "Food, reset, and a 30-minute buffer before round two.",
        tag: "60 min",
      },
      {
        time: "14:30",
        title: "Hackathon · Round 02",
        description: "The main build sprint. Mentors move between rooms.",
        tag: "2h 45m",
        venue: "9 classrooms",
      },
      {
        time: "17:15",
        title: "Buffer",
        description: "Reset before the evening programme moves to Campus 13.",
        tag: "30 min",
      },
      {
        time: "18:00",
        title: "EDM Night",
        description: "Day one closes with a DJ set on campus.",
        tag: "Campus 13",
        venue: "Indoor Stadium",
      },
      {
        time: "19:30",
        title: "Wrap-up",
        description: "Campus winds down. See you on day two.",
        tag: "to 20:30",
      },
    ],
    footer: "Timings provisional.",
  },
  {
    day: "Day 02",
    weekday: "Sunday",
    date: "10 January 2027",
    accent: "#2f63ff",
    venue: "Lecture Halls C-011 · C-012 · C-013",
    summary: "Game dev, careers, prizes, then one last night.",
    blocks: [
      {
        time: "09:00",
        title: "Arrival & check-in",
        description: "Doors open at the lecture halls.",
        tag: "Lecture halls",
      },
      {
        time: "10:15",
        title: "Opening",
        description: "Day two begins with a short welcome.",
        tag: "15 min",
      },
      {
        time: "10:30",
        title: "Game Dev + Guest Speaker",
        description:
          "A hands-on game dev event and a speaker session on building a career in tech.",
        tag: "to 14:00",
        venue: "C-011–013",
      },
      {
        time: "14:15",
        title: "Lunch & pass distribution",
        description: "Lunch is served while event passes are distributed.",
        tag: "to 16:00",
      },
      {
        time: "16:00",
        title: "Operations & Management",
        description: "A session on running projects, teams and ideas.",
        tag: "30 min",
      },
      {
        time: "17:00",
        title: "Prize distribution",
        description: "Winners, certificates and sponsor internships.",
        tag: "30 min",
      },
      {
        time: "18:00",
        title: "Social Night",
        description: "Inder Sahani closes the fifth edition.",
        tag: "Campus 6",
        venue: "Auditorium",
      },
      {
        time: "20:30",
        title: "Wrap-up",
        description: "That's a wrap on Innovance 5.0.",
        tag: "End",
      },
    ],
    footer: "Timings provisional.",
  },
];

export const hackathonRounds = [
  {
    round: "Round 01",
    mode: "On-ground",
    time: "11:00–13:00",
    note: "Problem drop + first build",
  },
  {
    round: "Break",
    mode: "Lunch + buffer",
    time: "13:00–14:30",
    note: "Reset, eat, recharge",
  },
  {
    round: "Round 02",
    mode: "On-ground",
    time: "14:30–17:15",
    note: "Final build sprint",
  },
] as const;

export const programmeNote =
  "The run of show is provisional. Final timings will be shared with registered teams. Dates are confirmed: 9–10 January 2027.";

export const experience = {
  kicker: "The payoff",
  headline: "Leave with proof.",
  intro:
    "A weekend should change what is on your resume. Innovance is built to send you home with something you can show — and someone you met.",
  prize: {
    value: "₹30,000",
    label: "Winner's prize",
    note: "Plus a certificate and internship opportunities with sponsoring teams.",
  },
  rewards: [
    {
      title: "₹30,000 prize",
      detail: "Awarded to the winning participant on day two.",
    },
    {
      title: "Certificate",
      detail: "A verified record of the build and the result.",
    },
    {
      title: "Internships",
      detail: "Opportunities with the tech sponsors in the room.",
    },
    {
      title: "A portfolio piece",
      detail: "Something real to show, not just a line on LinkedIn.",
    },
  ],
  judging: "Judged by the IoT Lab tech team and tech sponsors.",
};

export const guest = {
  name: "Inder Sahani",
  role: "Stand-up comedian",
  note: "Invited guest · Social Night, day two",
  manager: "Nikhil Khatreja",
  managerPhone: "73032 89527",
  managerHref: "tel:+917303289527",
};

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
    description: "Competitive programming at Campus 25, built for speed.",
    accent: "#f43a2f",
    icon: "code",
  },
  {
    name: "GreyHat",
    metric: "750+ registrations",
    description: "Reverse engineering, LLM hacking and a multi-track CTF.",
    accent: "#2f63ff",
    icon: "shield",
    featured: true,
  },
  {
    name: "Ideathon",
    metric: "₹50,000 prize pool",
    description: "Idea to pitch before WhySchool judges, with O-Hub incubation.",
    accent: "#ffc93c",
    icon: "lightbulb",
  },
  {
    name: "E-MUN",
    metric: "₹50,000 prize pool",
    description: "Model UN meets startup thinking: debate, build, pitch.",
    accent: "#f6f1e6",
    icon: "globe",
  },
  {
    name: "Hacktoberfest '25",
    metric: "350+ registrations",
    description: "An open-source drive for real fixes to real projects.",
    accent: "#f43a2f",
    icon: "git",
  },
];

export const labNumbers = [
  { value: "750+", label: "GreyHat" },
  { value: "350+", label: "Encode 5.0" },
  { value: "350+", label: "Hacktoberfest '25" },
  { value: "900+", label: "Innovance 5.0" },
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
    accent: "#f43a2f",
    featured: true,
  },
  {
    id: "diamond",
    name: "Diamond",
    price: "₹1,00,000",
    role: "Co-Presenter",
    description: "Your brand is named co-presenter, right after the title.",
    example: "“XYZ presents Innovance 5.0, co-presented by ABC…”",
    accent: "#2f63ff",
  },
  {
    id: "gold",
    name: "Gold",
    price: "₹50,000",
    role: "Associate Sponsor",
    description: "Your brand is named the official Associate Sponsor.",
    example: "“…in association with DEF”",
    accent: "#ffc93c",
  },
];

export const primaryBenefits = [
  "A dedicated social media post for your brand",
  "An announcement post plus a product post",
  "On-ground announcements throughout the event",
  "Your logo on digital hoardings across campus",
];

export type SecondaryTier = {
  name: string;
  price: string;
  accent: string;
};

export const secondaryTiers: SecondaryTier[] = [
  { name: "Class A", price: "₹25,000", accent: "#f43a2f" },
  { name: "Class B", price: "₹20,000", accent: "#2f63ff" },
  { name: "Class C", price: "₹15,000", accent: "#ffc93c" },
  { name: "Class D", price: "₹10,000", accent: "#f6f1e6" },
];

export const secondaryBenefits = [
  "Event partner designation based on contribution and goodies",
  "A social media post dedicated to each sponsor",
  "An announcement post promoting your products",
  "Stories tagging your brand, with possible extra posts",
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

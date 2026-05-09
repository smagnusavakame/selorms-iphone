// All site content lives here. Edit this file to update the site.

export const profile = {
  fullName: "Selorm Magnus-Avakame",
  shortName: "Selorm",
  email: "smagnus1@stanford.edu",
  emailPersonal: "smagnusavakame1@gmail.com",
  home: "Accra, Ghana",
  school: "Stanford University",
  classOf: "Class of 2028",
  major: "CS (AI track) + Symbolic Systems",
  minors: "Economics, Earth Systems",
  dorm: "Ujamaa Hall",
  pronouns: "he/him",
  tagline: "Building at the intersection of AI, climate, and people.",
  bio: `I'm a sophomore at Stanford studying CS and Symbolic Systems, with minors in Economics and Earth Systems. I'm a Leland Scholar and a 2026 Cardinal Quarter fellow at the Haas Center for Public Service. My long-term goal is to launch a climate-tech startup at the intersection of AI, ML, and HCI.

I came to Stanford from Presbyterian Boys Secondary School in Ghana, where I tracked General Arts. The jump from a fixed track to an open curriculum still feels like Plato's cave — every quarter I find a new shadow on the wall and chase it.

Outside of class I'm a football (soccer) obsessive, an amateur photographer, and someone who learned to swim for the first time at Stanford. I tutor with UpChieve, review college essays for students back home, and care a lot about education as liberation.`,
  socials: {
    linkedin: "https://www.linkedin.com/in/selorm-magnus-avakame",
    github: "https://github.com/",
    instagram: "https://www.instagram.com/",
    x: "https://x.com/",
  },
};

export type App = {
  id: string;
  name: string;
  href: string;
  // Tailwind gradient classes for the icon background
  bg: string;
  // Inline SVG icon — we draw these ourselves (no copyrighted Apple glyphs)
  glyph:
    | "photos"
    | "notes"
    | "contacts"
    | "projects"
    | "experience"
    | "awards"
    | "music"
    | "findmy";
};

export const apps: App[] = [
  {
    id: "photos",
    name: "Photos",
    href: "/photos",
    bg: "bg-white",
    glyph: "photos",
  },
  {
    id: "notes",
    name: "Notes",
    href: "/notes",
    bg: "bg-gradient-to-b from-[#FFE27A] to-[#F5C518]",
    glyph: "notes",
  },
  {
    id: "contacts",
    name: "Contacts",
    href: "/contacts",
    bg: "bg-gradient-to-b from-[#F5F5F7] to-[#D1D1D6]",
    glyph: "contacts",
  },
  {
    id: "projects",
    name: "Projects",
    href: "/projects",
    bg: "bg-gradient-to-b from-[#34C759] to-[#1F9D3F]",
    glyph: "projects",
  },
  {
    id: "experience",
    name: "Experience",
    href: "/experience",
    bg: "bg-gradient-to-b from-[#0A84FF] to-[#0040DD]",
    glyph: "experience",
  },
  {
    id: "awards",
    name: "Awards",
    href: "/awards",
    bg: "bg-gradient-to-b from-[#FF9F0A] to-[#E07A00]",
    glyph: "awards",
  },
  {
    id: "music",
    name: "Music",
    href: "/music",
    bg: "bg-gradient-to-b from-[#FF375F] to-[#A8123A]",
    glyph: "music",
  },
  {
    id: "findmy",
    name: "Find Me",
    href: "/findmy",
    bg: "bg-gradient-to-b from-[#5AC8FA] to-[#0A84FF]",
    glyph: "findmy",
  },
];

// ---------- Projects ----------
export type Project = {
  title: string;
  role: string;
  period: string;
  blurb: string;
  stack?: string[];
  link?: string;
};

export const projects: Project[] = [
  {
    title: "Drop It Off",
    role: "Co-builder · Digits Agency",
    period: "Accra, Ghana",
    blurb:
      "A mobile app that connects households with plastic-waste pickup. Built the maps, the auth, and the pickup-scheduling flow.",
    stack: ["React Native", "Firebase", "Google Maps SDK"],
  },
  {
    title: "Plastic-to-Desks",
    role: "Volunteer · Mckingtorch Africa",
    period: "Dansoman, Ghana",
    blurb:
      "Helped upcycle plastic waste into 100+ school desks for under-resourced schools in Greater Accra.",
  },
  {
    title: "Movie Recommender + Booker",
    role: "CS124 · Stanford",
    period: "Winter 2026",
    blurb:
      "A ReAct-pattern agent that recommends films and books tickets, built on top of DSPy. My first end-to-end LLM tool-use project.",
    stack: ["Python", "DSPy", "ReAct"],
  },
  {
    title: "Animal Behavior Across Frameworks",
    role: "SymSys 1 · Stanford",
    period: "Autumn 2025",
    blurb:
      "Analyzed canine learned behavior (sit, fetch) through behaviorist, Bayesian, and ML lenses — three different stories about the same dog.",
  },
  {
    title: "Brain-Friendly Teaching Materials",
    role: "Researcher · Ghana Education Service Summit",
    period: "Pre-Stanford",
    blurb:
      "Presented research on cognitive-load-aware classroom materials at the GES Annual Summit.",
  },
];

// ---------- Experience ----------
export type Experience = {
  org: string;
  role: string;
  period: string;
  blurb: string;
};

export const experiences: Experience[] = [
  {
    org: "Haas Center for Public Service",
    role: "Cardinal Quarter Fellow (2026)",
    period: "Stanford",
    blurb:
      "Selected for Stanford's flagship public-service fellowship, working on community-rooted projects.",
  },
  {
    org: "greehill",
    role: "Summer Tree Data Nerd Intern (applicant)",
    period: "Summer 2026",
    blurb:
      "Applied to greehill's climate-tech / urban-forestry team — LiDAR + ML pipelines for city tree inventories.",
  },
  {
    org: "Digits Agency",
    role: "Mobile Developer",
    period: "Accra, Ghana",
    blurb:
      "Co-built Drop It Off, a Firebase + Google Maps mobile app for plastic-waste pickup.",
  },
  {
    org: "UpChieve",
    role: "Online Tutor (Volunteer)",
    period: "Ongoing",
    blurb:
      "Free 1:1 tutoring for high-schoolers from low-income backgrounds, mostly in math.",
  },
  {
    org: "Mckingtorch Africa",
    role: "Volunteer · Plastic Upcycling",
    period: "Dansoman, Ghana",
    blurb: "Hands-on work turning plastic waste into school furniture.",
  },
];

// ---------- Awards / Recognition ----------
export type Award = {
  title: string;
  org: string;
  year: string;
  blurb?: string;
};

export const awards: Award[] = [
  {
    title: "Leland Scholar",
    org: "Stanford University",
    year: "2024–2028",
    blurb:
      "Stanford's full-need merit-recognition program for first-generation and high-achieving students.",
  },
  {
    title: "Cardinal Quarter Fellowship",
    org: "Haas Center for Public Service",
    year: "2026",
    blurb:
      "Funded summer fellowship for students doing public-service work.",
  },
  {
    title: "Yale Africa Innovation Symposium · IV",
    org: "Yale University",
    year: "2026",
    blurb: "Selected delegate, Tech & AI / Entrepreneurship Innovation Labs.",
  },
];

// ---------- Notes (short essays / thoughts) ----------
export type Note = {
  slug: string;
  title: string;
  date: string;
  preview: string;
  body: string;
};

export const notes: Note[] = [
  {
    slug: "education-as-liberation",
    title: "Education as Liberation",
    date: "Apr 12, 2026",
    preview:
      "What it felt like to choose my own classes for the first time at 18.",
    body: `In Ghana I tracked General Arts at Presbyterian Boys. There were three tracks. You picked one at fourteen. That was the whole menu.

At Stanford the menu has 5,000 courses and you can build your own. I keep coming back to Plato's cave — except the prisoner who gets out doesn't see the sun all at once. They see one new shadow at a time, and each one rearranges what they thought they knew.

That's what every quarter feels like.`,
  },
  {
    slug: "learning-to-swim",
    title: "Learning to Swim",
    date: "Mar 3, 2026",
    preview:
      "I learned to swim at 19. Here's what nobody told me about water.",
    body: `Water doesn't actually want to drown you. It wants to hold you up — but only if you stop trying to climb it.

I spent the first two weeks trying to climb water. Once I stopped, the water did the rest. I think there's a metaphor in there about Stanford too.`,
  },
  {
    slug: "football-twitter-dialect",
    title: "Why Football Twitter Sounds the Way It Does",
    date: "Feb 18, 2026",
    preview:
      "Notes from my PWR research on how algorithms engineer a binary dialect.",
    body: `The "washed or the GOAT" framing isn't just rhetorical. It's a product of two forces: an algorithm that rewards extremity, and a transfer-market economy that needs polarized opinions to fuel content cycles.

Sapir-Whorf gets cited as a punchline now, but Football Twitter is one of the cleanest natural experiments I've seen for it: a vocabulary so binary it shapes how millions of people think about a sport.`,
  },
];

// ---------- Photo widget — what shows on the home screen ----------
// Use a CSS gradient placeholder OR a real photo path under /public.
// To use a real photo: drop it in /public/photos/ and set src to "/photos/yourfile.jpg".
export const featuredPhoto = {
  src: null as string | null, // e.g. "/photos/stanford-dusk.jpg"
  caption: "Memorial Court at golden hour",
  // Fallback gradient when src is null
  fallbackGradient:
    "bg-gradient-to-br from-amber-300 via-rose-400 to-purple-700",
};

// ---------- Music — what I'm listening to ----------
export type Track = {
  title: string;
  artist: string;
  album?: string;
  // hex color for the album art square
  color: string;
};

export const musicData = {
  vibe: "What's on rotation right now",
  nowPlaying: {
    title: "Essence",
    artist: "Wizkid · Tems",
    album: "Made in Lagos",
    color: "#1A4D2E",
  } as Track,
  recent: [
    { title: "Sungba", artist: "Asake", color: "#F59E0B" },
    { title: "Last Last", artist: "Burna Boy", color: "#7C2D12" },
    { title: "Joha", artist: "Asake", color: "#0F766E" },
    { title: "Calm Down", artist: "Rema", color: "#312E81" },
    { title: "Buga", artist: "Kizz Daniel", color: "#9F1239" },
    { title: "Ku Lo Sa", artist: "Oxlade", color: "#1E3A8A" },
  ] as Track[],
  playlists: [
    { name: "Stanford library 2am", count: 47, color: "#1F2937" },
    { name: "Accra summer", count: 89, color: "#EA580C" },
    { name: "Match-day pre-game", count: 23, color: "#15803D" },
    { name: "Long walks home", count: 31, color: "#7C3AED" },
  ],
};

// ---------- Now — what I'm doing right now ----------
export type Now = {
  building: string;
  reading: string;
  listening: string;
};

export const now: Now = {
  building:
    "A course-planning agent for Stanford — natural-language queries over the Bulletin, powered by DSPy and ReAct.",
  reading:
    "The Alignment Problem by Brian Christian. Also CS107 lecture notes, usually at 11pm the night before.",
  listening:
    "Asake's Work of Art on loop. The 'Accra summer' playlist when I need to feel at home.",
};

// ---------- Find Me — where I am and where I've been ----------
export const findMeData = {
  current: {
    label: "Stanford, CA",
    sub: "Ujamaa Hall · Stanford University",
    coords: "37.4275° N, 122.1697° W",
  },
  pins: [
    { name: "Stanford", role: "Now", color: "#8C1515" },
    { name: "Accra, Ghana", role: "Home", color: "#F59E0B" },
    { name: "Decatur, GA", role: "Sometimes", color: "#0EA5E9" },
    { name: "New Haven, CT", role: "YAIS IV, 2026", color: "#1E3A8A" },
  ],
};

// Single source of truth for every word and image on the site.
// To change the portfolio, edit this file only.

export const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (p: string) => `${base}${p}`;

export const site = {
  name: "Zakariya Sayed",
  firstName: "Zakariya",
  lastName: "Sayed",
  role: "Brand & Digital Marketing Manager",
  tagline:
    "I build brands and the operations behind them: strategy, content, websites and marketplaces, from a blank page to orders shipped.",
  email: "imzakiu@gmail.com",
  location: "Mumbai, India",
  linkedin: "https://www.linkedin.com/in/zakariya-sayed-8b61941b2/",
  url: "https://jpwx-dax.github.io/Zakariya/",
  // Drop a square photo at public/photo.jpg and set this to "/photo.jpg".
  photo: "" as string,
};

export type Stat = { value: string; label: string };

export const stats: Stat[] = [
  { value: "6+", label: "years in marketing and operations" },
  { value: "2–3k", label: "chairs a month in Pepperfry orders at Army Industries" },
  { value: "₹50k", label: "Meta Ads budget run for Patanwala" },
  { value: "+40%", label: "social engagement for agency clients" },
];

export type Metric = { value: string; label: string };

export type CaseStudy = {
  slug: string;
  brand: string;
  title: string;
  kind: string; // short category shown on tiles
  role: string;
  period: string;
  context: string; // where the work was done
  tags: string[];
  challenge: string;
  did: string[];
  result: string;
  metrics?: Metric[];
  cover: string;
  slides: { src: string; alt: string; tall?: boolean }[];
  accent: string; // tile colour
  accentText: string;
};

const deck = (folder: string, n: number, brand: string) =>
  Array.from({ length: n }, (_, i) => ({
    src: `/work/${folder}/${String(i + 1).padStart(2, "0")}.webp`,
    alt: `${brand} case study slide ${i + 1}`,
  }));

export const work: CaseStudy[] = [
  {
    slug: "army-industries",
    brand: "Army Industries",
    title: "Taking a 20-year office-chair maker online",
    kind: "Website, catalogue and marketplace",
    role: "Marketing Manager",
    period: "Apr 2023 – Sep 2026",
    context: "Army Industries, Navi Mumbai · office chairs and components",
    tags: ["Website", "Product photography", "Pepperfry", "Procurement"],
    challenge:
      "An established manufacturer with 20+ years of credibility had no real digital storefront, no product catalogue and an online sales channel that needed running day to day.",
    did: [
      "Built and optimised armyindustries.com from scratch, including a buyer's guide and clear enquiry paths.",
      "Set up the Google Business Profile and social media assets.",
      "Shot the product photography and designed the full catalogue myself.",
      "Managed the Pepperfry account (Casacraft and Mintwud): orders, communication and issue resolution.",
      "Pitched new chair models to buyers and negotiated raw-material prices with vendors.",
    ],
    result:
      "A brand that customers could find and buy from online, and a Pepperfry account ordering about 2,000 to 3,000 chairs a month.",
    metrics: [
      { value: "2–3k", label: "chairs a month in Pepperfry orders" },
      { value: "20+", label: "years of brand history brought online" },
    ],
    cover: "/work/army-industries/01.webp",
    slides: deck("army-industries", 7, "Army Industries").filter((_, i) => i !== 1),
    accent: "#5C0B12",
    accentText: "#F7C1C1",
  },
  {
    slug: "inverness",
    brand: "Inverness",
    title: "Making ear piercing feel safe for first-time customers",
    kind: "Social strategy and education",
    role: "Account Manager & Content Strategist",
    period: "Under 6 months",
    context: "DotSyndicate (agency) · Inverness India",
    tags: ["Social strategy", "Testimonials", "Education videos", "Reels and ads"],
    challenge:
      "Parents and first-timers worry about hygiene and pain, so a global piercing brand needed Indian customers to trust it before they visited a store.",
    did: [
      "Owned the social media strategy and messaging across platforms.",
      "Produced testimonial videos with real customers and product-education videos on the sterile piercing system.",
      "Created safety and aftercare content that answered real customer questions.",
      "Shot and edited reels and ran them across organic and paid placements.",
    ],
    result:
      "A brand voice built on education and proof, answering doubts before the purchase decision.",
    cover: "/work/inverness/01.webp",
    slides: deck("inverness", 8, "Inverness"),
    accent: "#CECBF6",
    accentText: "#26215C",
  },
  {
    slug: "hanan-jafry",
    brand: "Hanan Jafry",
    title: "Running a luxury bridal label's Instagram end to end",
    kind: "Content and influencer marketing",
    role: "Account Manager & Content Strategist",
    period: "1 year",
    context: "DotSyndicate (agency) · luxury womenswear",
    tags: ["Content strategy", "Photography", "Reels", "Influencers"],
    challenge:
      "A bridal and festive label whose detail (mirror work, hand embroidery) gets lost in flat product shots needed Instagram to sell the craft.",
    did: [
      "Planned what to shoot, when to post and how to position each piece.",
      "Styled and shot the product photography to show embroidery, fabric movement and silhouette.",
      "Filmed and edited reels, and coordinated influencer features styled to each creator.",
      "Ran posting and scheduling to keep the feed consistent.",
    ],
    result: "One consistent visual identity across photography, video and influencer content.",
    cover: "/work/hanan-jafry/01.webp",
    slides: deck("hanan-jafry", 5, "Hanan Jafry"),
    accent: "#085041",
    accentText: "#E1F5EE",
  },
  {
    slug: "spykar",
    brand: "Spykar",
    title: "Turning the logo into a festival campaign",
    kind: "Campaign concept and design",
    role: "Account Manager & Content Strategist",
    period: "1–2 years",
    context: "DotSyndicate (agency) · team project",
    tags: ["Concept", "Design", "Festive calendar"],
    challenge:
      "Festival greetings from fashion brands all look alike. Spykar needed festive posts that were instantly recognisable as Spykar.",
    did: [
      "Contributed the concept: rework Spykar's own swirl mark into each festival's symbol (a kite string, a bow, a goddess's silhouette).",
      "Designed posts in the series as part of the brand's creative team.",
    ],
    result: "Routine festival greetings became a recurring, ownable brand device.",
    cover: "/work/spykar/01.webp",
    slides: deck("spykar", 6, "Spykar"),
    accent: "#E24B4A",
    accentText: "#FFFFFF",
  },
  {
    slug: "patanwala",
    brand: "Patanwala",
    title: "Keeping a heritage dairy brand fresh on social",
    kind: "Content and campaigns",
    role: "Account Manager & Content Strategist",
    period: "1–2 years",
    context: "DotSyndicate (agency) · dairy since 1949",
    tags: ["Reels", "Seasonal creative", "Paid social", "Influencers"],
    challenge:
      "A 75-year-old dairy brand needed to stay relevant to health-conscious families through the year.",
    did: [
      "Shot and edited reels built on trending audio.",
      "Designed seasonal and festive creative, including the #HealthyWalaChoice value ad (one beer vs three lassis at the same price).",
      "Set up and ran paid social campaigns and coordinated influencer collaborations.",
    ],
    result: "Stronger visual consistency and steady engagement across Instagram and Facebook.",
    cover: "/work/patanwala/01.webp",
    slides: deck("patanwala", 7, "Patanwala"),
    accent: "#FAC775",
    accentText: "#412402",
  },
];

export const getCase = (slug: string) => work.find((w) => w.slug === slug);

export type Job = {
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
};

export const experience: Job[] = [
  {
    company: "PARK[N]PERKS",
    role: "Brand & Marketing Manager",
    period: "Sep 2026 – Oct 2026",
    location: "Mumbai",
    points: [],
  },
  {
    company: "Army Industries",
    role: "Marketing Manager",
    period: "Apr 2023 – Sep 2026",
    location: "Navi Mumbai",
    points: [
      "Built the website, Google Business Profile and full product catalogue from scratch.",
      "Managed the Pepperfry account, about 2,000 to 3,000 chairs a month.",
      "Handled sales pitching, vendor coordination and procurement.",
    ],
  },
  {
    company: "DotSyndicate",
    role: "Account Manager & Content Strategist",
    period: "Mar 2020 – Apr 2023",
    location: "Mumbai",
    points: [
      "Grew client social media engagement by 40% through better targeting and content.",
      "Ran content and influencer campaigns for Spykar, Inverness, Hanan Jafry and Patanwala.",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Marketing", items: ["SEO", "Google Ads", "Meta Ads", "Email and WhatsApp", "Influencer marketing"] },
  { group: "Brand and content", items: ["Brand guidelines", "Content strategy", "Reels", "Product photography", "Canva", "CapCut"] },
  { group: "Operations", items: ["Pepperfry", "E-commerce", "Procurement", "Vendor management", "Customer support"] },
  { group: "Tools", items: ["Google Analytics", "PageSpeed Insights", "Google Business Profile", "Excel", "Microsoft Teams"] },
];

export const education = [
  { title: "MBA, Logistics, Materials & Supply Chain", place: "DY Patil University", year: "2022 – 2024" },
  { title: "B.Com, Business", place: "K V Pendharkar College", year: "2018 – 2021" },
];

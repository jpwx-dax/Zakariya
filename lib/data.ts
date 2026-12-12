// Single source of truth for every word, date and image on the site.
// To change the portfolio, edit this file only.

export const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (p: string) => `${base}${p}`;

export const site = {
  name: "Zakariya Sayed",
  dropWord: "ZAKARIYA",
  role: "Marketing Manager",
  roleLong: "Marketing Manager · Brand, Content & Digital",
  tagline:
    "Six years of building brands end to end: strategy, content, websites, ads and the operations behind them.",
  email: "imzakiu@gmail.com",
  phone: "+91 88284 85298",
  phoneHref: "+918828485298",
  location: "Mumbai, India",
  linkedin: "https://www.linkedin.com/in/zakariya-sayed-8b61941b2/",
  url: "https://zakariya-sayed-portfolio.netlify.app/",
  cv: "/Zakariya-Sayed-CV.pdf",
  // Drop a square photo at public/photo.jpg and set this to "/photo.jpg".
  photo: "" as string,
};

export type Stat = { value: string; label: string };

export type Metric = { value: string; label: string };

export type CaseStudy = {
  slug: string;
  brand: string;
  title: string;
  kind: string;
  role: string;
  period: string;
  context: string;
  tags: string[];
  challenge: string;
  did: string[];
  result: string;
  metrics?: Metric[];
  slides: { src: string; alt: string }[];
  reels?: { id: string; label: string; note: string }[];
  card: string; // card colour in the drop
  cardText: string;
};

const slide = (folder: string, n: number, brand: string) => ({
  src: `/work/${folder}/${String(n).padStart(2, "0")}.webp`,
  alt: `${brand} slide ${n}`,
});
const slides = (folder: string, nums: number[], brand: string) => nums.map((n) => slide(folder, n, brand));

export const work: CaseStudy[] = [
  {
    slug: "army-industries",
    brand: "Army Industries",
    title: "Running the whole marketing function for a 20-year chair maker",
    kind: "Brand, website and sales",
    role: "Marketing Manager & Business Operations",
    period: "Apr 2023 – Sep 2026",
    context: "Army Industries, Navi Mumbai · office chairs",
    tags: ["Website", "Product photography", "Pepperfry", "Email and WhatsApp", "Events"],
    challenge:
      "An established manufacturer with 20+ years of credibility had no real digital storefront, no catalogue, and nobody owning marketing.",
    did: [
      "Owned the full marketing function as sole Marketing Manager, reporting to management.",
      "Built armyindustries.com from scratch, with a chair buyer's guide and enquiry paths.",
      "Shot the product photography and produced the complete catalogue.",
      "Managed Pepperfry as a key B2B account (Casacraft and Mintwud): listings, order coordination with the factory, customer queries and SOPs.",
      "Ran email campaigns and WhatsApp broadcasts, and grew enquiries through SEO, Google Business Profile and social.",
      "Made pitch decks, pitched new models to corporate and retail buyers, and represented the brand at trade shows.",
      "Planned the marketing budget, tracked results in Google Analytics and negotiated with vendors.",
    ],
    result:
      "A brand customers could find, trust and buy from, and a Pepperfry account ordering about 2,000 to 3,000 chairs a month.",
    metrics: [
      { value: "2–3k", label: "chairs a month in Pepperfry orders" },
      { value: "3+", label: "years as sole marketing manager" },
      { value: "20+", label: "years of brand history brought online" },
    ],
    slides: slides("army-industries", [1, 4, 5, 3, 7], "Army Industries"),
    card: "#D4FF3A",
    cardText: "#14141A",
  },
  {
    slug: "inverness",
    brand: "Inverness",
    title: "Making ear piercing feel safe for first-timers",
    kind: "Social strategy",
    role: "Account Manager & Content Strategist",
    period: "During DotSyndicate, 2020 – 2023",
    context: "DotSyndicate (agency) · Inverness India",
    tags: ["Social strategy", "Education videos", "Testimonials", "Paid social"],
    challenge:
      "Parents and first-timers worry about hygiene and pain, so a global piercing brand needed Indian customers to trust it before they walked in.",
    did: [
      "Led the social media strategy and content.",
      "Produced product-education, testimonial and aftercare videos.",
      "Ran the content across organic and paid social.",
    ],
    result: "A brand voice built on education and proof that answers doubts before the purchase.",
    slides: slides("inverness", [1, 4, 5, 3, 6], "Inverness"),
    reels: [
      { id: "CoreBXNjOWL", label: "Let's make piercing easy", note: "Feb 2023" },
    ],
    card: "#B9C6FF",
    cardText: "#14141A",
  },
  {
    slug: "patanwala",
    brand: "Patanwala",
    title: "Keeping a heritage dairy brand fresh, season after season",
    kind: "Meta Ads and content",
    role: "Account Manager & Content Strategist",
    period: "During DotSyndicate, 2020 – 2023",
    context: "DotSyndicate (agency) · dairy since 1949",
    tags: ["Meta Ads", "Reels", "Festive creative", "Influencers"],
    challenge: "A 75-year-old dairy brand needed to stay relevant to health-conscious families all year round.",
    did: [
      "Planned and ran Meta Ads with a budget of around ₹50,000: setup, targeting, creatives, monitoring and optimisation.",
      "Produced reels, festive creatives and value-led ads like #HealthyWalaChoice.",
      "Coordinated influencer collaborations.",
    ],
    result: "Consistent, recognisable content backed by paid campaigns that were tracked and optimised.",
    metrics: [{ value: "₹50k", label: "Meta Ads budget managed" }],
    slides: slides("patanwala", [1, 4, 5, 6, 3], "Patanwala"),
    reels: [
      { id: "Ch9yHjnjemH", label: "Brand reel, shot and edited by me", note: "3.2K likes" },
      { id: "ChkM03XIkox", label: "Outlet sneak peek, shot and edited by me", note: "Aug 2022" },
    ],
    card: "#FFD23F",
    cardText: "#14141A",
  },
  {
    slug: "spykar",
    brand: "Spykar",
    title: "Turning the logo into a festival campaign",
    kind: "Campaign concept",
    role: "Account Manager & Content Strategist",
    period: "During DotSyndicate, 2020 – 2023",
    context: "DotSyndicate (agency) · team project",
    tags: ["Concept", "Design", "Festive calendar"],
    challenge: "Festival posts from fashion brands all look alike. Spykar needed ones that were instantly Spykar.",
    did: [
      "Contributed the concept of reworking Spykar's swirl mark into each festival's symbol.",
      "Designed posts in the series with the brand's creative team.",
    ],
    result: "Routine festival greetings became a recurring, ownable brand device.",
    slides: slides("spykar", [1, 5, 4, 3], "Spykar"),
    card: "#FF8FB8",
    cardText: "#14141A",
  },
  {
    slug: "hanan-jafry",
    brand: "Hanan Jafry",
    title: "Running a luxury bridal label's Instagram",
    kind: "Content and influencers",
    role: "Account Manager & Content Strategist",
    period: "During DotSyndicate, 2020 – 2023",
    context: "DotSyndicate (agency) · luxury womenswear",
    tags: ["Content strategy", "Photography", "Reels", "Influencers"],
    challenge: "Hand embroidery and mirror work get lost in flat product shots. Instagram had to sell the craft.",
    did: [
      "Planned what to shoot, when to post and how to position each piece.",
      "Styled and shot product photography and reels.",
      "Coordinated influencer features styled to each creator.",
    ],
    result: "One consistent visual identity across photography, video and influencers.",
    slides: slides("hanan-jafry", [4, 2, 3], "Hanan Jafry"),
    reels: [
      { id: "Cc9jXpSjAqB", label: "Influencer reel: Noor", note: "29K likes" },
      { id: "Cck1XyBIXeq", label: "Influencer reel: Feeling festive", note: "8K likes" },
      { id: "Cdnva6qgpyz", label: "Influencer reel: zarakhan", note: "3.9K likes" },
      { id: "CjASoPfI0G1", label: "Brand reel: wedding season", note: "1.6K likes" },
      { id: "Ci-I-Akopck", label: "Brand reel: crystal embroidery", note: "Sep 2022" },
      { id: "CcOOi1puYxI", label: "Brand reel: launch teaser", note: "Apr 2022" },
    ],
    card: "#7CE0C3",
    cardText: "#14141A",
  },
];

export const getCase = (slug: string) => work.find((w) => w.slug === slug);

export type Job = { company: string; role: string; period: string; location: string; points: string[] };

export const experience: Job[] = [
  {
    company: "PARK[N]PERKS",
    role: "Brand & Marketing Manager",
    period: "Sep 2026 – Oct 2026",
    location: "Mumbai · fintech app",
    points: [
      "Created the brand identity and 41-page brand guidelines.",
      "Planned a six-platform social media strategy with a launch calendar and five content pillars.",
      "Led website SEO and speed fixes: SEO score 91 → 100, mobile speed 38 → 84, load time ~40s → 3.9s.",
      "Built the CEO's personal brand on LinkedIn, Instagram, Facebook and Threads, and set up a pre-publish quality check.",
    ],
  },
  {
    company: "Army Industries",
    role: "Marketing Manager & Business Operations",
    period: "Apr 2023 – Sep 2026",
    location: "Navi Mumbai · office chairs",
    points: [
      "Sole Marketing Manager: brand, website, content, digital, events and sales support.",
      "Managed Pepperfry as a key B2B account, about 2,000–3,000 chairs a month.",
      "Built the website, catalogue and product photography from scratch.",
    ],
  },
  {
    company: "DotSyndicate",
    role: "Account Manager & Content Strategist",
    period: "Mar 2020 – Apr 2023",
    location: "Mumbai · marketing agency",
    points: [
      "Grew client social engagement by 40% through sharper targeting and content.",
      "Ran Meta Ads, content and influencer campaigns for Patanwala, Inverness, Spykar and Hanan Jafry.",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Brand and strategy", items: ["Brand guidelines", "Positioning", "Tone of voice", "Content calendars"] },
  { group: "Content", items: ["Creative direction", "Product photography", "Reels", "Canva", "CapCut"] },
  { group: "Digital", items: ["Meta Ads", "Google Ads", "Google Analytics", "SEO", "Google Business Profile"] },
  { group: "Business", items: ["Pepperfry", "Pitch decks", "Budgets", "Vendors and agencies", "SOPs"] },
];

export const education = [
  { title: "MBA, Logistics & Supply Chain Management", place: "DY Patil University", year: "2025" },
  { title: "B.Com, Business", place: "K V Pendharkar College", year: "2018 – 2021" },
  { title: "HSC, Commerce", place: "R.D. & S.H. National College", year: "2016 – 2018" },
];

// Cards on the home page and lines in the work list. Case studies plus the UGC page.
export type Tile = { slug: string; brand: string; kind: string; card: string; href: string };
export const tiles: Tile[] = [
  ...work.map((c) => ({ slug: c.slug, brand: c.brand, kind: c.kind, card: c.card, href: `/work/${c.slug}` })),
  { slug: "ugc", brand: "UGC & On Camera", kind: "Model and UGC creator", card: "#FF9F6B", href: "/ugc/" },
];

// Brand films on the UGC page. Each id is a public Google Drive video.
export const ugc = {
  title: "On camera",
  intro: "I model and create UGC for brands: restaurant films, product reels and everyday content that feels real.",
  role: "Model & UGC creator",
  // Screen recordings from the Flipkart app, cropped on the page to hide the app's buttons.
  flipkart: [
    {
      id: "1lkuCE6JNp0hxTkjX-V_W4SRvLld150v1",
      brand: "Flipkart",
      label: "Space glow-up hack",
      badge: "1.7L views",
      crop: { x: 0.0655, y: 0.1089, w: 0.7735, h: 0.634 },
    },
  ],
  films: [
    { id: "1eVmLcojbQ7w9684SdwKUmqj8bexk5em_", brand: "Restaurant campaign", label: "Dining experience" },
    { id: "1eaCD1UFmTUVAzBNoK-q4g-NCL_u4g62B", brand: "Amadeo", label: "Brand film" },
    { id: "1VOrBDvdOlHHiZRB2krFHN0wsPeSDLQMw", brand: "Amadeo", label: "Brand film" },
    { id: "1qL55ra1oAx7z3ydkxeIP_MupEbvHZDpz", brand: "Restaurant campaign", label: "Date night" },
  ],
  // Reels Zakariya shot and edited himself, shown from Instagram.
  // Instagram reels with Zakariya on camera (not shot or planned by him).
  onCam: [
    { id: "Dbp2AtVqMa-", brand: "Physio Mee", label: "Scapular strength", badge: "999 likes" },
  ],
  made: [
    { id: "Ch9yHjnjemH", brand: "Patanwala", label: "How paneer is made", badge: "3.3K likes" },
    { id: "ChkM03XIkox", brand: "Patanwala", label: "Outlet sneak peek" },
  ],
};

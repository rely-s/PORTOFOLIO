export const github = "https://github.com/rely-s";
export const categories = ["AI & Data", "Web", "Mobile", "Research"] as const;
export type Project = {
  slug: string;
  title: string;
  summary: string;
  categories: (typeof categories)[number][];
  tech: string[];
  repo?: string;
  question: string;
  method?: string;
  implementation?: string;
  cover?: string;
  coverSize?: [number, number];
  alt?: string;
};
export const projects: Project[] = [
  {
    slug: "sumbar",
    title: "GIS Kebencanaan Sumatera Barat",
    summary:
      "A web and mobile atlas for exploring disaster risk across West Sumatra.",
    categories: ["Mobile", "Web"],
    tech: ["React Native", "Expo", "MapLibre", "PostGIS", "FastAPI", "React"],
    repo: "GIS-KEBENCANAAN-SUMBAR-MOBILE",
    question:
      "How can a regional map show where a disaster hits while keeping individual districts in view?",
    method:
      "The project combines administrative boundaries with local records of damage and people affected. Each district has a regional code and a center point that places it on the map.",
    implementation:
      "PostGIS stores spatial data. The project pairs a FastAPI backend with a React web interface and a React Native mobile app. The map study above uses the project’s public GeoJSON boundaries. The colors distinguish areas without assigning risk scores.",
    cover: "/atlas.svg",
    alt: "Map study of West Sumatra with Padang marked on the coast",
  },
  {
    slug: "neoma",
    title: "Neoma",
    summary:
      "A web app that groups meeting transcripts by topic and links each quote back to the conversation.",
    categories: ["AI & Data", "Web"],
    tech: ["Next.js", "TypeScript", "Python", "PWA"],
    repo: "Neoma",
    question:
      "How can someone follow a topic that comes up several times in a long meeting?",
    method:
      "Readers can explore a map of related passages, filter by topic and select a quote to read the surrounding discussion in the transcript.",
    implementation:
      "The Next.js app connects to a local Python service. Once a transcript has at least 15 meaningful passages, the user can start topic analysis with a local model. The single-user pilot uses synthetic audio for testing.",
    cover: "/neoma.png",
    coverSize: [1440, 1277],
    alt: "Desktop landing page for Neoma, a meeting analysis app",
  },
  {
    slug: "mori-cafe",
    title: "MORI Café",
    summary:
      "An interactive 3D tour of a fictional Japanese matcha and coffee house.",
    categories: ["Web"],
    tech: ["Next.js", "TypeScript", "Three.js", "React Three Fiber", "WebGL"],
    repo: "Mori-cafe",
    question:
      "How can visitors explore a café on a small screen without losing their sense of direction?",
    method:
      "Visitors can enter the tour from an illustrated overview, jump between six rooms or drag and pinch to explore the space.",
    implementation:
      "The overview and 3D scene share the selected room. Each room has coordinates that guide the camera. A floor plan remains available on devices without WebGL 2.",
    cover: "/mori.jpg",
    alt: "MORI Café homepage with the headline “Find your moment of calm” beside an illustrated café and garden",
  },
  {
    slug: "wise-wallet",
    title: "Wise Wallet",
    summary:
      "A web and Android prototype for tracking spending, setting budgets and planning savings.",
    categories: ["Web", "Mobile"],
    tech: ["Next.js", "Flutter", "Dart"],
    question:
      "How would a change in everyday spending affect a savings goal?",
    method:
      "The prototype pairs a spending overview with budgets, savings goals and simulations so users can try different plans with sample transactions.",
    implementation:
      "The Next.js and Flutter demos keep changes in memory for the current session. Users can reset the sample data and try another scenario without connecting a bank account.",
    cover: "/wise-wallet-blue.webp",
    coverSize: [1586, 992],
    alt: "Wise Wallet spending dashboard on a laptop and savings goal on a phone",
  },
  {
    slug: "sentiment",
    cover: "/sentiment.svg",
    alt: "Speech bubbles expressing positive, neutral and negative opinions",
    title: "Monitoring Sentimen Masyarakat",
    summary:
      "Text analysis of public feedback on government services and policy in Indonesia.",
    categories: ["AI & Data", "Research"],
    tech: ["Python", "NLP"],
    repo: "Monitoring-Sentimen-Masyarakat",
    question:
      "A negative review can say very little about what needs fixing. Which part of a public service is the writer describing?",
    method:
      "The project examines policy topics alongside sentiment in citizen feedback. This brings the subject of each complaint into the analysis.",
    implementation:
      "The repository separates the Python processing code, models, API and web interface.",
  },
  {
    slug: "smart-bk",
    cover: "/smart-bk-mockup.webp",
    coverSize: [1586, 992],
    alt: "Smart BK Care mockup showing the home screen and counseling schedule on two phones",
    title: "Smart BK Care",
    summary:
      "A mobile counseling platform for high school students in West Sumatra.",
    categories: ["Mobile"],
    tech: ["Flutter", "Dart"],
    question:
      "How can students reach a school counselor or report a concern from their phone?",
    method:
      "The app gives counseling, screening and case reporting separate entry points so students can choose how to ask for support.",
    implementation:
      "The Flutter interface uses Minangkabau motifs and respects reduced motion preferences. The app bundles the Merriweather typeface so it stays available offline.",
  },
  {
    slug: "ai-face",
    cover: "/ai-face-live.png",
    coverSize: [1454, 1082],
    alt: "AI-FACE Live Camera in standby with camera settings and facial action units",
    title: "AI-FACE",
    summary:
      "A research tool for studying facial movement in recorded sessions.",
    categories: ["AI & Data", "Research"],
    tech: ["Python", "FACS"],
    question:
      "How can researchers describe changes in facial movement across a video session?",
    method:
      "The Facial Action Coding System (FACS) breaks visible movements into action units. The project records their intensity over time.",
    implementation:
      "Sessions use webcam or local video input. The software writes frame features to JSON Lines and stores a separate session summary.",
  },
  {
    slug: "retail",
    cover: "/retail.svg",
    alt: "A yellow parcel on warehouse shelves",
    title: "Warehouse Retail",
    summary:
      "A data warehouse for studying Indonesian retail sales, payments and returns.",
    categories: ["AI & Data"],
    tech: ["Python", "PostgreSQL", "SQL"],
    repo: "Warehouse-Retail",
    question:
      "How should a sales report account for a payment that arrives later or an item that gets returned?",
    method:
      "The warehouse uses synthetic transactions in rupiah and a Jakarta business calendar to explore these reporting questions.",
    implementation:
      "The Python and PostgreSQL pipeline includes incremental loads. The project documentation covers corrections, replay and validation rules.",
  },
  {
    slug: "sitinjau",
    cover: "/sitinjau.svg",
    alt: "Illustrated mountain road with a truck rounding a bend",
    title: "Sitinjau Lauik Traffic Monitoring",
    summary:
      "Field research on traffic monitoring along the Sitinjau Lauik road.",
    categories: ["Research", "AI & Data"],
    tech: [],
    question:
      "How can observations from the roadside help describe traffic at Sitinjau Lauik?",
  },
  {
    slug: "forecasting",
    cover: "/forecasting.svg",
    alt: "Illustrative sales chart with a dotted line for projected demand",
    title: "Frozen Food Sales Forecasting",
    summary:
      "A study of sales trends and forecast error for frozen food products.",
    categories: ["Research", "AI & Data"],
    tech: ["Trend Moment", "MAPE"],
    question:
      "How closely can a trend fitted to past sales anticipate demand for frozen food?",
    method:
      "The research pairs Trend Moment forecasting with mean absolute percentage error (MAPE) to compare estimates with observed sales.",
  },
];

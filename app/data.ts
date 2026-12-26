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
    slug: "sentiment",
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
    title: "Smart BK Care",
    summary:
      "A mobile counseling platform for high school students in West Sumatra.",
    categories: ["Mobile"],
    tech: ["Dart"],
    repo: "Smart-BK",
    question:
      "How can students reach a school counselor or report a concern from their phone?",
    method:
      "The app gives counseling, screening and case reporting separate entry points so students can choose how to ask for support.",
    implementation:
      "The Dart code groups screens by feature, including a counseling hub, case reports and educational resources.",
  },
  {
    slug: "ai-face",
    title: "AI-FACE",
    summary:
      "A research tool for studying facial movement in recorded sessions.",
    categories: ["AI & Data", "Research"],
    tech: ["Python", "FACS"],
    repo: "AI-FACE",
    question:
      "How can researchers describe changes in facial movement across a video session?",
    method:
      "The Facial Action Coding System (FACS) breaks visible movements into action units. The project records their intensity over time.",
    implementation:
      "Sessions use webcam or local video input. The software writes frame features to JSON Lines and stores a separate session summary.",
  },
  {
    slug: "retail",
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

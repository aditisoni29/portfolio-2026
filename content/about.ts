export interface AboutMetric {
  value: string;
  label: string;
}

export interface AboutData {
  eyebrow: string;
  headlineLine1: string;
  headlineLine2Italic: string;
  summary: string;
  narrativeParagraphs: string[];
  metrics: AboutMetric[];
}

export const aboutData: AboutData = {
  eyebrow: "DESIGN, CODE & DATA",
  headlineLine1: "BUILDING FOR",
  headlineLine2Italic: "everyday use.",
  summary:
    "I have designed for campaigns, coded portals, and prepared data for AI models. Graduated 2025, now working on training data for multimodal AI.",
  narrativeParagraphs: [
    "I started in design. In 2024 I was making campaign and brand work as an intern, and learning why a consistent system matters more than any single screen. The next year I was writing the React behind two data-centre websites, then working on a supplier portal and an Android app.",
    "I graduated in 2025 with a B.Tech in Computer Science from Manipal University Jaipur. Today I generate and check the structured data that multimodal models are trained on, at NVIDIA via Zensar Technologies.",
    "Outside of work, I am building a music player that starts from your mood instead of a search box.",
  ],
  metrics: [
    { value: "02", label: "Internship Websites Deployed" },
    { value: "40+", label: "Design Deliverables at A3Logics" },
    { value: "2025", label: "B.Tech CSE Graduation (Manipal University)" },
  ],
};

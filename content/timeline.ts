export type TimelineEntryType = "mention" | "description";

export interface TimelineEntry {
  year: string;
  title: string;
  type: TimelineEntryType;
  description?: string;
  segment: number;
  eyebrow?: string;
}

// Keep exactly 8 entries: Timeline.tsx places them at 8 fixed points on the line.
export const TIMELINE_DATA: TimelineEntry[] = [
  // segment 1
  {
    year: "2021",
    title: "B.Tech CSE at Manipal University Jaipur",
    type: "description",
    description: "Began my undergraduate degree in Computer Science, completed in 2025 with an industry internship in web development.",
    segment: 1
  },
  {
    year: "2024",
    title: "Graphic Design Intern, A3Logics",
    type: "description",
    description: "Created more than 40 design deliverables for marketing campaigns and branding, and refined the design system across channels.",
    segment: 1
  },
  {
    year: "2024",
    title: "Code Hive Hackathon,\nBobble AI",
    type: "description",
    description: "Built GPTEcho, a chat client that lets you pick which OpenAI model you are talking to.",
    segment: 1
  },

  // segment 2
  {
    year: "2024",
    title: "Smart India Hackathon",
    type: "description",
    eyebrow: "Internal Round Qualified",
    description: "Worked on EduSaathi, an AI assistant for student queries, using Python, Flask, MySQL and the OpenAI API.",
    segment: 2
  },
  {
    year: "2025",
    title: "Web Development Intern, Bharat Datacenter",
    type: "description",
    description: "Contributed to two websites, Bharat Datacenter and VyomCloud, both deployed. Built with React, Tailwind CSS and Redux.",
    segment: 2
  },

  // segment 3
  {
    year: "2025",
    title: "Graduate Engineer Trainee, Luthra Group LLP",
    type: "description",
    description: "Contributed to a full-stack supplier portal, an Android app and an HR portal. One application was deployed and remains in consistent use.",
    segment: 3
  },
  {
    year: "2026",
    title: "Associate Prompt Engineer @Nvidia through Spectrum Consultants",
    type: "description",
    description: "Generated training data for multimodal AI systems, aligned with enterprise model-development standards.",
    segment: 3
  },

  // segment 4
  {
    year: "2026",
    title: "Jr. Associate Process Executive @Nvidia through Zensar Technologies",
    type: "description",
    eyebrow: "Present",
    description: "Contributing to enterprise-scale multimodal AI workflows through structured training-data generation and quality validation.",
    segment: 4
  }
];

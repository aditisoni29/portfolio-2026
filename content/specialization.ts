export interface SpecializationCard {
  id: string;
  title: string;
  desc: string;
  sublist: string[];
}

export interface SpecializationData {
  subtitle: string;
  cards: SpecializationCard[];
}

export const specializationData: SpecializationData = {
  subtitle: "Interfaces, the services behind them, and the data that AI models learn from. I plan the states, the spacing and the words along with the components, then build the smallest version that can be tested.",
  cards: [
    {
      id: "01",
      title: "Full-Stack Web Development",
      desc: "React on the front, a small and readable API behind it, and a clear contract between the two, from supplier and HR portals to public websites.",
      sublist: [
        "React, Next.js & shared component libraries",
        "Node.js, Express, Flask & REST APIs",
        "Dashboards, data tables & sign-in flows",
      ],
    },
    {
      id: "02",
      title: "AI Tools & Training Data",
      desc: "Two sides of the same system: preparing the data a model learns from, and building the interface someone uses to talk to it.",
      sublist: [
        "Structured training data for multimodal AI",
        "Quality validation & prompt design",
        "Chat interfaces built on the OpenAI API",
      ],
    },
    {
      id: "03",
      title: "Product & Interface Design",
      desc: "Design came first for me. I move from wireframes to working screens, and keep the system consistent from a phone to a desktop monitor.",
      sublist: [
        "Figma wireframes & design systems",
        "Responsive layouts with Tailwind CSS",
        "Brand & campaign graphics",
      ],
    },
  ],
};

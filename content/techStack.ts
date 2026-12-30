export const techStackData = [
  {
    category: "Frontend & Mobile",
    skills: [
      "React",
      "Next.js",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Redux",
      "Bootstrap",
      "Flutter",
      "Kotlin"
    ],
  },
  {
    category: "Backend, Data & AI",
    skills: [
      "Node.js",
      "Express",
      "Flask",
      "REST APIs",
      "SQL",
      "MySQL",
      "OpenAI API",
      "Prompt Design",
      "Training Data",
      "Quality Validation"
    ],
  },
  {
    category: "Core Engineering",
    skills: [
      "Java",
      "Python",
      "C",
      "DSA",
      "Networking (CCNA)",
      "Git & GitHub",
      "Linux",
      "Postman",
      "Figma",
      "MVVM"
    ],
  }
];

export const totalSkills = techStackData.reduce((sum, group) => sum + group.skills.length, 0);

export interface Project {
  id: string;
  category: string;
  title: string;
  tags: string[];
  description: string;
  imagePath: string;
  links?: {
    github?: string;
    live?: string;
    chromeExtension?: string;
  };
}

export const projectsData: Project[] = [
  {
    id: "vyomcloud",
    category: "Internship / Web Development / Cloud",
    title: "VyomCloud",
    tags: [
      "React",
      "Tailwind CSS",
      "Redux",
      "Axios",
      "Sass",
      "Figma"
    ],
    description: "The website of a cloud-server brand, built during my internship at Bharat Datacenter. I worked on the front end: sign-in screens, a shared component library, dashboard views and marketing pages. Pricing is where it comes together, with plan families in a side list and one table structure that reads the same way for every family. The site was deployed, and has been redesigned since my internship.",
    imagePath: "/media/projects/vyomcloud.png",
    links: {
      live: "https://vyomcloud.com",
    },
  },
  {
    id: "bharat-datacenter",
    category: "Internship / Web Development / Infrastructure",
    title: "Bharat Datacenter",
    tags: [
      "React",
      "Tailwind CSS",
      "Redux",
      "REST APIs",
      "Figma"
    ],
    description: "The public website of a data-centre operator, covering colocation, network services and ASN registration. The existing site needed work on usability, design consistency and mobile layout. I contributed to the front end using components shared with VyomCloud. Images were compressed, code was split by route, and large tables were paginated to keep it quick on a phone. The site was deployed.",
    imagePath: "/media/projects/bharat-datacenter.png",
    links: {
      live: "https://bharatdatacenter.com",
    },
  },
  {
    id: "gptecho",
    category: "AI / Chat Interfaces / Hackathon",
    title: "GPTEcho",
    tags: [
      "React",
      "Express",
      "OpenAI API"
    ],
    description: "A chat client that lets you pick which OpenAI model you are talking to, built for the Code Hive Hackathon by Bobble AI. A React interface shows a live model list, and an Express server with two routes keeps the API key off the client. It is a working prototype, with its known bugs written down in the README.",
    imagePath: "/media/projects/gptecho.svg",
    links: {
      github: "https://github.com/aditisoni29/GPTEcho",
    },
  },
  {
    id: "edusaathi",
    category: "AI / Education / Hackathon",
    title: "EduSaathi",
    tags: [
      "Python",
      "Flask",
      "OpenAI API",
      "MySQL"
    ],
    description: "An AI assistant that answers routine student queries for a department of technical education. One Flask service sits between the student, the language model and a MySQL database. I worked on the Python service, the OpenAI integration and the database backend. It qualified in the internal round of Smart India Hackathon 2024.",
    imagePath: "/media/projects/edusaathi.svg",
  },
  {
    id: "vibetunez",
    category: "Web / Music / In Progress",
    title: "VibeTuneZ",
    tags: [
      "React",
      "JavaScript",
      "Spotify Web API"
    ],
    description: "A music player that starts from your mood instead of a search box, built with React on the Spotify API. It is still in progress.",
    imagePath: "/media/projects/vibetunez.svg",
    links: {
      github: "https://github.com/aditisoni29/VibeTuneZ",
    },
  },
  {
    id: "lawyers-hub",
    category: "Web / Legal Tools / In Progress",
    title: "Lawyer's Hub",
    tags: [
      "HTML",
      "Node.js"
    ],
    description: "A workspace for lawyers that brings together a law library, a case timeline and an expense calculator. It is still in progress.",
    imagePath: "",
    links: {
      github: "https://github.com/aditisoni29/Lawyer-s-Hub",
    },
  },
  {
    id: "snake-eater",
    category: "Games / Python",
    title: "Snake Eater",
    tags: [
      "Python",
      "Pygame"
    ],
    description: "The classic Snake game, written in Python with Pygame, with five speeds to choose from.",
    imagePath: "",
    links: {
      github: "https://github.com/aditisoni29/Snake-Eater-",
    },
  },
  {
    id: "product-hunt-ui",
    category: "Web / Interface Study",
    title: "Product Hunt UI",
    tags: [
      "JavaScript"
    ],
    description: "An interface study that recreates the Product Hunt feed.",
    imagePath: "",
    links: {
      live: "https://product-hunt-ui-clone-kohl.vercel.app",
    },
  },
];

// Shown in the horizontal track, in this order. The rest appear under "View More".
export const featuredProjectIds = ["vyomcloud", "bharat-datacenter", "gptecho", "edusaathi", "vibetunez"];

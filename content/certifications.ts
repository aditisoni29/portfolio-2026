export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  /** Where the course was taken. Shown on verified cards. */
  platform?: string;
  year: string;
  certId: string;
  image: string;
  /** Replaces the default sentence in "View All Credentials". */
  note?: string;
  /** The credential's verification link, or its image when it has none. */
  href: string;
  logo: string;
  color: string;
}

/** True when the card opens the issuer's own verification page. */
export const isVerified = (cert: CertificationEntry) => cert.href.startsWith("https://");

// Every entry has its real certificate image. Only add one here when its image exists.
// The first four appear on the page; all of them appear in "View All Credentials".
export const certificationsData: CertificationEntry[] = [
  {
    id: "cert-google",
    title: "Google IT Automation with Python",
    issuer: "Google / Coursera",
    platform: "Coursera",
    year: "2024",
    certId: "3RBQUKGJDJUC",
    image: "/media/certificates/google-it-automation.webp",
    href: "https://www.coursera.org/account/accomplishments/professional-cert/3RBQUKGJDJUC",
    logo: "/media/certificates/cert-logos/google.svg",
    color: "#34a853"
  },
  {
    id: "cert-meta",
    title: "Meta Front-End Developer",
    issuer: "Meta / Coursera",
    platform: "Coursera",
    year: "2024",
    certId: "VHSRNMVLHKA3",
    image: "/media/certificates/meta-front-end.webp",
    href: "https://www.coursera.org/account/accomplishments/professional-cert/VHSRNMVLHKA3",
    logo: "/media/certificates/cert-logos/meta.svg",
    color: "#0866ff"
  },
  {
    id: "cert-ui-design",
    title: "User Interface Design",
    issuer: "University of Minnesota",
    platform: "Coursera",
    year: "2024",
    certId: "JH5I24I2M930",
    image: "/media/certificates/umn-ui-design.webp",
    href: "https://www.coursera.org/account/accomplishments/specialization/JH5I24I2M930",
    logo: "/media/certificates/cert-logos/umn.svg",
    color: "#d0405a"
  },
  {
    id: "cert-ibm-cybersecurity",
    title: "Introduction to Cybersecurity Tools & Cyberattacks",
    issuer: "IBM",
    platform: "Coursera",
    year: "2026",
    certId: "N9PTX7OFYVIC",
    image: "/media/certificates/ibm-cybersecurity.webp",
    href: "https://www.coursera.org/account/accomplishments/verify/N9PTX7OFYVIC",
    logo: "/media/certificates/cert-logos/ibm.svg",
    color: "#0f62fe"
  },
  {
    id: "cert-microsoft",
    title: "Career Essentials in Generative AI",
    issuer: "Microsoft",
    platform: "LinkedIn Learning",
    year: "2024",
    certId: "d6e3d3855cf1d6708f8bbbd1db26343fca611e9af1bd8cfe7aa4c69fea985fda",
    image: "/media/certificates/microsoft-generative-ai.webp",
    href: "https://www.linkedin.com/learning/certificates/d6e3d3855cf1d6708f8bbbd1db26343fca611e9af1bd8cfe7aa4c69fea985fda",
    logo: "/media/certificates/cert-logos/microsoft.svg",
    color: "#0078d4"
  },
  {
    id: "cert-ibm-enterprise-ai",
    title: "Getting Started with Enterprise-grade AI",
    issuer: "IBM",
    platform: "IBM SkillsBuild",
    year: "2023",
    certId: "",
    image: "/media/certificates/ibm-enterprise-ai.webp",
    href: "https://www.credly.com/badges/fa4db0b5-1a90-49d4-8dac-7e614b7e22f6",
    logo: "/media/certificates/cert-logos/ibm.svg",
    color: "#0f62fe"
  },
  {
    id: "cert-cisco-ensa",
    title: "CCNAv7: Enterprise Networking, Security, and Automation",
    issuer: "Cisco",
    platform: "Cisco Networking Academy",
    year: "2023",
    certId: "",
    image: "/media/certificates/cisco-ensa.webp",
    href: "/media/certificates/cisco-ensa.webp",
    logo: "/media/certificates/cert-logos/cisco.svg",
    color: "#049fd9"
  },
  {
    id: "cert-cisco-srwe",
    title: "CCNAv7: Switching, Routing, and Wireless Essentials",
    issuer: "Cisco",
    platform: "Cisco Networking Academy",
    year: "2023",
    certId: "",
    image: "/media/certificates/cisco-srwe.webp",
    href: "/media/certificates/cisco-srwe.webp",
    logo: "/media/certificates/cert-logos/cisco.svg",
    color: "#049fd9"
  },
  {
    id: "cert-oracle",
    title: "Database Foundations",
    issuer: "Oracle Academy",
    platform: "Oracle Academy",
    year: "2023",
    certId: "",
    image: "/media/certificates/oracle-database.webp",
    href: "/media/certificates/oracle-database.webp",
    logo: "/media/certificates/cert-logos/oracle.svg",
    color: "#f0141e"
  },
  {
    id: "cert-nptel",
    title: "Computer Graphics",
    issuer: "NPTEL",
    platform: "NPTEL",
    year: "2024",
    certId: "",
    note: "An 8-week course from IIT Guwahati, completed in 2024 through NPTEL.",
    image: "/media/certificates/nptel-computer-graphics.webp",
    href: "https://nptel.ac.in/noc/E_Certificate/NPTEL24CS82S43720280502630358",
    logo: "/media/certificates/cert-logos/nptel.svg",
    color: "#d8453b"
  },
  {
    id: "cert-bobble",
    title: "Code Hive Hackathon",
    issuer: "Bobble AI",
    year: "2024",
    certId: "",
    note: "Among the top 40 teams at Code Hive, held by Bobble AI.",
    image: "/media/certificates/bobble-code-hive.webp",
    href: "/media/certificates/bobble-code-hive.webp",
    logo: "/media/certificates/cert-logos/bobble.svg",
    color: "#2bb5ac"
  }
];

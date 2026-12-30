export interface Profile {
  name: string;
  lastName?: string;
  role: string;
  tagline: string;
  bio: string;
  resumePath: string;
  contactEmail: string;
  socials: { linkedin: string; github: string; leetcode: string };
  /**
   * Formspree form ID (the part after formspree.io/f/). While null, the contact
   * form opens the visitor's email app with the message filled in.
   */
  formspreeId: string | null;
  /** Cal.com link such as "username/30min". While null, direct contact links show instead. */
  calLink: string | null;
}

export const profileData: Profile = {
  name: "Aditi",
  lastName: "Soni",
  role: "Software Engineer · Web & AI",
  tagline: "I build web products and prepare the data AI learns from",
  bio: "Software engineer working across React, full-stack web development and multimodal AI training data.",
  resumePath: "/resume",
  contactEmail: "aditisoni291003@gmail.com",
  socials: {
    linkedin: "https://www.linkedin.com/in/er-aditi-soni/",
    github: "https://github.com/aditisoni29",
    leetcode: "https://leetcode.com/u/aditisoni_29/",
  },
  formspreeId: "xzzpjpzq",
  calLink: "aditi-soni-oyfdwj/30min",
};

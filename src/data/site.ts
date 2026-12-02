export interface NavItem {
  id: string;
  label: string;
  index: string;
}

export const site = {
  name: "Ashish N",
  positioning: "Computer Science student building web applications and experimenting with research-oriented projects.",
  context: "B.Tech Computer Science · RNS Institute of Technology · Class of 2028",
  stage: "Third year · Fifth semester",
  email: "manuashi2018@gmail.com",
  github: "https://github.com/ashishlabs-23",
  githubHandle: "ashishlabs-23",
  linkedin: "https://www.linkedin.com/in/ashish-n-jun2006a/",
  linkedinHandle: "ashish-n-jun2006a",
  resume: "/ashish-n-resume.pdf",
} as const;

export const navItems: NavItem[] = [
  { id: "about", label: "About", index: "01" },
  { id: "journey", label: "Journey", index: "02" },
  { id: "work", label: "Projects", index: "03" },
  { id: "skills", label: "Skills", index: "04" },
  { id: "education", label: "Education", index: "05" },
  { id: "beyond", label: "Beyond", index: "06" },
  { id: "contact", label: "Contact", index: "07" },
];

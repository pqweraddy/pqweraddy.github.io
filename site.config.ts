// Edit this file to personalize the site.

export type Education = {
  school: string;
  degree: string; // e.g. "B.S. in Computer Science"
  period: string; // e.g. "Sep 2022 – Present"
  href?: string; // links the school name
  location?: string;
  current?: boolean; // current entries are listed first
  points: string[]; // optional bullets, e.g. GPA, coursework, honors
};

type SkillGroup = { label: string; items: string[] };

export type Experience = {
  role: string;
  org: string;
  orgHref?: string;
  period: string; // e.g. "Feb 2026 – Present"
  location?: string;
  current?: boolean; // current roles are listed first
  points: string[]; // 1–3 short bullets
};

export const site = {
  name: "Paddy Lee",
  tagline: "Work hard, Play hard.",
  description: "Personal site of Paddy Lee — blog, projects, and more.",
  nav: [
    { href: "/blog/", label: "Blog" },
    { href: "/projects/", label: "Projects" },
    { href: "/about/", label: "About" },
  ],
  // Rendered as icons on every page. `icon` picks the SVG in lib/social.tsx.
  socials: [
    { icon: "github", label: "GitHub", href: "https://github.com/pqweraddy" },
    { icon: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/paddylee" },
    { icon: "email", label: "Email", href: "mailto:b12902072@csie.ntu.edu.tw" },
  ],

  // ---- Home page sections (below the hero) ----
  // Short intro for the "About" section; the full text lives in content/about.mdx.
  intro: "Hi there! I'm Paddy (Yu-Syuan) Lee and I'm a senior at National Taiwan University!",
  // Sections with no entries are hidden.
  // Shown on the home page and in content/about.mdx via <Experience />.

  experience: [
    {
      role: "Undergraduate Researcher",
      org: "NTU Trai Lab",
      period: "Feb 2026 – Present",
      location: "Taipei, Taiwan",
      current: true,
      points: ["TODO: what you work on in the lab."],
    },
    {
      role: "Summer Research Intern",
      org: "University of Chicago",
      period: "Jul 2026 – Aug 2026",
      location: "Chicago, IL",
      points: ["TODO: what you worked on during the internship."],
    },
  ] as Experience[],
  // Shown on the home page and in content/about.mdx via <Education />.
  education: [
    { school: "National Taiwan University",
      degree: "B.S. in Computer Science & Information Engineering",
      period: "Sep 2023 – Present",
      points: ["Cumulative GPA: 4.09", "Awards: NTU Presidential Award 2026, Dean's List Award Spring 2026"],
    },
  ] as Education[],
  // e.g. { label: "Languages", items: ["C", "C++", "Python"] }
  skills: [] as SkillGroup[],
} as const;

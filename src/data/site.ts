// Single source of truth for all portfolio content.
// Edit here to update copy, projects, skills, and contact links.

export const person = {
  name: "Olanipekun Obaloluwa",
  firstName: "Olanipekun",
  role: "Full-Stack Developer",
  location: "Nigeria",
  portrait: "./images/hero-profile.jpg",
};

export const nav = [
  { label: "Index", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

// Contact — numbers/email live only inside the links, never rendered as text.
const PHONE = "+2347043951877";
export const contact = {
  emailHref: "mailto:olanipekunobaloluwa54@gmail.com",
  phoneHref: `tel:${PHONE}`,
  whatsappHref: `https://wa.me/${PHONE.replace("+", "")}?text=${encodeURIComponent(
    "Hi Olanipekun — I came across your portfolio and would love to talk."
  )}`,
  linkedinHref: "https://linkedin.com/in/israel-olanipekun-4848b93a6",
  githubHref: "https://github.com/jviszy",
};

export type Project = {
  index: string;
  title: string;
  kind: string;
  year: string;
  summary: string;
  stack: string[];
  liveHref?: string;
  sourceHref?: string;
  // optional real screenshot path; when absent, a designed placeholder is shown
  image?: string;
  accentWord?: string;
};

export const projects: Project[] = [
  {
    index: "01",
    title: "Intern Alley",
    kind: "Backend Platform",
    year: "2025",
    summary:
      "A backend-focused platform for internship workflows. Built around a typed NestJS service with a relational data model, token-based auth and role-based access separating what candidates, companies and admins can each reach.",
    stack: ["NestJS", "REST APIs", "PostgreSQL", "Prisma", "JWT", "RBAC"],
    accentWord: "backend",
  },
  {
    index: "02",
    title: "WACID Nigeria",
    kind: "Production Website",
    year: "2025",
    summary:
      "A production website for a real organisation — frontend build, live API integration and deployment. Shipped and running on the public web.",
    stack: ["Frontend", "API Integration", "Deployment"],
    liveHref: "https://wacidnigeria.org/",
    accentWord: "shipped",
  },
  {
    index: "03",
    title: "Futrix Robotics",
    kind: "Company Website",
    year: "2025",
    summary:
      "A website for a robotics company built on a system of reusable UI components. Interactive, responsive, and composed with modern web interactions throughout.",
    stack: ["React", "Reusable UI", "Responsive", "Interactions"],
    accentWord: "interactive",
  },
  {
    index: "04",
    title: "Photography Studio Booking",
    kind: "Booking Platform",
    year: "2025",
    summary:
      "A booking platform for a photography business. Centred on letting customers reach the studio and make booking requests through a clear, low-friction flow.",
    stack: ["Frontend", "Booking Flow", "Forms"],
    accentWord: "booking",
  },
  {
    index: "05",
    title: "Pulse OS",
    kind: "Software Project",
    year: "2025",
    summary:
      "An ongoing software project and part of my current body of work — an exercise in structuring a larger application cleanly from the ground up.",
    stack: ["Full-Stack", "Systems"],
    accentWord: "systems",
  },
];

export const stack: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "Python"] },
  { group: "Frontend", items: ["React", "Next.js", "Vite", "Tailwind CSS", "Framer Motion"] },
  { group: "Backend", items: ["Node.js", "Express.js", "NestJS", "FastAPI"] },
  { group: "Data", items: ["PostgreSQL", "MongoDB", "Prisma"] },
  { group: "APIs & Auth", items: ["REST APIs", "JWT Auth", "RBAC"] },
  { group: "Tools", items: ["Git", "GitHub", "Postman", "Markdown"] },
  { group: "Deploy", items: ["Cloudflare", "Render"] },
  { group: "AI-Assisted", items: ["ChatGPT", "Claude", "Cursor", "OpenAI Codex", "GitHub Copilot"] },
];

// Short, honest principles for the About section — no invented metrics.
export const principles = [
  {
    k: "Both ends",
    v: "I work across the stack — interfaces people actually enjoy using, and the backend systems and APIs holding them up.",
  },
  {
    k: "From brief to build",
    v: "I'm comfortable turning an idea, a design, or a set of business requirements into something that runs in production.",
  },
  {
    k: "Structure first",
    v: "I care about clean data models, sensible auth, and code that stays readable once the project grows past its first version.",
  },
  {
    k: "Modern workflow",
    v: "AI-assisted tools are part of how I move fast — but the architecture, the decisions and the review stay mine.",
  },
];

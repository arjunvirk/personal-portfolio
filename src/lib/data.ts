// Everything the page says lives here, so it can be edited without touching components.

export const site = {
  name: "Arjun Virk",
  firstName: "Arjun",
  lastName: "Virk",
  role: "MERN Developer",
  location: "India",
  timeZone: "Asia/Kolkata",
  // Fill these in to show them in the contact section. Empty values are hidden.
  email: "asv0773@gmail.com",
  phone: "+91 88265 91561",
  phoneHref: "tel:+918826591561",
  github: "",
  linkedin: "",
};

export type Project = {
  index: string;
  slug: string;
  name: string;
  url: string;
  domain: string;
  year: string;
  kind: string;
  headline: string;
  summary: string;
  role: string;
  highlights: { title: string; body: string }[];
  stack: string[];
  stats: { value: string; label: string }[];
  image: string;
  mobileImage: string;
  accent: string;
};

export const projects: Project[] = [
  {
    index: "01",
    slug: "alphira",
    name: "Alphira Capital",
    url: "https://www.alphiracapital.com",
    domain: "alphiracapital.com",
    year: "2026",
    kind: "Trading academy · Learning platform",
    headline: "A trading academy, with the classroom built in.",
    summary:
      "The website and learning platform for an offline trading academy in Delhi NCR. Visitors explore the Forex, Indian markets, order flow and crypto programs, then enrol, and every student, teacher and admin gets their own dashboard for courses, live classes and payments.",
    role: "Design & full-stack development",
    highlights: [
      {
        title: "Three roles, one platform",
        body: "Separate dashboards for students, teachers and admins, guarded by role-based access control on every route and API.",
      },
      {
        title: "Recorded & live courses",
        body: "Teachers publish video courses and schedule live classes on Google Meet. Students enrol and join from their dashboard.",
      },
      {
        title: "Secure sign-in",
        body: "Email and password or Google login, email verification, JWT in secure cookies and rate-limited APIs.",
      },
      {
        title: "Payments & invoices",
        body: "Offline payment records with generated PDF invoices, plus an admin analytics view of students and revenue.",
      },
    ],
    stack: [
      "React",
      "Redux Toolkit",
      "Tailwind CSS",
      "Framer Motion",
      "GSAP",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Google OAuth",
      "Nodemailer",
    ],
    stats: [
      { value: "4", label: "Trading programs" },
      { value: "3", label: "User roles" },
      { value: "MERN", label: "Stack" },
    ],
    image: "/projects/alphira.jpg",
    mobileImage: "/projects/alphira-mobile.jpg",
    accent: "#c9dbb4",
  },
  {
    index: "02",
    slug: "vault",
    name: "Vault",
    url: "https://vault.org.in",
    domain: "vault.org.in",
    year: "2026",
    kind: "Fintech · Investor portal",
    headline: "Wealth, kept in quiet order.",
    summary:
      "The private investor portal of Alphira Capital. Every rupee invested, every monthly return and every withdrawal is written to a double-entry ledger that always balances, behind two-factor login, KYC checks and a full audit trail.",
    role: "Product, design & full-stack development",
    highlights: [
      {
        title: "Double-entry ledger",
        body: "Every movement is written twice so the books always balance. Entries are reversed, never deleted.",
      },
      {
        title: "Six layers of security",
        body: "TOTP two-factor login, Argon2 password hashing, encrypted secrets, account lockout and sign-in history.",
      },
      {
        title: "Statements on demand",
        body: "Branded monthly PDF statements and payout advice, with bank and UPI references on every entry.",
      },
      {
        title: "Admin back office",
        body: "KYC verification, investor IDs, referral rewards and a staff audit log of who did what, and when.",
      },
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Three.js",
      "Node.js",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Argon2",
      "2FA (TOTP)",
      "PDFKit",
    ],
    stats: [
      { value: "6", label: "Security layers" },
      { value: "DR=CR", label: "Ledger always balances" },
      { value: "2FA", label: "On every login" },
    ],
    image: "/projects/vault.jpg",
    mobileImage: "/projects/vault-mobile.jpg",
    accent: "#8ea2ff",
  },
];

export const mern = [
  { letter: "M", name: "MongoDB", body: "Document models, schemas with Mongoose, indexes and aggregation." },
  { letter: "E", name: "Express", body: "REST APIs, middleware, auth, validation and rate limiting." },
  { letter: "R", name: "React", body: "Component systems, Redux state, routing and motion-rich interfaces." },
  { letter: "N", name: "Node.js", body: "Servers, scheduled jobs, emails, PDFs and third-party integrations." },
];

export const coreStack = ["HTML", "CSS", "JavaScript", "Node.js", "Express"];

export const toolbox = [
  "React",
  "Next.js",
  "MongoDB",
  "Tailwind CSS",
  "Redux",
  "TypeScript",
  "REST APIs",
  "JWT & OAuth",
  "Framer Motion",
  "GSAP",
  "Git & GitHub",
  "Vercel & Render",
];

export const claudeSkills = [
  {
    title: "Building with Claude Code",
    body: "Planning, writing and refactoring real features with an AI pair, while I own the architecture and every line that ships.",
  },
  {
    title: "Precise prompting",
    body: "Clear context, constraints and acceptance criteria, so the output is right the first time instead of the fifth.",
  },
  {
    title: "Review before trust",
    body: "Every AI change is read, tested and run locally. Speed from the model, judgement from me.",
  },
];

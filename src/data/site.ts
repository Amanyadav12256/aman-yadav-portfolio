/**
 * All text, links and content for the site. Edit this file to change what the
 * site says; components only read from here.
 *
 * Source: LinkedIn profile PDF (Dec 2026) and the GitHub profile README.
 * Every number below comes from those; do not add numbers that are not true.
 */

export type SectionId = "hero" | "about" | "skills" | "projects" | "credentials" | "contact";

export type Section = {
  id: SectionId;
  navLabel: string;
};

/** In page order; the header uses this for the menu and the active link. */
export const sections: readonly Section[] = [
  { id: "hero", navLabel: "Home" },
  { id: "about", navLabel: "About" },
  { id: "skills", navLabel: "Skills" },
  { id: "projects", navLabel: "Projects" },
  { id: "credentials", navLabel: "Experience" },
  { id: "contact", navLabel: "Contact" },
];

export const sectionIds: readonly SectionId[] = sections.map((s) => s.id);

export const profile = {
  name: "Aman Yadav",
  fullName: "Aman Kumar Yadav",
  initials: "AY",
  role: "Software Engineer",
  company: "Techsapphire Solutions",
  location: "Chandigarh, India",
  greeting: "Hi, I'm",
  headline: {
    text: "Building data pipelines and post-quantum secure",
    highlight: "databases.",
  },
  heroText:
    "Software engineer at Techsapphire Solutions. I work on an encrypted database engine in Rust and an ETL platform in TypeScript and Node.js.",
  /** TODO: put your resume in public/docs/resume.pdf and set this to "/docs/resume.pdf". Buttons stay hidden while empty. */
  resumeUrl: "",
  metaDescription:
    "Software engineer building a post-quantum secure database in Rust and an ETL platform in TypeScript and Node.js. Based in Chandigarh, India.",
};

export const about = {
  label: "About me",
  headline: "I build data tools where correctness is the feature.",
  paragraphs: [
    "I'm a software engineer at Techsapphire Solutions. I work on two products: a post-quantum secure database written in Rust, which keeps data in one encrypted, searchable columnar file and speaks the PostgreSQL wire protocol, and an ETL platform built with TypeScript, Node.js, Electron and React.",
    "I like work where correctness matters: clear error messages, honest benchmarks, and tests that run against real databases.",
  ],
};

/** Rows of the results panel in the hero. */
export type Result = { label: string; detail: string; value: string };

export const results: readonly Result[] = [
  { label: "1 million rows migrated", detail: "PostgreSQL to SQL Server", value: "44.9 s" },
  { label: "Encrypted file size", detail: "compared with SQLite", value: "6.4× smaller" },
  { label: "Benchmark workload", detail: "vs SQLite and DuckDB", value: "100M rows" },
  { label: "Automated tests added", detail: "two production codebases", value: "~3,300" },
];

export type Stat = { value: number; label: string; prefix?: string; suffix?: string; decimals?: number };

/** Shown around the portrait in About. Kept different from the hero results. */
export const stats: readonly Stat[] = [
  { value: 6, label: "Database engines in my chunked migration" },
  { value: 26, label: "Queries in the published benchmark reports" },
  { value: 27, label: "Route modules behind RBAC guards" },
  { value: 299398, label: "Rows staged with an exact row-count match" },
];

export type SkillGroup = { title: string; items: readonly string[] };

/** Highlighted in the skills cards. */
export const coreSkills: readonly string[] = ["Rust", "TypeScript", "Node.js", "PostgreSQL"];

export const skillsIntro =
  "What I use day to day, from the database file format up to the desktop app.";

export const skills: readonly SkillGroup[] = [
  {
    title: "Languages & Backend",
    items: ["Rust", "TypeScript", "JavaScript", "SQL", "Java", "Node.js", "Fastify"],
  },
  {
    title: "Data & Databases",
    items: ["PostgreSQL", "SQL Server", "MySQL", "SQLite", "DuckDB", "MongoDB", "CouchDB", "ETL & data migration"],
  },
  {
    title: "Apps, Security & Delivery",
    items: [
      "React",
      "Electron",
      "Post-quantum cryptography",
      "RBAC & OAuth SSO",
      "TLS & certificate pinning",
      "Docker",
      "GitHub Actions",
      "Vitest",
      "Playwright",
    ],
  },
];

export type Project = {
  title: string;
  short: string;
  description: string;
  tags: readonly string[];
  /** The one number that tells the story. */
  highlight: { value: string; label: string };
  /** Optional screenshot in public/projects/, 1600x1000 WebP. */
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  /** Diagram drawn on the card when there is no screenshot (see ProjectVisual). */
  visual?: "database" | "etl" | "benchmark";
};

export const projectsIntro =
  "Products I work on at Techsapphire Solutions. The code is private, so here is what I built and the numbers behind it.";

export const projects: readonly Project[] = [
  {
    title: "Post-Quantum Secure Database",
    short: "An encrypted, searchable columnar file database that speaks the PostgreSQL wire protocol.",
    description:
      "Keeps all data in a single encrypted columnar file that can still be searched, protected with post-quantum hybrid cryptography. Standard tools like psql and DBeaver connect to it as if it were PostgreSQL.",
    tags: ["Rust", "Post-quantum cryptography", "PostgreSQL wire protocol"],
    visual: "database",
    highlight: { value: "psql · DBeaver", label: "connect with standard PostgreSQL tools" },
  },
  {
    title: "ETL & Data Integration Platform",
    short: "Moves data between databases, warehouses and cloud storage, as a desktop app or a central server.",
    description:
      "Migration, batch and pipeline jobs. I built chunked migration for large tables across 6 database engines, with checkpoints, resume and rate limiting.",
    tags: ["TypeScript", "Node.js", "Electron", "React"],
    visual: "etl",
    highlight: { value: "44.9 s", label: "to move 1 million rows from PostgreSQL to SQL Server" },
  },
  {
    title: "Database Benchmark Suite",
    short: "The same 100-million-row workload on our database, DuckDB and SQLite, losses reported with the wins.",
    description:
      "I extended the benchmark tool from 10 million to 100 million rows and published reports over 26 queries, comparing encrypted and unencrypted configurations.",
    tags: ["Benchmarking", "DuckDB", "SQLite"],
    visual: "benchmark",
    highlight: { value: "6.4×", label: "smaller file than SQLite, fully encrypted" },
  },
  {
    title: "CouchDB / Hyperledger Fabric Connector",
    short: "Query blockchain ledger data stored in CouchDB with plain SQL.",
    description:
      "A read-only connector with filter push-down, built on a remote-table framework I added to the database (CREATE SERVER / CREATE VIRTUAL TABLE).",
    tags: ["Rust", "CouchDB", "Hyperledger Fabric", "SQL"],
    highlight: { value: "~70", label: "tests covering the connector" },
  },
  {
    title: "User & Access Management",
    short: "Central sign-in, role-based access control, teams, per-user API keys and key rotation.",
    description:
      "OAuth SSO for Google, GitHub and Microsoft, RBAC guards on 27 route modules, team management, and an account store with key rotation for the ETL platform.",
    tags: ["OAuth SSO", "RBAC", "TypeScript", "Node.js"],
    highlight: { value: "27", label: "route modules behind RBAC guards" },
  },
  {
    title: "Multi-user Server Mode",
    short: "HTTPS server with certificate pinning, a Windows installer and service, and remote desktop clients.",
    description:
      "Turned the desktop ETL app into a multi-user server: TLS certificates, certificate pinning, a Windows installer and service, and desktop clients that connect remotely.",
    tags: ["HTTPS / TLS", "Certificate pinning", "Windows service", "Electron"],
    highlight: { value: "147", label: "test cases covering server mode" },
  },
  {
    title: "Encrypted Staging Engine",
    short: "The encrypted database plugged into the ETL platform as a connection and a staging engine.",
    description:
      "Used as an encrypted connection and as the staging engine for migration, batch and pipeline jobs. Verified by staging 299,398 rows into SQL Server with an exact row-count match.",
    tags: ["ETL", "SQL Server", "Encryption"],
    highlight: { value: "299,398", label: "rows staged with an exact row-count match" },
  },
];

export type Credential = {
  label: string;
  date: string;
  title: string;
  issuer?: string;
  /** Bullet points. */
  points?: readonly string[];
  /** Short items shown as chips (used for the certifications card). */
  items?: readonly string[];
  pdfUrl?: string;
  verifyUrl?: string;
};

export const credentialsIntro = "Where I've worked, what I studied, and what I've been certified in.";

export const credentials: readonly Credential[] = [
  {
    label: "Full-time role",
    date: "Oct 2026 – Present",
    title: "Software Engineer",
    issuer: "Techsapphire Solutions · Chandigarh",
    points: [
      "Chunked migration across 6 database engines",
      "Multi-user server mode with HTTPS and certificate pinning",
      "Role-based access control, per-user API keys and teams",
      "About 3,300 automated tests across two production codebases",
    ],
  },
  {
    label: "Industry internship",
    date: "Apr 2026 – Oct 2026",
    title: "Software Engineer Intern",
    issuer: "Techsapphire Solutions · Chandigarh",
    points: [
      "Integrated the encrypted database as a staging engine for the ETL platform",
      "Added a blocking npm-audit gate in CI that cut open dependency findings from 54 to 24",
      "Extended the benchmark to 100 million rows",
      "Added OAuth SSO for Google, GitHub and Microsoft",
    ],
  },
  {
    label: "Full-time role",
    date: "Dec 2024 – Dec 2025",
    title: "Database Associate",
    issuer: "Digitals India Security Products Pvt. Ltd",
    points: [
      "Wrote and ran SQL queries on relational databases to retrieve and update data",
      "Kept records accurate and consistent",
    ],
  },
  {
    label: "Degree",
    date: "2018 – 2022",
    title: "Bachelor of Science (B.Sc)",
    issuer: "Oriental University",
  },
  {
    label: "Certifications",
    date: "",
    title: "Courses & certifications",
    items: [
      "Java",
      "Analyzing and Visualizing Data with Microsoft Excel",
      "Python Bootcamp Certification",
      "Full Stack Web Development",
      "Introduction to Machine Learning",
    ],
  },
];

export const contact = {
  /** TODO: confirm the wording you want on the badge. */
  availability: "Open to new opportunities",
  headline: "Let's work together.",
  text: "Working on something around data, databases or full-stack apps? Send me an email, I'm happy to talk.",
  email: "ravisnshyadav510@gmail.com",
  /** Hidden until you decide to show it: set showPhone to true and fill phone. */
  showPhone: false,
  phone: "",
  /** WhatsApp number with country code, digits only (e.g. "91XXXXXXXXXX"). Empty hides the button. */
  whatsapp: "",
  github: "https://github.com/Amanyadav12256",
  linkedin: "https://www.linkedin.com/in/aman-yadav12/",
};

export const copyrightYear = 2026;

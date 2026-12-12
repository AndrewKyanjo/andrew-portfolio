import type { EliasProps } from "@/components/elias-author-hero";

/** Core site facts — used by metadata, the hero, the footer, and the sections. */
export const site = {
  name: "Andrew Kyanjo",
  domain: "andrewkyanjo.xyz",
  url: "https://andrewkyanjo.xyz",
  location: "Kampala, Uganda",
  github: "https://github.com/AndrewKyanjo",
  impactGraph: "https://impact.andrewkyanjo.xyz",
  title: "Andrew Kyanjo — Data Engineer & Machine Learning Engineer",
  description:
    "Portfolio of Andrew Kyanjo, a 23-year-old Data Engineer & Machine Learning Engineer based in Kampala, Uganda. End-to-end data pipelines, embedded graph and lineage tooling, and production machine learning systems.",
} as const;

/* ------------------------------- Projects ------------------------------- */

export interface Project {
  name: string;
  tagline: string;
  problem: string;
  solution: string;
  stack: string[];
  github?: string;
  demo?: string;
  pypi?: string;
}

export const projects: Project[] = [
  {
    name: "Impact Graph",
    tagline: "Embedded, zero-server blast-radius engine for ML and data pipelines.",
    problem:
      "Teams change a column, a script, or a model — and find out what broke only after it breaks.",
    solution:
      "Static Python AST and SQL parsing builds a live graph you can query with multi-hop Cypher, rendered with neo4j-viz and embedded anywhere via Relate. An MCP server lets AI coding agents ask the same questions.",
    stack: ["Neo4j", "Relate", "Cypher", "Python AST", "SQL parsing", "neo4j-viz", "MCP"],
    github: "https://github.com/AndrewKyanjo/impact-graph",
    demo: "https://impact.andrewkyanjo.xyz",
  },
  {
    name: "ml-gearbox",
    tagline: "Published PyPI library for dataset auditing, EDA, and reproducible train/test splits.",
    problem:
      "Dataset prep is repetitive, and splits drift between notebooks — so results stop reproducing.",
    solution:
      "One library audits your data, runs EDA, and writes Parquet-based train/test splits that reload exactly, wherever the notebook runs.",
    stack: ["Python", "pandas", "PyArrow", "scikit-learn", "Parquet", "PyPI"],
    pypi: "https://pypi.org/project/ml-gearbox/",
  },
  {
    name: "Forex Lakehouse Pipeline",
    tagline: "Five-stage data pipeline for 5-minute FX data, built on a medallion lakehouse.",
    problem:
      "Five-minute FX data arrives fast and messy; analysts need clean, trustworthy aggregates.",
    solution:
      "Kafka ingestion into PySpark and Delta Lake bronze/silver/gold layers, dbt transforms, and Airflow orchestration — containerized with Docker and shipped through GitHub Actions CI/CD.",
    stack: ["Kafka", "PySpark", "Delta Lake", "dbt", "Airflow", "Docker", "GitHub Actions"],
  },
  {
    name: "ML Loan Classification & Anomaly Detection",
    tagline: "End-to-end ML platforms, from notebook experiments to production APIs.",
    problem:
      "Models that score well in notebooks but never make it to a real, monitored service.",
    solution:
      "FastAPI inference services with React and TypeScript front-ends, MLflow experiment tracking, XGBoost models, and Docker images ready to self-host.",
    stack: ["FastAPI", "React", "TypeScript", "MLflow", "XGBoost", "Docker"],
  },
];

/* -------------------------------- Stack -------------------------------- */

export interface StackGroup {
  title: string;
  items: string[];
}

export const stackGroups: StackGroup[] = [
  {
    title: "Data Engineering",
    items: [
      "Python",
      "SQL (PostgreSQL, SQL Server)",
      "PySpark",
      "dbt",
      "Airflow",
      "Kafka",
      "RabbitMQ",
      "Parquet",
    ],
  },
  {
    title: "Machine Learning & Graphs",
    items: [
      "XGBoost",
      "LightGBM",
      "Scikit-learn",
      "MLflow",
      "Neo4j / Relate",
      "Cypher",
      "MCP",
    ],
  },
  {
    title: "Full-Stack & Infra",
    items: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "Node.js / Fastify",
      "Docker",
      "GitHub Actions",
      "Linux / Windows Server",
    ],
  },
];

/* -------------------------------- About -------------------------------- */

export const aboutParagraphs = [
  "I'm Andrew, a 23-year-old Data Engineer and Machine Learning Engineer based in Kampala, Uganda. My work sits at the seam between data infrastructure and machine learning — end-to-end pipelines, embedded graph and lineage tooling, and models that actually ship to production.",
  "I believe infrastructure should be boring in the best way: documented, versioned, and able to run unattended. That means clean ingestion, optimized SQL, reproducible models, FastAPI inference services, and self-hosted Docker deployments with CI/CD from day one.",
];

export const facts = [
  { term: "Location", detail: "Kampala, Uganda · UTC+3" },
  { term: "Focus", detail: "Pipelines · graphs · production ML" },
  { term: "Delivery", detail: "Self-hosted · Docker · CI/CD" },
];

/* ------------------------------ Hero (Elias) ----------------------------- */

/**
 * Everything the Elias author hero needs, expressed as props.
 *
 * Adaptation notes:
 * - The hero's own navbar is the site's top nav: name, About/Projects/Stack/Contact
 *   anchors, and a GitHub pill (the component's CTA slot, with an up-right icon).
 * - The book carousel carries the four featured projects; each book opens onto its
 *   problem/solution text, and the caption's arrow links to the #projects section.
 * - The self-writing "letter to tomorrow" doubles as an open-to-work note.
 * - A portrait is deliberately omitted (no image yet). Add one later via the
 *   `portrait` prop — a transparent PNG cropped at the waist, e.g.
 *   { src: "/portrait.png", alt: "Andrew Kyanjo", width: 1336, height: 1482 }.
 */
export const heroProps: EliasProps = {
  brand: { name: site.name, href: "#top" },
  navStatus: { label: "Available", detail: "Kampala, Uganda" },
  navLinks: {
    left: [
      { label: "About", href: "#about" },
      { label: "Projects", href: "#projects" },
    ],
    right: [
      { label: "Stack", href: "#stack" },
      { label: "Contact", href: "#contact" },
    ],
  },
  navCta: { label: "GitHub", href: site.github },
  name: { first: "Andrew", last: "Kyanjo" },
  intro: {
    roles: ["Data Engineer", "Machine Learning Engineer"],
    headline: ["Pipelines, graphs,", "and ML systems,", "built for production."],
    description:
      "Based in Kampala, Uganda, I design end-to-end data pipelines, embedded graph and lineage tooling, and ML systems built for production — from raw ingestion and SQL optimization to FastAPI inference services and self-hosted Docker deployments. My bias is for infrastructure that is documented, versioned, and boring enough to trust at 3 a.m.",
  },
  books: [
    {
      label: "Featured project — 01",
      title: "Impact Graph",
      coverLines: ["Impact", "Graph"],
      topics: ["Neo4j", "Cypher", "MCP"],
      art: "path",
      colors: { cover: "#e2daf0", type: "#171412", spine: "#ff4829" },
      chapter: "Project 01",
      chapterTitle: "Blast radius",
      text: "A zero-server blast-radius engine. Static Python AST and SQL parsing builds a graph you query with multi-hop Cypher, rendered with neo4j-viz — plus an MCP server for AI coding agents.",
    },
    {
      label: "Featured project — 02",
      title: "ml-gearbox",
      coverLines: ["ml-", "gearbox"],
      topics: ["PyPI", "EDA", "Parquet"],
      art: "lamp",
      colors: { cover: "#d3e3d2", type: "#171412", spine: "#ff4829" },
      chapter: "Project 02",
      chapterTitle: "Dataset audit",
      text: "A published PyPI library for dataset auditing, EDA, and reproducible Parquet-based train/test splits, so every notebook starts from the same ground truth.",
    },
    {
      label: "Featured project — 03",
      title: "Forex Lakehouse",
      coverLines: ["Forex", "Lakehouse"],
      topics: ["Kafka", "Delta Lake", "dbt"],
      art: "days",
      colors: { cover: "#d3e6f1", type: "#171412", spine: "#ff4829" },
      chapter: "Project 03",
      chapterTitle: "Five stages",
      text: "A five-stage pipeline for 5-minute FX data: Kafka ingestion, PySpark and Delta Lake medallion layers, dbt transforms, Airflow, Docker, and GitHub Actions CI/CD.",
    },
    {
      label: "Featured project — 04",
      title: "Loan Classification",
      coverLines: ["Loan", "Classification"],
      topics: ["FastAPI", "XGBoost", "MLflow"],
      art: "sunrise",
      colors: { cover: "#f8dccb", type: "#171412", spine: "#ff4829" },
      chapter: "Project 04",
      chapterTitle: "ML platforms",
      text: "End-to-end ML platforms for loan classification and anomaly detection: FastAPI inference, React and TypeScript front-ends, MLflow tracking, XGBoost models, Docker deploys.",
    },
  ],
  bookCard: {
    href: "#projects",
    open: "Open",
    close: "Close and show the next project",
    folio: "01",
  },
  letter: {
    eyebrow: "To a future collaborator",
    greeting: "Dear collaborator,",
    stamp: "Inbox",
    postmark: "Kampala",
    seal: "A",
    sealing: "Sealed for tomorrow",
    messages: [
      "Every pipeline ships with tests, documentation and a rollback path.",
      "Models in production are versioned, monitored and reproducible.",
      "I answer within a day, time zones permitting.",
    ],
    counter: "Note",
  },
  socialLinks: [
    { label: "GitHub", href: site.github },
    { label: "Impact Graph", href: site.impactGraph },
  ],
};

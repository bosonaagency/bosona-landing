export const SITE = {
  name: "Bosona",
  url: "https://bosona.agency",
  email: "hi@bosona.agency",
  tagline: "Building Scalable Software Systems",
  description:
    "We design and build reliable software, AI systems, and infrastructure for teams that value engineering excellence.",
} as const;

export const CAPABILITIES = [
  {
    n: "01",
    title: "Software Engineering",
    description:
      "We build fast, scalable, and maintainable web and mobile applications from end to end. From architecture to deployment, we focus on performance, clean code, and long-term maintainability.",
    focus: [
      "Scalable system architecture",
      "APIs & integrations",
      "Web & mobile applications",
      "Performance optimization",
    ],
  },
  {
    n: "02",
    title: "UI/UX & Product Design Systems",
    description:
      "We design structured, functional interfaces that translate directly into production-ready systems. Usability, consistency, and scalable design systems — not visual decoration.",
    focus: [
      "UX flows & product structure",
      "Design systems & UI consistency",
      "Wireframes & prototyping",
      "Developer-ready interfaces",
    ],
  },
  {
    n: "03",
    title: "AI & Data Systems",
    description:
      "We build AI-powered applications and data platforms that turn information into actionable intelligence. LLM systems, machine learning, and modern data pipelines.",
    focus: [
      "LLM applications",
      "Machine learning systems",
      "Data pipelines",
      "AI integrations",
    ],
  },
  {
    n: "04",
    title: "Platform & DevOps Engineering",
    description:
      "We design cloud-native infrastructure that is reliable, scalable, and production-ready.",
    focus: [
      "Cloud infrastructure (AWS/Azure)",
      "CI/CD automation",
      "System scalability",
      "Monitoring & reliability",
    ],
  },
  {
    n: "05",
    title: "Quality Engineering",
    description:
      "We ensure product reliability through structured testing and automation systems.",
    focus: [
      "Test automation",
      "Performance testing",
      "CI-integrated QA",
      "Release validation",
    ],
  },
  {
    n: "06",
    title: "Product & Delivery",
    description:
      "We help teams turn ideas into structured, shippable products.",
    focus: [
      "Product discovery",
      "Roadmaps",
      "Delivery coordination",
      "Technical strategy",
    ],
  },
] as const;

export const CASES = [
  {
    name: "FinFlow AI",
    description:
      "Real-time fraud detection pipeline replacing a batch review system.",
    tags: ["Python", "Kafka", "ML", "AWS"],
    metric: "\u221298%",
    metricLabel: "mean time to detection",
  },
  {
    name: "HealthSync",
    description:
      "HIPAA-compliant patient data platform unifying 14 legacy record systems.",
    tags: ["TypeScript", "Postgres", "Azure", "FHIR"],
    metric: "3.2\u00d7",
    metricLabel: "clinician throughput",
  },
  {
    name: "LogiChain",
    description:
      "Event-driven logistics tracking with sub-second shipment visibility.",
    tags: ["Go", "Kafka", "Kubernetes"],
    metric: "\u221257%",
    metricLabel: "p95 latency",
  },
  {
    name: "TalentBridge",
    description:
      "LLM-assisted candidate matching integrated into an existing ATS.",
    tags: ["Next.js", "OpenAI", "Pinecone"],
    metric: "+44%",
    metricLabel: "recruiter qualified rate",
  },
] as const;

export const PROCESS_STEPS = [
  {
    n: "01",
    title: "Discovery",
    description:
      "Goals, constraints, risks. We understand the system you have and the system you need before writing code.",
  },
  {
    n: "02",
    title: "Architecture",
    description:
      "System design, stack choices, scope. Decisions documented, trade-offs explicit.",
  },
  {
    n: "03",
    title: "Development",
    description:
      "Short, reviewable cycles. Code quality is non-negotiable; performance and reliability are measured.",
  },
  {
    n: "04",
    title: "Delivery",
    description:
      "Handover, observability, runbooks. The system is yours to operate from day one.",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Bosona shipped a streaming fraud-detection pipeline in nine weeks that our internal team had scoped at six months. The documentation alone was worth the engagement.",
    name: "Maya Chen",
    role: "VP Engineering, FinFlow",
  },
  {
    quote:
      "Engineering-first is how they described themselves, and that is exactly what we got. No theatre, just a team that knew what they were building and why.",
    name: "David Ortiz",
    role: "CTO, HealthSync",
  },
  {
    quote:
      "Our internal architecture review caught zero issues post-handover. That has never happened with an outside team before.",
    name: "Priya Kapoor",
    role: "Head of Platform, LogiChain",
  },
] as const;

export const STATS = [
  { value: "40+", label: "Systems shipped" },
  { value: "7", label: "Disciplines" },
  { value: "100%", label: "Senior engineers" },
] as const;

export const FAQ_ITEMS = [
  {
    q: "What types of projects does Bosona take on?",
    a: "We work on full-stack software engineering, AI and data systems, platform/DevOps infrastructure, product design systems, and quality engineering. Projects range from greenfield builds to complex system migrations.",
  },
  {
    q: "How does an engagement typically start?",
    a: "Every engagement starts with a Discovery phase. We invest time understanding your goals, constraints, and the system you already have before writing any code or proposing architecture.",
  },
  {
    q: "Do you work with startups or enterprises?",
    a: "Both. Our clients range from funded startups building their first production system to enterprise teams modernizing legacy infrastructure. The common thread is they value engineering craft over speed-at-all-costs.",
  },
  {
    q: "What is your team structure?",
    a: "100% senior engineers. No juniors learning on your project. Every person on your team has shipped production systems at scale, and we keep teams small and focused.",
  },
  {
    q: "Where is Bosona based?",
    a: "Tallinn-headquartered, remote-first. We work with teams across time zones, with overlap hours structured around your core working day.",
  },
] as const;

export interface DeckSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  bullets?: string[];
  highlightCards?: Array<{ label: string; detail: string }>;
  cta?: { label: string; to: string };
}

export const COMPANY_INTRO_SLIDES: DeckSlide[] = [
  {
    id: "company-title",
    eyebrow: "A Square Innovations · Global Remote Delivery",
    title: "A² Innovations — Company Capability Deck",
    subtitle:
      "FORGE THE MIND. RULE THE MACHINE. Global remote-first engineering delivery with collaborative architecture and hands-on technical execution.",
    highlightCards: [
      { label: "Domain", detail: "AI · Automation · IoT · R&D · Technical Education" },
      { label: "Model", detail: "Remote-first global engineering + collaborative delivery" },
    ],
  },
  {
    id: "company-mission",
    eyebrow: "01 // Mission & Vision",
    title: "Engineering that thinks — and teaches",
    subtitle:
      "We build intelligent industrial and software systems that hold up in the field, and pass practical engineering craft to the next generation.",
    bullets: [
      "Practical first: measured in systems that run and skills that hold up on the job",
      "Curiosity with discipline: every prototype is bench-tested and documented",
      "Own the outcome: full source-code handover and transparent milestones",
    ],
  },
  {
    id: "company-pillars",
    eyebrow: "02 // Core Capabilities",
    title: "Five IT & engineering divisions under one roof",
    highlightCards: [
      {
        label: "Software & Product Engineering",
        detail: "Custom web apps, billing/inventory portals, REST APIs, and cloud hosting.",
      },
      {
        label: "AI & Business Automation",
        detail: "Structured LLM intake workflows, reporting pipelines, and internal tooling.",
      },
      {
        label: "IoT & Engineering R&D",
        detail:
          "Experimental sensor nodes, telemetry prototypes, downtime monitors, and operator dashboards.",
      },
      {
        label: "Cloud & Technical Education",
        detail: "Performance/SEO audits, AMC retainers, campus workshops, and internships.",
      },
    ],
  },
  {
    id: "company-process",
    eyebrow: "03 // Engineering Process",
    title: "From problem statement to working system",
    highlightCards: [
      { label: "01 Discover", detail: "Audit machine, workflow, or curriculum constraints." },
      {
        label: "02 Scope & Quote",
        detail: "Written architecture, milestones, and transparent quote.",
      },
      { label: "03 Sprint Build", detail: "Iterative firmware, AI, and web engineering demos." },
      { label: "04 QA & Support", detail: "Cross-device testing, source handover, and AMC." },
    ],
  },
  {
    id: "company-projects",
    eyebrow: "04 // Flagship Systems & Events",
    title: "Verified architectures & campus innovation",
    bullets: [
      "ASI FORGE 2026: Co-organized engineering hackathon & prize distribution at Loyola Institute of Technology & Science, Kanyakumari.",
      "Business Operations, Billing & Inventory Platform (PostgreSQL + RLS + audit logs).",
      "AI Solution Advisor & Automated Intake Pipeline (live at /advisor & /contact).",
      "Shop-Floor IoT Telemetry & Downtime Monitor (C/C++ nodes + live dashboard).",
    ],
  },
  {
    id: "company-tools",
    eyebrow: "05 // R&D & Interactive Tools",
    title: "Explore our interactive engineering suite",
    subtitle:
      "Visitors can model automation ROI in INR, inspect our 4-stage IoT pipeline, and test parametric CAD geometry directly in the browser.",
    cta: { label: "Open Interactive Tools", to: "/tools" },
  },
  {
    id: "company-contact",
    eyebrow: "06 // Start a Conversation",
    title: "Book a 20-minute discovery call",
    highlightCards: [
      { label: "Phone / WhatsApp", detail: "+91 63830 83336" },
      { label: "General Email", detail: "asquareinnovationsinfo@gmail.com" },
      { label: "Website", detail: "https://www.asquareinnovations.in" },
      {
        label: "Delivery",
        detail: "Global Remote Delivery & Collaborative Engineering",
      },
    ],
    cta: { label: "Book Discovery Call", to: "/contact" },
  },
];

export const WORKSHOP_DECK_SLIDES: DeckSlide[] = [
  {
    id: "ws-title",
    eyebrow: "A Square Innovations · Technical Education",
    title: "Technical Workshops & Lab Deck",
    subtitle:
      "Hands-on programming, systems, and hardware engineering workshops for colleges and engineering teams worldwide.",
    highlightCards: [
      { label: "Formats", detail: "2–5 Day Intensive Workshops · 4–12 Week Cohorts" },
      { label: "Delivery", detail: "Live remote interactive labs & collaborative sessions" },
    ],
  },
  {
    id: "ws-philosophy",
    eyebrow: "01 // Training Philosophy",
    title: "Forge the Mind through real builds",
    subtitle:
      "Every workshop pairs core computer science or hardware fundamentals with a tangible mini-project students can run, debug, and demo.",
    bullets: [
      "Zero slide-only theory — live coding, simulation, and hardware labs",
      "Clear prerequisites and structured module syllabi",
      "Designed for ECE, EEE, Mechanical, and CS/IT cohorts",
    ],
  },
  {
    id: "ws-tracks-1",
    eyebrow: "02 // Verified Tracks (Part 1)",
    title: "Software, Data & Systems Programming",
    highlightCards: [
      {
        label: "Python (with Matplotlib)",
        detail:
          "Beginner · Automation scripts, CSV/JSON parsing, and publication-grade Matplotlib charts.",
      },
      {
        label: "Java Full Stack",
        detail:
          "Intermediate · Core Java OOP, REST APIs, SQL persistence, and responsive UI integration.",
      },
      {
        label: "C++",
        detail: "Beginner · Modern C++, STL, memory safety, and hardware-ready state machines.",
      },
    ],
  },
  {
    id: "ws-tracks-2",
    eyebrow: "03 // Verified Tracks (Part 2)",
    title: "Core CS & Digital Hardware Design",
    highlightCards: [
      {
        label: "Data Structures & Algorithms",
        detail: "Intermediate · Complexity, hashing, trees, graphs, DP, and interview readiness.",
      },
      {
        label: "Operating Systems",
        detail:
          "College Workshop · Processes, threads, scheduling, paging, and Linux system-call labs.",
      },
      {
        label: "Verilog",
        detail:
          "College Workshop · Combinational/sequential RTL, FSMs, testbenches, and UART/PWM blocks.",
      },
    ],
  },
  {
    id: "ws-lab-structure",
    eyebrow: "04 // Hands-On Lab Structure",
    title: "How a typical campus workshop runs",
    bullets: [
      "Session 1: Problem framing, environment setup, and core mental models",
      "Session 2–3: Guided implementation of modules with live debugging",
      "Final Session: Mini-project build, code/waveform review, and completion guidance",
    ],
  },
  {
    id: "ws-outcomes",
    eyebrow: "05 // Outcomes & ASI FORGE",
    title: "Built alongside real engineering events",
    subtitle:
      "We also co-organize technical hackathons like ASI FORGE 2026 (Loyola Institute of Technology & Science, Kanyakumari), mentoring student teams from idea to working prototype.",
    cta: { label: "Explore Workshop Syllabi", to: "/tools" },
  },
  {
    id: "ws-cta",
    eyebrow: "06 // Partner With Us",
    title: "Schedule a workshop for your department",
    highlightCards: [
      { label: "Phone / WhatsApp", detail: "+91 63830 83336" },
      { label: "Email", detail: "asquareinnovationsinfo@gmail.com" },
    ],
    cta: { label: "Enquire for Campus Workshop", to: "/contact" },
  },
];

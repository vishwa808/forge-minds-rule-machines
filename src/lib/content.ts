import {
  Bot,
  Building2,
  CalendarClock,
  CircuitBoard,
  CloudCog,
  Code2,
  Cpu,
  FlaskConical,
  GraduationCap,
  Layers,
  MonitorCog,
  Network,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface ServiceItem {
  slug: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  details: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "software-it-consultancy",
    title: "AI, Automation & Custom Software Engineering",
    icon: Cpu,
    summary:
      "Intelligent automation workflows, industrial software platforms, and IT systems consultancy tailored to real operational requirements.",
    details: [
      "AI-assisted workflows and decision tools",
      "Industrial automation software and dashboards",
      "IT systems architecture and consultancy",
      "Ongoing software maintenance and support",
    ],
  },
  {
    slug: "research-development",
    title: "Engineering R&D, IoT & Smart Industrial Prototyping",
    icon: FlaskConical,
    summary:
      "Applied research and experimental development in embedded electronics, IoT telemetry, and smart industrial systems — from feasibility to working prototype.",
    details: [
      "IoT sensor nodes and telemetry prototypes",
      "Smart industrial system feasibility studies",
      "Embedded hardware and firmware R&D",
      "Technical documentation and evaluation reports",
    ],
  },
  {
    slug: "technical-education",
    title: "Technical Education, Labs & Workshops",
    icon: GraduationCap,
    summary:
      "Hands-on technical instruction in AI, automation, embedded IoT, and software engineering for students, colleges, and industry teams.",
    details: [
      "Campus workshops and intensive bootcamps",
      "Guided student R&D and capstone projects",
      "Corporate and technician upskilling programs",
      "Practical lab curricula and training kits",
    ],
  },
  {
    slug: "internship-placement",
    title: "Internship & Career Placement Support",
    icon: Network,
    summary:
      "Industry-aligned internship coordination and placement support connecting trained candidates with engineering and technology roles.",
    details: [
      "Structured internship coordination",
      "Candidate and employer matching support",
      "Recruitment and placement assistance",
      "Technical portfolio and career-readiness guidance",
    ],
  },
  {
    slug: "software-publishing-hosting",
    title: "Software Publishing, Cloud & Telemetry Platforms",
    icon: MonitorCog,
    summary:
      "Published business applications, web-based monitoring dashboards, and managed hosting or ETL data-processing pipelines.",
    details: [
      "Published business and operations web apps",
      "Connected telemetry dashboards and portals",
      "Managed hosting and data-processing pipelines",
      "Reliable web-based software delivery",
    ],
  },
  {
    slug: "ecommerce-retail",
    title: "E-Commerce Retail & Technical Product Supply",
    icon: CircuitBoard,
    summary:
      "Direct online retail and catalog trading for approved brand, educational, and technology products.",
    details: [
      "Online store and D2C storefront retail",
      "Digital and physical product catalog trading",
      "Institutional and kit order enquiries",
      "Product specifications and usage guidance",
    ],
  },
];

export type ServiceSwitchCategory = "All" | "Build & Automate" | "R&D & Support" | "Courses";

export interface CoreServiceCard {
  id: string;
  index: string;
  category: "Build & Automate" | "R&D & Support";
  tag: string;
  title: string;
  outcome: string;
  deliverables: [string, string, string];
  transparencyTag: string;
  ctaLabel: string;
  ctaTo: "/contact" | "/advisor" | "/tools";
  icon: LucideIcon;
}

export const CORE_SERVICES: CoreServiceCard[] = [
  {
    id: "software-saas",
    index: "01",
    category: "Build & Automate",
    tag: "Software & SaaS",
    title: "Software & SaaS Products",
    outcome:
      "Billing, inventory, route tracking, and web/desktop business tools built for fast everyday work.",
    deliverables: [
      "Operations & billing portals",
      "Inventory & route tracking apps",
      "Packaged SaaS & utility tools",
    ],
    transparencyTag: "Written scope · Full handover",
    ctaLabel: "Start a Project",
    ctaTo: "/contact",
    icon: Code2,
  },
  {
    id: "ai-automation",
    index: "02",
    category: "Build & Automate",
    tag: "AI & Integration",
    title: "AI Automation & IT Integration",
    outcome:
      "Workflow automation, Gemini/API integration, data scripts, and clear technical audits that cut manual effort.",
    deliverables: [
      "AI workflow & API integration",
      "Data migration & ETL scripting",
      "Stack & feasibility audits",
    ],
    transparencyTag: "Clear milestones · Zero lock-in",
    ctaLabel: "Try AI Advisor",
    ctaTo: "/advisor",
    icon: Bot,
  },
  {
    id: "rd-iot-prototypes",
    index: "03",
    category: "R&D & Support",
    tag: "Applied R&D",
    title: "Applied R&D & IoT Prototypes",
    outcome:
      "Working proof-of-concept builds, sensor/embedded demos, and feasibility tests so you validate ideas before scaling.",
    deliverables: [
      "Experimental IoT & sensor demos",
      "Proof-of-concept (PoC) prototypes",
      "Simulation & feasibility studies",
    ],
    transparencyTag: "Hardware-software PoC · Documented",
    ctaLabel: "Explore R&D Tools",
    ctaTo: "/tools",
    icon: CircuitBoard,
  },
  {
    id: "cloud-hosting-amc",
    index: "04",
    category: "R&D & Support",
    tag: "Cloud & Care",
    title: "Cloud Hosting, Data & Maintenance",
    outcome:
      "Managed hosting, automated reporting pipelines, bug fixes, updates, and calm ongoing support retainers.",
    deliverables: [
      "Managed web & database hosting",
      "Automated reporting & backup flows",
      "Ongoing AMC patches & support",
    ],
    transparencyTag: "Predictable retainers · SLA hygiene",
    ctaLabel: "Book Support",
    ctaTo: "/contact",
    icon: CloudCog,
  },
];

export interface ExtendedServiceCard {
  id: string;
  tag: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaTo: "/contact";
  icon: LucideIcon;
}

export const EXTENDED_SERVICES: ExtendedServiceCard[] = [
  {
    id: "talent-hiring",
    tag: "Talent & Hiring",
    title: "Technical Talent & Hiring Coordination",
    description:
      "Screening, shortlisting, and campus/internship hiring coordination — honest evaluation with zero fake placement guarantees.",
    ctaLabel: "Enquire",
    ctaTo: "/contact",
    icon: Network,
  },
  {
    id: "curated-catalog",
    tag: "Curated Catalog",
    title: "Online Store & Curated Catalog",
    description:
      "Direct online sales of approved brand, educational, and technical essentials with transparent specifications.",
    ctaLabel: "Enquire",
    ctaTo: "/contact",
    icon: Building2,
  },
];

export interface CourseTrackCard {
  id: string;
  title: string;
  level: "Beginner" | "Intermediate" | "College Workshop";
  summary: string;
  audience: string;
  formatOptions: string;
  miniProjectOutcome: string;
  topics: string[];
  enquirySubject: string;
}

export const COURSE_TRACKS: CourseTrackCard[] = [
  {
    id: "python-matplotlib",
    title: "Python (with Matplotlib)",
    level: "Beginner",
    summary: "Automation scripts, clean data parsing, and visual charts from scratch.",
    audience: "First-year students, non-CS learners & aspiring analysts",
    formatOptions: "1-day intensive · 3-day bootcamp · Online or on-campus",
    miniProjectOutcome:
      "Build a CSV/log parser that cleans raw records and outputs publication-ready Matplotlib charts.",
    topics: [
      "Core Python syntax, functions & file handling",
      "Parsing CSV/JSON operational datasets cleanly",
      "Plotting line, bar & multi-panel Matplotlib figures",
      "Debugging & structuring reusable automation scripts",
    ],
    enquirySubject: "Workshop Enquiry: Python (with Matplotlib)",
  },
  {
    id: "java-full-stack",
    title: "Java Full Stack",
    level: "Intermediate",
    summary: "Core Java OOP, REST APIs, SQL databases, and connected modern UIs.",
    audience: "Engineering students & early-career developers",
    formatOptions: "2–5 day hands-on cohort · Online or on-campus",
    miniProjectOutcome:
      "Ship a multi-screen CRUD web app backed by a structured Java REST API and SQL database.",
    topics: [
      "Object-oriented design & clean Java collections",
      "REST API routing, validation & error handling",
      "Relational SQL schema design & queries",
      "Connecting frontend forms & state to backend endpoints",
    ],
    enquirySubject: "Workshop Enquiry: Java Full Stack",
  },
  {
    id: "cpp-systems",
    title: "C++ Systems",
    level: "Beginner",
    summary: "Modern C++, STL patterns, memory clarity, and structured state machines.",
    audience: "CS/ECE undergraduates & embedded systems learners",
    formatOptions: "2-day workshop · Online or on-campus",
    miniProjectOutcome:
      "Implement a deterministic CLI/embedded state-machine controller using modern C++ and STL.",
    topics: [
      "References, RAII & deterministic memory safety",
      "STL containers, iterators & clean algorithms",
      "Modular headers & structured state machines",
      "Compiling, profiling & diagnosing runtime bugs",
    ],
    enquirySubject: "Workshop Enquiry: C++ Systems",
  },
  {
    id: "dsa-problem-solving",
    title: "Data Structures & Algorithms",
    level: "Intermediate",
    summary: "Problem-solving intuition, complexity analysis, and interview readiness.",
    audience: "Placement-prep cohorts & competitive coding learners",
    formatOptions: "3-day sprint or multi-week cohort · Online or on-campus",
    miniProjectOutcome:
      "Solve timed pattern challenges with verified Big-O time/space trade-off walkthroughs.",
    topics: [
      "Arrays, sliding windows, stacks & hash maps",
      "Trees, graphs, BFS/DFS & shortest-path intuition",
      "Recursion, backtracking & dynamic programming patterns",
      "Live dry-runs & complexity trade-off analysis",
    ],
    enquirySubject: "Workshop Enquiry: Data Structures & Algorithms",
  },
  {
    id: "operating-systems",
    title: "Operating Systems",
    level: "Intermediate",
    summary: "Processes, threads, scheduling, synchronization, and memory internals.",
    audience: "Pre-final/final year CS & systems engineering students",
    formatOptions: "2-day technical deep-dive · Online or on-campus",
    miniProjectOutcome:
      "Simulate CPU scheduling and deadlock-free producer/consumer threads with clear trace logs.",
    topics: [
      "Processes vs. threads & context-switch mechanics",
      "CPU scheduling policies & latency vs. throughput",
      "Mutexes, semaphores & deadlock prevention",
      "Virtual memory, paging & Linux process inspection",
    ],
    enquirySubject: "Workshop Enquiry: Operating Systems",
  },
  {
    id: "verilog-hdl",
    title: "Verilog HDL",
    level: "College Workshop",
    summary: "RTL design, simulation testbenches, FSMs, and digital hardware fundamentals.",
    audience: "ECE / EEE / VLSI college departments & lab cohorts",
    formatOptions: "1–3 day campus lab workshop · On-campus or hybrid",
    miniProjectOutcome:
      "Design, simulate, and verify a finite-state-machine digital controller with waveform testbenches.",
    topics: [
      "Combinational & sequential RTL modeling in Verilog",
      "Clocking, reset discipline & blocking vs. non-blocking",
      "Finite State Machines (Mealy & Moore) from spec",
      "Writing self-checking testbenches & waveform debugging",
    ],
    enquirySubject: "Workshop Enquiry: Verilog HDL",
  },
];

export interface TeachingPillar {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const TEACHING_PILLARS: TeachingPillar[] = [
  {
    title: "Hands-On First",
    description: "Live coding & lab exercises, zero passive slide reading.",
    icon: Code2,
  },
  {
    title: "Real Mini-Project",
    description: "Every learner builds, debugs, and demos a working project.",
    icon: Wrench,
  },
  {
    title: "Honest Mentorship",
    description: "Clear Q&A, practical feedback, and transparent outcomes.",
    icon: ShieldCheck,
  },
];

export interface DeliveryStep {
  step: string;
  title: string;
  detail: string;
}

export const DELIVERY_STEPS: DeliveryStep[] = [
  {
    step: "01",
    title: "Written Scope",
    detail: "Exact deliverables, stack, and milestones agreed upfront.",
  },
  {
    step: "02",
    title: "Live Progress",
    detail: "Working sprint demos you can test directly, not vague updates.",
  },
  {
    step: "03",
    title: "Full Ownership",
    detail: "Clean code, documentation, and transparent handover.",
  },
  {
    step: "04",
    title: "Clear Support",
    detail: "Flexible ongoing maintenance when you actually need it.",
  },
];

export interface ServicePillar {
  slug: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  deliverables: string[];
  imageKey: "automation" | "ai" | "iot" | "cloud" | "education";
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    slug: "software-product-engineering",
    title: "Software Publishing & Application Products",
    icon: Code2,
    summary:
      "Published business operations and billing applications, SaaS platforms, inventory/route tracking tools, and curated e-commerce channels.",
    deliverables: [
      "Business operations & billing applications",
      "SaaS platforms & packaged utility tools",
      "Application releases & software licensing",
      "Online storefront & curated catalog trading",
    ],
    imageKey: "automation",
  },
  {
    slug: "ai-business-automation",
    title: "AI Workflow Automation & IT Integration",
    icon: Bot,
    summary:
      "AI workflow automation, API and third-party tool integration, data migration scripting, and IT troubleshooting.",
    deliverables: [
      "AI workflow automation & structured intake",
      "Third-party tool & REST API integration",
      "Data migration scripting & technical utilities",
      "Automation feasibility advisory",
    ],
    imageKey: "ai",
  },
  {
    slug: "iot-smart-industrial",
    title: "Applied Engineering R&D & IoT Prototypes",
    icon: CircuitBoard,
    summary:
      "Experimental engineering R&D, proof-of-concept (PoC) prototypes, experimental IoT/sensor demos, and algorithm simulation studies.",
    deliverables: [
      "Experimental IoT & embedded R&D demos",
      "Proof-of-concept (PoC) prototypes",
      "Algorithm & simulation experiments",
      "Technical feasibility & research studies",
    ],
    imageKey: "iot",
  },
  {
    slug: "cloud-maintenance-consulting",
    title: "IT Consultancy, Managed Hosting & AMC",
    icon: CloudCog,
    summary:
      "IT architecture consultancy, performance/SEO technical audits, managed cloud hosting, ETL data pipelines, and ongoing software AMC.",
    deliverables: [
      "IT architecture & stack consultancy",
      "Managed web, app & database hosting",
      "Automated ETL & reporting pipelines",
      "Software support, patches & AMC",
    ],
    imageKey: "cloud",
  },
  {
    slug: "education-rd-hiring",
    title: "Technical Education, Support & Placement",
    icon: GraduationCap,
    summary:
      "Hands-on workshops (Python, Java Full Stack, C++, DSA, OS, Verilog), curriculum and hackathon support, and technical placement coordination.",
    deliverables: [
      "Hands-on workshops & cohorts",
      "Curriculum design & hackathon coordination",
      "Automated e-certificate & event systems",
      "Internship & placement coordination",
    ],
    imageKey: "education",
  },
];

export interface TechStackGroup {
  category: string;
  items: string[];
}

export const TECH_STACK_GROUPS: TechStackGroup[] = [
  {
    category: "Frontend & Web",
    items: ["React", "TypeScript", "Vite", "TanStack Start", "Tailwind CSS"],
  },
  {
    category: "Backend & Databases",
    items: ["Node.js", "Python", "Java", "PostgreSQL / Supabase", "REST APIs"],
  },
  {
    category: "Mobile Apps",
    items: ["React Native", "Responsive PWAs", "Cross-Platform UI"],
  },
  {
    category: "Cloud & Deployment",
    items: ["Cloudflare", "Vercel", "Git & CI/CD", "Managed Web Hosting"],
  },
  {
    category: "AI & Automation",
    items: ["LLM Integrations", "Structured JSON Workflows", "Process Scripting"],
  },
  {
    category: "Embedded & IoT R&D",
    items: ["C / C++", "Microcontrollers & Sensors", "Telemetry Dashboards", "R&D Prototypes"],
  },
];

export interface EngagementModel {
  title: string;
  icon: LucideIcon;
  bestFor: string;
  included: string[];
  subject: string;
  ctaLabel: string;
}

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    title: "Fixed-Scope Build",
    icon: Layers,
    bestFor: "Defined MVPs, business websites, billing/inventory apps, or IoT prototypes.",
    included: [
      "Clear milestone plan & written scope before kickoff",
      "Regular sprint demos & review checkpoints",
      "Full source-code handover on final milestone completion",
    ],
    subject: "Fixed-Scope Build Enquiry",
    ctaLabel: "Scope a fixed build",
  },
  {
    title: "Monthly Retainer / AMC",
    icon: CalendarClock,
    bestFor: "Growing teams needing ongoing updates, monitoring, bug fixes, and automation.",
    included: [
      "Agreed monthly hours for enhancements & maintenance",
      "Performance, uptime & dependency hygiene",
      "Priority technical support for live operations",
    ],
    subject: "Monthly Retainer / AMC Enquiry",
    ctaLabel: "Discuss a retainer",
  },
  {
    title: "Institutional & Training Partner",
    icon: Building2,
    bestFor: "Colleges, departments, and organizations running workshops, hackathons, or cohorts.",
    included: [
      "Custom syllabus tailored to student or technician level",
      "Hands-on lab delivery (remote worldwide or collaborative on-site)",
      "Event coordination, mentorship & completion support",
    ],
    subject: "Institutional & Training Partnership",
    ctaLabel: "Partner with us",
  },
];

export const DELIVERY_STANDARDS = {
  steps: [
    {
      step: "01",
      title: "Discover",
      detail: "Align on goals, constraints, and operational context.",
    },
    {
      step: "02",
      title: "Scope & Quote",
      detail: "Written architecture, milestones, and transparent estimate.",
    },
    {
      step: "03",
      title: "Sprint Build",
      detail: "Iterative engineering with regular working demos.",
    },
    {
      step: "04",
      title: "QA & Launch",
      detail: "Cross-device testing, deployment, and documentation.",
    },
    {
      step: "05",
      title: "Support Window",
      detail: "Agreed post-launch handover and maintenance support.",
    },
  ],
  trustMarkers: [
    {
      label: "Source-Code Handover",
      detail: "Clean repository & asset ownership upon final milestone payment.",
    },
    {
      label: "NDA Available",
      detail: "Mutual non-disclosure agreement signed on request before scoping.",
    },
    {
      label: "Remote Worldwide",
      detail: "Virtual engineering operations delivering for businesses and teams worldwide.",
    },
    {
      label: "Clear Milestones",
      detail: "Written scope, sprint demos, and transparent milestone sign-off.",
    },
  ],
} as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "How long does a typical software, automation, or IoT project take?",
    answer:
      "Focused business websites or automation workflows typically take 2 to 4 weeks, while custom web platforms, billing/operations systems, or hardware-software IoT prototypes take 4 to 10 weeks depending on scope. Exact milestones are confirmed in writing before work begins.",
  },
  {
    question: "How do pricing and project quotes work?",
    answer:
      "Every engagement is scoped individually after a short discovery call so you only pay for what your workflow actually needs. We provide a written proposal with clear milestones for Fixed-Scope Builds or agreed monthly terms for Retainers/AMC.",
  },
  {
    question: "Do you provide formal proposals and invoicing?",
    answer:
      "Yes. We provide written scope proposals, milestone schedules, and formal invoicing for businesses and institutions. Applicable billing and tax details are confirmed during project scoping.",
  },
  {
    question: "Who owns the source code and intellectual property?",
    answer:
      "For custom client builds, full source code, repository history, and project documentation are handed over to you upon completion of the final milestone payment. We also sign an NDA on request before you share proprietary specifications.",
  },
  {
    question: "How do you collaborate with remote and global clients?",
    answer:
      "We operate as a remote-first engineering team, delivering software, AI automation, IoT architecture, and technical training worldwide via async milestones, live sprint demos, and collaborative documentation.",
  },
  {
    question: "What happens after launch? Do you offer maintenance?",
    answer:
      "Every build includes an agreed post-launch support window for bug fixes and handover guidance. Teams that need ongoing feature updates, hosting oversight, or automation refinements can continue on a Monthly Retainer / AMC.",
  },
];

export interface CaseStudy {
  id: string;
  category: "Business Software" | "AI & Web" | "IoT & R&D" | "Events";
  title: string;
  context: string;
  problem: string;
  architecture: string;
  stack: string[];
  outcome: string;
  status: "published" | "template";
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "asi-forge-2026",
    category: "Events",
    title: "ASI FORGE 2026 — Engineering & Innovation Hackathon",
    context: "Loyola Institute of Technology & Science, Kanyakumari",
    problem:
      "Students needed practical, industry-framed engineering problem statements and structured evaluation beyond textbook theory.",
    architecture:
      "Co-organized technical challenge tracks, mentored student teams on practical prototyping, and participated in formal prize distribution with institute leadership.",
    stack: ["Applied Engineering", "Prototyping", "Technical Mentorship"],
    outcome:
      "Completed in-person event with student teams and Principal Dr. J. D. Darwin M.E., Ph.D. Photos featured in the Events & Hackathons gallery below.",
    status: "published",
  },
  {
    id: "blueprint-operations-billing",
    category: "Business Software",
    title: "Business Operations, Billing & Inventory Platform",
    context: "Representative Architecture · Case study write-up available on request",
    problem:
      "Growing regional businesses often rely on fragmented spreadsheets for invoicing, stock tracking, and daily order reconciliation.",
    architecture:
      "Role-based web portal with normalized PostgreSQL schema, automated invoice/report generation, and exportable audit logs.",
    stack: ["React", "TypeScript", "PostgreSQL / Supabase", "REST APIs"],
    outcome:
      "Representative Architecture — detailed walkthrough and live demo shared on discovery call.",
    status: "template",
  },
  {
    id: "blueprint-ai-intake-workflow",
    category: "AI & Web",
    title: "AI Solution Advisor & Automated Intake Pipeline",
    context: "Representative Architecture · Case study write-up available on request",
    problem:
      "Service teams spend hours manually triaging unstructured client inquiries and mapping requirements to the right technical scope.",
    architecture:
      "Schema-validated AI triage endpoint paired with structured intake forms, honeypot spam protection, and server-side database persistence.",
    stack: ["TanStack Start", "TypeScript", "Structured LLM JSON", "Zod"],
    outcome:
      "Representative Architecture — live implementation powering our /advisor and /contact workflows.",
    status: "template",
  },
  {
    id: "blueprint-iot-telemetry",
    category: "IoT & R&D",
    title: "Shop-Floor IoT Telemetry & Downtime Monitor",
    context: "Representative Architecture · Case study write-up available on request",
    problem:
      "Small and mid-sized industrial lines lack real-time visibility into machine stoppages, sensor thresholds, and shift logs.",
    architecture:
      "Microcontroller sensor nodes publishing status events to a lightweight cloud ingestion API and browser-based operator dashboard.",
    stack: ["C / C++", "Embedded Sensors", "REST APIs", "Web Dashboard"],
    outcome:
      "Representative Architecture — hardware-software prototype architecture available for industrial scoping.",
    status: "template",
  },
];

export interface ProductCategory {
  name: string;
  description: string;
  icon: LucideIcon;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    name: "Published Software & SaaS Tools",
    description: "Packaged business operations, billing, and workflow applications.",
    icon: MonitorCog,
  },
  {
    name: "IoT R&D Prototype Kits",
    description: "Experimental sensor nodes and telemetry proof-of-concept prototypes.",
    icon: Network,
  },
  {
    name: "Telemetry & Operations Dashboards",
    description: "Web-based monitoring portals and automated reporting pipelines.",
    icon: Cpu,
  },
  {
    name: "Training & Workshop Kits",
    description: "Educational lab kits and approved technical products supplied via e-commerce.",
    icon: GraduationCap,
  },
];

export interface TrainingTrack {
  title: string;
  icon: LucideIcon;
  audience: string;
  outcomes: string[];
  duration: string;
}

export const TRAINING_TRACKS: TrainingTrack[] = [
  {
    title: "Python & Systems Programming",
    icon: MonitorCog,
    audience:
      "Engineering students and teams building automation and data visualization workflows.",
    outcomes: [
      "Automate file, CSV, and JSON workflows in Python",
      "Build publication-ready charts with Matplotlib",
      "Write clean, modular C++ and algorithmic solutions",
    ],
    duration: "2–5 day workshops · cohort tracks",
  },
  {
    title: "Embedded R&D & IoT Prototyping",
    icon: CircuitBoard,
    audience: "ECE/EEE students and makers exploring experimental connected prototypes.",
    outcomes: [
      "Program microcontrollers in C/C++ with confidence",
      "Interface sensors and telemetry gateways",
      "Ship a working IoT R&D prototype with live dashboard",
    ],
    duration: "Project-driven lab format",
  },
  {
    title: "Java Full Stack & Web Engineering",
    icon: Cpu,
    audience: "CS/IT students and developers building REST APIs and database-backed web apps.",
    outcomes: [
      "Build structured REST APIs and SQL persistence",
      "Integrate modern front-ends with clean validation",
      "Graduate with a portfolio of working builds",
    ],
    duration: "Intensive cohort format",
  },
  {
    title: "Verilog, OS & DSA Foundations",
    icon: GraduationCap,
    audience: "Departments and engineering cohorts strengthening core systems and RTL skills.",
    outcomes: [
      "Design and simulate Verilog RTL modules and testbenches",
      "Master Operating Systems concurrency and DSA patterns",
      "Receive structured assessments and completion certificates",
    ],
    duration: "Tailored to your cohort",
  },
];

export const ENGINEERING_PROCESS = [
  {
    step: "01",
    title: "Discover",
    text: "We audit your workflow, data, or curriculum requirements and define clear technical constraints.",
  },
  {
    step: "02",
    title: "Architect",
    text: "System architecture, IoT R&D topology, AI workflows, and software data models are planned together.",
  },
  {
    step: "03",
    title: "Build",
    text: "Iterative R&D prototyping, software engineering, and verification before delivery.",
  },
  {
    step: "04",
    title: "Deploy & Support",
    text: "Clean handover with documentation, training, and ongoing AMC support.",
  },
] as const;

export const ENGAGEMENT_MODES = [
  {
    title: "Build for Industry",
    icon: Wrench,
    text: "Turnkey automation, IoT, electronics and software projects delivered with documentation and support.",
  },
  {
    title: "Co-develop & Prototype",
    icon: FlaskConical,
    text: "Joint R&D engagements where we prototype, test and de-risk your product idea in our lab.",
  },
  {
    title: "Train Your Team",
    icon: GraduationCap,
    text: "Skill programs for students, technicians and engineers — in our lab or on your campus.",
  },
];

export const SITE = {
  name: "A² Innovations",
  legalName: "A Square Innovations",
  tagline: "Forge the Mind. Rule the Machine.",
};

export { ShieldCheck };

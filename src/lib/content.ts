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
  registrationCodes: string[];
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
    registrationCodes: ["62013", "62020", "62099"],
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
    registrationCodes: ["72100"],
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
    registrationCodes: ["85499", "85500"],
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
    registrationCodes: ["78100"],
  },
  {
    slug: "software-publishing-hosting",
    title: "Software Publishing, Cloud & IoT Data Platforms",
    icon: MonitorCog,
    summary:
      "Web-based monitoring applications, SCADA/HMI companion tools, and managed hosting or telemetry data-processing platforms.",
    details: [
      "Published business and industrial web apps",
      "Connected device dashboards and portals",
      "Managed hosting and data-processing services",
      "Reliable web-based software delivery",
    ],
    registrationCodes: ["58202", "63119"],
  },
  {
    slug: "ecommerce-retail",
    title: "Hardware Kits & Technology E-commerce",
    icon: CircuitBoard,
    summary:
      "Direct online supply of electronics modules, industrial training kits, and educational technology products across Tamil Nadu and India.",
    details: [
      "Curated electronics and training kit catalogue",
      "Institutional and lab equipment enquiries",
      "Digital order handling and dispatch support",
      "Product specifications and usage guidance",
    ],
    registrationCodes: ["47912"],
  },
];

export interface ServicePillar {
  slug: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  deliverables: string[];
  registrationCodes: string[];
  imageKey: "automation" | "ai" | "iot" | "cloud" | "education";
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    slug: "software-product-engineering",
    title: "Software & Product Engineering",
    icon: Code2,
    summary:
      "Custom web applications, SaaS platforms, business billing and inventory dashboards, REST/API integrations, mobile apps, e-commerce storefronts, and cloud hosting/publishing.",
    deliverables: [
      "Custom web apps & internal operations portals",
      "Billing, inventory & workflow dashboards",
      "REST/API integrations & mobile app builds",
      "E-commerce storefronts & software publishing",
    ],
    registrationCodes: ["58202", "62013", "47912"],
    imageKey: "automation",
  },
  {
    slug: "ai-business-automation",
    title: "AI & Business Process Automation",
    icon: Bot,
    summary:
      "Practical workflow automation, AI assistant and chat integrations, internal reporting pipelines, and custom productivity tooling built around your actual team processes.",
    deliverables: [
      "AI assistant & structured intake integrations",
      "Automated reporting & document pipelines",
      "Internal productivity & approval tooling",
      "Process bottleneck analysis & automation",
    ],
    registrationCodes: ["62013", "62020", "72100"],
    imageKey: "ai",
  },
  {
    slug: "iot-smart-industrial",
    title: "IoT, Embedded & Smart Industrial Systems",
    icon: CircuitBoard,
    summary:
      "Hardware-software prototyping, sensor telemetry dashboards, industrial monitoring, and applied engineering R&D bridging physical machines with real-time software.",
    deliverables: [
      "Embedded microcontroller & PCB prototyping",
      "Sensor telemetry & downtime dashboards",
      "Smart industrial monitoring & control logic",
      "Feasibility studies & R&D documentation",
    ],
    registrationCodes: ["72100", "62013", "62099"],
    imageKey: "iot",
  },
  {
    slug: "cloud-maintenance-consulting",
    title: "Cloud, Maintenance & IT Consulting",
    icon: CloudCog,
    summary:
      "Deployment and hosting architecture, web performance and technical SEO audits, ongoing maintenance/AMC, and clear technical advisory without vendor lock-in.",
    deliverables: [
      "Cloud hosting & deployment architecture",
      "Web performance & technical SEO audits",
      "Ongoing maintenance, updates & AMC",
      "System architecture & vendor-neutral advisory",
    ],
    registrationCodes: ["62020", "62099", "63119"],
    imageKey: "cloud",
  },
  {
    slug: "education-rd-hiring",
    title: "Technical Education, R&D Labs & Hiring Support",
    icon: GraduationCap,
    summary:
      "College workshops, hackathons (ASI FORGE), hands-on engineering training, structured internships, and placement/talent coordination across Tamil Nadu.",
    deliverables: [
      "Campus workshops, bootcamps & hackathons",
      "Guided student R&D & lab training kits",
      "Structured industry-aligned internships",
      "Candidate readiness & placement coordination",
    ],
    registrationCodes: ["72100", "78100", "85499", "85500"],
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
    category: "Embedded & IoT",
    items: ["C / C++", "Microcontrollers & Sensors", "Telemetry Dashboards", "HMI / PLC Basics"],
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
      "Hands-on lab delivery (remote or on-site in Tamil Nadu)",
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
      label: "Remote + On-Site",
      detail: "Virtual engineering operations with on-site visits across Tamil Nadu.",
    },
    {
      label: "Udyam Registered",
      detail: "Registered MSME under UDYAM-TN-18-0100597.",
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
    question: "Do you work remotely or on-site in Tamil Nadu?",
    answer:
      "We operate virtually from Oddanchatram, Tamil Nadu, delivering software, AI, and consulting remotely while supporting on-site industrial visits, hardware commissioning, and college workshops across Oddanchatram, Dindigul, Madurai, Coimbatore, Trichy, Chennai, Tirunelveli, Kanyakumari, and statewide.",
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
    name: "Industrial Control Panels",
    description: "Custom-wired PLC and relay control enclosures built for shop-floor reliability.",
    icon: Wrench,
  },
  {
    name: "IoT Monitoring Nodes",
    description:
      "Connected sensor hardware for real-time telemetry, alerts, and predictive tracking.",
    icon: Network,
  },
  {
    name: "HMI / SCADA Interfaces",
    description: "Operator touchscreens and supervisory dashboards for clear machine visibility.",
    icon: MonitorCog,
  },
  {
    name: "Training & Lab Kits",
    description: "Modular automation, embedded, and robotics benches for colleges and workshops.",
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
    title: "Industrial Automation Fundamentals",
    icon: MonitorCog,
    audience: "Engineering students, electricians and technicians moving into automation.",
    outcomes: [
      "Read and wire basic control circuits confidently",
      "Write, simulate and debug ladder logic on real PLC hardware",
      "Operate and configure a touchscreen HMI",
    ],
    duration: "6 weeks · weekend & evening batches",
  },
  {
    title: "Embedded Systems & IoT",
    icon: CircuitBoard,
    audience: "ECE/EEE students and makers who want to build connected devices.",
    outcomes: [
      "Program microcontrollers in C/C++ with confidence",
      "Interface sensors, displays and actuators",
      "Ship a working IoT prototype with live dashboard",
    ],
    duration: "8 weeks · project-driven format",
  },
  {
    title: "AI & Full-Stack Software Engineering",
    icon: Cpu,
    audience: "CS/IT students and career-switchers targeting product development roles.",
    outcomes: [
      "Build responsive front-ends and REST/API back-ends",
      "Integrate AI workflows, databases, auth and deployment pipelines",
      "Graduate with a portfolio of deployed projects",
    ],
    duration: "12 weeks · intensive",
  },
  {
    title: "Corporate & Campus Skill Programs",
    icon: GraduationCap,
    audience: "Companies upskilling technicians and colleges running value-added programs.",
    outcomes: [
      "Custom syllabus mapped to your equipment and goals",
      "On-site or in-lab delivery with assessment reports",
      "Certificates of completion for participants",
    ],
    duration: "Tailored to your team",
  },
];

export const ENGINEERING_PROCESS = [
  {
    step: "01",
    title: "Discover",
    text: "We audit your machine, workflow, or curriculum requirements and define clear technical constraints.",
  },
  {
    step: "02",
    title: "Architect",
    text: "Hardware schematics, PLC/IoT topology, AI workflows, and software data models are planned together.",
  },
  {
    step: "03",
    title: "Build",
    text: "Rapid lab prototyping, firmware and software engineering, and bench testing before deployment.",
  },
  {
    step: "04",
    title: "Deploy & Support",
    text: "Clean handover with documentation, operator training, and ongoing engineering support.",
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

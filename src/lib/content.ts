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
    registrationCodes: ["58202", "63119"],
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
    registrationCodes: ["47912"],
  },
];

/**
 * FUTURE NOTE: Before scaling interstate online sales or listing on third-party
 * marketplaces, verify applicable GST registration requirements and set GSTIN here
 * once registered.
 */
export const BUSINESS_TAX_CONFIG: { gstin?: string | undefined } = {
  gstin: undefined,
};

export type NicActivityCategory = "Software & IT" | "R&D" | "Education & Talent" | "E-Commerce";

export interface NicActivity {
  sno: number;
  nicCode: string;
  activityType: "Services" | "Trading";
  officialDescription: string;
  pillarNumber: 1 | 2 | 3 | 4 | 5;
  pillarTitle: string;
  category: NicActivityCategory;
  title: string;
  offerings: string[];
  deliveryFormat: string;
  ctaLabel: string;
  ctaTo: "/contact" | "/advisor" | "/tools";
  complianceNote?: string;
  isRegistered: boolean;
}

export const NIC_ACTIVITIES: NicActivity[] = [
  {
    sno: 1,
    nicCode: "58202",
    activityType: "Services",
    officialDescription: "Publishing of operating business and other applications",
    pillarNumber: 1,
    pillarTitle: "Pillar 1 — Software Publishing & Application Products",
    category: "Software & IT",
    title: "Software Publishing & Application Products",
    offerings: [
      "Business operations & billing applications",
      "Inventory & route tracking applications",
      "SaaS platforms & packaged software tools",
      "Web/desktop utility software, releases & licensing",
    ],
    deliveryFormat: "Packaged web/SaaS releases & licensed deployments",
    ctaLabel: "Discuss application scope",
    ctaTo: "/contact",
    isRegistered: true,
  },
  {
    sno: 2,
    nicCode: "62099",
    activityType: "Services",
    officialDescription: "Other information technology and computer service activities n.e.c.",
    pillarNumber: 2,
    pillarTitle: "Pillar 2 — IT Services, Consultancy, Hosting & Maintenance",
    category: "Software & IT",
    title: "AI Workflow Automation & IT Integration",
    offerings: [
      "AI workflow automation & API integration",
      "Software installation & configuration",
      "Third-party tool integration & data migration scripting",
      "IT troubleshooting & technical utilities",
    ],
    deliveryFormat: "Remote engineering sprints & documented handovers",
    ctaLabel: "Try AI Solution Advisor",
    ctaTo: "/advisor",
    isRegistered: true,
  },
  {
    sno: 3,
    nicCode: "62020",
    activityType: "Services",
    officialDescription: "Computer consultancy and computer facilities management activities",
    pillarNumber: 2,
    pillarTitle: "Pillar 2 — IT Services, Consultancy, Hosting & Maintenance",
    category: "Software & IT",
    title: "IT Architecture, Stack Consultancy & Audits",
    offerings: [
      "IT architecture & stack consultancy",
      "Automation feasibility advisory",
      "Cloud & deployment planning",
      "Performance/SEO technical audits & remote IT facilities management",
    ],
    deliveryFormat: "Advisory retainers & written technical audit reports",
    ctaLabel: "Book consultancy audit",
    ctaTo: "/contact",
    isRegistered: true,
  },
  {
    sno: 4,
    nicCode: "62013",
    activityType: "Services",
    officialDescription: "Providing software support and maintenance to the clients",
    pillarNumber: 2,
    pillarTitle: "Pillar 2 — IT Services, Consultancy, Hosting & Maintenance",
    category: "Software & IT",
    title: "Software Support, Updates & AMC",
    offerings: [
      "Annual Maintenance Contracts (AMC)",
      "Bug fixing & defect resolution",
      "Dependency & security patch updates",
      "Uptime hygiene & ongoing web/app client support",
    ],
    deliveryFormat: "Monthly AMC retainers & SLA-tracked support",
    ctaLabel: "Discuss an AMC retainer",
    ctaTo: "/contact",
    isRegistered: true,
  },
  {
    sno: 5,
    nicCode: "63119",
    activityType: "Services",
    officialDescription: "Other data processing, hosting and related activities n.e.c.",
    pillarNumber: 2,
    pillarTitle: "Pillar 2 — IT Services, Consultancy, Hosting & Maintenance",
    category: "Software & IT",
    title: "Managed Hosting & Data Processing Pipelines",
    offerings: [
      "Managed web & application hosting",
      "Database/cloud hosting setup",
      "Automated data processing, ETL scripts & scheduled reporting pipelines",
      "Structured data handling & backup management",
    ],
    deliveryFormat: "Cloud-hosted infrastructure & automated pipelines",
    ctaLabel: "Scope hosting & ETL",
    ctaTo: "/contact",
    isRegistered: true,
  },
  {
    sno: 6,
    nicCode: "72100",
    activityType: "Services",
    officialDescription:
      "Research and experimental development on natural sciences and engineering",
    pillarNumber: 3,
    pillarTitle: "Pillar 3 — Scientific & Engineering R&D",
    category: "R&D",
    title: "Applied Engineering R&D & PoC Prototypes",
    offerings: [
      "Applied engineering R&D & technical research studies",
      "Proof-of-concept (PoC) prototypes",
      "Experimental IoT/sensor & embedded R&D demos",
      "Algorithm & simulation experiments",
    ],
    deliveryFormat: "Experimental R&D sprints & PoC evaluation reports",
    ctaLabel: "Explore IoT R&D & Tools",
    ctaTo: "/tools",
    isRegistered: true,
  },
  {
    sno: 7,
    nicCode: "85499",
    activityType: "Services",
    officialDescription: "Other educational services n.e.c.",
    pillarNumber: 4,
    pillarTitle: "Pillar 4 — Education, Support & Placement",
    category: "Education & Talent",
    title: "Hands-On Technical Workshops & Cohorts",
    offerings: [
      "Python (with Matplotlib) & Java Full Stack",
      "C++ & Data Structures & Algorithms (DSA)",
      "Operating Systems & Verilog HDL",
      "Practical engineering seminars, cohorts & bootcamps",
    ],
    deliveryFormat: "Live remote interactive labs & collaborative cohorts",
    ctaLabel: "Explore workshop tracks",
    ctaTo: "/tools",
    isRegistered: true,
  },
  {
    sno: 8,
    nicCode: "85500",
    activityType: "Services",
    officialDescription: "Educational support services",
    pillarNumber: 4,
    pillarTitle: "Pillar 4 — Education, Support & Placement",
    category: "Education & Talent",
    title: "Curriculum Design, Mentoring & Event Systems",
    offerings: [
      "Technical curriculum & syllabus design",
      "College lab & hackathon coordination",
      "Mentoring programs & skill assessment frameworks",
      "Automated e-certificate & academic event support systems",
    ],
    deliveryFormat: "Institutional partnerships & event support",
    ctaLabel: "Partner with us",
    ctaTo: "/contact",
    isRegistered: true,
  },
  {
    sno: 9,
    nicCode: "78100",
    activityType: "Services",
    officialDescription: "Activities of employment placement agencies",
    pillarNumber: 4,
    pillarTitle: "Pillar 4 — Education, Support & Placement",
    category: "Education & Talent",
    title: "Technical Talent Sourcing & Placement Coordination",
    offerings: [
      "Technical talent sourcing & candidate screening",
      "Candidate shortlisting & technical readiness review",
      "Recruitment coordination for engineering roles",
      "Internship & campus placement drive coordination",
    ],
    deliveryFormat: "Coordinated hiring & internship drives",
    ctaLabel: "Coordinate hiring or internships",
    ctaTo: "/contact",
    isRegistered: true,
  },
  {
    sno: 10,
    nicCode: "47912",
    activityType: "Trading",
    officialDescription: "Retail sale via e-commerce",
    pillarNumber: 5,
    pillarTitle: "Pillar 5 — E-Commerce Retail & Trading",
    category: "E-Commerce",
    title: "E-Commerce Storefront & Catalog Trading",
    offerings: [
      "Online store & D2C storefront retail",
      "Digital & physical product catalog trading via internet retail",
      "Approved brand, educational & tech goods supply",
      "Enquiry-backed catalog fulfillment",
    ],
    deliveryFormat: "Online retail channel & direct order enquiries",
    ctaLabel: "Enquire about catalog",
    ctaTo: "/contact",
    complianceNote: "Invoicing and taxation apply as per applicable law.",
    isRegistered: true,
  },
];

export const REGISTERED_NIC_ACTIVITIES: NicActivity[] = NIC_ACTIVITIES.filter(
  (activity) => activity.isRegistered,
);

/**
 * FUTURE NOTE: Add NIC 62011 on udyamregistration.gov.in first when taking on more
 * pure custom client software development projects, then move/toggle this entry into
 * the active list to publish it on /services.
 */
export const FUTURE_NIC_ACTIVITIES: NicActivity[] = [
  {
    sno: 11,
    nicCode: "62011",
    activityType: "Services",
    officialDescription: "Writing, modifying, testing of computer programs",
    pillarNumber: 1,
    pillarTitle: "Pillar 1 — Software Publishing & Application Products",
    category: "Software & IT",
    title: "Custom Client Software & Bespoke Web/App Engineering",
    offerings: [
      "Bespoke client software development",
      "Custom web and mobile application engineering",
      "End-to-end software testing and QA",
    ],
    deliveryFormat: "Fixed-scope client software builds",
    ctaLabel: "Request custom build",
    ctaTo: "/contact",
    isRegistered: false,
  },
];

export const NIC_ACTIVITY_CATEGORIES: readonly ("All" | NicActivityCategory)[] = [
  "All",
  "Software & IT",
  "R&D",
  "Education & Talent",
  "E-Commerce",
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
    title: "Software Publishing & Application Products",
    icon: Code2,
    summary:
      "Published business operations and billing applications, SaaS platforms, inventory/route tracking tools, and e-commerce retail channels.",
    deliverables: [
      "Business operations & billing applications (NIC 58202)",
      "SaaS platforms & packaged utility tools (NIC 58202)",
      "Application releases & software licensing (NIC 58202)",
      "Online storefront & catalog trading (NIC 47912)",
    ],
    registrationCodes: ["58202", "47912"],
    imageKey: "automation",
  },
  {
    slug: "ai-business-automation",
    title: "AI Workflow Automation & IT Integration",
    icon: Bot,
    summary:
      "AI workflow automation, API and third-party tool integration, data migration scripting, and IT troubleshooting aligned with NIC 62099.",
    deliverables: [
      "AI workflow automation & structured intake (NIC 62099)",
      "Third-party tool & REST API integration (NIC 62099)",
      "Data migration scripting & technical utilities (NIC 62099)",
      "Automation feasibility advisory (NIC 62020)",
    ],
    registrationCodes: ["62099", "62020"],
    imageKey: "ai",
  },
  {
    slug: "iot-smart-industrial",
    title: "Applied Engineering R&D & IoT Prototypes",
    icon: CircuitBoard,
    summary:
      "Experimental engineering R&D, proof-of-concept (PoC) prototypes, experimental IoT/sensor demos, and algorithm simulation studies.",
    deliverables: [
      "Experimental IoT & embedded R&D demos (NIC 72100)",
      "Proof-of-concept (PoC) prototypes (NIC 72100)",
      "Algorithm & simulation experiments (NIC 72100)",
      "Technical feasibility & research studies (NIC 72100)",
    ],
    registrationCodes: ["72100"],
    imageKey: "iot",
  },
  {
    slug: "cloud-maintenance-consulting",
    title: "IT Consultancy, Managed Hosting & AMC",
    icon: CloudCog,
    summary:
      "IT architecture consultancy, performance/SEO technical audits, managed cloud hosting, ETL data pipelines, and ongoing software AMC.",
    deliverables: [
      "IT architecture & stack consultancy (NIC 62020)",
      "Managed web, app & database hosting (NIC 63119)",
      "Automated ETL & reporting pipelines (NIC 63119)",
      "Software support, patches & AMC (NIC 62013)",
    ],
    registrationCodes: ["62020", "62013", "63119"],
    imageKey: "cloud",
  },
  {
    slug: "education-rd-hiring",
    title: "Technical Education, Support & Placement",
    icon: GraduationCap,
    summary:
      "Hands-on workshops (Python, Java Full Stack, C++, DSA, OS, Verilog), curriculum and hackathon support, and technical placement coordination.",
    deliverables: [
      "Hands-on workshops & cohorts (NIC 85499)",
      "Curriculum design & hackathon coordination (NIC 85500)",
      "Automated e-certificate & event systems (NIC 85500)",
      "Internship & placement coordination (NIC 78100)",
    ],
    registrationCodes: ["85499", "85500", "78100"],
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
    description: "Packaged business operations, billing, and workflow applications (NIC 58202).",
    icon: MonitorCog,
  },
  {
    name: "IoT R&D Prototype Kits",
    description: "Experimental sensor nodes and telemetry proof-of-concept prototypes (NIC 72100).",
    icon: Network,
  },
  {
    name: "Telemetry & Operations Dashboards",
    description:
      "Web-based monitoring portals and automated reporting pipelines (NIC 58202 / 63119).",
    icon: Cpu,
  },
  {
    name: "Training & Workshop Kits",
    description:
      "Educational lab kits and approved technical products supplied via e-commerce (NIC 85499 / 47912).",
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

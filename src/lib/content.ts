import {
  Bot,
  CircuitBoard,
  Cpu,
  FlaskConical,
  GraduationCap,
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
    title: "Software Engineering & IT Consultancy",
    icon: Cpu,
    summary:
      "Custom software, IT systems consultancy and related support for business processes and technology products.",
    details: [
      "Custom business and enterprise software",
      "IT systems analysis and consultancy",
      "Software maintenance and related support",
      "Digital workflows and process-focused tools",
    ],
    registrationCodes: ["62013", "62020", "62099"],
  },
  {
    slug: "research-development",
    title: "Scientific Research & Engineering R&D",
    icon: FlaskConical,
    summary:
      "Research and experimental development in science and engineering, from feasibility exploration to proof-of-concept work.",
    details: [
      "Applied scientific and engineering research",
      "Feasibility studies and proof-of-concept prototypes",
      "Experimental development and evaluation",
      "Technical reports and project documentation",
    ],
    registrationCodes: ["72100"],
  },
  {
    slug: "technical-education",
    title: "Technical Education & Workshops",
    icon: GraduationCap,
    summary:
      "Technical instruction and educational support for learners, institutions and teams, with practical project-based learning.",
    details: [
      "Technology workshops and short courses",
      "Guided student engineering projects",
      "Institutional and corporate training programs",
      "Learning materials and project-based instruction",
    ],
    registrationCodes: ["85499", "85500"],
  },
  {
    slug: "internship-placement",
    title: "Internship & Career Placement Support",
    icon: Network,
    summary:
      "Placement-related support that helps connect candidates with internship and employment opportunities.",
    details: [
      "Internship opportunity coordination",
      "Candidate and employer matching support",
      "Recruitment and placement assistance",
      "Career-readiness guidance related to placements",
    ],
    registrationCodes: ["78100"],
  },
  {
    slug: "software-publishing-hosting",
    title: "Software Publishing & Hosting Services",
    icon: MonitorCog,
    summary:
      "Software products, web-based applications and hosting or data-processing services shaped to project requirements.",
    details: [
      "Publishing business and other application software",
      "Digital tools and software products",
      "Hosting and related data-processing services",
      "Web-based software delivery support",
    ],
    registrationCodes: ["58202", "63119"],
  },
  {
    slug: "ecommerce-retail",
    title: "E-commerce & Online Retail",
    icon: CircuitBoard,
    summary:
      "Online retail of technology and educational products, with enquiries and orders handled through digital channels.",
    details: [
      "Online product catalogue and enquiries",
      "Technology and learning-product retail",
      "Order handling through e-commerce channels",
      "Product information and customer support",
    ],
    registrationCodes: ["47912"],
  },
];

export interface ProductItem {
  name: string;
  icon: LucideIcon;
  tagline: string;
  features: string[];
}

export const PRODUCTS: ProductItem[] = [
  {
    name: "Custom Control Panels",
    icon: Wrench,
    tagline: "Purpose-built electrical and PLC control panels, wired, tested and documented.",
    features: [
      "Designed to your machine's I/O and safety needs",
      "Clean, labelled wiring with test reports",
      "Optional HMI integration",
    ],
  },
  {
    name: "IoT Monitoring Nodes",
    icon: Network,
    tagline: "Compact sensing and telemetry units that stream machine data to live dashboards.",
    features: [
      "Wi-Fi / GSM connectivity options",
      "Sensor modules for temperature, current, vibration and more",
      "Cloud dashboard with alerts and history",
    ],
  },
  {
    name: "HMI & SCADA Solutions",
    icon: MonitorCog,
    tagline: "Operator interfaces and supervisory screens that make complex lines easy to run.",
    features: [
      "Touchscreen HMI applications",
      "SCADA screens, trends and alarm logic",
      "Role-based views for operators and managers",
    ],
  },
  {
    name: "Training & Lab Kits",
    icon: GraduationCap,
    tagline: "Robust trainer boards and lab kits built for classrooms and repeated training use.",
    features: [
      "PLC, embedded and IoT trainer configurations",
      "Student-safe 5V/24V lab architecture",
      "Curriculum-aligned experiment manuals",
    ],
  },
  {
    name: "Embedded Prototypes",
    icon: CircuitBoard,
    tagline:
      "Custom PCBs and firmware prototypes, taken from breadboard to production-ready design.",
    features: [
      "Schematic capture and PCB layout",
      "Firmware with OTA update support",
      "Small-batch fabrication and assembly",
    ],
  },
  {
    name: "Automation Safety Add-ons",
    icon: ShieldCheck,
    tagline:
      "Interlocks, e-stops and monitoring layers that bring machines closer to safe operation.",
    features: [
      "Emergency-stop and interlock circuits",
      "Machine status and fault indication",
      "Documentation for safety reviews",
    ],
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
    title: "Full-Stack Development Bootcamp",
    icon: Cpu,
    audience: "CS/IT students and career-switchers targeting product development roles.",
    outcomes: [
      "Build responsive front-ends and REST/API back-ends",
      "Work with databases, auth and deployment pipelines",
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

export const ENGAGEMENT_MODES = [
  {
    title: "Build for Industry",
    icon: Wrench,
    text: "Turnkey automation, electronics and software projects delivered with documentation and support.",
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
  tagline: "Forge the Mind. Rule the Machine.",
};

import {
  CircuitBoard,
  Cpu,
  FlaskConical,
  GraduationCap,
  MonitorCog,
  Network,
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

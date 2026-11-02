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
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "industrial-automation",
    title: "Industrial Automation & Control",
    icon: MonitorCog,
    summary:
      "PLC and SCADA-based control systems, panel design and machine retrofits that make production lines reliable, measurable and safe.",
    details: [
      "PLC programming and HMI/SCADA development",
      "Control panel design, assembly and wiring",
      "Machine automation and retrofit of legacy equipment",
      "Sensors, actuators and industrial networking integration",
    ],
  },
  {
    slug: "software-product-development",
    title: "Software & Product Development",
    icon: Cpu,
    summary:
      "From concept to working product: desktop, web and mobile software engineered around your process, not the other way around.",
    details: [
      "Custom web and desktop applications",
      "Product prototyping and MVP development",
      "Dashboards, reporting and data tooling",
      "Maintenance, upgrades and long-term support",
    ],
  },
  {
    slug: "embedded-iot-electronics",
    title: "Embedded Systems, IoT & Electronics",
    icon: CircuitBoard,
    summary:
      "Firmware, PCB design and connected devices — from a single smart sensor to a fleet of networked machines.",
    details: [
      "Microcontroller firmware (ESP32, STM32, Arduino platforms)",
      "PCB design and prototype fabrication",
      "IoT gateways, telemetry and cloud dashboards",
      "Sensor integration and signal conditioning",
    ],
  },
  {
    slug: "research-development",
    title: "Research & Development",
    icon: FlaskConical,
    summary:
      "A structured lab for turning uncertain ideas into tested, documented and manufacturable engineering solutions.",
    details: [
      "Feasibility studies and proof-of-concept builds",
      "Rapid prototyping and iterative testing",
      "Technical documentation and design reports",
      "Applied research for Industry 4.0 adoption",
    ],
  },
  {
    slug: "technical-training",
    title: "Technical Training & Skill Development",
    icon: GraduationCap,
    summary:
      "Hands-on programs that take learners from fundamentals to industry-ready practice in automation, electronics and software.",
    details: [
      "Structured tracks with real lab hardware",
      "Industry-aligned curricula and projects",
      "Corporate and college batch programs",
      "Mentored capstone builds",
    ],
  },
  {
    slug: "student-projects",
    title: "Student Projects & Practical Solutions",
    icon: Bot,
    summary:
      "Guided engineering projects for students and practical solutions for small industry — built properly, not just for marks.",
    details: [
      "Final-year and hobby project mentoring",
      "Hardware + software project builds",
      "Documentation, viva preparation and demos",
      "Practical solutions for small industrial needs",
    ],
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

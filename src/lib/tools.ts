export interface RoiInput {
  teamSize: number;
  manualHoursPerDay: number;
  hourlyCostInr: number;
  automationSharePct: number;
  workingDaysPerMonth: number;
}

export interface RoiResult {
  monthlyHoursSaved: number;
  annualHoursSaved: number;
  monthlySavingsInr: number;
  annualSavingsInr: number;
}

function clampFinite(value: number, min: number, max: number, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

export function calculateAutomationRoi(input: RoiInput): RoiResult {
  const teamSize = clampFinite(Math.round(input.teamSize), 1, 10_000, 1);
  const manualHoursPerDay = clampFinite(input.manualHoursPerDay, 0, 24, 0);
  const hourlyCostInr = clampFinite(input.hourlyCostInr, 0, 100_000, 0);
  const automationSharePct = clampFinite(input.automationSharePct, 0, 100, 0);
  const workingDaysPerMonth = clampFinite(Math.round(input.workingDaysPerMonth), 1, 31, 22);

  const monthlyManualHours = teamSize * manualHoursPerDay * workingDaysPerMonth;
  const monthlyHoursSaved = Math.round(monthlyManualHours * (automationSharePct / 100));
  const annualHoursSaved = monthlyHoursSaved * 12;
  const monthlySavingsInr = Math.round(monthlyHoursSaved * hourlyCostInr);
  const annualSavingsInr = monthlySavingsInr * 12;

  return {
    monthlyHoursSaved,
    annualHoursSaved,
    monthlySavingsInr,
    annualSavingsInr,
  };
}

export function formatInrCompact(amount: number): string {
  const safe = Number.isFinite(amount) && amount > 0 ? Math.round(amount) : 0;
  if (safe >= 10_000_000) {
    return `₹${(safe / 10_000_000).toFixed(2)} Cr`;
  }
  if (safe >= 100_000) {
    return `₹${(safe / 100_000).toFixed(2)} L`;
  }
  return `₹${safe.toLocaleString("en-IN")}`;
}

export interface IotStage {
  id: "edge" | "gateway" | "cloud" | "dashboard";
  step: string;
  title: string;
  shortLabel: string;
  summary: string;
  protocols: string[];
  hardwareAndStack: string[];
  securityBasics: string[];
  useCases: string[];
}

export const IOT_ARCHITECTURE_STAGES: IotStage[] = [
  {
    id: "edge",
    step: "01",
    title: "Sensors & Edge",
    shortLabel: "Field sensing & local acquisition",
    summary:
      "Industrial proximity, temperature, current, and vibration sensors wired to deterministic microcontroller or PLC input modules with local debounce and safety interlocks.",
    protocols: ["Digital I/O", "4–20 mA / 0–10 V", "RS-485 / Modbus RTU", "I2C / SPI"],
    hardwareAndStack: ["ESP32 / STM32", "PLC I/O", "C / C++ Firmware", "Opto-isolated Inputs"],
    securityBasics: [
      "Hardware watchdog timers for brownout recovery",
      "Signed firmware images and locked debug interfaces",
    ],
    useCases: [
      "Counting packaging line cycles and detecting unplanned stops",
      "Monitoring cold-storage temperature and compressor draw",
    ],
  },
  {
    id: "gateway",
    step: "02",
    title: "Connectivity & Gateway",
    shortLabel: "Store-and-forward edge transport",
    summary:
      "Local edge gateways aggregate RS-485/sensor telemetry, buffer events during Wi-Fi or cellular drops, and batch-publish structured payloads upstream.",
    protocols: ["MQTT over TLS", "HTTPS REST", "Wi-Fi / Ethernet", "4G LTE Fallback"],
    hardwareAndStack: ["Edge Gateway", "Ring-Buffer Queue", "JSON / Compact Payloads"],
    securityBasics: [
      "Per-device TLS certificates or scoped API tokens",
      "Outbound-only connections — no open inbound plant ports",
    ],
    useCases: [
      "Bridging legacy Modbus shop-floor machines without replacing PLCs",
      "Maintaining zero data loss across intermittent factory Wi-Fi",
    ],
  },
  {
    id: "cloud",
    step: "03",
    title: "Cloud & API Layer",
    shortLabel: "Validation, storage & alert rules",
    summary:
      "Server-side ingestion endpoints validate schemas, persist time-series and shift logs in PostgreSQL, and evaluate threshold or downtime alert rules.",
    protocols: ["REST / Webhooks", "PostgreSQL / RLS", "Zod Schema Validation"],
    hardwareAndStack: ["TypeScript API", "PostgreSQL / Supabase", "Automated Digest Jobs"],
    securityBasics: [
      "Row-Level Security (RLS) isolating tenant/plant records",
      "Rate limiting and server-only privileged write credentials",
    ],
    useCases: [
      "Computing shift-wise OEE and downtime reason logs",
      "Triggering instant email or WhatsApp escalation on threshold breach",
    ],
  },
  {
    id: "dashboard",
    step: "04",
    title: "Live Dashboard & Alerts",
    shortLabel: "Operator visibility & action",
    summary:
      "Role-based web and tablet dashboards surface live machine status, historical trends, and exportable shift/maintenance reports for supervisors.",
    protocols: ["Responsive Web App", "CSV / PDF Export", "Role-Based Access"],
    hardwareAndStack: ["React + TypeScript", "TanStack Start", "HMI / Operator Views"],
    securityBasics: [
      "Read-only operator views separated from admin config",
      "Audit trail for threshold edits and alarm acknowledgements",
    ],
    useCases: [
      "Plant floor TV status board showing active vs idle lines",
      "Campus energy and lab equipment utilization monitor",
    ],
  },
];

export type WorkshopLevel = "All" | "Beginner" | "Intermediate" | "College Workshop";

export interface WorkshopTrack {
  id: string;
  title: string;
  level: Exclude<WorkshopLevel, "All">;
  durationRange: string;
  audience: string;
  prerequisites: string;
  syllabus: string[];
  miniProjects: string[];
  enquirySubject: string;
}

export const WORKSHOP_CATALOG: WorkshopTrack[] = [
  {
    id: "python-matplotlib",
    title: "Python (with Matplotlib)",
    level: "Beginner",
    durationRange: "2–5 days (workshop) · 4–6 weeks (cohort)",
    audience: "First- & second-year engineering students, analysts, and automation beginners.",
    prerequisites: "Basic computer literacy; no prior programming required.",
    syllabus: [
      "Python syntax, control flow, functions, and clean data structures",
      "File I/O, CSV/JSON parsing, and structured automation scripts",
      "Numerical data handling and summary statistics",
      "Data visualization with Matplotlib (line, bar, multi-subplot, annotations)",
    ],
    miniProjects: [
      "Automated sensor-log CSV analyzer with Matplotlib shift charts",
      "Student marks & attendance trend visualizer with exportable PNG reports",
    ],
    enquirySubject: "Workshop Enquiry: Python (with Matplotlib)",
  },
  {
    id: "java-full-stack",
    title: "Java Full Stack",
    level: "Intermediate",
    durationRange: "5 days (bootcamp) · 8–12 weeks (cohort)",
    audience: "CS/IT students and final-year cohorts targeting enterprise software roles.",
    prerequisites: "Basic programming logic and familiarity with HTML/CSS.",
    syllabus: [
      "Core Java OOP, collections, exception handling, and clean layering",
      "REST API design, request validation, and JSON serialization",
      "Relational database modeling with SQL and JDBC/ORM patterns",
      "Connecting a responsive frontend UI to Java backend endpoints",
    ],
    miniProjects: [
      "Inventory & order-tracking portal with REST API and SQL persistence",
      "Campus placement & internship tracker web application",
    ],
    enquirySubject: "Workshop Enquiry: Java Full Stack",
  },
  {
    id: "cpp-systems",
    title: "C++",
    level: "Beginner",
    durationRange: "3–5 days (workshop) · 6 weeks (cohort)",
    audience: "ECE, EEE, Mechanical, and CS students building embedded or performance code.",
    prerequisites: "Basic math and problem-solving interest.",
    syllabus: [
      "Modern C++ fundamentals, pointers, references, and memory safety",
      "Object-oriented design, classes, templates, and STL containers",
      "Bitwise operations, hardware registers, and serial communication patterns",
      "Debugging, profiling, and modular header/source structure",
    ],
    miniProjects: [
      "Menu-driven telemetry packet encoder/decoder CLI",
      "Microcontroller-ready state machine simulator",
    ],
    enquirySubject: "Workshop Enquiry: C++",
  },
  {
    id: "dsa",
    title: "Data Structures & Algorithms",
    level: "Intermediate",
    durationRange: "4–6 days (intensive) · 8 weeks (cohort)",
    audience: "Pre-final and final-year students preparing for technical interviews.",
    prerequisites: "Working fluency in Python, C++, or Java.",
    syllabus: [
      "Time/space complexity analysis and recursion patterns",
      "Arrays, strings, hashing, sliding window, and two-pointer techniques",
      "Stacks, queues, linked lists, trees, and binary search variants",
      "Graphs (BFS/DFS, shortest paths) and practical dynamic programming",
    ],
    miniProjects: [
      "Pathfinding & scheduling visualizer for warehouse routing",
      "Indexed log-search CLI benchmarked across data structures",
    ],
    enquirySubject: "Workshop Enquiry: Data Structures & Algorithms",
  },
  {
    id: "operating-systems",
    title: "Operating Systems",
    level: "College Workshop",
    durationRange: "2–4 days (college workshop)",
    audience: "CS/IT and ECE undergraduate cohorts bridging OS theory with Linux practice.",
    prerequisites: "Basic C or C++ familiarity.",
    syllabus: [
      "Processes, threads, CPU scheduling, and context switching",
      "Synchronization primitives, mutexes, semaphores, and deadlocks",
      "Virtual memory, paging, and filesystem internals",
      "Hands-on Linux shell, process inspection, and system-call labs",
    ],
    miniProjects: [
      "CPU scheduling & memory-allocator simulator",
      "Multi-threaded producer-consumer sensor queue in C/C++",
    ],
    enquirySubject: "Workshop Enquiry: Operating Systems",
  },
  {
    id: "verilog",
    title: "Verilog",
    level: "College Workshop",
    durationRange: "2–5 days (college workshop)",
    audience: "ECE/EEE students and faculty exploring digital design and FPGA workflows.",
    prerequisites: "Digital logic fundamentals (gates, flip-flops, multiplexers).",
    syllabus: [
      "Verilog HDL structure: combinational vs sequential modeling",
      "Finite State Machines (FSMs), counters, and synchronous design rules",
      "Writing self-checking testbenches and waveform verification",
      "Synthesizable RTL patterns for UART/PWM peripheral blocks",
    ],
    miniProjects: [
      "Traffic-light & industrial safety interlock FSM with testbench",
      "UART transmitter/receiver RTL module verified in simulation",
    ],
    enquirySubject: "Workshop Enquiry: Verilog",
  },
];

export function filterWorkshops(level: WorkshopLevel): WorkshopTrack[] {
  if (level === "All") return WORKSHOP_CATALOG;
  return WORKSHOP_CATALOG.filter((item) => item.level === level);
}

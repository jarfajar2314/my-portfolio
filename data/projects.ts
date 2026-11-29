export type ProjectType = "industrial" | "personal";

export interface ProjectItem {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  type: ProjectType;
  year: string;
  featured: boolean;
  imageSrc?: string;
  role: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  ndaNote?: string;
  summary: string;
  problem: string;
  architecture: string[];
  highlights: string[];
  impact: string[];
}

export const projects: ProjectItem[] = [
  {
    slug: "maintenance-workspace",
    title: "Maintenance Activity Workspace Record",
    tagline:
      "Full-stack enterprise workspace for industrial maintenance activity tracking, relational record management, and production operations.",
    category: "Energy & Industrial",
    type: "industrial",
    year: "2024",
    featured: true,
    imageSrc: "/images/maintenance-work.png",
    role: "Full-Stack Engineer",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
    ndaNote:
      "Operational data and plant screens are anonymized under client NDA.",
    summary:
      "An end-to-end maintenance activity workspace built for energy-sector operations, unifying equipment activity logs, work-order states, and production server workflows in one web platform.",
    problem:
      "Field and plant maintenance records were tracked across disconnected spreadsheets and manual handoffs, making historical lookups slow and audit preparation error-prone.",
    architecture: [
      "Full-stack web architecture separating transactional maintenance records from reporting queries.",
      "Normalized PostgreSQL relational schema capturing equipment histories, maintenance schedules, and activity sign-offs.",
      "Role-based access control distinguishing planners, technicians, and supervisors.",
      "Containerized production server deployment with reproducible configuration and backup routines.",
    ],
    highlights: [
      "Engineered full-stack web architecture, relational database schema, and production server deployment end to end.",
      "Built structured activity tracking with clear state transitions and auditable revision history.",
      "Optimized table search and filtering for high-volume industrial maintenance logs.",
    ],
    impact: [
      "Consolidated fragmented maintenance logs into a single auditable web workspace.",
      "Improved operational visibility across shifts and simplified compliance reporting.",
      "Delivered a reliable production deployment maintained cleanly across releases.",
    ],
  },
  {
    slug: "company-dashboard",
    title: "Company Operations Dashboard",
    tagline:
      "Full-stack supervisory dashboard covering database schema design, application engineering, and production deployment.",
    category: "Enterprise Platform",
    type: "industrial",
    year: "2024",
    featured: true,
    imageSrc: "/images/company-dashboard-work.jpg",
    role: "Full-Stack Engineer",
    stack: ["React", "Next.js", "TypeScript", "PostgreSQL", "Docker"],
    ndaNote:
      "Internal metrics and tenant configurations are anonymized.",
    summary:
      "A supervisory enterprise dashboard engineered for internal and industrial operations, combining real-time operational visibility, structured reporting, and clean multi-role navigation.",
    problem:
      "Operational leaders needed a single supervisory view across distributed workflows and datasets instead of checking separate internal spreadsheets and point tools.",
    architecture: [
      "Structured relational database schema designed for fast KPI aggregation and historical comparisons.",
      "Full-stack TypeScript frontend and API layer with role-aware views and responsive layouts.",
      "Containerized release workflow for predictable staging and production deployments.",
    ],
    highlights: [
      "Owned database schema design, full-stack application development, and production deployment.",
      "Built responsive summary views and drill-down tables tailored for both desktop and mobile inspection.",
      "Established clean API boundaries to support future module expansion.",
    ],
    impact: [
      "Unified operational status and KPI monitoring into one supervisory web application.",
      "Reduced manual report compilation across internal teams.",
      "Provided a maintainable full-stack baseline for ongoing company tooling.",
    ],
  },
  {
    slug: "leak-detection-system",
    title: "Leak Detection System (LDS)",
    tagline:
      "Real-time pipeline monitoring interface and relational telemetry storage for energy-sector operations.",
    category: "Energy · Industrial IoT",
    type: "industrial",
    year: "2024",
    featured: true,
    imageSrc: "/images/leak-work.png",
    role: "Frontend & Database Engineer",
    stack: ["React", "TypeScript", "PostgreSQL", "SQL Server", "SCADA Integration"],
    ndaNote:
      "Pipeline coordinates and live sensor values are anonymized under NDA.",
    summary:
      "A high-contrast monitoring interface and structured telemetry database built for energy pipeline leak detection, surfacing pressure anomalies and segment alerts in real time.",
    problem:
      "Control-room operators monitoring distributed gas and oil pipelines needed a clear, low-fatigue interface capable of surfacing pressure drops and leak alerts rapidly.",
    architecture: [
      "Structured relational tables storing pipeline telemetry snapshots, alarm states, and incident logs.",
      "Dark-first control-room frontend engineered for 24/7 legibility and rapid visual triage.",
      "Production deployment integrated cleanly with upstream SCADA/telemetry sources.",
    ],
    highlights: [
      "Developed responsive frontend monitoring interfaces tailored for continuous operator shifts.",
      "Structured relational database tables to support both live dashboards and historical incident review.",
      "Executed production deployment and post-release verification in the target environment.",
    ],
    impact: [
      "Improved operator visibility into pipeline pressure anomalies and alert history.",
      "Provided structured, queryable telemetry records for engineering investigations.",
      "Delivered a dependable production interface for critical energy infrastructure.",
    ],
  },
  {
    slug: "procurement-digitalization",
    title: "Procurement Digitalization (PoC)",
    tagline:
      "Full-stack Proof-of-Concept platform for digitalizing government procurement and approval workflows.",
    category: "Government · Enterprise",
    type: "industrial",
    year: "2024",
    featured: false,
    imageSrc: "/images/procurement-work.png",
    role: "Full-Stack Engineer",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    ndaNote:
      "Sample procurement records are anonymized for demonstration.",
    summary:
      "A full-stack Proof-of-Concept web platform demonstrating digitalized procurement submissions, structured document tracking, and multi-stage approvals for government agency workflows.",
    problem:
      "Manual paper-and-spreadsheet procurement routing introduced approval bottlenecks, inconsistent documentation, and limited transparency into request status.",
    architecture: [
      "Full-stack Next.js and Node.js application modeling end-to-end procurement stages and approval states.",
      "Relational database schema tracking requests, supporting documents, and reviewer sign-offs.",
      "Role-segmented views for requesters, reviewers, and approvers.",
    ],
    highlights: [
      "Delivered an end-to-end interactive PoC demonstrating real procurement lifecycle transitions.",
      "Implemented clear status timelines and structured submission validation.",
      "Designed an editorial, low-friction UI suitable for non-technical administrative users.",
    ],
    impact: [
      "Validated digital procurement workflow feasibility with agency stakeholders.",
      "Demonstrated clear reduction in manual handoff ambiguity and status tracking effort.",
    ],
  },
  {
    slug: "ts-workflow-engine",
    title: "ts-workflow-engine",
    tagline:
      "Lightweight, code-first, framework-agnostic workflow and approval engine for Node.js.",
    category: "Open Source · Library",
    type: "personal",
    year: "2025",
    featured: true,
    role: "Creator & Maintainer",
    stack: ["TypeScript", "Node.js", "State Machines", "MIT License"],
    repoUrl: "https://github.com/jarfajar2314/ts-workflow-engine",
    summary:
      "An open-source TypeScript library for modeling deterministic multi-step workflows, approval gates, and state transitions without locking into a heavy external orchestrator.",
    problem:
      "Many enterprise applications require structured approval flows and auditable state transitions, but full BPMN suites or distributed workflow servers are overkill for standard Node.js services.",
    architecture: [
      "Zero-framework-lock-in core written in strict TypeScript with strongly typed states, transitions, and context payloads.",
      "Pluggable persistence and hook abstractions so teams can attach their own database, logger, or notification transport.",
      "Guard functions and transition validation ensuring invalid state mutations fail fast and predictably.",
    ],
    highlights: [
      "Code-first API design prioritizing type safety, readability, and straightforward unit testing.",
      "Clean separation between workflow definitions and runtime execution adapters.",
      "Published under MIT license for reuse across enterprise and personal Node.js projects.",
    ],
    impact: [
      "Encapsulates recurring enterprise approval-engine patterns into a reusable, testable package.",
      "Demonstrates library API design, TypeScript generics, and framework-agnostic architecture.",
    ],
  },
  {
    slug: "nextjs-dashboard",
    title: "nextjs-dashboard",
    tagline:
      "Production-oriented Next.js admin dashboard template pre-wired with Better Auth.",
    category: "Open Source · Template",
    type: "personal",
    year: "2025",
    featured: false,
    role: "Creator & Maintainer",
    stack: ["Next.js", "TypeScript", "Better Auth", "Tailwind CSS"],
    repoUrl: "https://github.com/jarfajar2314/nextjs-dashboard",
    summary:
      "A reusable Next.js App Router dashboard starter integrating modern authentication, protected routes, and a clean admin layout for rapid internal tool delivery.",
    problem:
      "Bootstrapping internal admin panels repeatedly requires wiring the same authentication guards, session handling, and responsive navigation shell before any domain feature can be built.",
    architecture: [
      "Next.js App Router structure separating public auth routes from session-protected dashboard layouts.",
      "Integrated Better Auth setup for maintainable session management and extensible auth providers.",
      "Modular layout primitives designed for quick adaptation across enterprise internal tools.",
    ],
    highlights: [
      "Clean, minimal boilerplate avoiding unnecessary dependencies.",
      "End-to-end TypeScript setup from auth configuration to UI components.",
      "Ready-to-clone baseline for accelerating new full-stack projects.",
    ],
    impact: [
      "Cuts initial setup time when spinning up new dashboard and internal-tool applications.",
      "Serves as a public reference implementation for Next.js + Better Auth architecture.",
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): ProjectItem[] {
  return projects.filter((project) => project.featured);
}

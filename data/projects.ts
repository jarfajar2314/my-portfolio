export type ProjectType = "industrial" | "personal";

export interface ProjectGalleryItem {
  src: string;
  caption: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  type: ProjectType;
  year: string;
  featured: boolean;
  imageSrc?: string;
  gallery?: ProjectGalleryItem[];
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
    title: "MaintLog — Maintenance Activity Workspace Record",
    tagline:
      "Full-stack enterprise workspace for industrial maintenance activity tracking, reliability analytics, budget & contract control, and multi-stage approvals.",
    category: "Energy & Industrial",
    type: "industrial",
    year: "2024",
    featured: true,
    imageSrc: "/images/projects/maintlog/01_executive_overview.png",
    gallery: [
      {
        src: "/images/projects/maintlog/01_executive_overview.png",
        caption:
          "Executive Overview — Plant maintenance KPIs, work-order completion trends, and operational status",
      },
      {
        src: "/images/projects/maintlog/02_maintenance_activity.png",
        caption:
          "Maintenance Activity Log — Filterable equipment records, task states, and technician assignments",
      },
      {
        src: "/images/projects/maintlog/03_reliability_lpo.png",
        caption:
          "Reliability & LPO Analytics — Downtime breakdown, asset availability, and loss production opportunity tracking",
      },
      {
        src: "/images/projects/maintlog/04_budget_contracts.png",
        caption:
          "Budget & Contracts — Maintenance cost realization, vendor contracts, and spend tracking",
      },
      {
        src: "/images/projects/maintlog/06_workflow_approvals.png",
        caption:
          "Workflow Approvals — Multi-stage sign-off queue for planners, engineers, and supervisors",
      },
      {
        src: "/images/projects/maintlog/08_activity_detail_modal.png",
        caption:
          "Activity Detail Modal — Full revision history, equipment metadata, and structured audit trail",
      },
    ],
    role: "Full-Stack Engineer",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
    ndaNote:
      "Operational data and plant screens are anonymized under client NDA.",
    summary:
      "An end-to-end maintenance activity workspace built for energy-sector operations, unifying equipment activity logs, reliability/LPO reporting, budget & contract oversight, and approval workflows in one web platform.",
    problem:
      "Field and plant maintenance records were tracked across disconnected spreadsheets and manual handoffs, making historical lookups slow and audit preparation error-prone.",
    architecture: [
      "Full-stack web architecture separating transactional maintenance records from reporting queries.",
      "Normalized PostgreSQL relational schema capturing equipment histories, maintenance schedules, budget items, and activity sign-offs.",
      "Role-based access control distinguishing planners, technicians, and supervisors.",
      "Containerized production server deployment with reproducible configuration and backup routines.",
    ],
    highlights: [
      "Engineered full-stack web architecture, relational database schema, and production server deployment end to end.",
      "Built structured activity tracking with clear state transitions, multi-stage approvals, and auditable revision history.",
      "Optimized table search, filtering, and reliability/LPO summaries for high-volume industrial maintenance logs.",
    ],
    impact: [
      "Consolidated fragmented maintenance logs into a single auditable web workspace.",
      "Improved operational visibility across shifts and simplified compliance reporting.",
      "Delivered a reliable production deployment maintained cleanly across releases.",
    ],
  },
  {
    slug: "company-dashboard",
    title: "HRFlow — HRIS & Workforce Management Platform",
    tagline:
      "Full-stack HRIS and workforce operations platform covering WFO/WFA/On-Site attendance, leave & overtime requests, capacity heatmaps, payroll recap, and multi-step approvals.",
    category: "Enterprise Platform · HRIS",
    type: "industrial",
    year: "2024",
    featured: true,
    imageSrc: "/images/projects/hrflow/01_hr_overview.png",
    gallery: [
      {
        src: "/images/projects/hrflow/01_hr_overview.png",
        caption:
          "HR Overview — Real-time headcount, attendance health, and pending workforce actions",
      },
      {
        src: "/images/projects/hrflow/02_attendance_shifts.png",
        caption:
          "Attendance & Shifts — Daily WFO, WFA, and On-Site presence tracking with shift schedules",
      },
      {
        src: "/images/projects/hrflow/03_leave_overtime_trips.png",
        caption:
          "Leave, Overtime & Business Trips — Centralized employee request tracking and policy balances",
      },
      {
        src: "/images/projects/hrflow/04_capacity_heatmap.png",
        caption:
          "Capacity Heatmap — Team utilization matrix highlighting workload distribution and coverage gaps",
      },
      {
        src: "/images/projects/hrflow/05_payroll_cost_recap.png",
        caption:
          "Payroll & Cost Recap — Monthly attendance-linked payroll summary and departmental cost breakdown",
      },
      {
        src: "/images/projects/hrflow/07_approval_inbox.png",
        caption:
          "Approval Inbox — Multi-step approval workflow for managers and HR reviewers",
      },
    ],
    role: "Full-Stack Engineer",
    stack: ["React", "Next.js", "TypeScript", "PostgreSQL", "Docker"],
    ndaNote:
      "Employee records and internal workforce metrics are anonymized.",
    summary:
      "A full-stack HRIS and workforce management platform engineered for distributed engineering and field teams, unifying daily WFO/WFA/On-Site attendance, leave, overtime, and business trip tracking with capacity heatmaps, payroll cost recaps, and multi-step approval workflows.",
    problem:
      "HR teams and project leads were reconciling hybrid office, remote, and on-site attendance logs, leave/overtime forms, and payroll adjustments across disconnected spreadsheets and chat threads.",
    architecture: [
      "Normalized PostgreSQL schema modeling employee profiles, shift rosters, daily attendance modes (WFO/WFA/On-Site), leave/overtime ledgers, and payroll recap snapshots.",
      "Full-stack TypeScript frontend and API layer with role-aware views for employees, managers, HR admins, and finance reviewers.",
      "Deterministic multi-step approval engine routing leave, overtime, and business trip requests through supervisor and HR gates with full audit trails.",
      "Containerized release workflow for predictable staging and production deployments.",
    ],
    highlights: [
      "Owned database schema design, full-stack application engineering, and production deployment end to end.",
      "Built WFO/WFA/On-Site attendance tracking, shift rosters, and an interactive team capacity heatmap for resource planning.",
      "Implemented leave, overtime, and business trip workflows backed by a unified multi-step approval inbox and automated payroll cost recap.",
    ],
    impact: [
      "Unified attendance, workforce scheduling, and HR approval flows into a single web platform.",
      "Cut monthly payroll and overtime reconciliation effort by replacing manual spreadsheet rollups.",
      "Gave leadership real-time visibility into team capacity, site assignments, and workforce costs.",
    ],
  },
  {
    slug: "leak-detection-system",
    title: "FlowWatch — Pipeline Leak Detection System",
    tagline:
      "Real-time pipeline monitoring command center, ML-assisted anomaly detection, and relational telemetry storage for energy-sector operations.",
    category: "Energy · Industrial IoT",
    type: "industrial",
    year: "2024",
    featured: true,
    imageSrc: "/images/projects/flowwatch/01_command_center.png",
    gallery: [
      {
        src: "/images/projects/flowwatch/01_command_center.png",
        caption:
          "Command Center — 24/7 control-room dashboard surfacing live pipeline health and active alerts",
      },
      {
        src: "/images/projects/flowwatch/02_pipeline_overview.png",
        caption:
          "Pipeline Overview — Segment-level flow, pressure, and sensor status across the distribution network",
      },
      {
        src: "/images/projects/flowwatch/03_telemetry_charts.png",
        caption:
          "Telemetry Charts — Multi-sensor time-series trends for pressure drops and flow-rate anomalies",
      },
      {
        src: "/images/projects/flowwatch/04_leak_verification.png",
        caption:
          "Leak Verification — Operator triage workflow for validating suspected leak events against sensor baselines",
      },
      {
        src: "/images/projects/flowwatch/07_ml_detection.png",
        caption:
          "ML Anomaly Detection — Model confidence scoring and automated drift/leak classification",
      },
      {
        src: "/images/projects/flowwatch/08_incident_report_modal.png",
        caption:
          "Incident Report Modal — Structured post-incident summary and exportable engineering log",
      },
    ],
    role: "Frontend & Database Engineer",
    stack: ["React", "TypeScript", "PostgreSQL", "SQL Server", "SCADA Integration"],
    ndaNote:
      "Pipeline coordinates and live sensor values are anonymized under NDA.",
    summary:
      "A high-contrast monitoring command center and structured telemetry database built for energy pipeline leak detection, surfacing pressure anomalies, ML-assisted alerts, and guided leak verification workflows in real time.",
    problem:
      "Control-room operators monitoring distributed gas and oil pipelines needed a clear, low-fatigue interface capable of surfacing pressure drops and leak alerts rapidly.",
    architecture: [
      "Structured relational tables storing pipeline telemetry snapshots, alarm states, verification decisions, and incident logs.",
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

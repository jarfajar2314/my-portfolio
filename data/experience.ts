export interface ExperienceItem {
  id: string;
  role: string;
  previousRole?: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export const experience: ExperienceItem[] = [
  {
    id: "spc-software-engineer",
    role: "Software Engineer",
    previousRole: "Junior Software Engineer (Oct 2023 – Sep 2026)",
    company: "PT SCADA PRIMA CIPTA",
    period: "Oct 2023 – Present",
    location: "Bandung, West Java, Indonesia",
    summary:
      "Delivering end-to-end enterprise web platforms, industrial monitoring dashboards, ETL data pipelines, and internal AI/MCP tooling for energy, government, and industrial clients (HCML, Pertamina, Pertagas, Kemenhub).",
    highlights: [
      "Engineered full-stack web architectures, relational schemas, and production deployments for Maintenance Activity Workspace Record, Gas Monitoring System (.NET), Incident Reporting, and Company Operations Dashboard.",
      "Built automated cross-database ETL pipelines synchronizing Microsoft SQL Server to PostgreSQL with Talend Open Studio, plus Power Automate ingestion from SharePoint into PostgreSQL and Power BI KPI dashboards.",
      "Delivered frontend monitoring interfaces, database schemas, and pilot modules for Leak Detection System (LDS), Optigas pipeline simulation, PROMIA risk-based inspection, and Kemenhub Procurement PoC.",
      "Created an internal Database Assistant MCP server enabling natural-language database interaction with a secure authentication backend, and managed containerized production releases with Docker & Podman.",
    ],
    stack: [
      "TypeScript",
      "Next.js",
      "React",
      ".NET / C#",
      "Node.js",
      "PostgreSQL",
      "SQL Server",
      "Talend ETL",
      "MCP",
      "Docker / Podman",
    ],
  },
  {
    id: "bangkit-mentor",
    role: "Cloud Computing Mentor",
    company: "Bangkit Academy (Google, Tokopedia, Gojek & Traveloka)",
    period: "Aug 2023 – Jan 2024 · Sep 2024 – Jan 2025",
    location: "Indonesia (Remote)",
    summary:
      "Mentored two consecutive cohorts of Cloud Computing students on Google Cloud Platform architecture and production deployment workflows.",
    highlights: [
      "Guided students on GCP infrastructure design, cloud scaling, and automated deployment practices.",
      "Conducted weekly technical consultations, architectural code reviews, and capstone project evaluations.",
    ],
    stack: ["Google Cloud Platform", "Cloud Architecture", "Docker", "Code Review"],
  },
  {
    id: "pt-len-backend",
    role: "Backend Web Developer",
    company: "PT Len Industri (Persero)",
    period: "Feb 2023 – Jun 2023",
    location: "Bandung, West Java, Indonesia",
    summary:
      "Engineered scalable backend web services, server-side business logic, and RESTful APIs for enterprise platforms.",
    highlights: [
      "Designed and implemented RESTful API endpoints and server-side business workflows supporting internal enterprise applications.",
    ],
    stack: ["Backend Services", "RESTful APIs", "SQL", "Git"],
  },
  {
    id: "pt-inti-intern",
    role: "IT Intern",
    company: "PT Industri Telekomunikasi Indonesia (Persero) / PT INTI",
    period: "Oct 2022 – Dec 2022",
    location: "Bandung, West Java, Indonesia",
    summary:
      "Supported IT infrastructure operations, database maintenance, and internal enterprise support systems.",
    highlights: [
      "Assisted with routine database administration, infrastructure operations, and troubleshooting for internal enterprise tools.",
    ],
    stack: ["IT Infrastructure", "Database Maintenance", "Enterprise Support"],
  },
  {
    id: "upi-assistant",
    role: "Practical Assistant — Computer Science",
    company: "Universitas Pendidikan Indonesia (UPI)",
    period: "Sep 2020 – Jun 2022",
    location: "Bandung, West Java, Indonesia",
    summary:
      "Instructed undergraduate computer science laboratory sessions on core algorithms and software programming.",
    highlights: [
      "Taught foundational algorithms, data structures, and programming labs across C, C++, Java, Python, and PHP.",
    ],
    stack: ["C", "C++", "Java", "Python", "PHP", "Algorithms"],
  },
];

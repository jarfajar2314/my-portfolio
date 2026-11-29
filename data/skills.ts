export interface SkillGroup {
  category: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Full-Stack & Web",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Node.js",
      ".NET / C#",
      "Express.js",
      "Python",
      "REST APIs",
      "MCP Servers",
    ],
  },
  {
    category: "Databases & Data",
    items: [
      "PostgreSQL",
      "SQL Server",
      "MySQL",
      "Talend ETL",
      "Firebase",
      "Power Automate",
      "Power BI",
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      "Google Cloud (GCP)",
      "Docker",
      "Podman",
      "Linux Admin",
      "Nginx",
      "IIS",
      "Bash",
      "Git",
    ],
  },
  {
    category: "Security & Industrial",
    items: [
      "SCADA Web Integration",
      "Leak Detection (LDS)",
      "ICS Security",
      "OmniGuard",
      "SecuMS",
    ],
  },
];

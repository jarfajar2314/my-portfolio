export interface OpenSourceRepo {
  owner: string;
  repo: string;
  description: string;
  language: string;
  license?: string;
  fallbackStars: number;
  url: string;
  caseStudySlug?: string;
}

export const openSourceRepos: OpenSourceRepo[] = [
  {
    owner: "jarfajar2314",
    repo: "antigravity-agent-pet",
    description:
      "Event-driven Antigravity sidecar plugin and 2D Canvas visualizer tracking agent tools and concurrent subagents in real time.",
    language: "JavaScript",
    license: "MIT",
    fallbackStars: 0,
    url: "https://github.com/jarfajar2314/antigravity-agent-pet",
    caseStudySlug: "antigravity-agent-pet",
  },
  {
    owner: "jarfajar2314",
    repo: "ts-workflow-engine",
    description:
      "A lightweight, code-first, framework-agnostic workflow and approval engine for Node.js.",
    language: "TypeScript",
    license: "MIT",
    fallbackStars: 0,
    url: "https://github.com/jarfajar2314/ts-workflow-engine",
    caseStudySlug: "ts-workflow-engine",
  },
  {
    owner: "jarfajar2314",
    repo: "nextjs-dashboard",
    description:
      "Next.js dashboard template with Better Auth integration for rapid admin panel development.",
    language: "TypeScript",
    fallbackStars: 0,
    url: "https://github.com/jarfajar2314/nextjs-dashboard",
    caseStudySlug: "nextjs-dashboard",
  },
  {
    owner: "jarfajar2314",
    repo: "express-jwt",
    description:
      "Node.js Express starter template with JWT authentication boilerplate pre-configured.",
    language: "JavaScript",
    fallbackStars: 3,
    url: "https://github.com/jarfajar2314/express-jwt",
  },
];

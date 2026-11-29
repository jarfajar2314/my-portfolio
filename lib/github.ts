import { openSourceRepos, type OpenSourceRepo } from "@/data/opensource";

export interface HydratedOpenSourceRepo extends OpenSourceRepo {
  stars: number;
}

interface GitHubRepoResponse {
  stargazers_count?: number;
  language?: string | null;
  license?: { spdx_id?: string | null } | null;
}

/**
 * Fetches live repository metadata from GitHub with Next.js ISR caching
 * and falls back gracefully to static data if rate-limited or offline.
 */
export async function getOpenSourceRepos(): Promise<HydratedOpenSourceRepo[]> {
  const token = process.env.GITHUB_TOKEN;
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "my-portfolio",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const results = await Promise.all(
    openSourceRepos.map(async (item): Promise<HydratedOpenSourceRepo> => {
      try {
        const res = await fetch(
          `https://api.github.com/repos/${item.owner}/${item.repo}`,
          {
            headers,
            next: { revalidate: 3600 },
          }
        );

        if (!res.ok) {
          return { ...item, stars: item.fallbackStars };
        }

        const data = (await res.json()) as GitHubRepoResponse;

        return {
          ...item,
          stars:
            typeof data.stargazers_count === "number"
              ? data.stargazers_count
              : item.fallbackStars,
          language: data.language || item.language,
          license:
            data.license?.spdx_id && data.license.spdx_id !== "NOASSERTION"
              ? data.license.spdx_id
              : item.license,
        };
      } catch {
        return { ...item, stars: item.fallbackStars };
      }
    })
  );

  return results;
}

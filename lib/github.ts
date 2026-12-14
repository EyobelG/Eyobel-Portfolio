export type ContributionLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";

export interface ContributionDay {
  contributionCount: number;
  contributionLevel: ContributionLevel;
  date: string;
}

export interface ContributionWeek {
  contributionDays: ContributionDay[];
}

export interface ContributionCalendar {
  totalContributions: number;
  weeks: ContributionWeek[];
}

export type FetchContributionsResult =
  | { ok: true; calendar: ContributionCalendar; cached: boolean }
  | { ok: false; error: string; status: number };

const GITHUB_GRAPHQL_URL = "https://api.github.com/graphql";
const GITHUB_USERNAME = "EyobelG";
const REVALIDATE_MS = 3600 * 1000;

const CONTRIBUTIONS_QUERY = `
  query ($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              contributionCount
              contributionLevel
              date
            }
          }
        }
      }
    }
  }
`;

interface CacheEntry {
  calendar: ContributionCalendar;
  expiresAt: number;
}

const calendarCache = new Map<string, CacheEntry>();

function isValidIsoDate(value: string): boolean {
  return !Number.isNaN(Date.parse(value));
}

/**
 * Fetches GitHub contribution calendar data for EyobelG over [from, to]
 * using GitHub's GraphQL API, with a 1-hour server-side TTL cache.
 */
export async function fetchGitHubContributions(
  from: string,
  to: string
): Promise<FetchContributionsResult> {
  if (!isValidIsoDate(from) || !isValidIsoDate(to)) {
    return { ok: false, error: "Invalid 'from' or 'to' ISO date parameter.", status: 400 };
  }

  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return {
      ok: false,
      error: "GitHub token is not configured on the server.",
      status: 503,
    };
  }

  const cacheKey = `${GITHUB_USERNAME}:${from}:${to}`;
  const now = Date.now();
  const hit = calendarCache.get(cacheKey);
  if (hit && hit.expiresAt > now) {
    return { ok: true, calendar: hit.calendar, cached: true };
  }

  try {
    const response = await fetch(GITHUB_GRAPHQL_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "Eyobel-Portfolio",
      },
      body: JSON.stringify({
        query: CONTRIBUTIONS_QUERY,
        variables: {
          login: GITHUB_USERNAME,
          from,
          to,
        },
      }),
    });

    if (!response.ok) {
      return {
        ok: false,
        error: `GitHub API returned status ${response.status}.`,
        status: response.status >= 500 ? 502 : response.status,
      };
    }

    const json = (await response.json()) as {
      data?: {
        user?: {
          contributionsCollection?: {
            contributionCalendar?: ContributionCalendar;
          };
        };
      };
      errors?: Array<{ message?: string }>;
    };

    if (json.errors?.length) {
      return {
        ok: false,
        error: json.errors[0]?.message || "GitHub GraphQL query failed.",
        status: 502,
      };
    }

    const calendar = json.data?.user?.contributionsCollection?.contributionCalendar;
    if (!calendar) {
      return {
        ok: false,
        error: "Contribution calendar data was not found for user.",
        status: 404,
      };
    }

    calendarCache.set(cacheKey, {
      calendar,
      expiresAt: now + REVALIDATE_MS,
    });

    return { ok: true, calendar, cached: false };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to reach GitHub API.";
    return { ok: false, error: message, status: 502 };
  }
}

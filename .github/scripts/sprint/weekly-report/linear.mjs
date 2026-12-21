import { requestJson } from "./http.mjs";

const LINEAR_API_URL = "https://api.linear.app/graphql";
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

async function query(apiKey, text, variables) {
  const payload = await requestJson("Linear", LINEAR_API_URL, {
    method: "POST",
    headers: { Authorization: apiKey, "Content-Type": "application/json" },
    body: JSON.stringify({ query: text, variables }),
    safeToRetry: true,
  });
  if (payload.errors?.length) throw new Error("Linear: GraphQL request rejected");
  return payload.data;
}

export function projectSlugId(projectUrl) {
  let path;
  try {
    path = new URL(projectUrl).pathname;
  } catch {
    return null;
  }
  // .../project/<readable-name>-<slugId>[/overview]
  return path.match(/\/project\/[^/]*?([0-9a-f]{12})(?:\/|$)/i)?.[1] ?? null;
}

// Sprint Tracker rows hold a cycle URL, a bare cycle id, a label, or nothing.
export function cycleFilter({ linearCycle, startDate }, teamKey) {
  const value = linearCycle?.trim() ?? "";
  const url = value.match(/\/team\/([^/]+)\/cycle\/(\d+)/);
  if (url) return { team: { key: { eq: url[1] } }, number: { eq: Number(url[2]) } };
  if (UUID.test(value)) return { id: { eq: value } };

  if (!startDate) return null;
  // Noon KST on the first day avoids any cycle-boundary time-zone ambiguity.
  const probe = new Date(`${startDate}T12:00:00+09:00`).toISOString();
  return { team: { key: { eq: teamKey } }, startsAt: { lte: probe }, endsAt: { gt: probe } };
}

export async function fetchSprintIssues({ apiKey, teamKey, sprint }) {
  const slugId = projectSlugId(sprint.linearProject);
  const filter = cycleFilter(sprint, teamKey);
  if (!slugId || !filter) return null;

  const cycles = await query(
    apiKey,
    `query($filter: CycleFilter) {
      cycles(first: 2, filter: $filter) { nodes { id number startsAt endsAt } }
    }`,
    { filter },
  );
  if (cycles.cycles.nodes.length !== 1) return null;
  const cycle = cycles.cycles.nodes[0];

  const issues = [];
  let after = null;
  do {
    const { issues: page } = await query(
      apiKey,
      `query($filter: IssueFilter, $after: String) {
        issues(first: 100, after: $after, filter: $filter) {
          nodes {
            identifier title url priority dueDate
            createdAt updatedAt completedAt addedToCycleAt
            state { name type }
          }
          pageInfo { hasNextPage endCursor }
        }
      }`,
      {
        filter: { cycle: { id: { eq: cycle.id } }, project: { slugId: { eq: slugId } } },
        after,
      },
    );
    issues.push(...page.nodes);
    after = page.pageInfo.hasNextPage ? page.pageInfo.endCursor : null;
  } while (after);
  return { cycle, issues };
}

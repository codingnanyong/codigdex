import { requestJson } from "./http.mjs";
import { kstTimestamp } from "./week.mjs";

const NOTION_API_URL = "https://api.notion.com/v1";
const NOTION_VERSION = "2026-03-11";

const plain = (property) =>
  (property?.title ?? property?.rich_text ?? []).map((part) => part.plain_text).join("");

function toSprint({ id, properties }) {
  return {
    pageId: id,
    name: plain(properties["Sprint Name"]),
    project: plain(properties.Project),
    objective: plain(properties.Objective),
    status: properties.Status?.select?.name ?? null,
    startDate: properties["Start Date"]?.date?.start?.slice(0, 10) ?? null,
    endDate: properties["End Date"]?.date?.start?.slice(0, 10) ?? null,
    storedProgress: properties["Completion %"]?.number ?? null,
    lastSynced: properties["Last Synced"]?.date?.start ?? null,
    linearCycle: properties["Linear Cycle"]?.url ?? null,
    linearProject: properties["Linear Project"]?.url ?? null,
  };
}

export function createNotion(apiKey) {
  const call = (method, path, body, safeToRetry = method === "GET") =>
    requestJson("Notion", `${NOTION_API_URL}/${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Notion-Version": NOTION_VERSION,
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
      safeToRetry,
    });

  async function listChildren(blockId) {
    const blocks = [];
    let cursor;
    do {
      const query = `page_size=100${cursor ? `&start_cursor=${cursor}` : ""}`;
      const page = await call("GET", `blocks/${blockId}/children?${query}`);
      blocks.push(...page.results);
      cursor = page.has_more ? page.next_cursor : null;
    } while (cursor);
    return blocks;
  }

  return {
    async findSprints(dataSourceId, filter) {
      const rows = [];
      let cursor;
      do {
        const page = await call(
          "POST",
          `data_sources/${dataSourceId}/query`,
          { filter, page_size: 100, ...(cursor ? { start_cursor: cursor } : {}) },
          true,
        );
        rows.push(...page.results.map(toSprint));
        cursor = page.has_more ? page.next_cursor : null;
      } while (cursor);
      return rows;
    },

    async readRegistry(pageId) {
      const { properties } = await call("GET", `pages/${pageId}`);
      return {
        health: properties.Health?.select?.name ?? null,
        lastCheck: properties["Last Check"]?.date?.start ?? null,
      };
    },

    updateRegistry(pageId, { health, note, now }) {
      return call("PATCH", `pages/${pageId}`, {
        properties: {
          Health: { select: { name: health } },
          "Last Check": { date: { start: kstTimestamp(now) } },
          "Health Note": { rich_text: [{ type: "text", text: { content: note } }] },
        },
      });
    },

    async publishReport({ parentId, weekLabel, title, blocks }) {
      const existing = (await listChildren(parentId)).find(
        ({ type, child_page: page }) =>
          type === "child_page" && page.title.startsWith(`${weekLabel} `),
      );
      if (!existing) {
        await call("POST", "pages", {
          parent: { type: "page_id", page_id: parentId },
          icon: { type: "emoji", emoji: "🗞️" },
          properties: { title: { title: [{ type: "text", text: { content: title } }] } },
          children: blocks,
        });
        return "created";
      }
      // Add the new body before removing the old one, so that a failure midway
      // never leaves the week without a report. A rerun clears any leftovers.
      const previous = await listChildren(existing.id);
      await call("PATCH", `blocks/${existing.id}/children`, { children: blocks });
      for (const block of previous) await call("DELETE", `blocks/${block.id}`);
      return "replaced";
    },
  };
}

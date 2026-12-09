import { describe, expect, it, vi } from "vitest";
import { affinity } from "./discovery";
import { templates } from "./model";
import { recordExport, syncUsage, usageCounts } from "./usage";

function memory(): Storage {
  const data = new Map<string, string>();
  return {
    get length() {
      return data.size;
    },
    key: (i) => [...data.keys()][i] ?? null,
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => {
      data.set(key, value);
    },
    removeItem: (key) => {
      data.delete(key);
    },
    clear: () => data.clear(),
  };
}
describe("personal frame history", () => {
  it("merges offline exports after a lost acknowledgement without counting a retry twice", async () => {
    const a = memory(),
      b = memory();
    recordExport(a, "stars");
    recordExport(b, "lotus");
    const events = new Map<string, { id: string; frame: string }>();
    let interrupt = true;
    vi.stubGlobal("fetch", async (_url: string, request: RequestInit) => {
      const body = JSON.parse(String(request.body));
      for (const event of body.events) events.set(event.id, event);
      if (interrupt) {
        interrupt = false;
        throw new Error("offline");
      }
      return Response.json({
        events: [...events.values()].slice(body.cursor),
        cursor: events.size,
        more: false,
      });
    });
    try {
      const sync = (s: Storage) =>
        syncUsage(s, "test", new AbortController().signal);
      await expect(sync(a)).rejects.toThrow("offline");
      expect(usageCounts(a)).toEqual({ stars: 1 });
      await sync(b);
      await sync(a);
      await sync(b);
      expect(events.size).toBe(2);
      expect(usageCounts(a)).toEqual({ stars: 1, lotus: 1 });
      expect(usageCounts(a)).toEqual(usageCounts(b));
    } finally {
      vi.unstubAllGlobals();
    }
  });
  it("distinguishes related collections from unrelated ones across the catalog", () => {
    for (const frame of templates) {
      const others = templates.filter((t) => t.id !== frame.id);
      expect(others.some((t) => affinity(frame, t).score > 0)).toBe(true);
      expect(others.some((t) => affinity(frame, t).score === 0)).toBe(true);
    }
  });
});

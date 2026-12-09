import { templates, type TemplateId } from "./model";

export const usagePrefix = "folio:export:v1:";
export const accessKey = "folio:metrics-access:v1";
type Use = { id: string; frame: string };
const known = new Set<string>(templates.map((t) => t.id));
const valid = (e: Use) =>
  typeof e?.id === "string" &&
  /^[a-f0-9-]{36}$/i.test(e.id) &&
  typeof e.frame === "string" &&
  /^[a-z0-9_]{1,80}$/i.test(e.frame);

function entries(storage: Storage) {
  const rows: (Use & { synced: boolean })[] = [];
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (!key?.startsWith(usagePrefix)) continue;
    const raw = storage.getItem(key);
    if (!raw) continue;
    const row = {
      id: key.slice(usagePrefix.length),
      frame: raw.slice(1),
      synced: raw[0] === "+",
    };
    if (valid(row)) rows.push(row);
  }
  return rows;
}

export function usageCounts(storage: Storage) {
  const counts: Partial<Record<TemplateId, number>> = {};
  for (const row of entries(storage)) {
    if (known.has(row.frame)) {
      const id = row.frame as TemplateId;
      counts[id] = (counts[id] ?? 0) + 1;
    }
  }
  return counts;
}

export function recordExport(storage: Storage, frame: TemplateId) {
  storage.setItem(usagePrefix + crypto.randomUUID(), "-" + frame);
}

// Each export owns a separate key. Tabs, devices and repeated requests can merge by event ID.
export async function syncUsage(
  storage: Storage,
  token: string,
  signal: AbortSignal,
) {
  const cursorKey = "folio:metrics-cursor:v1";
  let cursor = Number(storage.getItem(cursorKey)) || 0;
  const pending = entries(storage).filter((e) => !e.synced);
  let offset = 0;
  let more: boolean;
  do {
    const batch = pending
      .slice(offset, offset + 200)
      .map(({ id, frame }) => ({ id, frame }));
    const response = await fetch("/api/usage", {
      method: "POST",
      signal,
      redirect: "error",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({ cursor, events: batch }),
    });
    if (response.status === 401)
      throw new Error("La clave personal no coincide.");
    if (
      !response.ok ||
      !response.headers.get("content-type")?.includes("application/json")
    )
      throw new Error("El servidor personal no está disponible.");
    const data = await response.json();
    if (
      !Array.isArray(data.events) ||
      !data.events.every(valid) ||
      !Number.isSafeInteger(data.cursor) ||
      data.cursor < cursor ||
      typeof data.more !== "boolean" ||
      (data.more && data.cursor === cursor)
    )
      throw new Error("Respuesta de sincronización incompleta.");
    for (const event of [...batch, ...data.events])
      storage.setItem(usagePrefix + event.id, "+" + event.frame);
    // Other tabs may have advanced the shared cursor during the request.
    cursor = data.cursor;
    storage.setItem(
      cursorKey,
      String(Math.max(cursor, Number(storage.getItem(cursorKey)) || 0)),
    );
    more = data.more;
    offset += batch.length;
  } while (more || offset < pending.length);
}

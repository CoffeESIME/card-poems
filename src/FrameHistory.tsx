import { useEffect, useMemo, useState } from "react";
import { Composition } from "./Composition";
import { affinity } from "./discovery";
import { freshDesign, templates, type Template } from "./model";
import { accessKey, syncUsage, usageCounts, usagePrefix } from "./usage";

export function FrameHistory({
  current,
  onSelect,
  revision,
}: {
  current: Template;
  onSelect: (frame: Template) => void;
  revision: number;
}) {
  const [view, setView] = useState("similar");
  const [page, setPage] = useState(0);
  const [version, refresh] = useState(0);
  const [token, setToken] = useState(() => {
    try {
      return localStorage.getItem(accessKey) || "";
    } catch {
      return "";
    }
  });
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");
  useEffect(() => {
    const changed = (e: StorageEvent) => {
      if (!e.key || e.key.startsWith(usagePrefix)) refresh((v) => v + 1);
      if (!e.key || e.key === accessKey)
        setToken(localStorage.getItem(accessKey) || "");
    };
    window.addEventListener("storage", changed);
    return () => window.removeEventListener("storage", changed);
  }, []);
  useEffect(() => {
    if (!token) return;
    const controller = new AbortController();
    let busy = false;
    async function sync() {
      if (busy || document.hidden) return;
      busy = true;
      try {
        if (!window.isSecureContext)
          throw new Error(
            "Abre el taller con HTTPS para conectar este dispositivo.",
          );
        await syncUsage(localStorage, token, controller.signal);
        if (!controller.signal.aborted) {
          refresh((v) => v + 1);
          setStatus("Historial sincronizado.");
        }
      } catch (error) {
        if (!controller.signal.aborted)
          setStatus(
            (error instanceof TypeError
              ? "Sin conexión."
              : (error as Error).message) + " El historial local se conserva.",
          );
      } finally {
        busy = false;
      }
    }
    void sync();
    const timer = setInterval(sync, 60000);
    window.addEventListener("online", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      controller.abort();
      clearInterval(timer);
      window.removeEventListener("online", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [token, revision]);
  const counts = useMemo(() => {
    try {
      return usageCounts(localStorage);
    } catch {
      return {};
    }
  }, [revision, version]);
  const rows = useMemo(
    () =>
      templates
        .map((frame) => ({
          frame,
          uses: counts[frame.id] ?? 0,
          ...affinity(current, frame),
        }))
        .filter((r) =>
          view === "similar"
            ? r.frame.id !== current.id && r.score > 0
            : view === "other"
              ? r.score === 0
              : view === "most"
                ? r.uses > 0
                : true,
        )
        .sort(
          (a, b) =>
            (view === "similar"
              ? b.score - a.score
              : view === "most"
                ? b.uses - a.uses
                : view === "least"
                  ? a.uses - b.uses
                  : 0) || a.frame.name.localeCompare(b.frame.name, "es"),
        ),
    [current, counts, view],
  );
  const pages = Math.ceil(rows.length / 6);
  const shown = Math.min(page, Math.max(0, pages - 1));
  function connect(key: string) {
    try {
      if (key) localStorage.setItem(accessKey, key);
      else localStorage.removeItem(accessKey);
      setToken(key);
      setDraft("");
      setStatus(key ? "Conectando…" : "");
    } catch {
      setStatus("El navegador no permite guardar la conexión.");
    }
  }
  return (
    <details className="frame-history">
      <summary>Explorar marcos e historial</summary>
      <label>
        Ver marcos
        <select
          value={view}
          onChange={(e) => {
            setView(e.target.value);
            setPage(0);
          }}
        >
          <option value="similar">Parecidos al marco actual</option>
          <option value="other">De otra temática</option>
          <option value="most">Más usados</option>
          <option value="least">Menos usados, incluidos sin estrenar</option>
        </select>
      </label>
      <p>
        {view === "similar" || view === "other"
          ? "Referencia: " + current.name
          : "Cada exportación cuenta una vez, incluso si contiene varias láminas."}
      </p>
      {!rows.length && <p>Todavía no has exportado ningún marco.</p>}
      <div className="frame-results">
        {rows.slice(shown * 6, shown * 6 + 6).map((r) => (
          <button
            key={r.frame.id}
            aria-pressed={current.id === r.frame.id}
            onClick={() => {
              onSelect(r.frame);
              setPage(0);
            }}
          >
            <Composition design={freshDesign(r.frame.id)} thumbnail />
            <span>
              <strong>{r.frame.name}</strong>
              <small>
                {r.label} · {r.uses === 1 ? "1 uso" : r.uses + " usos"}
              </small>
            </span>
          </button>
        ))}
      </div>
      {pages > 1 && (
        <div className="history-pages">
          <button disabled={!shown} onClick={() => setPage(shown - 1)}>
            Anterior
          </button>
          <span>
            {shown + 1} / {pages}
          </span>
          <button
            disabled={shown + 1 >= pages}
            onClick={() => setPage(shown + 1)}
          >
            Siguiente
          </button>
        </div>
      )}
      <details>
        <summary>Sincronizar dispositivos</summary>
        <p>
          Usa la misma dirección del taller y la clave de tu servidor personal
          en cada dispositivo. Solo se comparten los usos de los marcos.
        </p>
        {token ? (
          <button onClick={() => connect("")}>
            Desconectar este dispositivo
          </button>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              connect(draft.trim());
            }}
          >
            <label>
              Clave personal
              <input
                type="password"
                autoComplete="off"
                required
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
              />
            </label>
            <button disabled={!draft.trim()}>Conectar</button>
          </form>
        )}
        <p role="status">
          {status || (token ? "Conectando…" : "Historial en este navegador.")}
        </p>
      </details>
    </details>
  );
}

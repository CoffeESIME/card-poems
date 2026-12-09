import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { traditions, type Tradition } from "./model";

function searchable(text: string) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("es");
}

const styles = traditions.map((style) => ({
  ...style,
  searchText: searchable(style.label + " " + style.region),
}));

export function StylePicker({
  value,
  onChange,
}: {
  value: Tradition;
  onChange: (value: Tradition) => void;
}) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const words = searchable(query).trim().split(/\s+/);
  const matches = styles.filter((style) =>
    words.every((word) => style.searchText.includes(word)),
  );
  const selected = styles.find((style) => style.id === value)!;

  useEffect(() => {
    const list = menu.current;
    if (!list) return;
    if (query.trim()) {
      list.scrollTop = 0;
      return;
    }
    const active = list.querySelector<HTMLButtonElement>(
      '[aria-pressed="true"]',
    );
    if (
      active &&
      (active.offsetTop < list.scrollTop ||
        active.offsetTop + active.offsetHeight >
          list.scrollTop + list.clientHeight)
    ) {
      list.scrollTop =
        active.offsetTop - list.clientHeight / 2 + active.offsetHeight / 2;
    }
  }, [query, value]);

  function clear() {
    setQuery("");
    input.current?.focus();
  }
  return (
    <section className="style-picker" aria-label="Estilo y tradición">
      <label htmlFor="style-query">Buscar estilo</label>
      <div className="style-search">
        <Search size={16} aria-hidden="true" />
        <input
          id="style-query"
          ref={input}
          type="search"
          autoComplete="off"
          placeholder="Nombre o tema…"
          value={query}
          aria-controls="style-menu"
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape" && query) {
              e.preventDefault();
              e.stopPropagation();
              clear();
            }
            if (e.key === "ArrowDown") {
              e.preventDefault();
              menu.current?.querySelector("button")?.focus();
            }
          }}
        />
        {query && (
          <button type="button" onClick={clear} aria-label="Limpiar búsqueda">
            <X size={16} />
          </button>
        )}
      </div>
      <div
        ref={menu}
        id="style-menu"
        className="style-options"
        role="group"
        aria-label="Elegir estilo"
      >
        {matches.map((style) => (
          <button
            key={style.id}
            type="button"
            aria-pressed={value === style.id}
            onClick={() => onChange(style.id)}
          >
            <span aria-hidden="true">{style.mark}</span>
            {style.label}
          </button>
        ))}
        {!matches.length && <p>Ningún estilo coincide con la búsqueda.</p>}
      </div>
      <small role="status">
        {query.trim() ? `${matches.length} de ${styles.length} estilos · ` : ""}
        Selección: {selected.label}
      </small>
    </section>
  );
}

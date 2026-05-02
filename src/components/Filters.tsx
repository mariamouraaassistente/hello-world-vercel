import type { Category, SortDir, SortKey, Status } from "../types";

interface Props {
  query: string;
  category: Category | "all";
  status: Status | "all";
  sortKey: SortKey;
  sortDir: SortDir;
  onQuery: (v: string) => void;
  onCategory: (v: Category | "all") => void;
  onStatus: (v: Status | "all") => void;
  onSortKey: (v: SortKey) => void;
  onToggleSortDir: () => void;
}

const CATEGORY_LABELS: Record<Category, string> = {
  warehouse: "Galpão",
  distribution_center: "Centro de distribuição",
  retail: "Varejo",
  supplier: "Fornecedor",
  port: "Porto",
  airport: "Aeroporto",
};

const STATUS_LABELS: Record<Status, string> = {
  active: "Ativo",
  paused: "Pausado",
  planned: "Planejado",
};

const SORT_LABELS: Record<SortKey, string> = {
  score: "Score",
  distance: "Distância",
  eta: "ETA",
  volume: "Volume",
  name: "Nome",
};

export function Filters(props: Props) {
  return (
    <section className="controls" aria-label="Filtros e ordenação">
      <div className="field">
        <label htmlFor="search">Buscar</label>
        <input
          id="search"
          type="search"
          inputMode="search"
          placeholder="Nome, cidade, endereço…"
          value={props.query}
          onChange={(e) => props.onQuery(e.target.value)}
          autoComplete="off"
        />
      </div>

      <div className="field">
        <label htmlFor="category">Categoria</label>
        <select
          id="category"
          value={props.category}
          onChange={(e) => props.onCategory(e.target.value as Category | "all")}
        >
          <option value="all">Todas</option>
          {(Object.keys(CATEGORY_LABELS) as Category[]).map((c) => (
            <option key={c} value={c}>
              {CATEGORY_LABELS[c]}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="status">Status</label>
        <select
          id="status"
          value={props.status}
          onChange={(e) => props.onStatus(e.target.value as Status | "all")}
        >
          <option value="all">Todos</option>
          {(Object.keys(STATUS_LABELS) as Status[]).map((s) => (
            <option key={s} value={s}>
              {STATUS_LABELS[s]}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="sort">Ordenar por</label>
        <select
          id="sort"
          value={props.sortKey}
          onChange={(e) => props.onSortKey(e.target.value as SortKey)}
        >
          {(Object.keys(SORT_LABELS) as SortKey[]).map((k) => (
            <option key={k} value={k}>
              {SORT_LABELS[k]}
            </option>
          ))}
        </select>
      </div>

      <button
        type="button"
        className="sort-toggle"
        onClick={props.onToggleSortDir}
        aria-label={
          props.sortDir === "asc"
            ? "Alterar para ordem decrescente"
            : "Alterar para ordem crescente"
        }
        title="Inverter direção da ordenação"
      >
        {props.sortDir === "asc" ? "↑ Crescente" : "↓ Decrescente"}
      </button>
    </section>
  );
}

export { CATEGORY_LABELS, STATUS_LABELS };

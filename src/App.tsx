import { useMemo, useState } from "react";
import { defaultHub, isDemoDataset, places } from "./data/places";
import type { Category, SortDir, SortKey, Status } from "./types";
import { distanceKm } from "./utils/geo";
import { Filters } from "./components/Filters";
import { PlaceCard } from "./components/PlaceCard";
import { SummaryCards } from "./components/SummaryCards";

export function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const [status, setStatus] = useState<Status | "all">("all");
  const [sortKey, setSortKey] = useState<SortKey>("score");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const hub = defaultHub;

  const placesWithDistance = useMemo(
    () =>
      places.map((p) => ({
        place: p,
        distanceKm: distanceKm(hub, p),
      })),
    [hub],
  );

  const summary = useMemo(() => {
    const total = placesWithDistance.length;
    let active = 0;
    let planned = 0;
    let paused = 0;
    let totalDist = 0;
    let totalEta = 0;
    let totalVolume = 0;
    for (const { place, distanceKm: d } of placesWithDistance) {
      if (place.status === "active") active++;
      else if (place.status === "planned") planned++;
      else if (place.status === "paused") paused++;
      totalDist += d;
      totalEta += place.avgEtaMin;
      totalVolume += place.monthlyVolume;
    }
    return {
      total,
      active,
      planned,
      paused,
      avgDistanceKm: total > 0 ? totalDist / total : 0,
      avgEtaMin: total > 0 ? totalEta / total : 0,
      totalVolume,
    };
  }, [placesWithDistance]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return placesWithDistance.filter(({ place }) => {
      if (category !== "all" && place.category !== category) return false;
      if (status !== "all" && place.status !== status) return false;
      if (!q) return true;
      const haystack = [
        place.name,
        place.address,
        place.city,
        place.state,
        place.notes ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [placesWithDistance, query, category, status]);

  const sorted = useMemo(() => {
    const copy = filtered.slice();
    const dir = sortDir === "asc" ? 1 : -1;
    copy.sort((a, b) => {
      switch (sortKey) {
        case "score":
          return (a.place.score - b.place.score) * dir;
        case "distance":
          return (a.distanceKm - b.distanceKm) * dir;
        case "eta":
          return (a.place.avgEtaMin - b.place.avgEtaMin) * dir;
        case "volume":
          return (a.place.monthlyVolume - b.place.monthlyVolume) * dir;
        case "name":
          return a.place.name.localeCompare(b.place.name, "pt-BR") * dir;
        default:
          return 0;
      }
    });
    return copy;
  }, [filtered, sortKey, sortDir]);

  const hasActiveFilters =
    query !== "" || category !== "all" || status !== "all";

  const clearFilters = () => {
    setQuery("");
    setCategory("all");
    setStatus("all");
  };

  const hasData = placesWithDistance.length > 0;

  return (
    <div className="app">
      <header className="header">
        <h1>Painel de Logística</h1>
        <p className="subtitle">
          Hub atual: <strong>{hub.name}</strong> ·{" "}
          {hub.lat.toFixed(4)}, {hub.lng.toFixed(4)}
        </p>
      </header>

      {isDemoDataset ? (
        <div className="demo-banner" role="note">
          <span className="tag">Demo</span>
          <div>
            Dataset de demonstração: pontos fictícios na região metropolitana de
            São Paulo. Substitua{" "}
            <code style={{ color: "#fde68a" }}>src/data/places.ts</code> por
            dados reais com a mesma forma definida em{" "}
            <code style={{ color: "#fde68a" }}>src/types.ts</code>.
          </div>
        </div>
      ) : null}

      <SummaryCards {...summary} />

      <Filters
        query={query}
        category={category}
        status={status}
        sortKey={sortKey}
        sortDir={sortDir}
        onQuery={setQuery}
        onCategory={setCategory}
        onStatus={setStatus}
        onSortKey={setSortKey}
        onToggleSortDir={() =>
          setSortDir((d) => (d === "asc" ? "desc" : "asc"))
        }
      />

      <div className="results-meta">
        <span>
          {hasData
            ? `${sorted.length} de ${placesWithDistance.length} ${
                placesWithDistance.length === 1 ? "ponto" : "pontos"
              }`
            : "Nenhum dado carregado"}
        </span>
        {hasActiveFilters ? (
          <button
            type="button"
            className="clear"
            onClick={clearFilters}
            aria-label="Limpar todos os filtros"
          >
            Limpar filtros
          </button>
        ) : null}
      </div>

      {!hasData ? (
        <div className="empty" role="status">
          <h3>Nenhum dataset disponível</h3>
          <p>
            Adicione pontos ao array <code>places</code> em{" "}
            <code>src/data/places.ts</code> para começar a usar o painel.
          </p>
        </div>
      ) : sorted.length === 0 ? (
        <div className="empty" role="status">
          <h3>Sem resultados</h3>
          <p>
            Nenhum ponto corresponde aos filtros atuais. Tente limpar a busca ou
            ajustar a categoria/status.
          </p>
        </div>
      ) : (
        <section className="list" aria-label="Lista de pontos">
          {sorted.map(({ place, distanceKm: d }) => (
            <PlaceCard
              key={place.id}
              place={place}
              hub={hub}
              distanceKm={d}
            />
          ))}
        </section>
      )}

      <footer className="footer">
        Distâncias calculadas via fórmula de haversine. Rotas abrem em{" "}
        <code>maps.google.com</code>, <code>openstreetmap.org</code> e{" "}
        <code>project-osrm.org</code>.
      </footer>
    </div>
  );
}

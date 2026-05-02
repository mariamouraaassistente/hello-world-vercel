import { formatEta, formatKm, formatNumber } from "../utils/format";

interface Props {
  total: number;
  active: number;
  planned: number;
  paused: number;
  avgDistanceKm: number;
  avgEtaMin: number;
  totalVolume: number;
}

export function SummaryCards(props: Props) {
  const {
    total,
    active,
    planned,
    paused,
    avgDistanceKm,
    avgEtaMin,
    totalVolume,
  } = props;

  return (
    <section className="summary" aria-label="Resumo operacional">
      <div className="card">
        <span className="label">Total de pontos</span>
        <span className="value">{formatNumber(total)}</span>
        <span className="hint">{formatNumber(paused)} em pausa</span>
      </div>
      <div className="card">
        <span className="label">Ativos / Planejados</span>
        <span className="value">
          {formatNumber(active)} <span style={{ color: "var(--text-mute)" }}>/</span>{" "}
          {formatNumber(planned)}
        </span>
        <span className="hint">
          {total > 0
            ? `${Math.round((active / total) * 100)}% ativos`
            : "Sem dados"}
        </span>
      </div>
      <div className="card">
        <span className="label">Distância média</span>
        <span className="value">
          {total > 0 ? formatKm(avgDistanceKm) : "—"}
        </span>
        <span className="hint">a partir do hub</span>
      </div>
      <div className="card">
        <span className="label">ETA médio</span>
        <span className="value">{total > 0 ? formatEta(avgEtaMin) : "—"}</span>
        <span className="hint">
          Volume total: {formatNumber(totalVolume)} /mês
        </span>
      </div>
    </section>
  );
}

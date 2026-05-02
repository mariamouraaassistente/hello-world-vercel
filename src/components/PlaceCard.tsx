import type { Hub, Place } from "../types";
import {
  googleMapsDirectionsUrl,
  osmPlaceUrl,
  osrmDirectionsUrl,
} from "../utils/geo";
import {
  formatDateISO,
  formatEta,
  formatKm,
  formatNumber,
} from "../utils/format";
import { CATEGORY_LABELS, STATUS_LABELS } from "./Filters";

interface Props {
  place: Place;
  hub: Hub;
  distanceKm: number;
}

export function PlaceCard({ place, hub, distanceKm }: Props) {
  const gmaps = googleMapsDirectionsUrl(hub, place);
  const osrm = osrmDirectionsUrl(hub, place);
  const osm = osmPlaceUrl(place);
  const score = Math.max(0, Math.min(100, place.score));

  return (
    <article className="place" aria-label={place.name}>
      <header className="place-head">
        <div>
          <div className="place-name">{place.name}</div>
          <div className="place-meta">
            {place.address} · {place.city}/{place.state}
          </div>
        </div>
        <div className="badges">
          <span className={`badge status-${place.status}`}>
            {STATUS_LABELS[place.status]}
          </span>
          <span className="badge">{CATEGORY_LABELS[place.category]}</span>
        </div>
      </header>

      <div className="stats">
        <div className="stat">
          <span className="stat-label">Score</span>
          <span className="stat-value">
            <span className="score-bar">
              <span className="track">
                <span className="fill" style={{ width: `${score}%` }} />
              </span>
              <span className="num">{score}</span>
            </span>
          </span>
        </div>
        <div className="stat">
          <span className="stat-label">Distância</span>
          <span className="stat-value">{formatKm(distanceKm)}</span>
        </div>
        <div className="stat">
          <span className="stat-label">ETA</span>
          <span className="stat-value">{formatEta(place.avgEtaMin)}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Volume / mês</span>
          <span className="stat-value">{formatNumber(place.monthlyVolume)}</span>
        </div>
      </div>

      {place.notes ? <div className="notes">{place.notes}</div> : null}

      <footer className="actions">
        <a href={gmaps} target="_blank" rel="noopener noreferrer">
          Google Maps <span className="arrow">↗</span>
        </a>
        <a href={osrm} target="_blank" rel="noopener noreferrer">
          OSRM (rota) <span className="arrow">↗</span>
        </a>
        <a href={osm} target="_blank" rel="noopener noreferrer">
          OpenStreetMap <span className="arrow">↗</span>
        </a>
        <span
          className="badge"
          title={`Última visita: ${formatDateISO(place.lastVisitISO)}`}
        >
          Visita: {formatDateISO(place.lastVisitISO)}
        </span>
      </footer>
    </article>
  );
}

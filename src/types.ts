export type Category =
  | "warehouse"
  | "distribution_center"
  | "retail"
  | "supplier"
  | "port"
  | "airport";

export type Status = "active" | "paused" | "planned";

export interface Place {
  id: string;
  name: string;
  category: Category;
  address: string;
  city: string;
  state: string;
  lat: number;
  lng: number;
  /** 0–100, qualidade logística agregada (demo). */
  score: number;
  /** Volume mensal estimado (pacotes/SKUs). */
  monthlyVolume: number;
  /** ETA médio em minutos a partir do hub. */
  avgEtaMin: number;
  status: Status;
  lastVisitISO: string;
  notes?: string;
}

export interface Hub {
  id: string;
  name: string;
  lat: number;
  lng: number;
}

export type SortKey = "score" | "distance" | "eta" | "volume" | "name";
export type SortDir = "asc" | "desc";

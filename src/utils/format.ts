const numberFmt = new Intl.NumberFormat("pt-BR");
const km1 = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

export function formatNumber(n: number): string {
  return numberFmt.format(Math.round(n));
}

export function formatKm(km: number): string {
  return `${km1.format(km)} km`;
}

export function formatEta(min: number): string {
  if (!isFinite(min)) return "—";
  const rounded = Math.round(min);
  if (rounded < 60) return `${rounded} min`;
  const h = Math.floor(rounded / 60);
  const m = rounded % 60;
  return m === 0 ? `${h} h` : `${h} h ${m} min`;
}

export function formatDateISO(iso: string): string {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

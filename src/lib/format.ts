const numberFormatter = new Intl.NumberFormat("es-ES");

export function safeNumber(value: unknown, fallback = 0): number {
  if (value === null || value === undefined || value === "") {
    return fallback;
  }
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }
  const parsed = Number(String(value).replace(",", ".").trim());
  return Number.isFinite(parsed) ? parsed : fallback;
}

export function safeString(value: unknown, fallback = ""): string {
  if (value === null || value === undefined) {
    return fallback;
  }
  return String(value).trim();
}

/** Convierte YYYYMMDD (ej. 20261211) a ISO YYYY-MM-DD. */
export function compactDateToIso(compact: unknown): string | null {
  const raw = safeString(compact);
  if (!/^\d{8}$/.test(raw)) {
    return null;
  }
  const year = raw.slice(0, 4);
  const month = raw.slice(4, 6);
  const day = raw.slice(6, 8);
  const iso = `${year}-${month}-${day}`;
  const date = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(date.getTime())) {
    return null;
  }
  return iso;
}

export function formatLocaleDate(
  isoOrDate: string | Date,
  options: Intl.DateTimeFormatOptions = {
    day: "2-digit",
    month: "short",
    year: "numeric",
  },
): string {
  const date =
    typeof isoOrDate === "string"
      ? new Date(
          isoOrDate.includes("T") ? isoOrDate : `${isoOrDate}T12:00:00`,
        )
      : isoOrDate;
  if (Number.isNaN(date.getTime())) {
    return "—";
  }
  return new Intl.DateTimeFormat("es-ES", options).format(date);
}

export function formatIsoTimestamp(value: unknown): string {
  const raw = safeString(value);
  if (!raw) {
    return "—";
  }
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) {
    return raw;
  }
  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function formatInteger(value: number): string {
  return numberFormatter.format(Math.round(value));
}

export function formatDecimal(value: number, maxDecimals = 2): string {
  return new Intl.NumberFormat("es-ES", {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals,
  }).format(value);
}

/** Clave snake_case → etiqueta legible (primera letra mayúscula, sin _). */
export function formatFieldLabel(fieldKey: string): string {
  const label = fieldKey.replaceAll("_", " ").toLowerCase();
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export function formatDateTimeLocal(date: Date): string {
  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(date);
}
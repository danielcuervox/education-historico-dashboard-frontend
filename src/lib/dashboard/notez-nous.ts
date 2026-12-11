import { safeNumber, safeString } from "@/lib/format";
import type { WeeklyRecord } from "@/lib/sheets/types";

export const NOTEZ_INFORME_SEMANAL_KEYS = [
  "nota_de_google",
  "resenas_en_google_total",
  "resenias_recibidas_periodo",
  "resenias_con_respuesta",
] as const;

export const NOTEZ_SOLICITUDES_KEYS = [
  "total_solicitudes_enviadas",
  "solicitudes_abiertas",
  "solicitudes_valoradas",
  "resenas_en_google",
] as const;

export type NotezFieldKey =
  | (typeof NOTEZ_INFORME_SEMANAL_KEYS)[number]
  | (typeof NOTEZ_SOLICITUDES_KEYS)[number];

function recordTimestamp(record: WeeklyRecord): number {
  const raw = safeString(record.fecha_registro);
  const parsed = Date.parse(raw);
  return Number.isNaN(parsed) ? Number.NEGATIVE_INFINITY : parsed;
}

/** Registro más reciente de semanal_notez_nous según fecha_registro. */
export function pickLatestNotezRecord(records: WeeklyRecord[]): WeeklyRecord | null {
  if (records.length === 0) {
    return null;
  }

  return records.reduce<WeeklyRecord | null>((latest, current) => {
    if (!latest) {
      return current;
    }
    return recordTimestamp(current) > recordTimestamp(latest) ? current : latest;
  }, null);
}

export function getNotezNumericValue(
  record: WeeklyRecord | null,
  key: NotezFieldKey,
): number | null {
  if (!record) {
    return null;
  }

  const value = record[key];
  if (value === null || value === undefined || value === "") {
    return null;
  }

  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }

  const parsed = safeNumber(value, Number.NaN);
  return Number.isFinite(parsed) ? parsed : null;
}

export type TotalSolicitudesChangeStatus = "changed" | "unchanged" | "unknown";

/** Compara total_solicitudes_enviadas del último registro con el anterior. */
export function getTotalSolicitudesChangeStatus(
  records: WeeklyRecord[],
): TotalSolicitudesChangeStatus {
  const sorted = [...records].sort(
    (a, b) => recordTimestamp(b) - recordTimestamp(a),
  );

  if (sorted.length < 2) {
    return "unknown";
  }

  const latest = getNotezNumericValue(
    sorted[0],
    "total_solicitudes_enviadas",
  );
  const previous = getNotezNumericValue(
    sorted[1],
    "total_solicitudes_enviadas",
  );

  if (latest === null || previous === null) {
    return "unknown";
  }

  return latest === previous ? "unchanged" : "changed";
}
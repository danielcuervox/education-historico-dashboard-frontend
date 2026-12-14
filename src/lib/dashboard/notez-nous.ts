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

/** Textos de ayuda por métrica (optional). */
export const NOTEZ_FIELD_TOOLTIPS: Partial<Record<NotezFieldKey, string>> = {
  nota_de_google: "Nota en Google Maps.",
  resenas_en_google_total:
    "Número de personas que han dejado reseña en Google.",
  resenias_recibidas_periodo:
    "Número de reseñas en el último periodo según informe.",
  resenias_con_respuesta: "Número de reseñas a las que se les respondió.",
  total_solicitudes_enviadas:
    "Reseñas enviadas desde Notez-Nous. Verde si ha cambiado el número con respecto al último día; rojo si no se han enviado.",
  solicitudes_abiertas:
    "De las solicitudes enviadas, es el número que fueron abiertas.",
  solicitudes_valoradas:
    "De las solicitudes enviadas y abiertas, es el número de usuarios que calificaron.",
  resenas_en_google:
    "De las solicitudes enviadas, abiertas y valoradas, es el número que luego fueron a Google y dejaron una reseña.",
};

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
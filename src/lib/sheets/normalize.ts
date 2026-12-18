import {
  compactDateToIso,
  formatIsoTimestamp,
  formatLocaleDate,
  safeNumber,
  safeString,
} from "@/lib/format";
import type {
  Ga4RealtimeRow,
  HistoricoGa4Row,
  HistoricoLeadRow,
  NormalizedDashboardData,
  SheetsApiResponse,
  WeeklyRecord,
} from "./types";

function asArray(value: unknown): unknown[] {
  if (Array.isArray(value)) {
    return value;
  }
  return [];
}

function normalizeLeadRow(row: unknown): HistoricoLeadRow | null {
  if (!row || typeof row !== "object") {
    return null;
  }
  const r = row as Record<string, unknown>;
  const fecha_captura = safeString(r.fecha_captura);

  return {
    fecha_captura,
    fecha_captura_display: formatIsoTimestamp(fecha_captura),
    semana: safeString(r.semana),
    mes: safeString(r.mes),
    pestana_origen: safeString(r.pestana_origen, "Sin origen"),
    depositos_confirmados: safeNumber(r.depositos_confirmados),
    pagado_en_totalidad: safeNumber(r.pagado_en_totalidad),
    interesados: safeNumber(r.interesados),
    total_leads: safeNumber(r.total_leads),
    solo_correo: safeNumber(r.solo_correo),
    correo_y_telefono: safeNumber(r.correo_y_telefono),
  };
}

function normalizeGa4Row(row: unknown): HistoricoGa4Row | null {
  if (!row || typeof row !== "object") {
    return null;
  }
  const r = row as Record<string, unknown>;
  const date_compact = safeString(r.date);
  const date_iso = compactDateToIso(date_compact) ?? date_compact;

  return {
    date_compact,
    date_iso,
    date_display: formatLocaleDate(date_iso),
    totalUsers: safeNumber(r.totalUsers),
    engagedSessions: safeNumber(r.engagedSessions),
    custom_metric: safeNumber(r.custom_metric),
  };
}

function normalizeRealtimeRow(row: unknown): Ga4RealtimeRow | null {
  if (!row || typeof row !== "object") {
    return null;
  }
  const r = row as Record<string, unknown>;
  const timestamp = safeString(r.timestamp);

  return {
    timestamp,
    timestamp_display: formatIsoTimestamp(timestamp),
    window: safeString(r.window, "last_30_minutes"),
    totalActiveUsers: safeNumber(r.totalActiveUsers),
    totalScreenPageViews: safeNumber(r.totalScreenPageViews),
    totalKeyEvents: safeNumber(r.totalKeyEvents),
    pagesCount: safeNumber(r.pagesCount),
  };
}

function normalizeWeeklyRow(row: unknown): WeeklyRecord | null {
  if (!row || typeof row !== "object") {
    return null;
  }
  const r = row as Record<string, unknown>;
  const normalized: WeeklyRecord = {};

  for (const [key, value] of Object.entries(r)) {
    if (value === null || value === undefined || value === "") {
      normalized[key] = null;
      continue;
    }
    if (typeof value === "number" && Number.isFinite(value)) {
      normalized[key] = value;
      continue;
    }
    const asNum = Number(String(value).replace(",", ".").trim());
    if (
      typeof value === "string" &&
      value.trim() !== "" &&
      Number.isFinite(asNum) &&
      /^-?\d+([.,]\d+)?$/.test(value.trim())
    ) {
      normalized[key] = asNum;
    } else {
      normalized[key] = safeString(value);
    }
  }

  return normalized;
}

export function normalizeSheetsResponse(
  raw: SheetsApiResponse,
): NormalizedDashboardData {
  const historico_leads = asArray(raw.historico_leads)
    .map(normalizeLeadRow)
    .filter((row): row is HistoricoLeadRow => row !== null);

  const seguimientos_leads = asArray(raw.seguimientos_leads)
    .map(normalizeLeadRow)
    .filter((row): row is HistoricoLeadRow => row !== null);

  const historico_ga4 = asArray(raw.historico_ga4)
    .map(normalizeGa4Row)
    .filter((row): row is HistoricoGa4Row => row !== null)
    .sort((a, b) => a.date_iso.localeCompare(b.date_iso));

  const ga4_tiempo_real_30m = asArray(raw.ga4_tiempo_real_30m)
    .map(normalizeRealtimeRow)
    .filter((row): row is Ga4RealtimeRow => row !== null)
    .sort((a, b) => a.timestamp.localeCompare(b.timestamp));

  const historico_semanal = asArray(raw.historico_semanal)
    .map(normalizeWeeklyRow)
    .filter((row): row is WeeklyRecord => row !== null);

  const semanal_notez_nous = asArray(raw.semanal_notez_nous)
    .map(normalizeWeeklyRow)
    .filter((row): row is WeeklyRecord => row !== null);

  return {
    historico_leads,
    seguimientos_leads,
    historico_ga4,
    ga4_tiempo_real_30m,
    historico_semanal,
    semanal_notez_nous,
  };
}
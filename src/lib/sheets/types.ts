/** Respuesta cruda del Web App de Google Apps Script (sin normalizar). */
export interface SheetsApiResponse {
  historico_leads?: unknown;
  seguimientos_leads?: unknown;
  historico_ga4?: unknown;
  ga4_tiempo_real_30m?: unknown;
  historico_semanal?: unknown;
  semanal_notez_nous?: unknown;
}

export interface HistoricoLeadRow {
  fecha_captura: string;
  fecha_captura_display: string;
  semana: string;
  mes: string;
  pestana_origen: string;
  depositos_confirmados: number;
  pagado_en_totalidad: number;
  interesados: number;
  total_leads: number;
  solo_correo: number;
  correo_y_telefono: number;
}

export interface HistoricoGa4Row {
  date_compact: string;
  date_iso: string;
  date_display: string;
  totalUsers: number;
  engagedSessions: number;
  custom_metric: number;
}

export interface Ga4RealtimeRow {
  timestamp: string;
  timestamp_display: string;
  window: string;
  totalActiveUsers: number;
  totalScreenPageViews: number;
  totalKeyEvents: number;
  pagesCount: number;
}

/** Registros semanales/manuales: columnas dinámicas desde la hoja. */
export type WeeklyRecord = Record<string, string | number | null>;

export interface NormalizedDashboardData {
  historico_leads: HistoricoLeadRow[];
  seguimientos_leads: HistoricoLeadRow[];
  historico_ga4: HistoricoGa4Row[];
  ga4_tiempo_real_30m: Ga4RealtimeRow[];
  historico_semanal: WeeklyRecord[];
  semanal_notez_nous: WeeklyRecord[];
}

export interface LeadsKpiTotals {
  total_leads: number;
  depositos_confirmados: number;
  pagado_en_totalidad: number;
  interesados: number;
  solo_correo: number;
  correo_y_telefono: number;
}

export interface PestanaBreakdownRow {
  pestana_origen: string;
  total_leads: number;
  depositos_confirmados: number;
  interesados: number;
}

export interface LeadEvolutionPoint {
  label: string;
  sortKey: string;
  total_leads: number;
  interesados: number;
  depositos_confirmados: number;
}

export interface DashboardFilters {
  mes: string;
  semana: string;
}
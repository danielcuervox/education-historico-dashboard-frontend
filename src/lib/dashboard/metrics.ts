import type {
  DashboardFilters,
  HistoricoLeadRow,
  LeadEvolutionPoint,
  LeadsKpiTotals,
  PestanaBreakdownRow,
} from "@/lib/sheets/types";

export function filterLeads(
  leads: HistoricoLeadRow[],
  filters: DashboardFilters,
): HistoricoLeadRow[] {
  return leads.filter((row) => {
    if (filters.mes !== "all" && row.mes !== filters.mes) {
      return false;
    }
    if (filters.semana !== "all" && row.semana !== filters.semana) {
      return false;
    }
    return true;
  });
}

export function getFilterOptions(leads: HistoricoLeadRow[]): {
  meses: string[];
  semanas: string[];
} {
  const meses = [...new Set(leads.map((r) => r.mes).filter(Boolean))].sort();
  const semanas = [
    ...new Set(leads.map((r) => r.semana).filter(Boolean)),
  ].sort();
  return { meses, semanas };
}

export function getSemanasForMes(
  leads: HistoricoLeadRow[],
  mes: string,
): string[] {
  if (mes === "all") {
    return getFilterOptions(leads).semanas;
  }
  return [
    ...new Set(
      leads.filter((r) => r.mes === mes).map((r) => r.semana).filter(Boolean),
    ),
  ].sort();
}

function fechaCapturaSortValue(fecha_captura: string): number {
  const parsed = Date.parse(fecha_captura);
  return Number.isNaN(parsed) ? Number.NEGATIVE_INFINITY : parsed;
}

/** Último snapshot por pestaña (máx. `fecha_captura`); evita duplicar acumulados en KPIs. */
export function pickLatestSnapshotPerPestana(
  leads: HistoricoLeadRow[],
): HistoricoLeadRow[] {
  const map = new Map<string, HistoricoLeadRow>();

  for (const row of leads) {
    const key = row.pestana_origen || "Sin origen";
    const existing = map.get(key);
    if (!existing) {
      map.set(key, row);
      continue;
    }

    const existingTs = fechaCapturaSortValue(existing.fecha_captura);
    const rowTs = fechaCapturaSortValue(row.fecha_captura);

    if (rowTs > existingTs) {
      map.set(key, row);
      continue;
    }
    if (rowTs < existingTs) {
      continue;
    }

    // Mismo instante (o fechas no parseables): desempate estable por cadena ISO.
    if (row.fecha_captura.localeCompare(existing.fecha_captura) > 0) {
      map.set(key, row);
    }
  }

  return [...map.values()];
}

export function sumLeadKpis(leads: HistoricoLeadRow[]): LeadsKpiTotals {
  const latestPerPestana = pickLatestSnapshotPerPestana(leads);

  return latestPerPestana.reduce<LeadsKpiTotals>(
    (acc, row) => ({
      total_leads: acc.total_leads + row.total_leads,
      depositos_confirmados:
        acc.depositos_confirmados + row.depositos_confirmados,
      pagado_en_totalidad: acc.pagado_en_totalidad + row.pagado_en_totalidad,
      interesados: acc.interesados + row.interesados,
      solo_correo: acc.solo_correo + row.solo_correo,
      correo_y_telefono: acc.correo_y_telefono + row.correo_y_telefono,
    }),
    {
      total_leads: 0,
      depositos_confirmados: 0,
      pagado_en_totalidad: 0,
      interesados: 0,
      solo_correo: 0,
      correo_y_telefono: 0,
    },
  );
}

export function groupByPestana(leads: HistoricoLeadRow[]): PestanaBreakdownRow[] {
  return pickLatestSnapshotPerPestana(leads)
    .map((row) => ({
      pestana_origen: row.pestana_origen || "Sin origen",
      total_leads: row.total_leads,
      depositos_confirmados: row.depositos_confirmados,
      interesados: row.interesados,
    }))
    .sort((a, b) => b.total_leads - a.total_leads);
}

/** Usa todas las filas (snapshots históricos), sin deduplicar por pestaña. */
export function buildLeadEvolution(leads: HistoricoLeadRow[]): LeadEvolutionPoint[] {
  const map = new Map<string, LeadEvolutionPoint>();

  for (const row of leads) {
    const sortKey = row.fecha_captura || row.semana || row.mes || "—";
    const label =
      row.fecha_captura_display !== "—"
        ? row.fecha_captura_display
        : row.semana || row.mes || sortKey;

    const current = map.get(sortKey) ?? {
      label,
      sortKey,
      total_leads: 0,
      interesados: 0,
      depositos_confirmados: 0,
    };

    current.total_leads += row.total_leads;
    current.interesados += row.interesados;
    current.depositos_confirmados += row.depositos_confirmados;
    map.set(sortKey, current);
  }

  return [...map.values()].sort((a, b) => a.sortKey.localeCompare(b.sortKey));
}
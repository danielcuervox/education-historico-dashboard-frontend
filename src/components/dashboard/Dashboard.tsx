"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  buildLeadEvolution,
  filterLeads,
  getFilterOptions,
  getSemanasForMes,
  groupByPestana,
  sumLeadKpis,
} from "@/lib/dashboard/metrics";
import {
  fetchDashboardData,
  SheetsFetchError,
  type DashboardFilters,
  type NormalizedDashboardData,
} from "@/lib/sheets";
import { ControlDashboardTitle } from "./ControlDashboardTitle";
import { DashboardHeader } from "./DashboardHeader";
import { OrtopalmaDashboardHeader } from "./OrtopalmaDashboardHeader";
import {
  DashboardViewTabs,
  type DashboardView,
} from "./DashboardViewTabs";
import { FilterBar } from "./FilterBar";
import { Ga4Section } from "./Ga4Section";
import { LeadsSection } from "./LeadsSection";
import { SeguimientosSection } from "./SeguimientosSection";
import { DashboardFloatingNav } from "./DashboardFloatingNav";
import { WeeklySection } from "./WeeklySection";

const defaultFilters: DashboardFilters = { mes: "all", semana: "all" };

export function Dashboard() {
  const [data, setData] = useState<NormalizedDashboardData | null>(null);
  const [filters, setFilters] = useState<DashboardFilters>(defaultFilters);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [activeView, setActiveView] = useState<DashboardView>("education");

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const next = await fetchDashboardData();
      setData(next);
      setLastUpdated(new Date());
    } catch (err) {
      const message =
        err instanceof SheetsFetchError
          ? err.message
          : err instanceof Error
            ? err.message
            : "No se pudieron cargar los datos del dashboard.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const filterOptions = useMemo(
    () => getFilterOptions(data?.historico_leads ?? []),
    [data],
  );

  const semanasForMes = useMemo(
    () => getSemanasForMes(data?.historico_leads ?? [], filters.mes),
    [data, filters.mes],
  );

  const filteredLeads = useMemo(() => {
    if (!data) {
      return [];
    }
    return filterLeads(data.historico_leads, filters);
  }, [data, filters]);

  const leadKpis = useMemo(() => sumLeadKpis(filteredLeads), [filteredLeads]);
  const leadEvolution = useMemo(
    () => buildLeadEvolution(filteredLeads),
    [filteredLeads],
  );
  const pestanaBreakdown = useMemo(
    () => groupByPestana(filteredLeads),
    [filteredLeads],
  );

  const realtimeLatest = useMemo(() => {
    const rows = data?.ga4_tiempo_real_30m ?? [];
    return rows.length > 0 ? rows[rows.length - 1] : null;
  }, [data]);

  return (
    <div className="min-h-full bg-neutral-50 text-black">
      <ControlDashboardTitle
        loading={loading}
        lastUpdated={lastUpdated}
        onRefresh={() => void loadData()}
        error={error}
      />
      <DashboardViewTabs value={activeView} onChange={setActiveView} />

      {activeView === "education" ? (
        <div
          role="tabpanel"
          id="panel-education"
          aria-labelledby="tab-education"
        >
          <DashboardHeader />

          <div className="mx-auto w-full max-w-7xl px-4 pt-4 pb-8 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-8">
              <FilterBar
                filters={filters}
                meses={filterOptions.meses}
                semanas={semanasForMes}
                onChange={setFilters}
                disabled={loading || !data}
              />

              <LeadsSection
                kpis={leadKpis}
                evolution={leadEvolution}
                pestanaBreakdown={pestanaBreakdown}
                hasAnyLeads={(data?.historico_leads.length ?? 0) > 0}
              />

              <SeguimientosSection rows={data?.seguimientos_leads ?? []} />
            </div>
          </div>
        </div>
      ) : (
        <div
          role="tabpanel"
          id="panel-ortopalma"
          aria-labelledby="tab-ortopalma"
        >
          <OrtopalmaDashboardHeader />
          <div className="mx-auto w-full max-w-7xl px-4 pt-4 pb-8 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-8">
              <Ga4Section
                historico={data?.historico_ga4 ?? []}
                realtimeLatest={realtimeLatest}
              />
              <WeeklySection
                historicoSemanal={data?.historico_semanal ?? []}
                semanalNotezNous={data?.semanal_notez_nous ?? []}
              />
            </div>
          </div>
        </div>
      )}

      <DashboardFloatingNav
        activeView={activeView}
        onViewChange={setActiveView}
      />
    </div>
  );
}
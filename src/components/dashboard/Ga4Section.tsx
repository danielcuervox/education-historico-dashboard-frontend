import { Activity, Eye, FileText, MousePointerClick } from "lucide-react";
import { Ga4TimeSeriesChart } from "@/components/charts/Ga4TimeSeriesChart";
import type { Ga4RealtimeRow, HistoricoGa4Row } from "@/lib/sheets/types";
import { EmptyState } from "./EmptyState";
import { KpiCard } from "./KpiCard";

interface Ga4SectionProps {
  historico: HistoricoGa4Row[];
  realtimeLatest: Ga4RealtimeRow | null;
}

export function Ga4Section({ historico, realtimeLatest }: Ga4SectionProps) {
  const hasHistorico = historico.length > 0;

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-black">Analítica GA4</h2>
        <p className="mt-1 text-sm text-neutral-500">
          Serie temporal diaria y última captura en tiempo real (30 minutos).
        </p>
      </div>

      <div className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm">
        <h3 className="text-sm font-semibold text-black">
          Usuarios y engagement (diario)
        </h3>
        {hasHistorico ? (
          <div className="mt-4">
            <Ga4TimeSeriesChart data={historico} />
          </div>
        ) : (
          <div className="mt-4">
            <EmptyState
              title="Sin histórico GA4"
              description="La pestaña historico_ga4 está vacía por ahora."
            />
          </div>
        )}
      </div>

      <div className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-black">
            Tiempo real · últimos 30 minutos
          </h3>
          {realtimeLatest ? (
            <p className="text-xs text-neutral-500">
              Captura: {realtimeLatest.timestamp_display}
            </p>
          ) : null}
        </div>

        {realtimeLatest ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <KpiCard
              title="Usuarios activos"
              value={realtimeLatest.totalActiveUsers}
              icon={Activity}
            />
            <KpiCard
              title="Vistas de página"
              value={realtimeLatest.totalScreenPageViews}
              icon={Eye}
            />
            <KpiCard
              title="Eventos clave"
              value={realtimeLatest.totalKeyEvents}
              icon={MousePointerClick}
            />
            <KpiCard
              title="Páginas distintas"
              value={realtimeLatest.pagesCount}
              icon={FileText}
            />
          </div>
        ) : (
          <div className="mt-4">
            <EmptyState
              title="Sin captura en tiempo real"
              description="ga4_tiempo_real_30m no tiene registros todavía."
            />
          </div>
        )}
      </div>
    </section>
  );
}
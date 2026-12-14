import Image from "next/image";
import {
  Activity,
  Eye,
  FileText,
  MousePointerClick,
  SquareArrowOutUpRight,
} from "lucide-react";
import { Ga4TimeSeriesChart } from "@/components/charts/Ga4TimeSeriesChart";
import type { Ga4RealtimeRow, HistoricoGa4Row } from "@/lib/sheets/types";
import { DASHBOARD_SECTION_IDS } from "@/lib/dashboard/section-ids";
import { EmptyState } from "./EmptyState";
import { HelpTooltip } from "./HelpTooltip";
import { KpiCard } from "./KpiCard";

interface Ga4SectionProps {
  historico: HistoricoGa4Row[];
  realtimeLatest: Ga4RealtimeRow | null;
}

const GA4_REPORTS_URL =
  "https://analytics.google.com/analytics/web/#/a415920944p563820995/reports/intelligenthome";

function Ga4SectionHeading() {
  return (
    <h2 className="flex flex-wrap items-center gap-2 text-lg font-semibold text-black">
      <span className="relative block h-7 w-7 shrink-0 overflow-hidden rounded-sm">
        <Image
          src="/ga4-icon.png"
          alt=""
          fill
          sizes="28px"
          className="object-cover object-top"
          aria-hidden
        />
      </span>
      <span>Google Analytics 4 (GA4)</span>
      <a
        href={GA4_REPORTS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex shrink-0 rounded-md p-1 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-800"
        aria-label="Abrir informes de Google Analytics"
      >
        <SquareArrowOutUpRight className="h-5 w-5" aria-hidden />
      </a>
    </h2>
  );
}

export function Ga4Section({ historico, realtimeLatest }: Ga4SectionProps) {
  const hasHistorico = historico.length > 0;

  return (
    <section
      id={DASHBOARD_SECTION_IDS.ortopalmaGa4}
      className="scroll-mt-4 space-y-4"
    >
      <div>
        <Ga4SectionHeading />
        <p className="mt-1 text-sm text-neutral-500">
          Serie temporal diaria y última captura en tiempo real (30 minutos).
        </p>
      </div>

      <div className="group/card relative rounded-xl border border-neutral-200 bg-white p-4 shadow-sm">
        <HelpTooltip
          text="Gráficas que muestran el resumen de los datos de Google Analytics."
          subjectLabel="Usuarios y engagement (diario)"
          className="absolute right-3 top-3 z-10"
        />
        <h3 className="pr-9 text-sm font-semibold text-black">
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
              tooltip="Usuarios dentro de la página web."
            />
            <KpiCard
              title="Vistas de página"
              value={realtimeLatest.totalScreenPageViews}
              icon={Eye}
              tooltip="Total de cargas o visualizaciones de páginas/pantallas por cada usuario."
            />
            <KpiCard
              title="Eventos clave"
              value={realtimeLatest.totalKeyEvents}
              icon={MousePointerClick}
              tooltip="Usuarios que hacen click en pedir cita (no necesariamente que pidan cita)."
            />
            <KpiCard
              title="Páginas distintas"
              value={realtimeLatest.pagesCount}
              icon={FileText}
              tooltip="Número de URLs o páginas en las que han entrado los usuarios."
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
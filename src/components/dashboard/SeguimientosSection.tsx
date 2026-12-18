import Image from "next/image";
import { SquareArrowOutUpRight } from "lucide-react";
import { LeadsEvolutionChart } from "@/components/charts/LeadsEvolutionChart";
import {
  buildLeadEvolution,
  groupByPestana,
  sumLeadKpis,
} from "@/lib/dashboard/metrics";
import { formatInteger } from "@/lib/format";
import type { HistoricoLeadRow } from "@/lib/sheets/types";
import { EmptyState } from "./EmptyState";
import { HelpTooltip } from "./HelpTooltip";
import { KpiMetricCard } from "./KpiMetricCard";

interface SeguimientosSectionProps {
  rows: HistoricoLeadRow[];
}

const SECTION_TITLE = "Seguimientos de leads";

const EXCEL_LEADS_SPREADSHEET_URL =
  "https://docs.google.com/spreadsheets/d/1cBpekUjFOVFodxTEOSo4ux1cHS4fAQMu/edit?gid=1438566920#gid=1438566920";

function SeguimientosSectionHeading() {
  return (
    <h2 className="flex flex-wrap items-center gap-2 text-lg font-semibold text-black">
      <Image
        src="/excel-icon.png"
        alt=""
        width={28}
        height={28}
        className="h-7 w-7 shrink-0"
        aria-hidden
      />
      <span>{SECTION_TITLE}</span>
      <a
        href={EXCEL_LEADS_SPREADSHEET_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex shrink-0 rounded-md p-1 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-800"
        aria-label="Abrir hoja de seguimientos de leads en Google Sheets"
      >
        <SquareArrowOutUpRight className="h-5 w-5" aria-hidden />
      </a>
    </h2>
  );
}

export function SeguimientosSection({ rows }: SeguimientosSectionProps) {
  const hasAnyRows = rows.length > 0;
  const kpis = sumLeadKpis(rows);
  const evolution = buildLeadEvolution(rows);
  const pestanaBreakdown = groupByPestana(rows);

  if (!hasAnyRows) {
    return (
      <section className="scroll-mt-4 space-y-4">
        <SeguimientosSectionHeading />
        <EmptyState
          title="Sin registros de seguimientos"
          description="La pestaña seguimientos_leads está vacía o no devolvió filas."
        />
      </section>
    );
  }

  return (
    <section className="scroll-mt-4 space-y-4">
      <SeguimientosSectionHeading />

      <div className="grid gap-3 md:grid-cols-2">
        <KpiGroup
          title="Leads"
          items={[
            {
              label: "Total",
              value: kpis.total_leads,
              tooltip: "Total de leads en seguimientos.",
            },
            {
              label: "Sólo correo",
              value: kpis.solo_correo,
              tooltip: "Leads que no tienen teléfono, sólo email.",
            },
            {
              label: "Correo y teléfono",
              value: kpis.correo_y_telefono,
              tooltip: "Leads que tienen correo y teléfono.",
            },
          ]}
        />
        <KpiGroup
          title="Ventas"
          items={[
            {
              label: "Depósitos confirmados",
              value: kpis.depositos_confirmados,
              tooltip: "Depósitos para el próximo curso.",
            },
            {
              label: "Pagados en totalidad",
              value: kpis.pagado_en_totalidad,
              tooltip: "Pagos ya realizados en totalidad para el curso.",
            },
            {
              label: "Interesados",
              value: kpis.interesados,
              tooltip: "Número de leads interesados en tomar el curso.",
            },
          ]}
        />
      </div>

      <div className="group/card relative rounded-xl border border-neutral-200 bg-white p-4 shadow-sm">
        <HelpTooltip
          text="Gráficos históricos de los seguimientos de leads."
          subjectLabel="Evolución de seguimientos"
          className="absolute right-3 top-3 z-10"
        />
        <h3 className="pr-9 text-sm font-semibold text-black">
          Evolución de seguimientos
        </h3>
        <p className="mt-1 text-xs text-neutral-500">
          Capturas históricas de la pestaña seguimientos_leads (suma entre
          pestañas en el mismo momento).
        </p>
        <div className="mt-4">
          <LeadsEvolutionChart data={evolution} />
        </div>
      </div>

      <div className="group/card relative rounded-xl border border-neutral-200 bg-white p-4 shadow-sm">
        <HelpTooltip
          text="Resumen de seguimientos por pestaña de origen."
          subjectLabel="Desglose por pestaña de origen (seguimientos)"
          className="absolute right-3 top-3 z-10"
        />
        <h3 className="pr-9 text-sm font-semibold text-black">
          Desglose por pestaña de origen
        </h3>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-neutral-200 text-neutral-600">
              <tr>
                <th className="px-2 py-2 font-medium">Pestaña origen</th>
                <th className="px-2 py-2 font-medium">Total leads</th>
                <th className="px-2 py-2 font-medium">Depósitos</th>
                <th className="px-2 py-2 font-medium">Interesados</th>
              </tr>
            </thead>
            <tbody>
              {pestanaBreakdown.map((row) => (
                <tr
                  key={row.pestana_origen}
                  className="border-b border-neutral-100 last:border-0"
                >
                  <td className="px-2 py-2 font-medium text-black">
                    {row.pestana_origen}
                  </td>
                  <td className="px-2 py-2 text-neutral-700">
                    {formatInteger(row.total_leads)}
                  </td>
                  <td className="px-2 py-2 text-neutral-700">
                    {formatInteger(row.depositos_confirmados)}
                  </td>
                  <td className="px-2 py-2 text-neutral-700">
                    {formatInteger(row.interesados)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function KpiGroup({
  title,
  items,
}: {
  title: string;
  items: { label: string; value: number; tooltip?: string }[];
}) {
  return (
    <div className="rounded-lg bg-neutral-200 p-4">
      <h3 className="text-sm font-semibold text-black">{title}</h3>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {items.map((item) => (
          <KpiMetricCard
            key={item.label}
            label={item.label}
            value={item.value}
            tooltip={item.tooltip}
          />
        ))}
      </div>
    </div>
  );
}
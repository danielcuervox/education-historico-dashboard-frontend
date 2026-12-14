import Image from "next/image";
import { SquareArrowOutUpRight } from "lucide-react";
import { LeadsEvolutionChart } from "@/components/charts/LeadsEvolutionChart";
import { formatInteger } from "@/lib/format";
import type {
  LeadEvolutionPoint,
  LeadsKpiTotals,
  PestanaBreakdownRow,
} from "@/lib/sheets/types";
import { DASHBOARD_SECTION_IDS } from "@/lib/dashboard/section-ids";
import { EmptyState } from "./EmptyState";
import { HelpTooltip } from "./HelpTooltip";
import { KpiMetricCard } from "./KpiMetricCard";

interface LeadsSectionProps {
  kpis: LeadsKpiTotals;
  evolution: LeadEvolutionPoint[];
  pestanaBreakdown: PestanaBreakdownRow[];
  hasAnyLeads: boolean;
}

const SECTION_TITLE = "Excel Lead - Milán 24-27 Feb";

const EXCEL_LEADS_SPREADSHEET_URL =
  "https://docs.google.com/spreadsheets/d/1cBpekUjFOVFodxTEOSo4ux1cHS4fAQMu/edit?gid=1438566920#gid=1438566920";

function LeadsSectionHeading() {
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
        aria-label="Abrir hoja de cálculo de leads en Google Sheets"
      >
        <SquareArrowOutUpRight className="h-5 w-5" aria-hidden />
      </a>
    </h2>
  );
}

export function LeadsSection({
  kpis,
  evolution,
  pestanaBreakdown,
  hasAnyLeads,
}: LeadsSectionProps) {
  if (!hasAnyLeads) {
    return (
      <section
        id={DASHBOARD_SECTION_IDS.educationMilan}
        className="scroll-mt-4 space-y-4"
      >
        <LeadsSectionHeading />
        <EmptyState
          title="Sin registros de leads"
          description="La pestaña historico_leads está vacía o no hay filas que coincidan con los filtros seleccionados."
        />
      </section>
    );
  }

  return (
    <section
      id={DASHBOARD_SECTION_IDS.educationMilan}
      className="scroll-mt-4 space-y-4"
    >
      <LeadsSectionHeading />

      <div className="grid gap-3 md:grid-cols-2">
        <KpiGroup
          title="Leads"
          items={[
            {
              label: "Total",
              value: kpis.total_leads,
              tooltip: "Total de leads que aparecen en el Excel.",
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
          text="Gráficos históricos de los leads del curso."
          subjectLabel="Evolución de leads"
          className="absolute right-3 top-3 z-10"
        />
        <h3 className="pr-9 text-sm font-semibold text-black">
          Evolución de leads
        </h3>
        <p className="mt-1 text-xs text-neutral-500">
          Todas las capturas históricas por instante (suma entre pestañas en el
          mismo momento). Los KPIs usan solo el último snapshot de cada pestaña.
        </p>
        <div className="mt-4">
          <LeadsEvolutionChart data={evolution} />
        </div>
      </div>

      <div className="group/card relative rounded-xl border border-neutral-200 bg-white p-4 shadow-sm">
        <HelpTooltip
          text="Resumen de los datos de los cursos."
          subjectLabel="Desglose por pestaña de origen"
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
import { LeadsEvolutionChart } from "@/components/charts/LeadsEvolutionChart";
import { formatInteger } from "@/lib/format";
import type {
  LeadEvolutionPoint,
  LeadsKpiTotals,
  PestanaBreakdownRow,
} from "@/lib/sheets/types";
import { EmptyState } from "./EmptyState";

interface LeadsSectionProps {
  kpis: LeadsKpiTotals;
  evolution: LeadEvolutionPoint[];
  pestanaBreakdown: PestanaBreakdownRow[];
  hasAnyLeads: boolean;
}

const SECTION_TITLE = "Excel Lead - Milán 24-27 Feb";

export function LeadsSection({
  kpis,
  evolution,
  pestanaBreakdown,
  hasAnyLeads,
}: LeadsSectionProps) {
  if (!hasAnyLeads) {
    return (
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-black">{SECTION_TITLE}</h2>
        <EmptyState
          title="Sin registros de leads"
          description="La pestaña historico_leads está vacía o no hay filas que coincidan con los filtros seleccionados."
        />
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold text-black">{SECTION_TITLE}</h2>

      <div className="grid gap-3 md:grid-cols-2">
        <KpiGroup
          title="Leads"
          items={[
            { label: "Total", value: kpis.total_leads },
            { label: "Sólo correo", value: kpis.solo_correo },
            { label: "Correo y teléfono", value: kpis.correo_y_telefono },
          ]}
        />
        <KpiGroup
          title="Ventas"
          items={[
            { label: "Depósitos confirmados", value: kpis.depositos_confirmados },
            { label: "Pagados en totalidad", value: kpis.pagado_en_totalidad },
            { label: "Interesados", value: kpis.interesados },
          ]}
        />
      </div>

      <div className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm">
        <h3 className="text-sm font-semibold text-black">Evolución de leads</h3>
        <p className="mt-1 text-xs text-neutral-500">
          Todas las capturas históricas por instante (suma entre pestañas en el
          mismo momento). Los KPIs usan solo el último snapshot de cada pestaña.
        </p>
        <div className="mt-4">
          <LeadsEvolutionChart data={evolution} />
        </div>
      </div>

      <div className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm">
        <h3 className="text-sm font-semibold text-black">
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
  items: { label: string; value: number }[];
}) {
  return (
    <div className="rounded-lg bg-neutral-200 p-4">
      <h3 className="text-sm font-semibold text-black">{title}</h3>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.label}
            className="rounded-md border border-neutral-200/80 bg-white px-3 py-2.5"
          >
            <p className="text-xs font-medium text-neutral-500">{item.label}</p>
            <p className="mt-1 text-xl font-semibold tracking-tight text-black">
              {formatInteger(item.value)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
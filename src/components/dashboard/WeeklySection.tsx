import {
  getNotezNumericValue,
  getTotalSolicitudesChangeStatus,
  NOTEZ_INFORME_SEMANAL_KEYS,
  NOTEZ_SOLICITUDES_KEYS,
  pickLatestNotezRecord,
  type NotezFieldKey,
} from "@/lib/dashboard/notez-nous";
import { formatIsoTimestamp } from "@/lib/format";
import type { WeeklyRecord } from "@/lib/sheets/types";
import { EmptyState } from "./EmptyState";
import { NotezNousMetricGroup } from "./NotezNousMetricGroup";

function buildValues(
  record: WeeklyRecord | null,
  keys: readonly NotezFieldKey[],
): Partial<Record<NotezFieldKey, number | null>> {
  const values: Partial<Record<NotezFieldKey, number | null>> = {};
  for (const key of keys) {
    values[key] = getNotezNumericValue(record, key);
  }
  return values;
}

export function WeeklySection({
  semanalNotezNous,
}: {
  historicoSemanal?: WeeklyRecord[];
  semanalNotezNous: WeeklyRecord[];
}) {
  const latest = pickLatestNotezRecord(semanalNotezNous);
  const hasData = latest !== null;
  const totalSolicitudesChange = getTotalSolicitudesChangeStatus(
    semanalNotezNous,
  );

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-black">Notez-Nous</h2>
        {hasData && latest?.fecha_registro ? (
          <p className="mt-1 text-xs text-neutral-500">
            Último registro:{" "}
            {formatIsoTimestamp(String(latest.fecha_registro))}
          </p>
        ) : null}
      </div>

      {hasData ? (
        <div className="grid gap-3">
          <NotezNousMetricGroup
            title="Informe semanal"
            fields={NOTEZ_INFORME_SEMANAL_KEYS}
            values={buildValues(latest, NOTEZ_INFORME_SEMANAL_KEYS)}
          />
          <NotezNousMetricGroup
            fields={NOTEZ_SOLICITUDES_KEYS}
            values={buildValues(latest, NOTEZ_SOLICITUDES_KEYS)}
            dayChangeField="total_solicitudes_enviadas"
            dayChangeStatus={totalSolicitudesChange}
          />
        </div>
      ) : (
        <EmptyState
          title="Sin datos Notez-Nous"
          description="semanal_notez_nous está vacío ([]) en la API."
        />
      )}
    </section>
  );
}
import Image from "next/image";
import { SquareArrowOutUpRight } from "lucide-react";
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
import { DASHBOARD_SECTION_IDS } from "@/lib/dashboard/section-ids";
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

const NOTEZ_NOUS_APP_URL = "https://app.noteznous.fr/";

function NotezNousSectionHeading() {
  return (
    <h2 className="flex flex-wrap items-center gap-2 text-lg font-semibold text-black">
      <span className="relative block h-7 w-7 shrink-0 overflow-hidden rounded-sm">
        <Image
          src="/notez-nous-icon.jpg"
          alt=""
          fill
          sizes="28px"
          className="object-cover object-top"
          aria-hidden
        />
      </span>
      <span>Notez-Nous</span>
      <a
        href={NOTEZ_NOUS_APP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex shrink-0 rounded-md p-1 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-800"
        aria-label="Abrir la aplicación Notez-Nous"
      >
        <SquareArrowOutUpRight className="h-5 w-5" aria-hidden />
      </a>
    </h2>
  );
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
    <section
      id={DASHBOARD_SECTION_IDS.ortopalmaNotez}
      className="scroll-mt-4 space-y-4"
    >
      <div>
        <NotezNousSectionHeading />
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
            title="Informe diario"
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
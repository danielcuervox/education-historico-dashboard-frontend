import type {
  NotezFieldKey,
  TotalSolicitudesChangeStatus,
} from "@/lib/dashboard/notez-nous";
import {
  formatDecimal,
  formatFieldLabel,
  formatInteger,
} from "@/lib/format";

interface NotezNousMetricGroupProps {
  title?: string;
  fields: readonly NotezFieldKey[];
  values: Partial<Record<NotezFieldKey, number | null>>;
  /** Borde verde/rojo solo en este campo (si hay `dayChangeStatus`). */
  dayChangeField?: NotezFieldKey;
  dayChangeStatus?: TotalSolicitudesChangeStatus;
}

function formatMetricValue(key: NotezFieldKey, value: number): string {
  if (key === "nota_de_google") {
    return formatDecimal(value, 2);
  }
  return formatInteger(value);
}

function metricCardBorderClass(
  key: NotezFieldKey,
  dayChangeField: NotezFieldKey | undefined,
  status: TotalSolicitudesChangeStatus | undefined,
): string {
  if (dayChangeField !== key || !status || status === "unknown") {
    return "border border-neutral-200/80";
  }
  if (status === "changed") {
    return "border-2 border-emerald-500";
  }
  return "border-2 border-red-500";
}

function metricCardTitle(
  key: NotezFieldKey,
  dayChangeField: NotezFieldKey | undefined,
  status: TotalSolicitudesChangeStatus | undefined,
): string | undefined {
  if (dayChangeField !== key || !status || status === "unknown") {
    return undefined;
  }
  return status === "changed"
    ? "El total cambió respecto al registro anterior"
    : "El total no cambió respecto al registro anterior";
}

export function NotezNousMetricGroup({
  title,
  fields,
  values,
  dayChangeField,
  dayChangeStatus,
}: NotezNousMetricGroupProps) {
  return (
    <div className="rounded-lg bg-neutral-200 p-4">
      {title ? (
        <h3 className="text-sm font-semibold text-black">{title}</h3>
      ) : null}
      <div
        className={`grid gap-3 sm:grid-cols-2 xl:grid-cols-4 ${title ? "mt-3" : ""}`}
      >
        {fields.map((key) => {
          const raw = values[key];
          const display =
            raw === null || raw === undefined
              ? "—"
              : formatMetricValue(key, raw);

          return (
            <div
              key={key}
              title={metricCardTitle(key, dayChangeField, dayChangeStatus)}
              className={`rounded-md bg-white px-3 py-2.5 ${metricCardBorderClass(key, dayChangeField, dayChangeStatus)}`}
            >
              <p className="text-xs font-medium text-neutral-500">
                {formatFieldLabel(key)}
              </p>
              <p className="mt-1 text-xl font-semibold tracking-tight text-black">
                {display}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
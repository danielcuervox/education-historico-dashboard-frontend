"use client";

import { formatInteger } from "@/lib/format";
import { HelpTooltip } from "./HelpTooltip";

interface KpiMetricCardProps {
  label: string;
  value: number;
  tooltip?: string;
}

export function KpiMetricCard({ label, value, tooltip }: KpiMetricCardProps) {
  return (
    <div
      className={`rounded-md border border-neutral-200/80 bg-white px-3 py-2.5${
        tooltip ? " group/card relative" : ""
      }`}
    >
      {tooltip ? (
        <HelpTooltip text={tooltip} subjectLabel={label} />
      ) : null}

      <p
        className={`text-xs font-medium text-neutral-500${
          tooltip ? " pr-9" : ""
        }`}
      >
        {label}
      </p>
      <p className="mt-1 text-xl font-semibold tracking-tight text-black">
        {formatInteger(value)}
      </p>
    </div>
  );
}
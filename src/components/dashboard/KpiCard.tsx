"use client";

import type { LucideIcon } from "lucide-react";
import { formatInteger } from "@/lib/format";
import { HelpTooltip } from "./HelpTooltip";

interface KpiCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  subtitle?: string;
  tooltip?: string;
}

function IconBadge({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div className="inline-flex shrink-0 rounded-lg border border-neutral-200 bg-neutral-100 p-2 text-black">
      <Icon className="h-5 w-5" aria-hidden />
    </div>
  );
}

export function KpiCard({
  title,
  value,
  icon: Icon,
  subtitle,
  tooltip,
}: KpiCardProps) {
  return (
    <div
      className={`rounded-xl border border-neutral-200 bg-white p-4 shadow-sm${
        tooltip ? " group/card relative" : ""
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-sm font-medium text-neutral-500">
            <span className="inline-flex max-w-full items-center gap-1">
              <span>{title}</span>
              {tooltip ? (
                <HelpTooltip
                  text={tooltip}
                  subjectLabel={title}
                  className="relative z-10 inline-flex shrink-0"
                  popoverAlign="left"
                />
              ) : null}
            </span>
          </div>
          <p className="mt-1 text-2xl font-semibold tracking-tight text-black">
            {formatInteger(value)}
          </p>
          {subtitle ? (
            <p className="mt-1 text-xs text-neutral-500">{subtitle}</p>
          ) : null}
        </div>
        <IconBadge icon={Icon} />
      </div>
    </div>
  );
}
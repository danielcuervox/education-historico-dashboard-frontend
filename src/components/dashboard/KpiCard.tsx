import type { LucideIcon } from "lucide-react";
import { formatInteger } from "@/lib/format";

interface KpiCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  subtitle?: string;
}

export function KpiCard({ title, value, icon: Icon, subtitle }: KpiCardProps) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-neutral-500">{title}</p>
          <p className="mt-1 text-2xl font-semibold tracking-tight text-black">
            {formatInteger(value)}
          </p>
          {subtitle ? (
            <p className="mt-1 text-xs text-neutral-500">{subtitle}</p>
          ) : null}
        </div>
        <div className="inline-flex rounded-lg border border-neutral-200 bg-neutral-100 p-2 text-black">
          <Icon className="h-5 w-5" aria-hidden />
        </div>
      </div>
    </div>
  );
}
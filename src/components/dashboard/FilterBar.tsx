import type { DashboardFilters } from "@/lib/sheets/types";

interface FilterBarProps {
  filters: DashboardFilters;
  meses: string[];
  semanas: string[];
  onChange: (filters: DashboardFilters) => void;
  disabled?: boolean;
}

const selectClass =
  "min-w-0 rounded border border-neutral-300 bg-white px-2 py-1 text-xs text-black outline-none ring-black focus:ring-1 disabled:bg-neutral-50 sm:max-w-[180px]";

export function FilterBar({
  filters,
  meses,
  semanas,
  onChange,
  disabled,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className="text-xs font-medium text-neutral-500">Filtros</span>

      <label className="inline-flex items-center gap-1.5">
        <span className="text-xs text-neutral-500">Mes</span>
        <select
          className={selectClass}
          value={filters.mes}
          disabled={disabled || meses.length === 0}
          onChange={(e) => onChange({ mes: e.target.value, semana: "all" })}
        >
          <option value="all">Todos los meses</option>
          {meses.map((mes) => (
            <option key={mes} value={mes}>
              {mes}
            </option>
          ))}
        </select>
      </label>

      <label className="inline-flex items-center gap-1.5">
        <span className="text-xs text-neutral-500">Semana</span>
        <select
          className={selectClass}
          value={filters.semana}
          disabled={disabled || semanas.length === 0}
          onChange={(e) => onChange({ ...filters, semana: e.target.value })}
        >
          <option value="all">Todas las semanas</option>
          {semanas.map((semana) => (
            <option key={semana} value={semana}>
              {semana}
            </option>
          ))}
        </select>
      </label>

      <button
        type="button"
        disabled={disabled}
        onClick={() => onChange({ mes: "all", semana: "all" })}
        className="text-xs text-neutral-500 underline-offset-2 hover:text-black hover:underline disabled:opacity-50"
      >
        Limpiar filtros
      </button>
    </div>
  );
}
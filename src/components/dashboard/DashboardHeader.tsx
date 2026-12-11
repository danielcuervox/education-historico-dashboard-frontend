import Image from "next/image";
import { Loader2, RefreshCw } from "lucide-react";
import { formatDateTimeLocal } from "@/lib/format";

interface DashboardHeaderProps {
  loading: boolean;
  lastUpdated: Date | null;
  onRefresh: () => void;
  error: string | null;
}

function statusDotClass(loading: boolean, error: string | null, lastUpdated: Date | null): string {
  if (loading) {
    return "bg-neutral-500";
  }
  if (error) {
    return "bg-red-500";
  }
  if (lastUpdated) {
    return "bg-emerald-500";
  }
  return "bg-neutral-500";
}

export function DashboardHeader({
  loading,
  lastUpdated,
  onRefresh,
  error,
}: DashboardHeaderProps) {
  const connectedOk = !loading && !error && lastUpdated !== null;

  return (
    <div className="w-full border-b border-neutral-800 bg-black text-white">
      <header>
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <div className="shrink-0 rounded-md bg-white px-4 py-2.5">
              <Image
                src="/susana-palma-logo.png"
                alt="Susana Palma Formación"
                width={220}
                height={64}
                className="h-auto w-[min(100%,220px)]"
                priority
              />
            </div>
            <div
              className="hidden h-12 w-px shrink-0 bg-neutral-600 sm:block"
              aria-hidden
            />
            <div>
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Education Dashboard
              </h1>
              <p className="mt-1 text-sm text-neutral-400 sm:text-base">
                Leads, Google Analytics, Notez-Nous.
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="border-t border-neutral-800 py-4">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-3 px-4 sm:grid-cols-[1fr_auto_1fr] sm:gap-4">
          <div className="hidden sm:block" aria-hidden />

          <div className="flex flex-col items-center justify-center gap-2 text-center text-sm text-neutral-400 sm:flex-row sm:flex-wrap sm:gap-3">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 ${
                loading
                  ? "border-neutral-600 bg-neutral-900 text-neutral-300"
                  : connectedOk
                    ? "border-neutral-600 bg-neutral-900 text-white"
                    : "border-neutral-600 bg-neutral-900 text-neutral-300"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${statusDotClass(loading, error, lastUpdated)}`}
                aria-hidden
              />
              {loading ? "Cargando datos…" : "Datos listos"}
            </span>
            {lastUpdated ? (
              <span className="text-neutral-400">
                Última actualización: {formatDateTimeLocal(lastUpdated)}
              </span>
            ) : (
              <span className="text-neutral-400">Sin datos cargados todavía</span>
            )}
          </div>

          <div className="flex justify-center sm:justify-end">
            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              ) : (
                <RefreshCw className="h-4 w-4" aria-hidden />
              )}
              Actualizar
            </button>
          </div>
        </div>

        {error ? (
          <div
            role="alert"
            className="mx-auto mt-3 max-w-3xl rounded-lg border border-neutral-600 bg-neutral-900 px-4 py-3 text-center text-sm text-white"
          >
            {error}
          </div>
        ) : null}
      </div>
    </div>
  );
}
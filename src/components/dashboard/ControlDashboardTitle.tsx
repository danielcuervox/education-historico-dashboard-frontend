"use client";

import Image from "next/image";
import { Loader2, RefreshCw } from "lucide-react";
import { formatDateTimeLocal } from "@/lib/format";

interface ControlDashboardTitleProps {
  loading: boolean;
  lastUpdated: Date | null;
  onRefresh: () => void;
  error: string | null;
}

function statusDotClass(
  loading: boolean,
  error: string | null,
  lastUpdated: Date | null,
): string {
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

/** Cabecera compartida para los dashboards (Education, Ortopalma, …). */
export function ControlDashboardTitle({
  loading,
  lastUpdated,
  onRefresh,
  error,
}: ControlDashboardTitleProps) {
  const connectedOk = !loading && !error && lastUpdated !== null;

  return (
    <section
      aria-label="Control Dashboard"
      className="w-full border-b border-neutral-800 bg-black text-white"
    >
      <div className="mx-auto flex max-w-7xl flex-nowrap items-center justify-center gap-3 px-4 py-6 sm:gap-5 sm:py-10">
        <Image
          src="/susana-palma-icon.png"
          alt=""
          width={88}
          height={88}
          className="h-11 w-11 shrink-0 sm:h-20 sm:w-20"
          priority
        />
        <h1 className="min-w-0 text-[clamp(1.125rem,5.5vw,3rem)] font-semibold leading-tight tracking-tight whitespace-nowrap sm:text-5xl">
          Control Dashboard
        </h1>
      </div>

      <div className="border-t border-neutral-800 py-1">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 px-4 text-sm sm:gap-4 sm:px-6 lg:px-8">
          <div className="min-w-0" aria-hidden />

          <div className="flex max-w-full flex-row flex-wrap items-center justify-center gap-2 text-center sm:gap-3">
            <span
              aria-label={
                loading
                  ? "Cargando datos"
                  : connectedOk
                    ? "Datos listos"
                    : "Estado de datos"
              }
              className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full border px-2 py-2 sm:px-3 sm:py-1 ${
                loading
                  ? "border-neutral-600 bg-neutral-900 text-neutral-300"
                  : connectedOk
                    ? "border-neutral-600 bg-neutral-900 text-white"
                    : "border-neutral-600 bg-neutral-900 text-neutral-300"
              }`}
            >
              <span
                className={`h-2.5 w-2.5 shrink-0 rounded-full sm:h-2 sm:w-2 ${statusDotClass(loading, error, lastUpdated)}`}
                aria-hidden
              />
              <span className="hidden sm:inline">
                {loading ? "Cargando datos…" : "Datos listos"}
              </span>
            </span>
            {lastUpdated ? (
              <span className="min-w-0 shrink text-left text-[0.7rem] leading-snug text-neutral-400 sm:text-sm sm:leading-normal">
                Última actualización: {formatDateTimeLocal(lastUpdated)}
              </span>
            ) : (
              <span className="shrink-0 text-left text-[0.7rem] leading-snug text-neutral-400 sm:text-sm sm:leading-normal">
                Sin datos cargados todavía
              </span>
            )}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              aria-label="Actualizar datos"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white p-2.5 text-sm font-medium text-black transition hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-60 lg:px-4 lg:py-2"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              ) : (
                <RefreshCw className="h-4 w-4" aria-hidden />
              )}
              <span className="hidden lg:inline">Actualizar</span>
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
    </section>
  );
}
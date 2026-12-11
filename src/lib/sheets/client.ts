import { getSheetsEnv } from "./env";
import { normalizeSheetsResponse } from "./normalize";
import type { NormalizedDashboardData, SheetsApiResponse } from "./types";

export class SheetsFetchError extends Error {
  readonly status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "SheetsFetchError";
    this.status = status;
  }
}

function buildSheetsUrl(): string {
  const { apiUrl, token } = getSheetsEnv();
  const url = new URL(apiUrl);
  url.searchParams.set("token", token);
  return url.toString();
}

async function parseJsonResponse(response: Response): Promise<SheetsApiResponse> {
  const text = await response.text();
  if (!text.trim()) {
    throw new SheetsFetchError("La API devolvió una respuesta vacía.");
  }

  try {
    const parsed = JSON.parse(text) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new SheetsFetchError(
        "La API no devolvió un objeto JSON con las pestañas esperadas.",
      );
    }
    return parsed as SheetsApiResponse;
  } catch (error) {
    if (error instanceof SheetsFetchError) {
      throw error;
    }
    throw new SheetsFetchError(
      "No se pudo interpretar la respuesta JSON de la API.",
    );
  }
}

/**
 * Obtiene y normaliza todos los datos del dashboard desde el Web App.
 * Pensado para uso en cliente (botón Actualizar) o en rutas futuras.
 */
export async function fetchDashboardData(): Promise<NormalizedDashboardData> {
  let response: Response;

  try {
    response = await fetch(buildSheetsUrl(), {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
  } catch {
    throw new SheetsFetchError(
      "No se pudo conectar con la API de Google Sheets. Revisa la URL y tu conexión.",
    );
  }

  if (!response.ok) {
    throw new SheetsFetchError(
      `Error HTTP ${response.status} al consultar la API.`,
      response.status,
    );
  }

  const raw = await parseJsonResponse(response);
  return normalizeSheetsResponse(raw);
}
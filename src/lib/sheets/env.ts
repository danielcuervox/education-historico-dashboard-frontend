export interface SheetsEnvConfig {
  apiUrl: string;
  token: string;
}

export function getSheetsEnv(): SheetsEnvConfig {
  const apiUrl = process.env.NEXT_PUBLIC_SHEETS_API_URL?.trim();
  const token = process.env.NEXT_PUBLIC_SHEETS_TOKEN?.trim();

  if (!apiUrl) {
    throw new Error(
      "Falta la variable de entorno NEXT_PUBLIC_SHEETS_API_URL en .env.local",
    );
  }
  if (!token) {
    throw new Error(
      "Falta la variable de entorno NEXT_PUBLIC_SHEETS_TOKEN en .env.local",
    );
  }

  return { apiUrl, token };
}
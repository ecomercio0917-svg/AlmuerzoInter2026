import { SHEETS_URL, isSheetsConfigured } from "../config";

export type PersonaPayload = {
  nombre: string;
  tipo: string;
  plato: string;
  categoria: string;
  /** Observación del plato de esta persona (opcional) */
  observacion: string;
  bebida: string;
};

export type Payload = {
  trabajador: string;
  personas: PersonaPayload[];
};

/**
 * Envía la reserva a Google Sheets (Apps Script).
 * Se envía como text/plain para evitar el "preflight" CORS que Apps Script no soporta.
 */
export async function sendReservation(payload: Payload): Promise<void> {
  if (!isSheetsConfigured()) {
    throw new Error(
      "La página aún no está conectada a Google Sheets. El administrador debe configurar SHEETS_URL (ver LEEME.md)."
    );
  }
  let res: Response;
  try {
    res = await fetch(SHEETS_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error("No se pudo conectar con Google Sheets. Revisa tu conexión a internet e inténtalo de nuevo.");
  }
  const data = await res.json().catch(() => null);
  if (!data) {
    throw new Error(
      "Google Sheets no respondió como se esperaba. Verifica que el Apps Script esté implementado como Aplicación web con acceso para «Cualquier usuario»."
    );
  }
  if (data.ok !== true) {
    throw new Error("Google Sheets rechazó la reserva: " + (data.error || "error desconocido"));
  }
}

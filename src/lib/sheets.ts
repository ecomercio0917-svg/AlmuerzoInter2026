import { SHEETS_URL, isSheetsConfigured } from "../config";

export type PersonaPayload = {
  nombre: string;
  tipo: string;
  plato: string;
  categoria: string;
  bebida: string;
};

export type Payload = {
  trabajador: string;
  observaciones: string;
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
  const body = JSON.stringify(payload);
  try {
    const res = await fetch(SHEETS_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body,
    });
    const data = await res.json().catch(() => null);
    if (data && data.ok === false) throw new Error(data.error || "Google Sheets rechazó la reserva.");
  } catch (err) {
    // Si el navegador bloquea la lectura de la respuesta (CORS), se reintenta sin leerla.
    if (err instanceof TypeError) {
      await fetch(SHEETS_URL, { method: "POST", mode: "no-cors", body });
      return;
    }
    throw err;
  }
}

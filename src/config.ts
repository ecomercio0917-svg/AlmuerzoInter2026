/**
 * ⚙️  CONFIGURACIÓN
 *
 * SHEETS_URL: pega aquí la URL de la "Aplicación web" de Google Apps Script
 * (termina en /exec). Ver LEEME.md, paso 2.
 * También puedes definirla como variable de entorno VITE_SHEETS_URL.
 */
export const SHEETS_URL: string =
  (import.meta.env.VITE_SHEETS_URL as string | undefined) ||
  "https://script.google.com/macros/s/AKfycbwggtCnDp554ts9Q4YE9qkNtUwnkEitb99KYljMwwsqD-QYS041ZvDG4oUfFcCaNvga/exec";

export const EVENT = {
  company: "INTERADORNOS",
  title: "Almuerzo de Fin de Año",
  dateLabel: "Sábado 19 de diciembre",
  timeLabel: "1:30 p. m.",
  placeName: "Barrio Campestre",
  placeDetail: "Peaje Aeropuerto · Lebrija, Santander",
  lat: 7.10532,
  lng: -73.18637,
};

export const MAP_EMBED_URL = `https://maps.google.com/maps?q=${EVENT.lat},${EVENT.lng}&z=15&output=embed`;
export const MAP_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${EVENT.lat},${EVENT.lng}`;

export const isSheetsConfigured = () => /^https:\/\/script\.google\.com\//.test(SHEETS_URL);

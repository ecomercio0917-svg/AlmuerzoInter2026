# INTERADORNOS · Almuerzo de Fin de Año — Reservas

Página web (React + Vite + Tailwind, compatible con Lovable) donde cada trabajador registra
su nombre, sus acompañantes (adultos y niños), el plato y la bebida de cada uno.
Las reservas llegan a una hoja de **Google Sheets**.

---

## Paso 1 · Crear la hoja de Google Sheets (5 minutos)

1. Entra a <https://sheets.new> con tu cuenta de Google. Ponle un nombre, por ejemplo
   **"Reservas Fin de Año INTERADORNOS"**.
2. Menú **Extensiones → Apps Script**.
3. Borra el contenido que aparece y pega todo el archivo `google-apps-script/Code.gs`. Guarda (💾).
4. Botón azul **Implementar → Nueva implementación**.
   - Tipo (⚙️): **Aplicación web**
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario** *(necesario para que los trabajadores envíen sin iniciar sesión)*
5. Pulsa **Implementar**, autoriza los permisos con tu cuenta (Google mostrará “app no verificada”:
   **Configuración avanzada → Ir a … (no seguro)**; es tu propio script).
6. Copia la **URL de la aplicación web** (termina en `/exec`).

> Prueba: abre esa URL en el navegador; debe decir `"Servicio de reservas INTERADORNOS activo."`

## Paso 2 · Conectar la página con la hoja

Abre `src/config.ts` y reemplaza `PEGA_AQUI_LA_URL_DE_GOOGLE_APPS_SCRIPT` por la URL que copiaste:

```ts
export const SHEETS_URL: string =
  (import.meta.env.VITE_SHEETS_URL as string | undefined) ||
  "https://script.google.com/macros/s/XXXXXXXX/exec";
```

## Paso 3 · Subir a Lovable

Lovable trabaja sincronizado con GitHub, así que la forma más limpia es:

1. En Lovable crea un proyecto nuevo (cualquier mensaje inicial, ej.: “Proyecto vacío”).
2. En el proyecto: **GitHub → Connect to GitHub** → crea el repositorio.
3. Abre ese repositorio en github.com y **reemplaza su contenido** por los archivos de esta carpeta
   (**Add file → Upload files**, arrastra todo el contenido de la carpeta, *excepto* `node_modules` y `dist`).
   Si GitHub te pregunta, confirma que reemplace los archivos existentes. Borra del repositorio los
   archivos de la plantilla de Lovable que no estén en esta carpeta (por ejemplo `src/pages`, `src/components/ui`).
4. Lovable sincroniza los cambios solo. Revisa la vista previa y pulsa **Publish** para obtener el enlace
   que vas a compartir con los trabajadores.

*Alternativa:* si prefieres no usar GitHub, en el chat de Lovable puedes pegar los archivos uno por uno pidiéndole
“crea el archivo `src/App.tsx` con este contenido exacto”.

## Qué verás en Google Sheets

- **Reservas**: una fila por persona, agrupadas por trabajador (el trabajador primero, en negrita, y luego sus
  acompañantes). Cada grupo tiene un color de fondo alterno para distinguirlo.
  Columnas: Trabajador · Persona · Tipo (Trabajador / Adulto / Niño) · Plato · Categoría · Bebida · Observaciones · Fecha.
- **Resumen platos**: totales de personas y conteo de cada plato y cada bebida (para enviar al restaurante).
- Si un trabajador envía su reserva otra vez con el mismo nombre, **se reemplaza la anterior** (no se duplica).
- Para enviar al restaurante: **Archivo → Descargar → Microsoft Excel (.xlsx) o PDF**.
- Menú extra **INTERADORNOS → Ordenar y dar formato** por si editas filas a mano.

## Cómo funciona la página

- **Menú infantil**: solo aparece al pulsar **“Agregar niño”**, y a los niños solo se les muestra ese menú.
  Los adultos no ven el menú infantil.
- **Picadas x2 y x4**: al elegirlas aparece un aviso de que el plato es para 2 o 4 personas. Los acompañantes
  pueden marcar **“Compartir picada”** (con control de cupos); en la hoja queda como
  “Comparte Picada del Barrio x4 (con Nombre)” y no se cuenta como plato adicional en el resumen.
- **Bebidas**: 1 por persona, sin alcohol (jugos, limonadas, mocktails, gaseosas, aguas y sodas).
- El formulario se guarda en el navegador mientras se llena, por si la persona cierra la página.

## Editar contenido

- Platos y bebidas: `src/data/menu.ts`
- Fecha, hora, lugar y mapa: `src/config.ts`
- Logo (fondo transparente): `public/logo-interadornos.webp`
- Moños del encabezado: `public/mono-rojo.webp`
- Aviso de no bebidas embriagantes: `src/components/EventInfo.tsx` (aparece en los detalles del evento y al elegir bebida)

## Desarrollo local (opcional)

```bash
npm install
npm run dev     # http://localhost:8080
npm run build
```

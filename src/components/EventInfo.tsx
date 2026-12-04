import { CalendarDays, Clock, MapPin, Navigation, WineOff } from "lucide-react";
import { EVENT, MAP_DIRECTIONS_URL, MAP_EMBED_URL } from "../config";

export function EventInfo() {
  return (
    <section id="mapa" className="scroll-mt-6 overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-black/5">
      <div className="grid gap-0 md:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col gap-4 p-6">
          <h2 className="font-display text-xl font-semibold">Detalles del evento</h2>
          <Row icon={<CalendarDays className="h-5 w-5" />} label="Fecha" value={EVENT.dateLabel} />
          <Row icon={<Clock className="h-5 w-5" />} label="Hora" value={EVENT.timeLabel} />
          <Row
            icon={<MapPin className="h-5 w-5" />}
            label="Lugar"
            value={EVENT.placeName}
            sub={EVENT.placeDetail}
          />
          <a
            href={MAP_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl border border-pino/15 px-4 py-2.5 text-sm font-bold text-pino transition hover:bg-pino hover:text-crema"
          >
            <Navigation className="h-4 w-4" /> Cómo llegar
          </a>
        </div>
        <iframe
          title="Mapa Barrio Campestre"
          src={MAP_EMBED_URL}
          className="h-64 w-full border-0 md:h-full md:min-h-[300px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <NoAlcoholNotice />
    </section>
  );
}

/** Aviso: no se permite el consumo de bebidas embriagantes */
export function NoAlcoholNotice({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`flex items-center gap-3 border-t border-oro/40 bg-oro-soft/40 text-pino ${
        compact ? "rounded-xl border px-3 py-2 text-xs" : "px-6 py-4 text-sm"
      }`}
      role="note"
    >
      <span className={`grid shrink-0 place-items-center rounded-full bg-pino text-oro-soft ${compact ? "h-7 w-7" : "h-9 w-9"}`}>
        <WineOff className={compact ? "h-4 w-4" : "h-5 w-5"} />
      </span>
      <p>
        <strong>Importante:</strong> durante el evento <strong>no se permite el consumo de bebidas embriagantes</strong>.
      </p>
    </div>
  );
}

function Row({ icon, label, value, sub }: { icon: React.ReactNode; label: string; value: string; sub?: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-pino text-oro">{icon}</span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-pino/70">{label}</p>
        <p className="font-semibold text-tinta">{value}</p>
        {sub && <p className="text-sm text-tinta/60">{sub}</p>}
      </div>
    </div>
  );
}

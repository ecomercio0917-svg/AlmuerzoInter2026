import { Baby, Briefcase, Trash2, User, Users, GlassWater, UtensilsCrossed, Info, MessageSquareText } from "lucide-react";
import type { Person } from "../types";
import { TYPE_LABEL } from "../types";
import type { MenuItem } from "../data/menu";
import { DishImage } from "./MenuPicker";

type Props = {
  person: Person;
  index?: number;
  dish: MenuItem | null;
  drink: MenuItem | null;
  /** Si comparte picada: la picada y el nombre de quien la pidió */
  sharing?: { item: MenuItem; ownerName: string } | null;
  /** Si es dueño de una picada: cuántos la comparten */
  picadaInfo?: { serves: number; sharers: string[] } | null;
  errors: { name?: boolean; dish?: boolean; drink?: boolean };
  onName: (v: string) => void;
  onNotes: (v: string) => void;
  onPickDish: () => void;
  onPickDrink: () => void;
  onRemove?: () => void;
};

const STYLE = {
  trabajador: { badge: "bg-pino text-crema", icon: Briefcase, ring: "ring-pino/10" },
  adulto: { badge: "bg-rosa-soft text-rosa-deep", icon: User, ring: "ring-black/5" },
  nino: { badge: "bg-verde-soft text-verde-deep", icon: Baby, ring: "ring-verde/30" },
};

export function PersonCard({ person, index, dish, drink, sharing, picadaInfo, errors, onName, onNotes, onPickDish, onPickDrink, onRemove }: Props) {
  const st = STYLE[person.type];
  const Icon = st.icon;
  const isKid = person.type === "nino";
  const label = person.type === "trabajador" ? "Tu nombre completo" : isKid ? "Nombre del niño o niña" : "Nombre del acompañante";

  return (
    <article id={`p-${person.uid}`} className={`rounded-2xl bg-white p-5 shadow-card ring-1 ${st.ring}`}>
      <div className="flex items-center justify-between gap-3">
        <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${st.badge}`}>
          <Icon className="h-3.5 w-3.5" />
          {TYPE_LABEL[person.type]}
          {index !== undefined && ` ${index}`}
          {isKid && " · Menú infantil"}
        </span>
        {onRemove && (
          <button onClick={onRemove} className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-tinta/50 hover:bg-red-50 hover:text-red-600">
            <Trash2 className="h-4 w-4" /> Quitar
          </button>
        )}
      </div>

      <label className="mt-4 block">
        <span className="text-sm font-bold text-tinta/80">{label}</span>
        <input
          value={person.name}
          onChange={(e) => onName(e.target.value)}
          placeholder={person.type === "trabajador" ? "Ej.: María Fernanda Gómez" : "Nombre y apellido"}
          className={`mt-1.5 w-full rounded-xl border bg-crema/60 px-4 py-3 text-base outline-none transition focus:border-rosa focus:bg-white focus:ring-4 focus:ring-rosa/15 ${
            errors.name ? "border-red-400" : "border-black/10"
          }`}
        />
        {errors.name && <span className="mt-1 block text-xs font-semibold text-red-600">Escribe el nombre.</span>}
      </label>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Choice
          icon={<UtensilsCrossed className="h-4 w-4" />}
          label={isKid ? "Plato (menú infantil)" : "Plato"}
          emptyText={isKid ? "Elegir del menú infantil" : "Elegir plato"}
          item={sharing ? sharing.item : dish}
          extra={sharing ? `Compartida con ${sharing.ownerName || "otra persona"}` : undefined}
          error={errors.dish}
          onClick={onPickDish}
        />
        <Choice
          icon={<GlassWater className="h-4 w-4" />}
          label="Bebida"
          emptyText="Elegir bebida"
          item={drink}
          error={errors.drink}
          onClick={onPickDrink}
        />
      </div>

      <label className="mt-4 block">
        <span className="flex items-center gap-1.5 text-sm font-bold text-tinta/80">
          <MessageSquareText className="h-4 w-4" /> Observación del plato
          <span className="font-normal text-tinta/45">(opcional)</span>
        </span>
        <input
          value={person.notes ?? ""}
          onChange={(e) => onNotes(e.target.value)}
          maxLength={200}
          placeholder={
            isKid
              ? "Ej.: sin salsa, alergias…"
              : "Ej.: término medio, sin cebolla, alergias…"
          }
          className="mt-1.5 w-full rounded-xl border border-black/10 bg-crema/60 px-4 py-2.5 text-sm outline-none transition focus:border-rosa focus:bg-white focus:ring-4 focus:ring-rosa/15"
        />
      </label>

      {picadaInfo && (
        <div className="mt-4 flex gap-3 rounded-xl border border-oro/50 bg-oro-soft/40 p-3 text-sm">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-pino" />
          <p>
            <strong>Este plato es para {picadaInfo.serves} personas.</strong>{" "}
            {picadaInfo.sharers.length > 0 ? (
              <>La comparte con: <strong>{picadaInfo.sharers.join(", ")}</strong>. </>
            ) : null}
            {picadaInfo.sharers.length < picadaInfo.serves - 1 ? (
              <>
                Quedan <strong>{picadaInfo.serves - 1 - picadaInfo.sharers.length}</strong> cupos: a los acompañantes que la
                compartan elígeles <em>“Compartir picada”</em> en su plato.
              </>
            ) : (
              <span className="inline-flex items-center gap-1 font-bold text-verde-deep"><Users className="h-4 w-4" /> Picada completa.</span>
            )}
          </p>
        </div>
      )}
    </article>
  );
}

function Choice({ icon, label, emptyText, item, extra, error, onClick }: {
  icon: React.ReactNode; label: string; emptyText: string; item: MenuItem | null; extra?: string; error?: boolean; onClick: () => void;
}) {
  return (
    <div>
      <span className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-tinta/80">{icon}{label}</span>
      {item ? (
        <button onClick={onClick} className="flex w-full items-center gap-3 rounded-xl border border-verde/40 bg-verde-soft/40 p-2 text-left transition hover:border-rosa/50">
          <DishImage src={item.image} alt={item.name} className="h-14 w-14 shrink-0 rounded-lg" />
          <span className="min-w-0 flex-1">
            <span className="block truncate font-bold">{item.name}</span>
            <span className="block truncate text-xs text-tinta/55">{extra ?? item.category}</span>
          </span>
          <span className="shrink-0 pr-1 text-xs font-bold text-rosa">Cambiar</span>
        </button>
      ) : (
        <button
          onClick={onClick}
          className={`flex h-[74px] w-full items-center justify-center rounded-xl border-2 border-dashed text-sm font-bold transition hover:border-rosa hover:bg-rosa-soft/50 hover:text-rosa-deep ${
            error ? "border-red-400 text-red-600" : "border-black/15 text-tinta/60"
          }`}
        >
          + {emptyText}
        </button>
      )}
      {error && !item && <span className="mt-1 block text-xs font-semibold text-red-600">Falta elegir.</span>}
    </div>
  );
}

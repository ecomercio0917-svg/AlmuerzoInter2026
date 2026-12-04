import { useCallback, useEffect, useMemo, useState } from "react";
import { Baby, CheckCircle2, Loader2, Send, UserPlus, PartyPopper } from "lucide-react";
import { Header } from "./components/Header";
import { EventInfo, NoAlcoholNotice } from "./components/EventInfo";
import { PersonCard } from "./components/PersonCard";
import { MenuPicker, type ShareOption } from "./components/MenuPicker";
import { ADULT_MENU, KIDS_MENU, DRINKS, allItems, type MenuItem } from "./data/menu";
import type { Person, PersonType } from "./types";
import { EVENT } from "./config";
import { sendReservation, type Payload } from "./lib/sheets";

const DISHES = new Map([...allItems(ADULT_MENU), ...allItems(KIDS_MENU)].map((i) => [i.id, i]));
const DRINK_MAP = new Map(allItems(DRINKS).map((i) => [i.id, i]));
const DRAFT_KEY = "interadornos-reserva-v1";

const uid = () => Math.random().toString(36).slice(2, 10);
const newPerson = (type: PersonType): Person => ({ uid: uid(), type, name: "", dishId: null, shareWith: null, drinkId: null });

const TIPO: Record<PersonType, string> = { trabajador: "Trabajador", adulto: "Adulto", nino: "Niño" };

/** Mantiene coherentes las picadas compartidas (dueño válido y sin exceder cupos). */
function normalize(people: Person[]): Person[] {
  const used = new Map<string, number>();
  return people.map((p) => {
    if (!p.shareWith) return p;
    const owner = people.find((o) => o.uid === p.shareWith);
    const item = owner && !owner.shareWith && owner.dishId ? DISHES.get(owner.dishId) : undefined;
    const cap = item?.serves ? item.serves - 1 : 0;
    const n = used.get(p.shareWith) ?? 0;
    if (!item || n >= cap) return { ...p, shareWith: null, dishId: null };
    used.set(p.shareWith, n + 1);
    return p;
  });
}

function loadDraft(): { people: Person[]; notes: string } | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const d = JSON.parse(raw);
    if (Array.isArray(d.people) && d.people[0]?.type === "trabajador") return d;
  } catch { /* nada */ }
  return null;
}

type Picker = { uid: string; kind: "dish" | "drink" } | null;
type Status = "idle" | "sending" | "done" | "error";

export default function App() {
  const draft = useMemo(loadDraft, []);
  const [people, setPeople] = useState<Person[]>(draft?.people ?? [newPerson("trabajador")]);
  const [notes, setNotes] = useState(draft?.notes ?? "");
  const [picker, setPicker] = useState<Picker>(null);
  const [showErrors, setShowErrors] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [sent, setSent] = useState<Payload | null>(null);

  useEffect(() => {
    if (status !== "done") localStorage.setItem(DRAFT_KEY, JSON.stringify({ people, notes }));
  }, [people, notes, status]);

  const update = (id: string, patch: Partial<Person>) =>
    setPeople((ps) => normalize(ps.map((p) => (p.uid === id ? { ...p, ...patch } : p))));

  const worker = people[0];
  const guests = people.slice(1);
  const adults = guests.filter((g) => g.type === "adulto");
  const kids = guests.filter((g) => g.type === "nino");

  const addGuest = (type: PersonType) => {
    const p = newPerson(type);
    setPeople((ps) => [...ps, p]);
    setTimeout(() => document.getElementById(`p-${p.uid}`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
  };
  const removeGuest = (id: string) => setPeople((ps) => normalize(ps.filter((p) => p.uid !== id)));

  const displayName = (p: Person) =>
    p.name.trim() || (p.type === "trabajador" ? "el trabajador" : p.type === "nino" ? "el niño o niña" : "un acompañante");

  // Picadas del grupo
  const picadaOwners = people.filter((p) => !p.shareWith && p.dishId && DISHES.get(p.dishId)?.serves);
  const sharersOf = (ownerUid: string) => people.filter((p) => p.shareWith === ownerUid);

  const shareOptionsFor = (p: Person): ShareOption[] =>
    p.type === "nino"
      ? []
      : picadaOwners
          .filter((o) => o.uid !== p.uid)
          .map((o) => {
            const item = DISHES.get(o.dishId!)!;
            const others = sharersOf(o.uid).filter((s) => s.uid !== p.uid).length;
            return { ownerUid: o.uid, ownerName: o.name.trim(), item, remaining: item.serves! - 1 - others };
          })
          .filter((o) => o.remaining > 0 || p.shareWith === o.ownerUid);

  // Validación
  const errorsOf = (p: Person) => ({
    name: !p.name.trim(),
    dish: !p.dishId && !p.shareWith,
    drink: !p.drinkId,
  });
  const allValid = people.every((p) => {
    const e = errorsOf(p);
    return !e.name && !e.dish && !e.drink;
  });

  const buildPayload = (): Payload => ({
    trabajador: worker.name.trim(),
    observaciones: notes.trim(),
    personas: people.map((p) => {
      const drink = p.drinkId ? DRINK_MAP.get(p.drinkId) : undefined;
      if (p.shareWith) {
        const owner = people.find((o) => o.uid === p.shareWith)!;
        const item = DISHES.get(owner.dishId!)!;
        return { nombre: p.name.trim(), tipo: TIPO[p.type], plato: `Comparte ${item.name} (con ${owner.name.trim()})`, categoria: item.category, bebida: drink?.name ?? "" };
      }
      const dish = DISHES.get(p.dishId!)!;
      return { nombre: p.name.trim(), tipo: TIPO[p.type], plato: dish.name, categoria: dish.category, bebida: drink?.name ?? "" };
    }),
  });

  const submit = async () => {
    setShowErrors(true);
    if (!allValid) {
      const first = people.find((p) => Object.values(errorsOf(p)).some(Boolean));
      if (first) document.getElementById(`p-${first.uid}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const payload = buildPayload();
    setStatus("sending");
    setErrorMsg("");
    try {
      await sendReservation(payload);
      setSent(payload);
      setStatus("done");
      localStorage.removeItem(DRAFT_KEY);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      setStatus("error");
      setErrorMsg(e instanceof Error ? e.message : "No se pudo enviar la reserva.");
    }
  };

  const reset = () => {
    setPeople([newPerson("trabajador")]);
    setNotes("");
    setShowErrors(false);
    setSent(null);
    setStatus("idle");
  };

  // Picker actual
  const pickerPerson = picker ? people.find((p) => p.uid === picker.uid) ?? null : null;
  const closePicker = useCallback(() => setPicker(null), []);

  const renderCard = (p: Person, index?: number) => {
    const owner = p.shareWith ? people.find((o) => o.uid === p.shareWith) : null;
    const ownerItem = owner?.dishId ? DISHES.get(owner.dishId) : null;
    const myItem = !p.shareWith && p.dishId ? DISHES.get(p.dishId) ?? null : null;
    const e = errorsOf(p);
    return (
      <PersonCard
        key={p.uid}
        person={p}
        index={index}
        dish={myItem}
        drink={p.drinkId ? DRINK_MAP.get(p.drinkId) ?? null : null}
        sharing={owner && ownerItem ? { item: ownerItem, ownerName: owner.name.trim() } : null}
        picadaInfo={myItem?.serves ? { serves: myItem.serves, sharers: sharersOf(p.uid).map(displayName) } : null}
        errors={showErrors ? e : {}}
        onName={(v) => update(p.uid, { name: v })}
        onPickDish={() => setPicker({ uid: p.uid, kind: "dish" })}
        onPickDrink={() => setPicker({ uid: p.uid, kind: "drink" })}
        onRemove={p.type === "trabajador" ? undefined : () => removeGuest(p.uid)}
      />
    );
  };

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-3xl px-4 pb-24 pt-8 sm:px-6">
        {status === "done" && sent ? (
          <Success payload={sent} onReset={reset} />
        ) : (
          <>
            <EventInfo />

            <section className="mt-10">
              <StepTitle n={1} title="Tus datos" text="Escribe tu nombre y elige tu plato y tu bebida." />
              {renderCard(worker)}
            </section>

            <section className="mt-10">
              <StepTitle
                n={2}
                title="Acompañantes"
                text="Si vas con acompañantes, agrégalos aquí. Para los niños se muestra solo el menú infantil."
              />
              <div className="flex flex-col gap-4">
                {guests.map((g) => renderCard(g, g.type === "adulto" ? adults.indexOf(g) + 1 : kids.indexOf(g) + 1))}
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <button
                  onClick={() => addGuest("adulto")}
                  className="flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-rosa/40 bg-white px-4 py-4 font-bold text-rosa-deep transition hover:border-rosa hover:bg-rosa-soft disabled:opacity-40"
                >
                  <UserPlus className="h-5 w-5" /> Agregar acompañante adulto
                </button>
                <button
                  onClick={() => addGuest("nino")}
                  className="flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-verde/50 bg-white px-4 py-4 font-bold text-verde-deep transition hover:border-verde hover:bg-verde-soft disabled:opacity-40"
                >
                  <Baby className="h-5 w-5" /> Agregar niño
                </button>
              </div>
            </section>

            <section className="mt-10">
              <StepTitle n={3} title="Observaciones" text="Opcional: alergias, término de la carne o cualquier indicación para el restaurante." />
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                placeholder="Ej.: Mi hija es alérgica al maní. Punta de anca término medio."
                className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 shadow-card outline-none focus:border-rosa focus:ring-4 focus:ring-rosa/15"
              />
            </section>

            <section className="mt-10 rounded-2xl bg-white p-5 shadow-card ring-1 ring-black/5">
              <h3 className="font-display text-lg font-semibold">Resumen de tu reserva</h3>
              <p className="text-sm text-tinta/60">
                {people.length} {people.length === 1 ? "persona" : "personas"}
                {adults.length > 0 && ` · ${adults.length} ${adults.length === 1 ? "adulto" : "adultos"} acompañante${adults.length === 1 ? "" : "s"}`}
                {kids.length > 0 && ` · ${kids.length} ${kids.length === 1 ? "niño" : "niños"}`}
              </p>
              <ul className="mt-4 divide-y divide-black/5 text-sm">
                {people.map((p) => {
                  const owner = p.shareWith ? people.find((o) => o.uid === p.shareWith) : null;
                  const dishName = owner ? `Comparte ${DISHES.get(owner.dishId!)?.name}` : p.dishId ? DISHES.get(p.dishId)?.name : null;
                  const drinkName = p.drinkId ? DRINK_MAP.get(p.drinkId)?.name : null;
                  return (
                    <li key={p.uid} className="grid gap-1 py-2.5 sm:grid-cols-[1.1fr_1.4fr_1fr] sm:gap-3">
                      <span className="font-bold">
                        {p.name.trim() || <span className="text-tinta/40">Sin nombre</span>}
                        <span className="ml-2 text-xs font-semibold text-tinta/45">{TIPO[p.type]}</span>
                      </span>
                      <span className={dishName ? "" : "text-tinta/40"}>{dishName ?? "Plato pendiente"}</span>
                      <span className={drinkName ? "" : "text-tinta/40"}>{drinkName ?? "Bebida pendiente"}</span>
                    </li>
                  );
                })}
              </ul>

              {showErrors && !allValid && (
                <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                  Faltan datos: revisa los campos marcados en rojo.
                </p>
              )}
              {status === "error" && (
                <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{errorMsg}</p>
              )}

              <button
                onClick={submit}
                disabled={status === "sending"}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-rosa px-6 py-4 text-base font-extrabold text-white shadow-lg shadow-rosa/25 transition hover:bg-rosa-deep disabled:opacity-60"
              >
                {status === "sending" ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
                {status === "sending" ? "Enviando…" : "Confirmar reserva"}
              </button>
              <p className="mt-3 text-center text-xs text-tinta/50">
                Si vuelves a enviar la reserva con el mismo nombre de trabajador, se reemplaza la anterior.
              </p>
            </section>
          </>
        )}
      </main>

      <footer className="border-t border-black/5 py-6 text-center text-xs text-tinta/45">
        {EVENT.company} · {EVENT.title} · {EVENT.placeName}
      </footer>

      {pickerPerson && picker?.kind === "dish" && (
        <MenuPicker
          open
          title={pickerPerson.type === "nino" ? "Menú infantil" : "Elige el plato"}
          subtitle={`Para ${displayName(pickerPerson)}`}
          categories={pickerPerson.type === "nino" ? KIDS_MENU : ADULT_MENU}
          selectedId={pickerPerson.shareWith ? null : pickerPerson.dishId}
          onSelect={(item: MenuItem) => { update(pickerPerson.uid, { dishId: item.id, shareWith: null }); setPicker(null); }}
          shareOptions={shareOptionsFor(pickerPerson)}
          selectedShare={pickerPerson.shareWith}
          onSelectShare={(ownerUid) => {
            setPeople((ps) =>
              normalize(
                ps.map((p) => {
                  if (p.uid === pickerPerson.uid) return { ...p, shareWith: ownerUid, dishId: null };
                  // Si quien cambia era dueño de una picada, sus acompañantes quedan libres
                  if (p.shareWith === pickerPerson.uid) return { ...p, shareWith: null, dishId: null };
                  return p;
                })
              )
            );
            setPicker(null);
          }}
          onClose={closePicker}
        />
      )}
      {pickerPerson && picker?.kind === "drink" && (
        <MenuPicker
          open
          title="Elige la bebida"
          subtitle={`Para ${displayName(pickerPerson)} · 1 bebida por persona`}
          categories={DRINKS}
          notice={<NoAlcoholNotice compact />}
          selectedId={pickerPerson.drinkId}
          onSelect={(item: MenuItem) => { update(pickerPerson.uid, { drinkId: item.id }); setPicker(null); }}
          onClose={closePicker}
        />
      )}
    </div>
  );
}

function StepTitle({ n, title, text }: { n: number; title: string; text: string }) {
  return (
    <div className="mb-4 flex items-start gap-3">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-pino font-display font-semibold text-oro-soft">{n}</span>
      <div>
        <h2 className="font-display text-2xl font-semibold leading-tight">{title}</h2>
        <p className="text-sm text-tinta/60">{text}</p>
      </div>
    </div>
  );
}

function Success({ payload, onReset }: { payload: Payload; onReset: () => void }) {
  return (
    <section className="rounded-3xl bg-white p-6 text-center shadow-card ring-1 ring-black/5 sm:p-10">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-verde-soft text-verde-deep">
        <CheckCircle2 className="h-9 w-9" />
      </span>
      <h2 className="mt-4 font-display text-3xl font-semibold">¡Reserva confirmada!</h2>
      <p className="mt-2 text-tinta/65">
        Gracias, <strong>{payload.trabajador}</strong>. Te esperamos el {EVENT.dateLabel.toLowerCase()} a la {EVENT.timeLabel} en {EVENT.placeName}.
      </p>
      <ul className="mx-auto mt-6 max-w-lg divide-y divide-black/5 rounded-2xl bg-crema text-left text-sm">
        {payload.personas.map((p, i) => (
          <li key={i} className="px-4 py-3">
            <p className="font-bold">{p.nombre} <span className="text-xs font-semibold text-tinta/45">{p.tipo}</span></p>
            <p className="text-tinta/70">{p.plato} · {p.bebida}</p>
          </li>
        ))}
      </ul>
      <p className="mt-8 inline-flex items-center gap-2 font-display text-lg italic text-pino">
        <PartyPopper className="h-5 w-5 text-oro" /> ¡Felices fiestas!
      </p>
      <div>
        <button onClick={onReset} className="mt-6 rounded-xl px-5 py-2.5 text-sm font-bold text-rosa-deep hover:bg-rosa-soft">
          Hacer otra reserva
        </button>
      </div>
    </section>
  );
}

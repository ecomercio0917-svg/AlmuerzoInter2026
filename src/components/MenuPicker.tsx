import { useEffect, useRef, useState } from "react";
import { Check, Users, X, UtensilsCrossed, AlertTriangle } from "lucide-react";
import type { MenuCategory, MenuItem } from "../data/menu";

export type ShareOption = { ownerUid: string; ownerName: string; item: MenuItem; remaining: number };

type Props = {
  open: boolean;
  title: string;
  subtitle?: string;
  categories: MenuCategory[];
  selectedId: string | null;
  onSelect: (item: MenuItem) => void;
  onClose: () => void;
  /** Picadas pedidas por otras personas del grupo que aún tienen cupo */
  shareOptions?: ShareOption[];
  selectedShare?: string | null;
  onSelectShare?: (ownerUid: string) => void;
  /** Contenido extra bajo el encabezado (p. ej. aviso de bebidas) */
  notice?: React.ReactNode;
};

export function DishImage({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src)
    return (
      <div className={`grid place-items-center bg-gradient-to-br from-crema to-rosa-soft text-rosa/50 ${className}`}>
        <UtensilsCrossed className="h-8 w-8" />
      </div>
    );
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} />;
}

export function MenuPicker({
  open, title, subtitle, categories, selectedId, onSelect, onClose,
  shareOptions = [], selectedShare, onSelectShare, notice,
}: Props) {
  const [pendingPicada, setPendingPicada] = useState<MenuItem | null>(null);
  const [activeCat, setActiveCat] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (!open) return;
    setPendingPicada(null);
    setActiveCat(0);
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const choose = (item: MenuItem) => {
    if (item.serves && item.serves > 1) setPendingPicada(item);
    else onSelect(item);
  };

  const goTo = (i: number) => {
    setActiveCat(i);
    const el = sectionRefs.current[i];
    const box = scrollRef.current;
    if (el && box) box.scrollTo({ top: el.offsetTop - 8, behavior: "smooth" });
  };

  const onScroll = () => {
    const box = scrollRef.current;
    if (!box) return;
    let idx = 0;
    sectionRefs.current.forEach((el, i) => {
      if (el && el.offsetTop - box.scrollTop < 80) idx = i;
    });
    if (idx !== activeCat) setActiveCat(idx);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-pino/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative flex h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl bg-crema shadow-2xl sm:h-[88vh] sm:rounded-3xl">
        {/* Encabezado */}
        <div className="border-b border-black/5 bg-white px-5 pb-3 pt-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-xl font-semibold">{title}</h3>
              {subtitle && <p className="text-sm text-tinta/60">{subtitle}</p>}
            </div>
            <button onClick={onClose} className="rounded-full p-2 text-tinta/60 hover:bg-black/5" aria-label="Cerrar">
              <X className="h-5 w-5" />
            </button>
          </div>
          {notice && <div className="mt-3">{notice}</div>}
          {categories.length > 1 && (
            <div className="no-scrollbar -mx-5 mt-3 flex gap-2 overflow-x-auto px-5">
              {categories.map((c, i) => (
                <button
                  key={c.name}
                  onClick={() => goTo(i)}
                  className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-bold transition ${
                    i === activeCat ? "bg-pino text-crema" : "bg-black/5 text-tinta/70 hover:bg-black/10"
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Lista */}
        <div ref={scrollRef} onScroll={onScroll} className="relative flex-1 overflow-y-auto px-5 pb-10 pt-4">
          {shareOptions.length > 0 && onSelectShare && (
            <div className="mb-6 rounded-2xl border-2 border-dashed border-oro/60 bg-oro-soft/30 p-4">
              <p className="mb-3 flex items-center gap-2 text-sm font-bold text-pino">
                <Users className="h-4 w-4" /> ¿Vas a compartir una picada de tu grupo?
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {shareOptions.map((o) => {
                  const sel = selectedShare === o.ownerUid;
                  return (
                    <button
                      key={o.ownerUid}
                      onClick={() => onSelectShare(o.ownerUid)}
                      className={`flex items-center gap-3 rounded-xl bg-white p-2 text-left ring-2 transition ${
                        sel ? "ring-rosa" : "ring-transparent hover:ring-oro/60"
                      }`}
                    >
                      <DishImage src={o.item.image} alt={o.item.name} className="h-14 w-14 shrink-0 rounded-lg" />
                      <span className="text-sm">
                        <span className="block font-bold">Compartir {o.item.name}</span>
                        <span className="text-tinta/60">
                          pedida por {o.ownerName || "otra persona"} · {o.remaining} {o.remaining === 1 ? "cupo libre" : "cupos libres"}
                        </span>
                      </span>
                      {sel && <Check className="ml-auto h-5 w-5 text-rosa" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {categories.map((c, i) => (
            <section key={c.name} ref={(el) => (sectionRefs.current[i] = el)} className="mb-8">
              <h4 className="mb-3 flex items-center gap-3 font-display text-lg font-semibold text-pino">
                {c.name}
                <span className="h-px flex-1 bg-gradient-to-r from-oro/60 to-transparent" />
              </h4>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {c.items.map((item) => {
                  const sel = selectedId === item.id && !selectedShare;
                  return (
                    <button
                      key={item.id}
                      onClick={() => choose(item)}
                      className={`group flex flex-col overflow-hidden rounded-2xl bg-white text-left shadow-card ring-2 transition ${
                        sel ? "ring-rosa" : "ring-transparent hover:-translate-y-0.5 hover:ring-rosa/30"
                      }`}
                    >
                      <div className="relative">
                        <DishImage src={item.image} alt={item.name} className="aspect-[4/3] w-full" />
                        {item.serves && (
                          <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-pino/90 px-2.5 py-1 text-xs font-bold text-oro-soft">
                            <Users className="h-3.5 w-3.5" /> Para {item.serves} personas
                          </span>
                        )}
                        {sel && (
                          <span className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-rosa text-white shadow">
                            <Check className="h-5 w-5" />
                          </span>
                        )}
                      </div>
                      <div className="flex flex-1 flex-col p-3.5">
                        <p className="font-bold leading-snug">{item.name}</p>
                        {item.description && (
                          <p className="mt-1 line-clamp-4 text-sm leading-relaxed text-tinta/65">{item.description}</p>
                        )}
                        <span className={`mt-3 self-start rounded-full px-3 py-1 text-xs font-bold ${sel ? "bg-rosa text-white" : "bg-rosa-soft text-rosa-deep group-hover:bg-rosa group-hover:text-white"}`}>
                          {sel ? "Elegido" : "Elegir"}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Aviso de picadas */}
        {pendingPicada && (
          <div className="absolute inset-0 z-10 grid place-items-center bg-pino/60 p-6 backdrop-blur-[2px]">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-oro-soft text-pino">
                  <AlertTriangle className="h-6 w-6" />
                </span>
                <h4 className="font-display text-lg font-semibold">Este plato es para {pendingPicada.serves} personas</h4>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-tinta/75">
                La <strong>{pendingPicada.name}</strong> es una porción pensada para{" "}
                <strong>{pendingPicada.serves} personas</strong>. Si la vas a compartir con tus acompañantes,
                a cada uno de ellos elígele la opción <strong>“Compartir {pendingPicada.name}”</strong> en lugar de otro plato.
              </p>
              <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <button onClick={() => setPendingPicada(null)} className="rounded-xl px-4 py-2.5 text-sm font-bold text-tinta/70 hover:bg-black/5">
                  Ver otros platos
                </button>
                <button
                  onClick={() => { onSelect(pendingPicada); setPendingPicada(null); }}
                  className="rounded-xl bg-rosa px-5 py-2.5 text-sm font-bold text-white hover:bg-rosa-deep"
                >
                  Entendido, elegir picada
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import { CalendarDays, MapPin } from "lucide-react";
import { EVENT } from "../config";

const SPARKLES = [
  { top: "14%", left: "24%", size: 18, delay: "0s" },
  { top: "62%", left: "8%", size: 12, delay: "1.1s" },
  { top: "30%", left: "36%", size: 10, delay: "2.3s" },
  { top: "18%", left: "70%", size: 14, delay: ".6s" },
  { top: "70%", left: "80%", size: 20, delay: "1.8s" },
  { top: "46%", left: "92%", size: 11, delay: "2.9s" },
  { top: "84%", left: "40%", size: 9, delay: "1.4s" },
  { top: "8%", left: "52%", size: 8, delay: "3.2s" },
];

function Sparkle({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="-12 -12 24 24">
      <defs>
        <radialGradient id="sp" cx="0" cy="0" r="12" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFBE6" />
          <stop offset=".35" stopColor="#F6DC85" />
          <stop offset="1" stopColor="#C9A227" />
        </radialGradient>
      </defs>
      <path d="M0 -12 C1 -3 3 -1 12 0 C3 1 1 3 0 12 C-1 3 -3 1 -12 0 C-3 -1 -1 -3 0 -12Z" fill="url(#sp)" />
    </svg>
  );
}

/** Moño de satén real (imagen con fondo transparente) */
function Bow({ side }: { side: "left" | "right" }) {
  return (
    <img
      src="/mono-rojo.webp"
      alt=""
      aria-hidden="true"
      className={`bow pointer-events-none absolute -top-2 z-10 w-[92px] sm:w-[150px] lg:w-[180px] ${
        side === "left" ? "-left-3 sm:left-[3%] -rotate-[8deg]" : "-right-3 sm:right-[3%] rotate-[8deg] -scale-x-100"
      }`}
    />
  );
}

export function Header() {
  return (
    <header className="relative overflow-hidden bg-pino text-crema">
      {/* Fondo: verde pino profundo con un leve resplandor */}
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(120% 90% at 50% 0%, #24453A 0%, #13261D 55%, #0D1C15 100%)" }}
      />
      {/* Toque corporativo muy sutil: resplandor rosa y verde */}
      <div className="absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-rosa/10 blur-3xl" />
      <div className="absolute -right-24 top-0 h-64 w-64 rounded-full bg-verde/10 blur-3xl" />

      <Bow side="left" />
      <Bow side="right" />

      {/* Destellos */}
      {SPARKLES.map((s, i) => (
        <span key={i} className="sparkle" style={{ top: s.top, left: s.left, animationDelay: s.delay }}>
          <Sparkle size={s.size} />
        </span>
      ))}

      <div className="relative z-20 mx-auto flex max-w-4xl flex-col items-center px-5 pb-12 pt-8 text-center sm:px-8 sm:pt-10">
        <img
          src="/logo-interadornos.webp"
          alt="INTERADORNOS · Calidad e Innovación"
          className="h-24 w-auto sm:h-36[filter:drop-shadow(0_0_14px_rgba(255,255,255,.14))_drop-shadow(0_4px_10px_rgba(0,0,0,.45))]"
        />
        <p className="mt-6 max-w-lg font-display sm:mt-10 text-[15px] italic leading-relaxed text-crema/90 sm:text-lg">
          <span className="not-italic font-semibold tracking-wide text-crema">{EVENT.company}</span> agradece tu valioso
          apoyo durante este 2026 y quiere invitarte al
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold uppercase leading-tight text-oro sm:text-5xl md:text-7xl">
          {"Almuerzo de "}
          <br />
          Fin de Año
        </h1>
        <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 font-sans text-sm text-crema/90 md:text-base">
          <span className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-oro" /> {EVENT.dateLabel} · {EVENT.timeLabel}
          </span>
          <a href="#mapa" className="flex items-center gap-2 underline-offset-4 hover:underline">
            <MapPin className="h-4 w-4 text-oro" /> {EVENT.placeName} (Peaje Aeropuerto)
          </a>
        </div>
      </div>

      {/* Filete dorado inferior */}
      <div className="relative z-20 h-[3px] bg-gradient-to-r from-transparent via-oro to-transparent" />
    </header>
  );
}

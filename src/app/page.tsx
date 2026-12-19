"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import BlizzardSnow from "@/components/BlizzardSnow";
import SantaIglooIntro from "@/components/SantaIglooIntro";

interface CartaItem {
  id: string;
  nombre: string;
  ciudad: string;
  carta?: string;
  respuesta: string;
  creadaEn?: string;
  createdAt?: string;
  nivel_espiritu_navideno?: number;
}

const MAX_CARACTERES = 500;

const SUGERENCIAS_RAPIDAS = [
  {
    etiqueta: "Paz y alegría",
    texto:
      "Querido Santa, este año quiero pedir mucha salud, paz y momentos felices junto a mi familia y amigos.",
  },
  {
    etiqueta: "Me porté muy bien",
    texto:
      "Hola Santa, me esforcé mucho durante todo el año para ayudar en casa y ser amable. ¡Espero tu visita!",
  },
  {
    etiqueta: "Saludo a Rodolfo",
    texto:
      "Querido Santa, por favor dale un abrazo a los elfos y una zanahoria extra a Rodolfo por guiar tu trineo.",
  },
  {
    etiqueta: "Deseo especial",
    texto:
      "Esta Navidad deseo que la magia llegue a cada hogar y que nunca falte una sonrisa bajo el árbol.",
  },
];

function formatearFecha(iso: string): string {
  try {
    return new Intl.DateTimeFormat("es-MX", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

export default function HomePage() {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");

  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [postalActual, setPostalActual] = useState<CartaItem | null>(null);
  const [cartasRecientes, setCartasRecientes] = useState<CartaItem[]>([]);
  const [cargandoRecientes, setCargandoRecientes] = useState(true);
  const [pestanaActiva, setPestanaActiva] = useState<"postal" | "recientes">(
    "postal"
  );
  const [mostrarIntro, setMostrarIntro] = useState(true);

  const cargarCartasRecientes = useCallback(async () => {
    try {
      const res = await fetch("/api/cartas", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { cartas?: CartaItem[] };
      if (Array.isArray(data.cartas)) {
        setCartasRecientes(data.cartas);
      }
    } catch {
      // Silencioso en carga inicial; se reintentará al enviar
    } finally {
      setCargandoRecientes(false);
    }
  }, []);

  useEffect(() => {
    void cargarCartasRecientes();
  }, [cargarCartasRecientes]);

  async function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setError(null);

    const nombreLimpio = nombre.trim();
    const ciudadLimpia = ciudad.trim();
    const cartaLimpia = carta.trim();

    if (!nombreLimpio || !ciudadLimpia || !cartaLimpia) {
      setError(
        "Por favor completa tu nombre, tu ciudad y tu carta para Santa."
      );
      return;
    }

    if (cartaLimpia.length > MAX_CARACTERES) {
      setError(
        `Tu carta no puede superar los ${MAX_CARACTERES} caracteres.`
      );
      return;
    }

    setEnviando(true);
    setPestanaActiva("postal");

    try {
      const res = await fetch("/api/carta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombreLimpio,
          ciudad: ciudadLimpia,
          carta: cartaLimpia,
        }),
      });

      const data = (await res.json()) as {
        carta?: CartaItem;
        error?: string;
      };

      if (!res.ok || !data.carta) {
        setError(
          data.error ??
            "No pudimos enviar tu carta al Polo Norte. Intenta de nuevo."
        );
        return;
      }

      setPostalActual(data.carta);
      setCarta("");
      await cargarCartasRecientes();
    } catch {
      setError(
        "Ocurrió un problema de conexión con el Polo Norte. Inténtalo nuevamente."
      );
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden aurora-sky text-slate-50">
      {/* Animación de bienvenida con Santa saliendo de un iglú */}
      <SantaIglooIntro
        visible={mostrarIntro}
        onFinish={() => setMostrarIntro(false)}
      />

      {/* Resplandor dinámico de auroras boreales */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 -top-24 z-0 mx-auto h-96 max-w-5xl rounded-full bg-gradient-to-r from-emerald-400/20 via-cyan-300/25 to-indigo-400/20 blur-3xl animate-aurora-drift"
      />

      {/* Ventisca de nieve en el fondo */}
      <BlizzardSnow />

      {/* Guirnalda superior decorativa */}
      <div
        className="relative z-20 h-2.5 w-full christmas-airmail-border"
        aria-hidden="true"
      />

      {/* Adornos dorados y aurora turquesa */}
      <div
        className="pointer-events-none relative z-20 mx-auto flex max-w-6xl justify-between px-6 pt-2"
        aria-hidden="true"
      >
        <div className="flex items-start gap-3">
          <svg
            className="h-12 w-8 text-christmas-gold drop-shadow-md"
            viewBox="0 0 32 48"
            fill="none"
          >
            <line
              x1="16"
              y1="0"
              x2="16"
              y2="12"
              stroke="#FDE68A"
              strokeWidth="2"
            />
            <rect x="12" y="10" width="8" height="5" rx="1" fill="#0E2D4F" />
            <circle cx="16" cy="29" r="14" fill="currentColor" />
            <path
              d="M9 24C11 21 15 20 18 21"
              stroke="#FEF3C7"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <svg
            className="h-9 w-7 text-aurora-teal drop-shadow-md"
            viewBox="0 0 32 48"
            fill="none"
          >
            <line
              x1="16"
              y1="0"
              x2="16"
              y2="12"
              stroke="#FBBF24"
              strokeWidth="2"
            />
            <rect x="12" y="10" width="8" height="5" rx="1" fill="#FBBF24" />
            <circle cx="16" cy="29" r="13" fill="currentColor" />
            <path
              d="M10 24C12 21 15 20 18 21"
              stroke="#CFFAFE"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="flex items-start gap-3">
          <svg
            className="h-9 w-7 text-aurora-teal drop-shadow-md"
            viewBox="0 0 32 48"
            fill="none"
          >
            <line
              x1="16"
              y1="0"
              x2="16"
              y2="12"
              stroke="#FBBF24"
              strokeWidth="2"
            />
            <rect x="12" y="10" width="8" height="5" rx="1" fill="#FBBF24" />
            <circle cx="16" cy="29" r="13" fill="currentColor" />
            <path
              d="M10 24C12 21 15 20 18 21"
              stroke="#CFFAFE"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <svg
            className="h-12 w-8 text-christmas-gold drop-shadow-md"
            viewBox="0 0 32 48"
            fill="none"
          >
            <line
              x1="16"
              y1="0"
              x2="16"
              y2="12"
              stroke="#FDE68A"
              strokeWidth="2"
            />
            <rect x="12" y="10" width="8" height="5" rx="1" fill="#0E2D4F" />
            <circle cx="16" cy="29" r="14" fill="currentColor" />
            <path
              d="M9 24C11 21 15 20 18 21"
              stroke="#FEF3C7"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      <main className="relative z-20 mx-auto max-w-6xl px-4 pb-16 pt-2 sm:px-6 lg:px-8">
        {/* Encabezado principal */}
        <header className="mb-10 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-aurora-panel/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-100 shadow-sm backdrop-blur-md">
            <span className="inline-block h-2 w-2 rounded-full bg-aurora-teal" />
            Correo Oficial del Polo Norte
          </div>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-5xl">
            La Correspondencia de{" "}
            <span className="bg-gradient-to-r from-amber-200 via-yellow-300 to-teal-200 bg-clip-text text-transparent">
              Santa
            </span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-sky-100 sm:text-lg">
            Escribe tu carta navideña, envíala directo al taller del Polo Norte y
            recibe una postal personalizada de Santa Claus.
          </p>
          <button
            type="button"
            onClick={() => setMostrarIntro(true)}
            className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-cyan-300/30 bg-aurora-panel/60 px-3.5 py-1 text-xs font-medium text-cyan-100 transition hover:border-amber-300/60 hover:text-amber-200"
          >
            Ver saludo de Santa en su iglú
          </button>
        </header>

        {/* Diseño en dos paneles */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Panel izquierdo: Formulario */}
          <section
            aria-labelledby="titulo-formulario"
            className="rounded-2xl border border-cyan-300/30 bg-aurora-panel/80 p-6 shadow-2xl backdrop-blur-md sm:p-8 lg:col-span-6"
          >
            <div className="mb-6 flex items-center justify-between border-b border-cyan-300/20 pb-4">
              <div>
                <h2
                  id="titulo-formulario"
                  className="font-serif text-2xl font-bold text-amber-200"
                >
                  Escribe tu carta
                </h2>
                <p className="mt-1 text-sm text-sky-100">
                  Los elfos la entregarán en cuanto la envíes.
                </p>
              </div>
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-300/30 bg-aurora-panelLight text-christmas-gold"
                aria-hidden="true"
              >
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </span>
            </div>

            <form onSubmit={manejarEnvio} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="nombre"
                    className="mb-1.5 block text-sm font-semibold text-amber-100"
                  >
                    Tu nombre
                  </label>
                  <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    required
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej. Sofía Martínez"
                    className="w-full rounded-xl border border-amber-200/60 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-christmas-gold focus:outline-none focus:ring-2 focus:ring-christmas-gold/40"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ciudad"
                    className="mb-1.5 block text-sm font-semibold text-amber-100"
                  >
                    Tu ciudad
                  </label>
                  <input
                    id="ciudad"
                    name="ciudad"
                    type="text"
                    required
                    value={ciudad}
                    onChange={(e) => setCiudad(e.target.value)}
                    placeholder="Ej. Monterrey"
                    className="w-full rounded-xl border border-amber-200/60 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-christmas-gold focus:outline-none focus:ring-2 focus:ring-christmas-gold/40"
                  />
                </div>
              </div>

              {/* Chips de sugerencias rápidas */}
              <div>
                <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-amber-200">
                  Sugerencias rápidas
                </span>
                <div className="flex flex-wrap gap-2">
                  {SUGERENCIAS_RAPIDAS.map((sugerencia) => (
                    <button
                      key={sugerencia.etiqueta}
                      type="button"
                      onClick={() => setCarta(sugerencia.texto)}
                      className="rounded-full border border-cyan-300/35 bg-aurora-panelLight px-3 py-1.5 text-xs font-medium text-sky-100 transition hover:border-christmas-gold hover:bg-amber-300 hover:text-slate-950 focus:outline-none focus:ring-2 focus:ring-christmas-gold/40"
                    >
                      + {sugerencia.etiqueta}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="carta"
                    className="block text-sm font-semibold text-amber-100"
                  >
                    Tu carta para Santa
                  </label>
                  <span
                    className={`text-xs font-semibold ${
                      carta.length >= MAX_CARACTERES
                        ? "text-amber-300"
                        : "text-emerald-100"
                    }`}
                  >
                    {carta.length} / {MAX_CARACTERES}
                  </span>
                </div>
                <textarea
                  id="carta"
                  name="carta"
                  rows={5}
                  required
                  maxLength={MAX_CARACTERES}
                  value={carta}
                  onChange={(e) => setCarta(e.target.value)}
                  placeholder="Cuéntale a Santa cómo ha sido tu año y tus deseos para esta Navidad..."
                  className="w-full resize-y rounded-xl border border-amber-200/60 bg-white px-4 py-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-christmas-gold focus:outline-none focus:ring-2 focus:ring-christmas-gold/40"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-amber-300 bg-christmas-redDark px-4 py-3 text-sm font-medium text-amber-100"
                >
                  {error}
                </div>
              )}

                <button
                  type="submit"
                  disabled={enviando}
                  className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-christmas-gold px-6 py-3.5 text-sm font-bold text-slate-950 shadow-md transition hover:bg-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-200 focus:ring-offset-2 focus:ring-offset-aurora-panel disabled:cursor-not-allowed disabled:opacity-70"
                >
                {enviando ? (
                  <>
                    <span
                      className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950 border-t-transparent"
                      aria-hidden="true"
                    />
                    Los elfos están entregando tu carta...
                  </>
                ) : (
                  <>
                    <span>Enviar carta al Polo Norte</span>
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 12h14M12 5l7 7-7 7"
                      />
                    </svg>
                  </>
                )}
              </button>
            </form>
          </section>

          {/* Panel derecho: Buzón postal navideño */}
          <section
            aria-labelledby="titulo-buzon"
            className="rounded-2xl border border-cyan-300/30 bg-aurora-panel/80 p-6 shadow-2xl backdrop-blur-md sm:p-8 lg:col-span-6"
          >
            <div className="mb-6 flex flex-col gap-4 border-b border-cyan-300/20 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2
                  id="titulo-buzon"
                  className="font-serif text-2xl font-bold text-amber-200"
                >
                  Buzón Postal Navideño
                </h2>
                <p className="mt-1 text-sm text-sky-100">
                  Revisa tu postal o lee las cartas enviadas recientemente.
                </p>
              </div>

              {/* Pestañas */}
              <div
                role="tablist"
                aria-label="Opciones del buzón"
                className="inline-flex rounded-xl border border-cyan-300/30 bg-aurora-deep/70 p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={pestanaActiva === "postal"}
                  onClick={() => setPestanaActiva("postal")}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                    pestanaActiva === "postal"
                      ? "bg-christmas-gold text-slate-950 shadow-sm"
                      : "text-amber-100 hover:text-amber-300"
                  }`}
                >
                  Postal de Santa
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={pestanaActiva === "recientes"}
                  onClick={() => setPestanaActiva("recientes")}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                    pestanaActiva === "recientes"
                      ? "bg-christmas-gold text-slate-950 shadow-sm"
                      : "text-amber-100 hover:text-amber-300"
                  }`}
                >
                  Cartas recientes ({cartasRecientes.length})
                </button>
              </div>
            </div>

            {pestanaActiva === "postal" ? (
              <div>
                {enviando ? (
                  <div className="flex min-h-[320px] flex-col items-center justify-center rounded-xl border border-dashed border-cyan-300/40 bg-aurora-deep/60 p-8 text-center">
                    <div
                      className="mb-4 h-10 w-10 animate-spin rounded-full border-4 border-christmas-gold border-t-transparent"
                      aria-hidden="true"
                    />
                    <p className="font-serif text-lg font-bold text-amber-200">
                      Los elfos están entregando tu carta...
                    </p>
                    <p className="mt-2 text-sm text-sky-100">
                      El trineo está preparando tu respuesta desde el Polo Norte.
                    </p>
                  </div>
                ) : postalActual ? (
                  <article className="overflow-hidden rounded-xl border-2 border-amber-300 bg-white text-slate-900 shadow-lg">
                    <div
                      className="h-2 w-full christmas-airmail-border"
                      aria-hidden="true"
                    />
                    <div className="p-5 sm:p-6">
                      {/* Cabecera de la postal */}
                      <div className="mb-5 flex items-start justify-between gap-4 border-b border-dashed border-amber-300 pb-4">
                        <div>
                          <span className="inline-block rounded bg-christmas-pine px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-200">
                            Polo Norte • Correo Aéreo
                          </span>
                          <p className="mt-2 text-sm font-semibold text-slate-900">
                            Para: {postalActual.nombre}
                          </p>
                          <p className="text-xs text-slate-600">
                            Destino: {postalActual.ciudad}
                          </p>
                        </div>

                        {/* Estampilla navideña dorada y verde pino */}
                        <div
                          className="flex h-16 w-14 shrink-0 flex-col items-center justify-center rounded border-2 border-dashed border-christmas-goldDark bg-christmas-goldSoft p-1 text-center"
                          aria-hidden="true"
                        >
                          <svg
                            className="h-7 w-7 text-christmas-pine"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                          >
                            <path d="M12 2L15 8H9L12 2ZM12 6L17 14H7L12 6ZM12 11L19 20H5L12 11ZM11 20H13V23H11V20Z" />
                          </svg>
                          <span className="mt-0.5 text-[9px] font-bold uppercase text-christmas-red">
                            25 DIC
                          </span>
                        </div>
                      </div>

                      {/* Cuerpo de la respuesta de Santa */}
                      <div className="whitespace-pre-line font-serif text-base leading-relaxed text-slate-800">
                        {postalActual.respuesta}
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-3 text-xs text-slate-600">
                        <span>Sellado por el Taller de Santa</span>
                        <span>
                          {formatearFecha(
                            postalActual.createdAt ??
                              postalActual.creadaEn ??
                              ""
                          )}
                        </span>
                      </div>
                    </div>
                  </article>
                ) : (
                  <div className="flex min-h-[320px] flex-col items-center justify-center rounded-xl border border-dashed border-cyan-300/35 bg-aurora-deep/50 p-8 text-center">
                    <div
                      className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-cyan-300/35 bg-aurora-panelLight text-christmas-gold"
                      aria-hidden="true"
                    >
                      <svg
                        className="h-7 w-7"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
                        />
                      </svg>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-amber-100">
                      Tu postal aparecerá aquí
                    </h3>
                    <p className="mt-2 max-w-sm text-sm text-sky-100">
                      Completa el formulario de la izquierda y presiona{" "}
                      <span className="font-semibold text-christmas-gold">
                        Enviar carta al Polo Norte
                      </span>{" "}
                      para recibir la respuesta de Santa.
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {cargandoRecientes ? (
                  <p className="py-10 text-center text-sm text-emerald-100">
                    Consultando el registro del buzón...
                  </p>
                ) : cartasRecientes.length === 0 ? (
                  <div className="flex min-h-[260px] flex-col items-center justify-center rounded-xl border border-dashed border-cyan-300/35 bg-aurora-deep/50 p-8 text-center">
                    <p className="font-serif text-base font-semibold text-amber-100">
                      Aún no hay cartas en el buzón
                    </p>
                    <p className="mt-1 text-sm text-sky-100">
                      ¡Sé la primera persona en escribirle a Santa hoy!
                    </p>
                  </div>
                ) : (
                  <ul className="max-h-[460px] space-y-3 overflow-y-auto pr-1">
                    {cartasRecientes.map((item) => (
                      <li
                        key={item.id}
                        className="rounded-xl border border-amber-200 bg-white p-4 text-slate-900 shadow-sm transition hover:border-christmas-gold"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-slate-900">
                              {item.nombre}
                            </span>
                            <span className="rounded-full bg-christmas-pine px-2.5 py-0.5 text-xs font-medium text-amber-100">
                              {item.ciudad}
                            </span>
                            {typeof item.nivel_espiritu_navideno === "number" && (
                              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-900">
                                Espíritu navideño: {item.nivel_espiritu_navideno}/10 🎄
                              </span>
                            )}
                          </div>
                          <span className="text-xs text-slate-500">
                            {formatearFecha(
                              item.createdAt ?? item.creadaEn ?? ""
                            )}
                          </span>
                        </div>

                        <p className="mt-2 text-sm text-slate-700">
                          &ldquo;{item.carta}&rdquo;
                        </p>

                        <button
                          type="button"
                          onClick={() => {
                            setPostalActual(item);
                            setPestanaActiva("postal");
                          }}
                          className="mt-3 text-xs font-bold text-christmas-red hover:text-christmas-redBg hover:underline"
                        >
                          Ver postal de Santa &rarr;
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

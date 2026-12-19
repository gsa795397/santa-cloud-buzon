"use client";

import { useEffect, useState } from "react";

interface SantaIglooIntroProps {
  visible: boolean;
  onFinish: () => void;
}

export default function SantaIglooIntro({
  visible,
  onFinish,
}: SantaIglooIntroProps) {
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    if (!visible) {
      setFadingOut(false);
      return;
    }

    setFadingOut(false);
    const fadeTimer = window.setTimeout(() => setFadingOut(true), 4600);
    const closeTimer = window.setTimeout(() => onFinish(), 5300);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(closeTimer);
    };
  }, [visible, onFinish]);

  if (!visible) return null;

  const handleClose = () => {
    setFadingOut(true);
    window.setTimeout(onFinish, 450);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Bienvenida navideña de Santa Claus"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden aurora-sky px-6 text-center transition-opacity duration-500 ${
        fadingOut ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Resplandor de aurora boreal en el cielo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[120%] -translate-x-1/2 rounded-full bg-gradient-to-r from-emerald-400/25 via-cyan-300/30 to-indigo-400/25 blur-3xl animate-aurora-drift"
      />

      {/* Escena SVG: Iglú + Santa saliendo y saludando */}
      <div className="relative z-10 w-full max-w-md">
        <svg
          viewBox="0 0 380 240"
          className="mx-auto h-auto w-full drop-shadow-[0_18px_35px_rgba(8,25,52,0.65)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="iglooGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F0F9FF" />
              <stop offset="65%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#7DD3FC" />
            </linearGradient>
            <linearGradient id="snowGround" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#93C5FD" />
            </linearGradient>
          </defs>

          {/* Estrellas árticas */}
          <circle cx="48" cy="36" r="2" fill="#FDE68A" />
          <circle cx="105" cy="22" r="1.5" fill="#E0F2FE" />
          <circle cx="290" cy="28" r="2" fill="#A5F3FC" />
          <circle cx="335" cy="52" r="1.8" fill="#FDE68A" />
          <circle cx="215" cy="18" r="1.4" fill="#FFFFFF" />

          {/* Suelo nevado */}
          <ellipse cx="190" cy="212" rx="176" ry="26" fill="url(#snowGround)" />

          {/* Iglú */}
          <g transform="translate(36, 48)">
            {/* Domo principal */}
            <path
              d="M22 152 C22 72, 166 72, 166 152 Z"
              fill="url(#iglooGrad)"
              stroke="#E0F2FE"
              strokeWidth="2.5"
            />
            {/* Líneas de bloques de hielo */}
            <path
              d="M34 126 Q94 114 154 126"
              fill="none"
              stroke="#93C5FD"
              strokeWidth="1.6"
              opacity="0.7"
            />
            <path
              d="M52 102 Q94 92 136 102"
              fill="none"
              stroke="#93C5FD"
              strokeWidth="1.6"
              opacity="0.7"
            />
            <line
              x1="68"
              y1="99"
              x2="62"
              y2="122"
              stroke="#93C5FD"
              strokeWidth="1.5"
              opacity="0.65"
            />
            <line
              x1="118"
              y1="99"
              x2="124"
              y2="122"
              stroke="#93C5FD"
              strokeWidth="1.5"
              opacity="0.65"
            />
            <line
              x1="94"
              y1="120"
              x2="94"
              y2="152"
              stroke="#93C5FD"
              strokeWidth="1.5"
              opacity="0.65"
            />

            {/* Túnel de entrada del iglú */}
            <path
              d="M126 152 L126 116 C126 98, 174 98, 174 116 L174 152 Z"
              fill="url(#iglooGrad)"
              stroke="#E0F2FE"
              strokeWidth="2.5"
            />
            {/* Interior oscuro de la puerta */}
            <path
              d="M135 152 L135 121 C135 107, 165 107, 165 121 L165 152 Z"
              fill="#0B2545"
            />
          </g>

          {/* Santa Claus saliendo del iglú y saludando */}
          <g className="animate-santa-emerge">
            <g transform="translate(205, 86)">
              {/* Sombra en la nieve */}
              <ellipse
                cx="38"
                cy="118"
                rx="26"
                ry="6"
                fill="#0B2545"
                opacity="0.22"
              />

              {/* Botas */}
              <rect x="22" y="102" width="13" height="14" rx="4" fill="#1E293B" />
              <rect x="41" y="102" width="13" height="14" rx="4" fill="#1E293B" />

              {/* Cuerpo / abrigo rojo */}
              <path
                d="M16 54 C14 42, 62 42, 60 54 L65 102 C65 106, 11 106, 11 102 Z"
                fill="#DC2626"
              />
              {/* Borde blanco inferior */}
              <rect x="11" y="96" width="54" height="9" rx="4" fill="#FFFFFF" />

              {/* Cinturón dorado y negro */}
              <rect x="13" y="76" width="50" height="8" fill="#1E293B" />
              <rect
                x="32"
                y="74"
                width="12"
                height="12"
                rx="2"
                fill="none"
                stroke="#FBBF24"
                strokeWidth="3"
              />

              {/* Brazo izquierdo */}
              <path
                d="M16 56 L4 74"
                stroke="#DC2626"
                strokeWidth="11"
                strokeLinecap="round"
              />
              <circle cx="4" cy="75" r="5.5" fill="#FFFFFF" />

              {/* Brazo derecho saludando */}
              <g className="animate-santa-wave">
                <path
                  d="M58 56 L78 30"
                  stroke="#DC2626"
                  strokeWidth="11"
                  strokeLinecap="round"
                />
                <circle cx="79" cy="28" r="6" fill="#FFFFFF" />
              </g>

              {/* Cabeza */}
              <circle cx="38" cy="34" r="16" fill="#FDBA74" />
              {/* Mejillas rosadas */}
              <circle cx="30" cy="36" r="3" fill="#FB7185" opacity="0.6" />
              <circle cx="46" cy="36" r="3" fill="#FB7185" opacity="0.6" />
              {/* Ojos */}
              <circle cx="32" cy="31" r="2" fill="#0F172A" />
              <circle cx="44" cy="31" r="2" fill="#0F172A" />

              {/* Barba blanca */}
              <path
                d="M22 36 C22 55, 54 55, 54 36 C48 42, 28 42, 22 36 Z"
                fill="#FFFFFF"
              />
              {/* Bigote */}
              <path
                d="M29 38 Q38 34 47 38"
                stroke="#F8FAFC"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />

              {/* Gorro de Santa */}
              <path d="M21 24 C24 4, 52 4, 57 24 Z" fill="#DC2626" />
              <path
                d="M46 10 Q60 12 62 24"
                stroke="#DC2626"
                strokeWidth="8"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="63" cy="25" r="5" fill="#FFFFFF" />
              <rect x="19" y="21" width="38" height="7" rx="3.5" fill="#FFFFFF" />
            </g>
          </g>
        </svg>
      </div>

      {/* Mensaje grande "¡Feliz Navidad!" */}
      <div className="relative z-10 mt-2 animate-greeting-pop">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200">
          Polo Norte • Aurora Boreal
        </p>
        <h2 className="font-serif text-5xl font-bold tracking-tight text-white drop-shadow-[0_4px_24px_rgba(45,212,191,0.55)] sm:text-7xl">
          ¡Feliz{" "}
          <span className="bg-gradient-to-r from-amber-200 via-yellow-300 to-teal-200 bg-clip-text text-transparent">
            Navidad!
          </span>
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-sky-100 sm:text-base">
          Santa ha salido de su iglú para recibir tus cartas desde el Polo Norte.
        </p>

        <button
          type="button"
          onClick={handleClose}
          className="mt-7 inline-flex items-center gap-2 rounded-full border border-amber-200/60 bg-amber-300 px-6 py-2.5 text-sm font-bold text-slate-950 shadow-lg transition hover:bg-amber-200 focus:outline-none focus:ring-2 focus:ring-cyan-300"
        >
          Entrar al taller
          <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </div>
  );
}

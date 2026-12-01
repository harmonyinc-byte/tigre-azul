"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FondoDecorado from "./FondoDecorado";
import { DESTINOS } from "@/lib/datos";

/**
 * Exposición: las fotos de los destinos van pasando automáticamente
 * (estilo carrusel/galería) con el texto del destino debajo.
 * Se detiene cuando no se ve y avanza solo, sin botones.
 */
export default function SeccionExposicion() {
  const [indice, setIndice] = useState(0);
  const [visible, setVisible] = useState(true);
  const [fotoRota, setFotoRota] = useState<string | null>(null);
  const contenedorRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  /* Pausa el carrusel cuando la sección no está en pantalla */
  useEffect(() => {
    const el = contenedorRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entrada]) => setVisible(entrada.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /* Avance automático */
  useEffect(() => {
    if (!visible) return;

    timerRef.current = setInterval(() => {
      setIndice((i) => (i + 1) % DESTINOS.length);
    }, 4200);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [visible]);

  const destino = DESTINOS[indice];

  return (
    <section
      ref={contenedorRef}
      className="relative w-full overflow-hidden bg-gradient-to-b from-rose-50 via-white to-pink-100"
    >
      <FondoDecorado seed={67} cantidad={30} color="#f9a8d4" intensidad={1.15} />

      <div className="relative z-10 mx-auto max-w-2xl px-5 py-20 sm:max-w-3xl sm:px-6 sm:py-24">
        {/* Cabecera */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
          className="text-center"
        >
          <h2 className="font-serif text-[2.1rem] leading-tight tracking-tight text-pink-700 sm:text-5xl">
            Los mejores mementos vividos que valen mas una imagen que mil
            palabras
          </h2>
        </motion.div>

        {/* Lámina de exposición */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-12 w-full max-w-sm sm:mt-14 sm:max-w-md"
        >
          {/* Marco */}
          <div className="relative overflow-hidden rounded-[2rem] border-[6px] border-white bg-white shadow-[0_30px_80px_-25px_rgba(190,24,93,0.5)] sm:rounded-[2.5rem] sm:border-[8px]">
            {/* Ventana de la foto: formato vertical pensado para móvil */}
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-pink-100 sm:aspect-[4/5]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={destino.slug}
                  src={destino.imagen}
                  alt={destino.nombre}
                  initial={{ opacity: 0, scale: 1.12, filter: "blur(8px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                  onError={() => setFotoRota(destino.slug)}
                />
              </AnimatePresence>

              {/* Si la foto no carga, se ve un recambio elegante */}
              {fotoRota === destino.slug && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-pink-100 to-rose-100">
                  <span className="text-4xl">📷</span>
                  <span className="px-4 text-center text-xs font-medium text-pink-500">
                    {destino.nombre}
                  </span>
                </div>
              )}

              {/* Número de lámina */}
              <span className="absolute right-4 top-4 rounded-full bg-black/30 px-2.5 py-1 text-[10px] font-bold tracking-widest text-white backdrop-blur sm:right-5 sm:top-5 sm:px-3 sm:text-[11px]">
                {String(indice + 1).padStart(2, "0")} /{" "}
                {String(DESTINOS.length).padStart(2, "0")}
              </span>

              {/* Degradado inferior */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/45 to-transparent" />
            </div>

            {/* Nombre del destino debajo de la foto */}
            <div className="bg-white px-6 py-8 sm:px-9 sm:py-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={destino.slug}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="text-center"
                >
                  <h3 className="font-serif text-3xl font-bold leading-none tracking-tight text-pink-700 sm:text-5xl">
                    {destino.nombre}
                  </h3>

                  <div className="mt-5 flex items-center justify-center gap-3 sm:mt-6">
                    <span className="h-px w-16 bg-gradient-to-r from-transparent to-pink-200" />
                    <span className="text-pink-300">♥</span>
                    <span className="h-px w-16 bg-gradient-to-l from-transparent to-pink-200" />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Barra de progreso del carrusel */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {DESTINOS.map((d, i) => (
              <span key={d.slug} className="relative h-1 overflow-hidden rounded-full">
                <span
                  className={`block h-1 rounded-full transition-all duration-500 ${
                    i === indice
                      ? "w-10 bg-gradient-to-r from-pink-400 to-rose-500"
                      : "w-5 bg-pink-200"
                  }`}
                />
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DESTINOS, SOBRES } from "@/lib/datos";

/**
 * Lector en voz alta: un botón de play arriba del todo que,
 * al pulsarlo, lee toda la carta en voz alta con la Web Speech API.
 * No hace falta que tu novia lea nada: solo darle al play.
 */

/* Texto que se lee, en el mismo orden en que aparece en la web */
const GUION = [
  "Para el amor de mi vida.",
  "Hola amor, espero que en estos tres años estés siendo tan feliz como yo. Te juro que eres el amor de mi vida y estos tres años han sido increíbles. Eres la mejor persona que conozco y te amo con toda mi vida.",
  "Hola amor, este regalo significa mucho para mí porque hacemos tres años y estoy orgulloso de todo lo que hemos construido y avanzado en toda la relación. Y hay algo claro que he sacado, y es que sin ti... no sería nada.",
  "Eres la mejor, mi vida. ¡Te amo, te amo, te amo! Eres la mejor del mundo y cada abrazo y cada beso es lo que hace que me levante feliz. Gracias por tantos momentos, mi vida.",
  "Los mejores momentos vividos, que valen más una imagen que mil palabras. Estos son nuestros destinos:",
  ...DESTINOS.map((d) => d.nombre),
  "Si pudieras oírme todo... hay cosas que se dicen mejor en voz alta. Aquí está la mía.",
  "Y ahora, un sorteo. Un viaje. El destino lo decide la suerte, no tú ni yo. Pero la planificación es toda mía, ya te lo juro.",
  ...SOBRES.map((s) => `${s.nombre}. ${s.texto}`),
  "En cuanto se sortee, ya lo estoy preparando todo: vuelos, hotel, cenas, el tren del día que no quieres que acabe. No te pido nada más que una respuesta: sí, claro que sí.",
  "Te quiero. Hoy, mañana y siempre.",
];

export default function LectorVoz() {
  const [leyendo, setLeyendo] = useState(false);
  const [pausado, setPausado] = useState(false);
  const vocesRef = useRef<SpeechSynthesisVoice[]>([]);

  /* El navegador solo puede leer en voz alta si existe la Web Speech API.
     Se comprueba al renderizar (no en un efecto) para no provocar renders en cascada. */
  const soportado =
    typeof window !== "undefined" && "speechSynthesis" in window;

  /* Carga las voces disponibles y cancela la lectura al desmontar */
  useEffect(() => {
    if (!soportado) return;

    const cargar = () => {
      vocesRef.current = window.speechSynthesis.getVoices();
    };
    cargar();
    window.speechSynthesis.addEventListener("voiceschanged", cargar);

    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", cargar);
      window.speechSynthesis.cancel();
    };
  }, [soportado]);

  const elegirVoz = useCallback((): SpeechSynthesisVoice | null => {
    const voces = vocesRef.current;
    if (!voces.length) return null;
    // Prioriza una voz española; si no hay, la primera disponible
    return (
      voces.find((v) => v.lang.startsWith("es") && v.localService) ??
      voces.find((v) => v.lang.startsWith("es")) ??
      voces[0]
    );
  }, []);

  const leerRef = useRef<(desde: number) => void>(() => {});

  const leer = useCallback((desde: number) => {
    if (desde >= GUION.length) {
      setLeyendo(false);
      setPausado(false);
      return;
    }

    const trozo = new SpeechSynthesisUtterance(GUION[desde]);
    trozo.lang = "es-ES";
    trozo.rate = 0.95;
    trozo.pitch = 1;
    trozo.volume = 1;

    const voz = elegirVoz();
    if (voz) trozo.voice = voz;

    trozo.onend = () => {
      // Pequeña pausa entre frases para que respire
      if (desde + 1 < GUION.length) {
        window.setTimeout(() => leerRef.current(desde + 1), 180);
      } else {
        setLeyendo(false);
        setPausado(false);
      }
    };

    trozo.onerror = () => {
      setLeyendo(false);
      setPausado(false);
    };

    window.speechSynthesis.speak(trozo);
  }, [elegirVoz]);

  /* Mantiene la referencia actualizada para la cadena de frases */
  useEffect(() => {
    leerRef.current = leer;
  }, [leer]);

  const alternar = () => {
    if (!soportado) return;

    if (leyendo && !pausado) {
      // Pausar
      window.speechSynthesis.pause();
      setPausado(true);
      return;
    }

    if (leyendo && pausado) {
      // Reanudar
      window.speechSynthesis.resume();
      setPausado(false);
      return;
    }

    // Empezar desde el principio
    window.speechSynthesis.cancel();
    setLeyendo(true);
    setPausado(false);
    leer(0);
  };

  const parar = () => {
    window.speechSynthesis.cancel();
    setLeyendo(false);
    setPausado(false);
  };

  if (!soportado) return null;


  const activo = leyendo && !pausado;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <motion.div
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="pointer-events-auto flex items-center gap-2 rounded-full border border-pink-200 bg-white/90 px-2 py-2 shadow-[0_12px_35px_-12px_rgba(190,24,93,0.45)] backdrop-blur"
      >
        {/* Botón principal: play / pausa */}
        <button
          onClick={alternar}
          aria-label={activo ? "Pausar la lectura" : "Escuchar la carta en voz alta"}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-rose-500 text-white shadow-md transition hover:from-pink-600 hover:to-rose-600 active:scale-95"
        >
          {activo ? (
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4 fill-current">
              <path d="M8 5.14v13.72c0 .78.85 1.26 1.53.87l10.79-6.86c.62-.39.62-1.35 0-1.74L9.53 4.27A1 1 0 0 0 8 5.14z" />
            </svg>
          )}
        </button>

        {/* Etiqueta / estado */}
        <div className="pr-1">
          <AnimatePresence mode="wait">
            {leyendo ? (
              <motion.div
                key="leyendo"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <span className="flex h-3 items-end gap-[2px]">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="w-[3px] rounded-full bg-pink-400"
                      animate={{
                        height: pausado ? 4 : [4, 11, 6, 12, 4],
                      }}
                      transition={{
                        duration: 0.9,
                        repeat: pausado ? 0 : Infinity,
                        delay: i * 0.12,
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                </span>
                <span className="text-xs font-semibold text-pink-600">
                  {pausado ? "En pausa" : "Leyendo…"}
                </span>
              </motion.div>
            ) : (
              <motion.span
                key="inicio"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-xs font-semibold text-pink-600"
              >
                Escuchar la carta
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Botón de parar (solo mientras se lee) */}
        <AnimatePresence>
          {leyendo && (
            <motion.button
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              onClick={parar}
              aria-label="Parar la lectura"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-pink-100 text-pink-500 transition hover:bg-pink-200 active:scale-95"
            >
              <svg viewBox="0 0 24 24" className="h-3 w-3 fill-current">
                <rect x="5" y="5" width="14" height="14" rx="2" />
              </svg>
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
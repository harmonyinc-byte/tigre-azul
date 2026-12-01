"use client";

/**
 * Separador de transición entre la carta y la galería.
 * La galería en movimiento vive en SeccionExposicion.
 */
export default function SeccionViajes() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-white via-pink-50 to-rose-50">
      <div className="relative z-10 mx-auto max-w-3xl px-5 pt-14 pb-2 sm:px-6 sm:pt-20 sm:pb-4">
        <div className="flex items-center justify-center gap-4">
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-pink-200" />
          <span className="text-pink-300">♥</span>
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-pink-200" />
        </div>
      </div>
    </section>
  );
}
import { useState } from "react";

const actividades = [
  "Hacé chipa guasú",
  "Leé un mito guaraní",
  "Tomá tereré con alguien",
  "Caminá en la plaza (solo si hay gente, no quiero que te pase nada)",
  "Cambiá el agua de tu mascota",
  "Limpiá la heladera",
  "Limpiá tu setup",
  "Aprendé algo nuevo con un curso",
  "Andá a abrazar a tu mami, si aún la tenés",
  "Andá al cine",
  "Pintate las uñas",
  "Lavá tu ropa sucia",
  "Cambiá tus sábanas",
  "Lavá los cubiertos si hay sucios",
  "Tomá agua",
  "Hacé 30 minutos de estiramientos",
  "Ordená la ropa de tu ropero",
  "Sacate una selfie",
  "Organizá una salida con tus amigxs para un día X",
  "Ayudá a alguien que lo necesite",
  "Ponete protector solar",
  "Mirá una serie nueva",
  "Mirá una película",
  "No hagas trama: hacé lo primero que se te ocurra",
  "Aprendé palabras nuevas en guaraní",
  "Aprendé palabras cortas en inglés",
  "Prepará a tu mascota para un paseo. Si no tenés mascota, paseate vos mismo :v",
];
export default function App() {
  const [actual, setActual] = useState<string | null>(null);
  const [indiceActual, setIndiceActual] = useState<number | null>(null);
  const [sorteos, setSorteos] = useState(0);

  const sortear = () => {
    if (sorteos >= 3) return;

    let i = Math.floor(Math.random() * actividades.length);

    if (actividades.length > 1 && i === indiceActual) {
      i = (i + 1) % actividades.length;
    }

    setIndiceActual(i);
    setActual(actividades[i]);
    setSorteos((cantidad) => cantidad + 1);
  };

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#f8fafc] px-5 py-8 text-slate-950 sm:px-8">
      <div className="absolute inset-x-0 top-0 h-2 bg-[linear-gradient(90deg,#d52b1e_0%,#d52b1e_33.3%,#fff_33.3%,#fff_66.6%,#0038a8_66.6%,#0038a8_100%)]" />

      <div
        aria-hidden="true"
        className="absolute left-[-38px] top-20 h-20 w-20 rotate-12 rounded-full border-[10px] border-[#f0c94d] opacity-70 sm:left-10"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-10 right-[-28px] h-24 w-24 -rotate-12 rounded-[28px] bg-[#d52b1e] opacity-10 sm:right-12"
      />

      <section className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-2xl flex-col items-center justify-center">
        <header className="mb-5 text-center">
          <p className="mb-2 text-xs font-black uppercase tracking-[0.22em] text-[#0038a8]">
            ¿Estás tekorei?
          </p>
          <h1 className="flex items-center justify-center gap-3 text-4xl font-black tracking-tight sm:text-5xl">
            ¿Qué hago?
            <img
              src="/paraguay.svg"
              alt="Bandera de Paraguay"
              className="h-7 w-auto drop-shadow-sm sm:h-8"
            />
          </h1>
        </header>

        <div className="w-full border-2 border-slate-950 bg-white p-5 shadow-[8px_8px_0_#0038a8] sm:p-8">
          <div className="mb-4 flex items-center justify-between border-b-2 border-slate-950 pb-3">
            <span className="rounded-full bg-[#f0c94d] px-3 py-1 text-xs font-black uppercase">
              Tu misión
            </span>
            {sorteos > 0 && (
              <span className="text-xs font-bold text-slate-500">
                {sorteos}/3 intentos
              </span>
            )}
          </div>

          <div
            key={sorteos}
            aria-live="polite"
            className="activity-result pointer-events-none flex min-h-44 items-center justify-center px-2 py-6 text-center"
          >
            {actual ? (
              <p className="text-2xl font-black leading-tight sm:text-3xl">
                {actual}
              </p>
            ) : (
              <div>
                <p className="text-2xl font-black leading-tight text-slate-300 sm:text-3xl">
                  Tocá el botón
                </p>
                <p className="mt-2 text-sm font-bold text-slate-400">
                  y dejá la decisión al azar
                </p>
              </div>
            )}
          </div>

          <button
            onClick={sortear}
            disabled={sorteos >= 3}
            className="group flex w-full items-center justify-center gap-3 border-2 border-slate-950 bg-[#d52b1e] px-6 py-4 text-lg font-black text-white shadow-[5px_5px_0_slate] transition-all duration-150 enabled:hover:-translate-y-1 enabled:hover:shadow-[7px_7px_0_slate] enabled:active:translate-x-1 enabled:active:translate-y-1 enabled:active:shadow-none disabled:cursor-not-allowed disabled:bg-slate-400 disabled:shadow-[5px_5px_0_slate-400]"
          >
            <span aria-hidden="true" className="text-xl transition-transform group-hover:rotate-12">
              ✦
            </span>
            {sorteos >= 3 ? "ANIVE, no seas tramposx, ya elegiste suficiente, tereho. Besis" : actual ? "Quiero otra" : "No sé qué hacer"}
          </button>
        </div>

        <p className="mt-7 text-center text-sm font-bold text-slate-500">
          Hecho para romper la rutina
        </p>
      </section>
    </main>
  );
}
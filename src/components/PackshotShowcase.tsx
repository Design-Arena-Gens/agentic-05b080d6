'use client';

import Image from "next/image";
import { useState } from "react";

const gallery = [
  {
    key: "packshot",
    label: "Packshot 3D",
    src: "/assets/packshot-shirt.png",
    alt: "Final invisible mannequin packshot of the T-shirt",
    description:
      "Wykończony packshot z niewidocznym manekinem, gotowy do e-commerce.",
  },
  {
    key: "original",
    label: "Materiał wejściowy",
    src: "/assets/original-shirt.png",
    alt: "Źródłowe zdjęcie koszulki na klasycznym manekinie",
    description:
      "Referencyjne ujęcie, które posłużyło do budowy packshotu i retuszu.",
  },
];

export function PackshotShowcase() {
  const [activeKey, setActiveKey] = useState("packshot");
  const activeItem = gallery.find((item) => item.key === activeKey) ?? gallery[0];

  return (
    <section className="w-full rounded-[40px] bg-white/80 p-10 shadow-2xl ring-1 ring-black/5 backdrop-blur-xl">
      <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-slate-500">
            Porównanie
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-slate-900 md:text-4xl">
            Gotowy packshot
          </h2>
          <p className="mt-3 max-w-xl text-base text-slate-600">
            Wariant finalny został zbudowany na bazie zdjęcia referencyjnego,
            wygładzony i uzupełniony o symetryczne światło oraz neutralny cień.
          </p>
        </div>
        <div className="flex gap-2 rounded-full bg-slate-100 p-2">
          {gallery.map((item) => (
            <button
              key={item.key}
              onClick={() => setActiveKey(item.key)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                activeKey === item.key
                  ? "bg-slate-900 text-white shadow-lg shadow-slate-900/30"
                  : "text-slate-600 hover:bg-white hover:shadow"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <figure className="relative flex flex-col items-center justify-center overflow-hidden rounded-[32px] bg-gradient-to-b from-slate-100 via-white to-slate-100 p-8 shadow-inner">
          <div className="absolute inset-x-12 bottom-6 mx-auto h-32 max-w-[520px] rounded-full bg-slate-900/20 blur-3xl" />
          <Image
            src={activeItem.src}
            alt={activeItem.alt}
            width={1200}
            height={1440}
            priority
            className="relative z-10 w-full max-w-[520px] drop-shadow-[0_60px_120px_rgba(12,22,32,0.35)]"
          />
        </figure>
        <aside className="flex flex-col justify-between gap-10 rounded-[32px] bg-slate-900 p-8 text-slate-100">
          <div>
            <h3 className="text-lg font-semibold tracking-wide text-slate-100">
              {gallery.find((item) => item.key === "packshot")?.label}
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Finalny plik jest zapisany w rozdzielczości 1600 × 1920 px w
              formacie PNG na przezroczystym tle, tak aby można go było użyć na
              dowolnym layoucie sklepu internetowego lub w materiałach
              marketingowych.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-slate-100">
              {activeItem.label}
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              {activeItem.description}
            </p>
          </div>

          <a
            href="/assets/packshot-shirt.png"
            download
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-white/20 transition hover:shadow-xl hover:shadow-white/25"
          >
            Pobierz packshot (PNG)
          </a>
        </aside>
      </div>
    </section>
  );
}

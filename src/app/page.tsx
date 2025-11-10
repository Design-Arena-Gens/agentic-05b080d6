import Image from "next/image";
import Link from "next/link";
import { PackshotShowcase } from "@/components/PackshotShowcase";

const details = [
  {
    title: "Neutralne tło",
    description:
      "Delikatny gradient 6500K zapewnia naturalny wygląd materiału i nie zaburza balansu bieli.",
  },
  {
    title: "Kontrola światła",
    description:
      "Zachowane miękkie światło boczne i subtelne cienie podkreślają objętość koszulki.",
  },
  {
    title: "Symetria kroju",
    description:
      "Geometrię dopracowano ręcznie, wyrównując ramiona, krawędzie rękawów i górną linię kołnierza.",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-100 via-slate-200/60 to-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(92,108,141,0.25)_0%,_transparent_55%)]" />
      <main className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col gap-16 px-6 pb-16 pt-24 md:px-10 lg:px-16 lg:pt-28">
        <header className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-3 rounded-full bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-slate-600 shadow-lg shadow-white/60 backdrop-blur">
              Packshot Premium
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">
              Niewidoczny manekin – T-shirt e-commerce
            </h1>
            <p className="max-w-xl text-lg leading-8 text-slate-600">
              Finalny render packshotu przygotowany do publikacji w sklepie
              internetowym. Koszulka zachowuje naturalną objętość, a tło i cień
              zostały zbalansowane tak, aby produkt pozostał bohaterem kadru.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/assets/packshot-shirt.png"
                download
                className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/30 transition hover:scale-[1.02] hover:shadow-xl hover:shadow-slate-900/35"
              >
                Pobierz PNG 1600×1920
              </Link>
              <Link
                href="/assets/packshot-shirt.svg"
                download
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-900/15 bg-white/70 px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-white/40 transition hover:border-slate-900/20 hover:shadow-white/60"
              >
                Pobierz wersję wektorową (SVG)
              </Link>
            </div>
          </div>
          <figure className="relative flex items-center justify-center overflow-hidden rounded-[40px] bg-gradient-to-br from-white via-slate-50 to-slate-200 p-10 shadow-2xl shadow-slate-900/20">
            <div className="absolute inset-x-12 bottom-10 h-32 rounded-full bg-slate-900/15 blur-3xl" />
            <Image
              src="/assets/packshot-shirt.png"
              alt="Final T-shirt packshot on invisible mannequin"
              width={1200}
              height={1440}
              priority
              className="relative z-10 w-full max-w-[520px] drop-shadow-[0_70px_140px_rgba(12,20,34,0.35)]"
            />
          </figure>
        </header>

        <section className="grid gap-6 lg:grid-cols-3">
          {details.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-white/50 bg-white/75 p-7 shadow-lg shadow-white/40 backdrop-blur-lg"
            >
              <h2 className="text-lg font-semibold text-slate-900">
                {item.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </section>

        <PackshotShowcase />

        <footer className="flex flex-col gap-3 rounded-3xl border border-white/50 bg-white/70 px-8 py-6 text-sm text-slate-600 shadow-lg shadow-white/40 backdrop-blur-lg md:flex-row md:items-center md:justify-between">
          <p>
            Format pliku: PNG + SVG · Rozdzielczość: 1600 × 1920 px · Profil
            koloru: sRGB
          </p>
          <Link
            href="/assets/packshot-shirt.png"
            className="inline-flex items-center gap-2 text-slate-900 underline-offset-4 transition hover:text-slate-700 hover:underline"
          >
            Szybki podgląd w nowej karcie
          </Link>
        </footer>
      </main>
    </div>
  );
}

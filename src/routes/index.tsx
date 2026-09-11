import { createFileRoute, Link } from "@tanstack/react-router";
import heroGarden from "@/assets/hero-garden.jpg";
import harvestTable from "@/assets/harvest-table.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "EcoHostay — Work, Try, Join" },
      {
        name: "description",
        content:
          "Drie fasen van vrijwilliger naar mede-eigenaar: Work & Exchange, Proefwonen en Langdurig & Winstdeling. Een echt selectietraject voor Workaway- en WWOOF-doelgroepen.",
      },
      { property: "og:title", content: "EcoHostay — Work, Try, Join" },
      {
        property: "og:description",
        content:
          "Drie fasen van vrijwilliger naar mede-eigenaar met winstdeling en huurcompensatie.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-brand font-body">
      {/* full-bleed photograph */}
      <img
        src={heroGarden}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-70"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-brand/70 via-brand/30 to-brand/60" />

      {/* floating frosted deco */}
      <div className="animate-float-slow absolute -top-16 -right-10 size-72 rounded-full bg-gold/25 blur-3xl" />
      <div className="absolute bottom-0 left-1/4 size-64 rounded-full bg-sage/30 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-10">
        {/* nav */}
        <nav className="flex items-center justify-between rounded-2xl border border-white/25 bg-white/10 px-6 py-4 backdrop-blur-xl">
          <div className="flex items-center gap-2">
            <span className="grid size-9 place-items-center rounded-full bg-gold font-display text-lg font-semibold text-brand">
              E
            </span>
            <span className="font-display text-xl font-semibold tracking-tight text-cream">
              EcoHostay
            </span>
          </div>
          <div className="hidden items-center gap-1 rounded-full border border-white/20 bg-white/5 p-1 text-sm font-medium text-cream/80 md:flex">
            <span className="rounded-full bg-white/15 px-4 py-1.5 text-cream">
              Work
            </span>
            <span className="px-4 py-1.5">Try</span>
            <span className="px-4 py-1.5">Join</span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/faq"
              className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-cream hover:bg-white/20 transition-all"
            >
              FAQ
            </Link>
            <a
              href="#fase-1"
              className="rounded-full bg-cream px-5 py-2.5 text-sm font-semibold text-brand"
            >
              Start een pad
            </a>
          </div>
        </nav>

        {/* hero */}
        <div className="mt-16 grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-cream/90 backdrop-blur-xl">
              Eco-wonen, stap voor stap
            </span>
            <h1 className="mt-6 font-display text-5xl font-semibold leading-[0.95] tracking-tight text-cream md:text-6xl">
              Werk, woon, en word{" "}
              <span className="italic text-gold">mede-eigenaar</span> van het
              land.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/85">
              Drie paden van eerste oogst naar gedeeld eigenaarschap. Kies hoe diep
              je gaat — van een paar weken handen-werk tot een langdurig
              partnerschap met winstdeling.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#fase-1"
                className="rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-brand"
              >
                Solliciteer als vrijwilliger
              </a>
              <a
                href="#fase-1"
                className="rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-cream backdrop-blur-xl"
              >
                Ontdek de paden
              </a>
              <Link
                to="/faq"
                className="rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-cream backdrop-blur-xl hover:bg-white/20 transition-all"
              >
                Veelgestelde vragen
              </Link>
            </div>
            <div className="mt-10 flex gap-8 border-t border-white/15 pt-6">
              <div>
                <div className="font-display text-3xl font-semibold text-cream">
                  3
                </div>
                <div className="text-xs uppercase tracking-widest text-cream/60">
                  paden
                </div>
              </div>
              <div>
                <div className="font-display text-3xl font-semibold text-cream">
                  1–4
                </div>
                <div className="text-xs uppercase tracking-widest text-cream/60">
                  weken
                </div>
              </div>
              <div>
                <div className="font-display text-3xl font-semibold text-cream">
                  12%
                </div>
                <div className="text-xs uppercase tracking-widest text-cream/60">
                  winstdeling
                </div>
              </div>
            </div>
          </div>

          {/* featured frosted card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/25 bg-white/12 p-6 backdrop-blur-2xl">
              <img
                src={harvestTable}
                alt="Vrijwilligers oogsten groenten aan een lange houten tafel in de tuin"
                className="aspect-[16/10] w-full rounded-2xl object-cover"
                loading="lazy"
                width={1024}
                height={640}
              />
              <div className="mt-5 flex items-center justify-between">
                <span className="rounded-full bg-gold/90 px-3 py-1 text-xs font-semibold text-brand">
                  Fase 1 · Work & Exchange
                </span>
                <span className="text-xs font-medium text-cream/70">
                  1–4 weken
                </span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold text-cream">
                Work & Exchange
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/80">
                Ruil een paar uur tuin- en keukenwerk voor een bed, maaltijden en
                een plek in de gemeenschap.
              </p>
              <a
                href="#fase-1"
                className="mt-5 flex items-center justify-center rounded-full bg-cream px-5 py-3 text-sm font-semibold text-brand"
              >
                Solliciteer nu →
              </a>
            </div>
          </div>
        </div>

        {/* three paths */}
        <div id="fase-1" className="mt-16 scroll-mt-24">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-3xl font-semibold text-cream">
              Kies je diepgang
            </h2>
            <span className="text-sm text-cream/70">
              Elk pad vloeit over in het volgende
            </span>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {/* Fase 1 */}
            <div className="rounded-3xl border border-white/20 bg-white/12 p-6 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <span className="font-display text-4xl font-semibold text-gold">
                  01
                </span>
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-cream">
                  Laagdrempelig
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-cream">
                Work & Exchange
              </h3>
              <div className="mt-1 break-all text-xs font-medium uppercase tracking-widest text-cream/60">
                WORK.volunteer.ecohostay.com/APPLY · 1–4 weken
              </div>
              <ul className="mt-5 space-y-2.5 text-sm text-cream/85">
                <li className="flex gap-2">
                  <span className="text-gold">→</span> Vak- en uren-gebaseerd
                  vrijwilligerswerk
                </li>
                <li className="flex gap-2">
                  <span className="text-gold">→</span> Maaltijden en een bed
                  inbegrepen
                </li>
                <li className="flex gap-2">
                  <span className="text-gold">→</span> Een lichte
                  selectieprocedure
                </li>
              </ul>
              <a
                href="#"
                className="mt-6 flex items-center justify-center rounded-full bg-cream px-5 py-3 text-sm font-semibold text-brand"
              >
                Solliciteer
              </a>
            </div>

            {/* Fase 2 */}
            <div className="rounded-3xl border border-gold/50 bg-white/18 p-6 backdrop-blur-2xl ring-1 ring-gold/40">
              <div className="flex items-center justify-between">
                <span className="font-display text-4xl font-semibold text-gold">
                  02
                </span>
                <span className="rounded-full bg-gold/90 px-3 py-1 text-xs font-semibold text-brand">
                  Meest gekozen
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-cream">
                Proefwonen
              </h3>
              <div className="mt-1 break-all text-xs font-medium uppercase tracking-widest text-cream/60">
                TRY.live.ecohostay.com/RESIDENT · 1–3 maanden
              </div>
              <ul className="mt-5 space-y-2.5 text-sm text-cream/85">
                <li className="flex gap-2">
                  <span className="text-gold">→</span> Leef als tijdelijke
                  medebewoner
                </li>
                <li className="flex gap-2">
                  <span className="text-gold">→</span> Betaalt mee aan de
                  keukentafel
                </li>
                <li className="flex gap-2">
                  <span className="text-gold">→</span> Eigen kamer, echte
                  verbondenheid
                </li>
              </ul>
              <a
                href="#"
                className="mt-6 flex items-center justify-center rounded-full bg-gold px-5 py-3 text-sm font-semibold text-brand"
              >
                Proefwonen
              </a>
            </div>

            {/* Fase 3 */}
            <div className="rounded-3xl border border-white/20 bg-white/12 p-6 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <span className="font-display text-4xl font-semibold text-gold">
                  03
                </span>
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-cream">
                  Langdurig
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-cream">
                Langdurig & Winstdeling
              </h3>
              <div className="mt-1 break-all text-xs font-medium uppercase tracking-widest text-cream/60">
                JOIN.resident.ecohostay.com/PARTNER · meerjarig
              </div>
              <ul className="mt-5 space-y-2.5 text-sm text-cream/85">
                <li className="flex gap-2">
                  <span className="text-gold">→</span> Mede-eigenaarschap &
                  autoriteit
                </li>
                <li className="flex gap-2">
                  <span className="text-gold">→</span> Winstdeling elk seizoen
                </li>
                <li className="flex gap-2">
                  <span className="text-gold">→</span> Huurcompensatie
                  ingebouwd
                </li>
              </ul>
              <a
                href="#"
                className="mt-6 flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-cream backdrop-blur-xl"
              >
                Word partner
              </a>
            </div>
          </div>
        </div>

        {/* footer strip */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/20 bg-white/10 px-8 py-6 backdrop-blur-xl md:flex-row">
          <p className="font-display text-lg italic text-cream/90">
            “Van een geleend bed naar een gedeelde oogst.”
          </p>
          <div className="flex items-center gap-6 text-xs uppercase tracking-widest text-cream/60">
            <span>Work</span>
            <span>·</span>
            <span>Try</span>
            <span>·</span>
            <span>Join</span>
          </div>
        </div>
      </div>
    </div>
  );
}
